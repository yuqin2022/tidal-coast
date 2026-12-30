var Bs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Bi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},jd=0,bh=1,Jd=2;var Sh=1,yc=2,$i=3,Xn=0,Jn=1,pn=2,Ms=0,pi=1,ea=2,wh=3,Th=4,_c=5,Ni=100,$d=101,Qd=102,ef=103,tf=104,nf=200,lr=201,sf=202,rf=203,ec=204,tc=205,of=206,af=207,cf=208,lf=209,hf=210,uf=211,df=212,ff=213,pf=214,Mc=0,bc=1,Sc=2,$s=3,wc=4,Tc=5,Ec=6,Ac=7,Eh=0,mf=1,gf=2,bs=0,xf=1,vf=2,yf=3,Rc=4,_f=5,Mf=6,bf=7,hh="attached",Sf="detached",Ah=300,hr=301,ur=302,Cc=303,Pc=304,ta=306,Xi=1e3,Gi=1001,Xr=1002,fn=1003,Ic=1004;var dr=1005;var tn=1006,oo=1007;var gi=1008;var Bn=1009,Rh=1010,Ch=1011,ao=1012,Dc=1013,Qi=1014,li=1015,es=1016,Lc=1017,Nc=1018,co=1020,Ph=35902,Ih=35899,Dh=1021,Lh=1022,zn=1023,qr=1026,lo=1027,ho=1028,Fc=1029,Nh=1030,Uc=1031;var Oc=1033,na=33776,ia=33777,sa=33778,ra=33779,Bc=35840,zc=35841,kc=35842,Hc=35843,Vc=36196,Gc=37492,Wc=37496,Xc=37808,qc=37809,Yc=37810,Zc=37811,Kc=37812,jc=37813,Jc=37814,$c=37815,Qc=37816,el=37817,tl=37818,nl=37819,il=37820,sl=37821,rl=36492,ol=36494,al=36495,cl=36283,ll=36284,hl=36285,ul=36286;var Qs=2300,er=2301,Qa=2302,uh=2400,dh=2401,fh=2402,wf=2500;var Fh=0,oa=1,uo=2,Tf=3200,Ef=3201;var Uh=0,Af=1,zi="",on="srgb",On="srgb-linear",Lo="linear",Xt="srgb";var Js=7680;var ph=519,Rf=512,Cf=513,Pf=514,Oh=515,If=516,Df=517,Lf=518,Nf=519,nc=35044,an=35048;var Bh="300 es",Di=2e3,No=2001;var qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],dd=1234567,Io=Math.PI/180,tr=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function zh(i,e){return(i%e+e)%e}function Bm(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function zm(i,e,t){return i!==e?(t-i)/(e-i):0}function Do(i,e,t){return(1-t)*i+t*e}function km(i,e,t,n){return Do(i,e,1-Math.exp(-t*n))}function Hm(i,e=1){return e-Math.abs(zh(i,e*2)-e)}function Vm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Gm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Wm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Xm(i,e){return i+Math.random()*(e-i)}function qm(i){return i*(.5-Math.random())}function Ym(i){i!==void 0&&(dd=i);let e=dd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Zm(i){return i*Io}function Km(i){return i*tr}function jm(i){return(i&i-1)===0&&i!==0}function Jm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function $m(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*d,a*l);break;case"YZY":i.set(c*d,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*d,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ii(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Wt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var aa={DEG2RAD:Io,RAD2DEG:tr,generateUUID:Li,clamp:Et,euclideanModulo:zh,mapLinear:Bm,inverseLerp:zm,lerp:Do,damp:km,pingpong:Hm,smoothstep:Vm,smootherstep:Gm,randInt:Wm,randFloat:Xm,randFloatSpread:qm,seededRandom:Ym,degToRad:Zm,radToDeg:Km,isPowerOfTwo:jm,ceilPowerOfTwo:Jm,floorPowerOfTwo:$m,setQuaternionFromProperEuler:Qm,normalize:Wt,denormalize:Ii},tt=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||c!==d||l!==f||u!==g){let m=1-a,p=c*d+l*f+u*g+h*x,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let R=Math.sqrt(S),E=Math.atan2(R,p*M);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}let y=a*M;if(c=c*m+d*y,l=l*m+f*y,u=u*m+g*y,h=h*m+x*y,m===1-a){let R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*f-l*d,e[t+1]=c*g+u*d+l*h-a*f,e[t+2]=l*g+u*f+a*d-c*h,e[t+3]=u*g-a*h-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h+d*f*g;break;case"YZX":this._x=d*u*h+l*f*g,this._y=l*f*h+d*u*g,this._z=l*u*g-d*f*h,this._w=l*u*h-d*f*g;break;case"XZY":this._x=d*u*h-l*f*g,this._y=l*f*h-d*u*g,this._z=l*u*g+d*f*h,this._w=l*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(fd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(fd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ol.copy(this).projectOnVector(e),this.sub(Ol)}reflect(e){return this.sub(Ol.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new F,fd=new vn,St=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=s[0],m=s[3],p=s[6],M=s[1],S=s[4],y=s[7],R=s[2],E=s[5],I=s[8];return r[0]=o*x+a*M+c*R,r[3]=o*m+a*S+c*E,r[6]=o*p+a*y+c*I,r[1]=l*x+u*M+h*R,r[4]=l*m+u*S+h*E,r[7]=l*p+u*y+h*I,r[2]=d*x+f*M+g*R,r[5]=d*m+f*S+g*E,r[8]=d*p+f*y+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,d=a*c-u*r,f=l*r-o*c,g=t*h+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*c)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Bl.makeScale(e,t)),this}rotate(e){return this.premultiply(Bl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Bl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new St;function kh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ff(){let i=Yr("canvas");return i.style.display="block",i}var pd={};function Zr(i){i in pd||(pd[i]=!0,console.warn(i))}function Uf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var md=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gd=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function eg(){let i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xt&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xt&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Lo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Zr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:e,whitePoint:n,transfer:Xt,toXYZ:md,fromXYZ:gd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}var Pt=eg();function ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Pr,ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pr===void 0&&(Pr=Yr("canvas")),Pr.width=e.width,Pr.height=e.height;let s=Pr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ps(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ps(t[n]/255)*255):t[n]=ps(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tg=0,Kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Li(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(zl(s[o].image)):r.push(zl(s[o]))}else r=zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ng=0,kl=new F,bn=class i extends qi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=tn,o=gi,a=zn,c=Bn,l=i.DEFAULT_ANISOTROPY,u=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Li(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xi:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Xr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xi:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Xr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};bn.DEFAULT_IMAGE=null;bn.DEFAULT_MAPPING=Ah;bn.DEFAULT_ANISOTROPY=1;var vt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,y=(f+1)/2,R=(p+1)/2,E=(u+d)/4,I=(h+x)/4,U=(g+m)/4;return S>y&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=I/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=U/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=I/r,s=U/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(h-x)/M,this.z=(d-u)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends qi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t);let s={width:e,height:t,depth:n.depth},r=new bn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Kr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends sc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends bn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(e.matrixWorld),this.expandByPoint(Ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ca.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(e.matrixWorld),this.union(Ca)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ri),Ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Pa.subVectors(this.max,So),Ir.subVectors(e.a,So),Dr.subVectors(e.b,So),Lr.subVectors(e.c,So),Rs.subVectors(Dr,Ir),Cs.subVectors(Lr,Dr),Ys.subVectors(Ir,Lr);let t=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-Ys.z,Ys.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,Ys.z,0,-Ys.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-Ys.y,Ys.x,0];return!Hl(t,Ir,Dr,Lr,Pa)||(t=[1,0,0,0,1,0,0,0,1],!Hl(t,Ir,Dr,Lr,Pa))?!1:(Ia.crossVectors(Rs,Cs),t=[Ia.x,Ia.y,Ia.z],Hl(t,Ir,Dr,Lr,Pa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new F,new F,new F,new F,new F,new F,new F,new F],Ri=new F,Ca=new Dn,Ir=new F,Dr=new F,Lr=new F,Rs=new F,Cs=new F,Ys=new F,So=new F,Pa=new F,Ia=new F,Zs=new F;function Hl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zs.fromArray(i,r);let a=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),c=e.dot(Zs),l=t.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var ig=new Dn,wo=new F,Vl=new F,si=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ig.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(Vl)),this.expandByPoint(wo.copy(e.center).sub(Vl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ls=new F,Gl=new F,Da=new F,Ps=new F,Wl=new F,La=new F,Xl=new F,mi=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gl.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Ps.copy(this.origin).sub(Gl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Da),a=Ps.dot(this.direction),c=-Ps.dot(Da),l=Ps.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*c-a,d=o*a-c,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*c)+l}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=g?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gl).addScaledVector(Da,d),f}intersectSphere(e,t){ls.subVectors(e.center,this.origin);let n=ls.dot(this.direction),s=ls.dot(ls)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,s=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,s=(e.min.x-d.x)*l),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,c=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,c=(e.min.z-d.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,n,s,r){Wl.subVectors(t,e),La.subVectors(n,e),Xl.crossVectors(Wl,La);let o=this.direction.dot(Xl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ps.subVectors(this.origin,e);let c=a*this.direction.dot(La.crossVectors(Ps,La));if(c<0)return null;let l=a*this.direction.dot(Wl.cross(Ps));if(l<0||c+l>o)return null;let u=-a*Ps.dot(Xl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ut=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m)}set(e,t,n,s,r,o,a,c,l,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Nr.setFromMatrixColumn(e,0).length(),r=1/Nr.setFromMatrixColumn(e,1).length(),o=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,f=c*h,g=l*u,x=l*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=c*u,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*h,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sg,e,rg)}lookAt(e,t,n){let s=this.elements;return di.subVectors(e,t),di.lengthSq()===0&&(di.z=1),di.normalize(),Is.crossVectors(n,di),Is.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Is.crossVectors(n,di)),Is.normalize(),Na.crossVectors(di,Is),s[0]=Is.x,s[4]=Na.x,s[8]=di.x,s[1]=Is.y,s[5]=Na.y,s[9]=di.y,s[2]=Is.z,s[6]=Na.z,s[10]=di.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],M=n[3],S=n[7],y=n[11],R=n[15],E=s[0],I=s[4],U=s[8],b=s[12],v=s[1],D=s[5],L=s[9],O=s[13],X=s[2],$=s[6],k=s[10],le=s[14],B=s[3],Se=s[7],Ee=s[11],Ae=s[15];return r[0]=o*E+a*v+c*X+l*B,r[4]=o*I+a*D+c*$+l*Se,r[8]=o*U+a*L+c*k+l*Ee,r[12]=o*b+a*O+c*le+l*Ae,r[1]=u*E+h*v+d*X+f*B,r[5]=u*I+h*D+d*$+f*Se,r[9]=u*U+h*L+d*k+f*Ee,r[13]=u*b+h*O+d*le+f*Ae,r[2]=g*E+x*v+m*X+p*B,r[6]=g*I+x*D+m*$+p*Se,r[10]=g*U+x*L+m*k+p*Ee,r[14]=g*b+x*O+m*le+p*Ae,r[3]=M*E+S*v+y*X+R*B,r[7]=M*I+S*D+y*$+R*Se,r[11]=M*U+S*L+y*k+R*Ee,r[15]=M*b+S*O+y*le+R*Ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*c*h-s*l*h-r*a*d+n*l*d+s*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-s*o*f+s*l*u-r*c*u)+m*(+t*l*h-t*a*f-r*o*h+n*o*f+r*a*u-n*l*u)+p*(-s*a*u-t*c*h+t*a*d+s*o*h-n*o*d+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],M=h*m*l-x*d*l+x*c*f-a*m*f-h*c*p+a*d*p,S=g*d*l-u*m*l-g*c*f+o*m*f+u*c*p-o*d*p,y=u*x*l-g*h*l+g*a*f-o*x*f-u*a*p+o*h*p,R=g*h*c-u*x*c-g*a*d+o*x*d+u*a*m-o*h*m,E=t*M+n*S+s*y+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=M*I,e[1]=(x*d*r-h*m*r-x*s*f+n*m*f+h*s*p-n*d*p)*I,e[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*I,e[3]=(h*c*r-a*d*r-h*s*l+n*d*l+a*s*f-n*c*f)*I,e[4]=S*I,e[5]=(u*m*r-g*d*r+g*s*f-t*m*f-u*s*p+t*d*p)*I,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*p-t*c*p)*I,e[7]=(o*d*r-u*c*r+u*s*l-t*d*l-o*s*f+t*c*f)*I,e[8]=y*I,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*I,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*p+t*a*p)*I,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*f-t*a*f)*I,e[12]=R*I,e[13]=(u*x*s-g*h*s+g*n*d-t*x*d-u*n*m+t*h*m)*I,e[14]=(g*a*s-o*x*s-g*n*c+t*x*c+o*n*m-t*a*m)*I,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*d+t*a*d)*I,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,d=r*l,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,M=c*l,S=c*u,y=c*h,R=n.x,E=n.y,I=n.z;return s[0]=(1-(x+p))*R,s[1]=(f+y)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(f-y)*E,s[5]=(1-(d+p))*E,s[6]=(m+M)*E,s[7]=0,s[8]=(g+S)*I,s[9]=(m-M)*I,s[10]=(1-(d+x))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Nr.set(s[0],s[1],s[2]).length(),o=Nr.set(s[4],s[5],s[6]).length(),a=Nr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Ci.copy(this);let l=1/r,u=1/o,h=1/a;return Ci.elements[0]*=l,Ci.elements[1]*=l,Ci.elements[2]*=l,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=h,Ci.elements[9]*=h,Ci.elements[10]*=h,t.setFromRotationMatrix(Ci),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Di,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===Di)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===No)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Di,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===Di)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===No)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Nr=new F,Ci=new ut,sg=new F(0,0,0),rg=new F(1,1,1),Is=new F,Na=new F,di=new F,xd=new ut,vd=new vn,Fi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vd.setFromEuler(this),this.setFromQuaternion(vd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},og=0,yd=new F,Fr=new vn,hs=new ut,Fa=new F,To=new F,ag=new F,cg=new vn,_d=new F(1,0,0),Md=new F(0,1,0),bd=new F(0,0,1),Sd={type:"added"},lg={type:"removed"},Ur={type:"childadded",child:null},ql={type:"childremoved",child:null},nn=class i extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Fi,n=new vn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ut},normalMatrix:{value:new St}}),this.matrix=new ut,this.matrixWorld=new ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(_d,e)}rotateY(e){return this.rotateOnAxis(Md,e)}rotateZ(e){return this.rotateOnAxis(bd,e)}translateOnAxis(e,t){return yd.copy(e).applyQuaternion(this.quaternion),this.position.add(yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_d,e)}translateY(e){return this.translateOnAxis(Md,e)}translateZ(e){return this.translateOnAxis(bd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hs.lookAt(To,Fa,this.up):hs.lookAt(Fa,To,this.up),this.quaternion.setFromRotationMatrix(hs),s&&(hs.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(hs),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sd),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lg),ql.child=e,this.dispatchEvent(ql),ql.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hs.multiply(e.parent.matrixWorld)),e.applyMatrix4(hs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sd),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};nn.DEFAULT_UP=new F(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Pi=new F,us=new F,Yl=new F,ds=new F,Or=new F,Br=new F,wd=new F,Zl=new F,Kl=new F,jl=new F,Jl=new vt,$l=new vt,Ql=new vt,Ns=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pi.subVectors(e,t),s.cross(Pi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pi.subVectors(s,t),us.subVectors(n,t),Yl.subVectors(e,t);let o=Pi.dot(Pi),a=Pi.dot(us),c=Pi.dot(Yl),l=us.dot(us),u=us.dot(Yl),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(l*c-a*u)*d,g=(o*u-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ds.x),c.addScaledVector(o,ds.y),c.addScaledVector(a,ds.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jl.setScalar(0),$l.setScalar(0),Ql.setScalar(0),Jl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,n),Ql.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jl,r.x),o.addScaledVector($l,r.y),o.addScaledVector(Ql,r.z),o}static isFrontFacing(e,t,n,s){return Pi.subVectors(n,t),us.subVectors(e,t),Pi.cross(us).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),us.subVectors(this.a,this.b),Pi.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,n),Br.subVectors(r,n),Zl.subVectors(e,n);let c=Or.dot(Zl),l=Br.dot(Zl);if(c<=0&&l<=0)return t.copy(n);Kl.subVectors(e,s);let u=Or.dot(Kl),h=Br.dot(Kl);if(u>=0&&h<=u)return t.copy(s);let d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Or,o);jl.subVectors(e,r);let f=Or.dot(jl),g=Br.dot(jl);if(g>=0&&f<=g)return t.copy(r);let x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Br,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return wd.subVectors(r,s),a=(h-u)/(h-u+(f-g)),t.copy(s).addScaledVector(wd,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Or,o).addScaledVector(Br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ds={h:0,s:0,l:0},Ua={h:0,s:0,l:0};function eh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=on){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=zh(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=eh(o,r,e+1/3),this.g=eh(o,r,e),this.b=eh(o,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=on){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=on){let n=Of[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=on){return Pt.workingToColorSpace(Gn.copy(this),e),Math.round(Et(Gn.r*255,0,255))*65536+Math.round(Et(Gn.g*255,0,255))*256+Math.round(Et(Gn.b*255,0,255))}getHexString(e=on){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Gn.copy(this),t);let n=Gn.r,s=Gn.g,r=Gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Gn.copy(this),t),e.r=Gn.r,e.g=Gn.g,e.b=Gn.b,e}getStyle(e=on){Pt.workingToColorSpace(Gn.copy(this),e);let t=Gn.r,n=Gn.g,s=Gn.b;return e!==on?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ds),this.setHSL(Ds.h+e,Ds.s+t,Ds.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ds),e.getHSL(Ua);let n=Do(Ds.h,Ua.h,t),s=Do(Ds.s,Ua.s,t),r=Do(Ds.l,Ua.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new et;et.NAMES=Of;var hg=0,ri=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=pi,this.side=Xn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ec,this.blendDst=tc,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=$s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Xn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ec&&(n.blendSrc=this.blendSrc),this.blendDst!==tc&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==$s&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jn=class extends ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var xn=new F,Oa=new tt,ug=0,Mt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ug++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=nc,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oa.fromBufferAttribute(this,t),Oa.applyMatrix3(e),this.setXY(t,Oa.x,Oa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix3(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ii(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ii(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ii(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ii(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==nc&&(e.usage=this.usage),e}};var Uo=class extends Mt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Oo=class extends Mt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var It=class extends Mt{constructor(e,t,n){super(new Float32Array(e),t,n)}},dg=0,yi=new ut,th=new nn,zr=new F,fi=new Dn,Eo=new Dn,Pn=new F,Dt=class i extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kh(e)?Oo:Uo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return th.lookAt(e),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zr).negate(),this.translate(zr.x,zr.y,zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new It(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Eo.setFromBufferAttribute(a),this.morphTargetsRelative?(Pn.addVectors(fi.min,Eo.min),fi.expandByPoint(Pn),Pn.addVectors(fi.max,Eo.max),fi.expandByPoint(Pn)):(fi.expandByPoint(Eo.min),fi.expandByPoint(Eo.max))}fi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Pn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Pn.fromBufferAttribute(a,l),c&&(zr.fromBufferAttribute(e,l),Pn.add(zr)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let U=0;U<n.count;U++)a[U]=new F,c[U]=new F;let l=new F,u=new F,h=new F,d=new tt,f=new tt,g=new tt,x=new F,m=new F;function p(U,b,v){l.fromBufferAttribute(n,U),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,v),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,v),u.sub(l),h.sub(l),f.sub(d),g.sub(d);let D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(D),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),a[U].add(x),a[b].add(x),a[v].add(x),c[U].add(m),c[b].add(m),c[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,b=M.length;U<b;++U){let v=M[U],D=v.start,L=v.count;for(let O=D,X=D+L;O<X;O+=3)p(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let S=new F,y=new F,R=new F,E=new F;function I(U){R.fromBufferAttribute(s,U),E.copy(R);let b=a[U];S.copy(b),S.sub(R.multiplyScalar(R.dot(b))).normalize(),y.crossVectors(E,b);let D=y.dot(c[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,D)}for(let U=0,b=M.length;U<b;++U){let v=M[U],D=v.start,L=v.count;for(let O=D,X=D+L;O<X;O+=3)I(e.getX(O+0)),I(e.getX(O+1)),I(e.getX(O+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Mt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,c=new F,l=new F,u=new F,h=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pn.fromBufferAttribute(e,t),Pn.normalize(),e.setXYZ(t,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,d=new l.constructor(c.length*u),f=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[f++]}return new Mt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let d=l[u],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){let f=l[h];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Td=new ut,Ks=new mi,Ba=new si,Ed=new F,za=new F,ka=new F,Ha=new F,nh=new F,Va=new F,Ad=new F,Ga=new F,Nt=class extends nn{constructor(e=new Dt,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Va.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(nh.fromBufferAttribute(h,e),o?Va.addScaledVector(nh,u):Va.addScaledVector(nh.sub(t),u))}t.add(Va)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!(Ba.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere(Ba,Ed)===null||Ks.origin.distanceToSquared(Ed)>(e.far-e.near)**2))&&(Td.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(Td),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,R=S;y<R;y+=3){let E=a.getX(y),I=a.getX(y+1),U=a.getX(y+2);s=Wa(this,p,e,n,l,u,h,E,I,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=Wa(this,o,e,n,l,u,h,M,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],M=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=M,R=S;y<R;y+=3){let E=y,I=y+1,U=y+2;s=Wa(this,p,e,n,l,u,h,E,I,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let M=m,S=m+1,y=m+2;s=Wa(this,o,e,n,l,u,h,M,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function fg(i,e,t,n,s,r,o,a){let c;if(e.side===Jn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Xn,a),c===null)return null;Ga.copy(a),Ga.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ga);return l<t.near||l>t.far?null:{distance:l,point:Ga.clone(),object:i}}function Wa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,za),i.getVertexPosition(c,ka),i.getVertexPosition(l,Ha);let u=fg(i,e,t,n,za,ka,Ha,Ad);if(u){let h=new F;Ns.getBarycoord(Ad,za,ka,Ha,h),s&&(u.uv=Ns.getInterpolatedAttribute(s,a,c,l,h,new tt)),r&&(u.uv1=Ns.getInterpolatedAttribute(r,a,c,l,h,new tt)),o&&(u.normal=Ns.getInterpolatedAttribute(o,a,c,l,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new F,materialIndex:0};Ns.getNormal(za,ka,Ha,d.normal),u.face=d,u.barycoord=h}return u}var Jr=class i extends Dt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new It(l,3)),this.setAttribute("normal",new It(u,3)),this.setAttribute("uv",new It(h,2));function g(x,m,p,M,S,y,R,E,I,U,b){let v=y/I,D=R/U,L=y/2,O=R/2,X=E/2,$=I+1,k=U+1,le=0,B=0,Se=new F;for(let Ee=0;Ee<k;Ee++){let Ae=Ee*D-O;for(let Ue=0;Ue<$;Ue++){let ke=Ue*v-L;Se[x]=ke*M,Se[m]=Ae*S,Se[p]=X,l.push(Se.x,Se.y,Se.z),Se[x]=0,Se[m]=0,Se[p]=E>0?1:-1,u.push(Se.x,Se.y,Se.z),h.push(Ue/I),h.push(1-Ee/U),le+=1}}for(let Ee=0;Ee<U;Ee++)for(let Ae=0;Ae<I;Ae++){let Ue=d+Ae+$*Ee,ke=d+Ae+$*(Ee+1),Xe=d+(Ae+1)+$*(Ee+1),Le=d+(Ae+1)+$*Ee;c.push(Ue,ke,Le),c.push(ke,Xe,Le),B+=6}a.addGroup(f,B,b),f+=B,d+=le}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qn(i){let e={};for(let t=0;t<i.length;t++){let n=fr(i[t]);for(let s in n)e[s]=n[s]}return e}function pg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var Bf={clone:fr,merge:qn},mg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mg,this.fragmentShader=gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fr(e.uniforms),this.uniformsGroups=pg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},nr=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ut,this.projectionMatrix=new ut,this.projectionMatrixInverse=new ut,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ls=new F,Rd=new tt,Cd=new tt,In=class extends nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z),Ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ls.x,Ls.y).multiplyScalar(-e/Ls.z)}getViewSize(e,t){return this.getViewBounds(e,Rd,Cd),t.subVectors(Cd,Rd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Io*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},kr=-90,Hr=1,oc=class extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(kr,Hr,e,t);s.layers=this.layers,this.add(s);let r=new In(kr,Hr,e,t);r.layers=this.layers,this.add(r);let o=new In(kr,Hr,e,t);o.layers=this.layers,this.add(o);let a=new In(kr,Hr,e,t);a.layers=this.layers,this.add(a);let c=new In(kr,Hr,e,t);c.layers=this.layers,this.add(c);let l=new In(kr,Hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===No)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Bo=class extends bn{constructor(e=[],t=hr,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ac=class extends ii{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Bo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jr(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:Ms});r.uniforms.tEquirect.value=t;let o=new Nt(s,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=tn),new oc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},dn=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xg={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var ir=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=nc,this.updateRanges=[],this.version=0,this.uuid=Li()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Li()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Kn=new F,eo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyMatrix4(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.applyNormalMatrix(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kn.fromBufferAttribute(this,t),Kn.transformDirection(e),this.setXYZ(t,Kn.x,Kn.y,Kn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ii(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ii(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ii(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ii(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ii(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),n=Wt(n,this.array),s=Wt(s,this.array),r=Wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Mt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Pd=new F,Id=new vt,Dd=new vt,vg=new F,Ld=new ut,Xa=new F,ih=new si,Nd=new ut,sh=new mi,zo=class extends Nt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=hh,this.bindMatrix=new ut,this.bindMatrixInverse=new ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingBox.expandByPoint(Xa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Xa),this.boundingSphere.expandByPoint(Xa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ih.copy(this.boundingSphere),ih.applyMatrix4(s),e.ray.intersectsSphere(ih)!==!1&&(Nd.copy(s).invert(),sh.copy(e.ray).applyMatrix4(Nd),!(this.boundingBox!==null&&sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===hh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Sf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Id.fromBufferAttribute(s.attributes.skinIndex,e),Dd.fromBufferAttribute(s.attributes.skinWeight,e),Pd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Dd.getComponent(r);if(o!==0){let a=Id.getComponent(r);Ld.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(vg.copy(Pd).applyMatrix4(Ld),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},to=class extends nn{constructor(){super(),this.isBone=!0,this.type="Bone"}},oi=class extends bn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=fn,u=fn,h,d){super(null,o,a,c,l,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Fd=new ut,yg=new ut,ko=class i{constructor(e=[],t=[]){this.uuid=Li(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ut)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new ut;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:yg;Fd.multiplyMatrices(a,t[r]),Fd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new oi(t,e,e,zn,li);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new to),this.bones.push(o),this.boneInverses.push(new ut().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},Ui=class extends Mt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Vr=new ut,Ud=new ut,qa=[],Od=new Dn,_g=new ut,Ao=new Nt,Ro=new si,ms=class extends Nt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_g)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Od.copy(e.boundingBox).applyMatrix4(Vr),this.boundingBox.union(Od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Vr),Ro.copy(e.boundingSphere).applyMatrix4(Vr),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ao.geometry=this.geometry,Ao.material=this.material,Ao.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vr),Ud.multiplyMatrices(n,Vr),Ao.matrixWorld=Ud,Ao.raycast(e,qa);for(let o=0,a=qa.length;o<a;o++){let c=qa[o];c.instanceId=r,c.object=this,t.push(c)}qa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new oi(new Float32Array(s*this.count),s,this.count,ho,li));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rh=new F,Mg=new F,bg=new St,Wn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=rh.subVectors(n,t).cross(Mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(rh),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||bg.getNormalMatrix(e),s=this.coplanarPoint(rh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},js=new si,Sg=new tt(.5,.5),Ya=new F,no=class{constructor(e=new Wn,t=new Wn,n=new Wn,s=new Wn,r=new Wn,o=new Wn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Di,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],d=r[6],f=r[7],g=r[8],x=r[9],m=r[10],p=r[11],M=r[12],S=r[13],y=r[14],R=r[15];if(s[0].setComponents(l-o,f-u,p-g,R-M).normalize(),s[1].setComponents(l+o,f+u,p+g,R+M).normalize(),s[2].setComponents(l+a,f+h,p+x,R+S).normalize(),s[3].setComponents(l-a,f-h,p-x,R-S).normalize(),n)s[4].setComponents(c,d,m,y).normalize(),s[5].setComponents(l-c,f-d,p-m,R-y).normalize();else if(s[4].setComponents(l-c,f-d,p-m,R-y).normalize(),t===Di)s[5].setComponents(l+c,f+d,p+m,R+y).normalize();else if(t===No)s[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=Sg.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ya.x=s.normal.x>0?e.max.x:e.min.x,Ya.y=s.normal.y>0?e.max.y:e.min.y,Ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var io=class extends ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},cc=new F,lc=new F,Bd=new ut,Co=new mi,Za=new si,oh=new F,zd=new F,sr=class extends nn{constructor(e=new Dt,t=new io){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)cc.fromBufferAttribute(t,s-1),lc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=cc.distanceTo(lc);e.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(s),Za.radius+=r,e.ray.intersectsSphere(Za)===!1)return;Bd.copy(s).invert(),Co.copy(e.ray).applyMatrix4(Bd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=u.getX(x),M=u.getX(x+1),S=Ka(this,e,Co,c,p,M,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(f),p=Ka(this,e,Co,c,x,m,g-1);p&&t.push(p)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,m=g-1;x<m;x+=l){let p=Ka(this,e,Co,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ka(this,e,Co,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ka(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(cc.fromBufferAttribute(a,s),lc.fromBufferAttribute(a,r),t.distanceSqToSegment(cc,lc,oh,zd)>n)return;oh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(oh);if(!(l<e.near||l>e.far))return{distance:l,point:zd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var kd=new F,Hd=new F,Ho=class extends sr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)kd.fromBufferAttribute(t,s),Hd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kd.distanceTo(Hd);e.setAttribute("lineDistance",new It(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Vo=class extends sr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Fs=class extends ri{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vd=new ut,mh=new mi,ja=new si,Ja=new F,Oi=class extends nn{constructor(e=new Dt,t=new Fs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,e.ray.intersectsSphere(ja)===!1)return;Vd.copy(s).invert(),mh.copy(e.ray).applyMatrix4(Vd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=l.getX(g);Ja.fromBufferAttribute(h,m),Gd(Ja,m,c,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Ja.fromBufferAttribute(h,g),Gd(Ja,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gd(i,e,t,n,s,r,o){let a=mh.distanceSqToPoint(i);if(a<t){let c=new F;mh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Us=class extends bn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rr=class extends bn{constructor(e,t,n=Qi,s,r,o,a=fn,c=fn,l,u=qr,h=1){if(u!==qr&&u!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Go=class extends bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wo=class i extends Dt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;M(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new It(h,3)),this.setAttribute("normal",new It(d,3)),this.setAttribute("uv",new It(f,2));function M(){let y=new F,R=new F,E=0,I=(t-e)/n;for(let U=0;U<=r;U++){let b=[],v=U/r,D=v*(t-e)+e;for(let L=0;L<=s;L++){let O=L/s,X=O*c+a,$=Math.sin(X),k=Math.cos(X);R.x=D*$,R.y=-v*n+m,R.z=D*k,h.push(R.x,R.y,R.z),y.set($,I,k).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-v),b.push(g++)}x.push(b)}for(let U=0;U<s;U++)for(let b=0;b<r;b++){let v=x[b][U],D=x[b+1][U],L=x[b+1][U+1],O=x[b][U+1];(e>0||b!==0)&&(u.push(v,D,O),E+=3),(t>0||b!==r-1)&&(u.push(D,L,O),E+=3)}l.addGroup(p,E,0),p+=E}function S(y){let R=g,E=new tt,I=new F,U=0,b=y===!0?e:t,v=y===!0?1:-1;for(let L=1;L<=s;L++)h.push(0,m*v,0),d.push(0,v,0),f.push(.5,.5),g++;let D=g;for(let L=0;L<=s;L++){let X=L/s*c+a,$=Math.cos(X),k=Math.sin(X);I.x=b*k,I.y=m*v,I.z=b*$,h.push(I.x,I.y,I.z),d.push(0,v,0),E.x=$*.5+.5,E.y=k*.5*v+.5,f.push(E.x,E.y),g++}for(let L=0;L<s;L++){let O=R+L,X=D+L;y===!0?u.push(X,X+1,O):u.push(X+1,X,O),U+=3}l.addGroup(p,U,y===!0?1:2),p+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Yi=class i extends Dt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,d=t/c,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let M=p*d-o;for(let S=0;S<l;S++){let y=S*h-r;g.push(y,-M,0),x.push(0,0,1),m.push(S/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let S=M+l*p,y=M+l*(p+1),R=M+1+l*(p+1),E=M+1+l*p;f.push(S,y,E),f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Xo=class i extends Dt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new F,d=new F,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let M=[],S=p/n,y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let E=R/t;h.x=-e*Math.cos(s+E*r)*Math.sin(o+S*a),h.y=e*Math.cos(o+S*a),h.z=e*Math.sin(s+E*r)*Math.sin(o+S*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(E+y,1-S),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let S=u[p][M+1],y=u[p][M],R=u[p+1][M],E=u[p+1][M+1];(p!==0||o>0)&&f.push(S,y,E),(p!==n-1||c<Math.PI)&&f.push(y,R,E)}this.setIndex(f),this.setAttribute("position",new It(g,3)),this.setAttribute("normal",new It(x,3)),this.setAttribute("uv",new It(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ln=class extends ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ai=class extends Ln{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new tt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Et(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var hc=class extends ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $a(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Tg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Wd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function zf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=e,a=2*t-n;break;case fh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case dh:o=e,c=2*n-t;break;case fh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,S=(-1-f)*m+(1.5+f)*x+.5*g,y=f*m-f*x;for(let R=0;R!==a;++R)r[R]=p*o[u+R]+M*o[l+R]+S*o[c+R]+y*o[h+R];return r}},fc=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[l+d]*h+o[c+d]*u;return r}},pc=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Qs:t=this.InterpolantFactoryMethodDiscrete;break;case er:t=this.InterpolantFactoryMethodLinear;break;case Qa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return er;case this.InterpolantFactoryMethodSmooth:return Qa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&wg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Qa,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=er;var xs=class extends ci{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=Qs;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};qo.prototype.ValueTypeName="color";var Zi=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};Zi.prototype.ValueTypeName="number";var mc=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)vn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ki=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}};Ki.prototype.ValueTypeName="quaternion";Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ci{constructor(e,t,n){super(e,t,n)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Qs;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends ci{constructor(e,t,n,s){super(e,t,n,s)}};ji.prototype.ValueTypeName="vector";var Yo=class{constructor(e="",t=-1,n=[],s=wf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Li(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ag(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(ci.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Tg(c);c=Wd(c,1,u),l=Wd(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Zi(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],d=s[h];d||(s[h]=d=[]),d.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];zf(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let M=0;M!==d[g].morphTargets.length;++M){let S=d[g];m.push(S.time),p.push(S.morphTarget===x?1:0)}s.push(new Zi(".morphTargetInfluence["+x+"]",m,p))}c=f.length*o}else{let f=".bones["+t[h].name+"]";n(ji,f+".position",d,"pos",s),n(Ki,f+".quaternion",d,"rot",s),n(ji,f+".scale",d,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function Eg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Zi;case"vector":case"vector2":case"vector3":case"vector4":return ji;case"color":return qo;case"quaternion":return Ki;case"bool":case"boolean":return xs;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ag(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Eg(i.type);if(i.times===void 0){let t=[],n=[];zf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},gc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},kf=new gc,Ji=class{constructor(e){this.manager=e!==void 0?e:kf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ji.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs={},gh=class extends Error{constructor(e,t){super(e),this.response=t}},so=class extends Ji{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Wi.get(`file:${e}`);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(fs[e]!==void 0){fs[e].push({onLoad:t,onProgress:n,onError:s});return}fs[e]=[],fs[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=fs[e],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){M();function M(){h.read().then(({done:S,value:y})=>{if(S)p.close();else{x+=y.byteLength;let R=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let E=0,I=u.length;E<I;E++){let U=u[E];U.onProgress&&U.onProgress(R)}p.enqueue(y),M()}},S=>{p.error(S)})}}});return new Response(m)}else throw new gh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Wi.add(`file:${e}`,l);let u=fs[e];delete fs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=fs[e];if(u===void 0)throw this.manager.itemError(e),l;delete fs[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Gr=new WeakMap,xc=class extends Ji{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Wi.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let h=Gr.get(o);h===void 0&&(h=[],Gr.set(o,h)),h.push({onLoad:t,onError:s})}return o}let a=Yr("img");function c(){u(),t&&t(this);let h=Gr.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onLoad&&f.onLoad(this)}Gr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Wi.remove(`image:${e}`);let d=Gr.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(h)}Gr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wi.add(`image:${e}`,a),r.manager.itemStart(e),a.src=e,a}};var or=class extends Ji{constructor(e){super(e)}load(e,t,n,s){let r=new bn,o=new xc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},ar=class extends nn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Zo=class extends ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ah=new ut,Xd=new F,qd=new F,Ko=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new no,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xd),qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qd),t.updateMatrixWorld(),ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},xh=class extends Ko{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=tr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},jo=class extends ar{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new xh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Yd=new ut,Po=new F,ch=new F,vh=class extends Ko{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new tt(4,2),this._viewportCount=6,this._viewports=[new vt(2,1,1,1),new vt(0,1,1,1),new vt(3,1,1,1),new vt(1,1,1,1),new vt(3,0,1,1),new vt(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Po.setFromMatrixPosition(e.matrixWorld),n.position.copy(Po),ch.copy(n.position),ch.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ch),n.updateMatrixWorld(),s.makeTranslation(-Po.x,-Po.y,-Po.z),Yd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yd,n.coordinateSystem,n.reversedDepth)}},Jo=class extends ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ys=class extends nr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yh=class extends Ko{constructor(){super(new ys(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Os=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var _s=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var lh=new WeakMap,$o=class extends Ji{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Wi.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{if(lh.has(o)===!0)s&&s(lh.get(o)),r.manager.itemError(e),r.manager.itemEnd(e);else return t&&t(l),r.manager.itemEnd(e),l});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Wi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),lh.set(c,l),Wi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Wi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var vc=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vh="\\[\\]\\.:\\/",Rg=new RegExp("["+Vh+"]","g"),Gh="[^"+Vh+"]",Cg="[^"+Vh.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",Gh),Ig=/(WCOD+)?/.source.replace("WCOD",Cg),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gh),Lg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gh),Ng=new RegExp("^"+Pg+Ig+Dg+Lg+"$"),Fg=["material","materials","bones","map"],_h=class{constructor(e,t,n){let s=n||en.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},en=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(e){let t=Ng.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};en.Composite=_h;en.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};en.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};en.prototype.GetterByBindingType=[en.prototype._getValue_direct,en.prototype._getValue_array,en.prototype._getValue_arrayElement,en.prototype._getValue_toArray];en.prototype.SetterByBindingTypeAndVersioning=[[en.prototype._setValue_direct,en.prototype._setValue_direct_setNeedsUpdate,en.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[en.prototype._setValue_array,en.prototype._setValue_array_setNeedsUpdate,en.prototype._setValue_array_setMatrixWorldNeedsUpdate],[en.prototype._setValue_arrayElement,en.prototype._setValue_arrayElement_setNeedsUpdate,en.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[en.prototype._setValue_fromArray,en.prototype._setValue_fromArray_setNeedsUpdate,en.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LM=new Float32Array(1);var Zd=new ut,cr=class{constructor(e,t,n=0,s=1/0){this.ray=new mi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new jr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zd),this}intersectObject(e,t=!0,n=[]){return Mh(e,this,n,t),n.sort(Kd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Mh(e[s],this,n,t);return n.sort(Kd),n}};function Kd(i,e){return i.distance-e.distance}function Mh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Mh(r[o],e,t,!0)}}var ro=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Et(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Et(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Qo=class extends qi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Wh(i,e,t,n){let s=Ug(n);switch(t){case Dh:return i*e;case ho:return i*e/s.components*s.byteLength;case Fc:return i*e/s.components*s.byteLength;case Nh:return i*e*2/s.components*s.byteLength;case Uc:return i*e*2/s.components*s.byteLength;case Lh:return i*e*3/s.components*s.byteLength;case zn:return i*e*4/s.components*s.byteLength;case Oc:return i*e*4/s.components*s.byteLength;case na:case ia:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:case Hc:return Math.max(i,16)*Math.max(e,8)/4;case Bc:case kc:return Math.max(i,8)*Math.max(e,8)/2;case Vc:case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case sl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case rl:case ol:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cl:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hl:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ug(i){switch(i){case Bn:case Rh:return{byteLength:1,components:1};case ao:case Ch:case es:return{byteLength:2,components:1};case Lc:case Nc:return{byteLength:2,components:4};case Qi:case Dc:case li:return{byteLength:4,components:1};case Ph:case Ih:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function hp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Og(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,u),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){let g=h[d],x=h[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,h[d]=x)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){let x=h[f];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Bg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zg=`#ifdef USE_ALPHAHASH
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
#endif`,kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Wg=`#ifdef USE_AOMAP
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
#endif`,Xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qg=`#ifdef USE_BATCHING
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
#endif`,Yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jg=`#ifdef USE_IRIDESCENCE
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
#endif`,$g=`#ifdef USE_BUMPMAP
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
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,e0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,t0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,n0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,a0=`#define PI 3.141592653589793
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
} // validated`,c0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,l0=`vec3 transformedNormal = objectNormal;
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
#endif`,h0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,u0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,p0="gl_FragColor = linearToOutputTexel( gl_FragColor );",m0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,g0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,M0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,b0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,w0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,T0=`#ifdef USE_GRADIENTMAP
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
}`,E0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,R0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,C0=`uniform bool receiveShadow;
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
#endif`,P0=`#ifdef USE_ENVMAP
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
#endif`,I0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,D0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,N0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F0=`PhysicalMaterial material;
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
#endif`,U0=`struct PhysicalMaterial {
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
}`,O0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,z0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,k0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,H0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,W0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,X0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Y0=`#if defined( USE_POINTS_UV )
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
#endif`,Z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,K0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`#ifdef USE_MORPHTARGETS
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
#endif`,ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ox=`#ifdef USE_NORMALMAP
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
#endif`,ax=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,px=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,Sx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,wx=`#ifdef USE_SKINNING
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
#endif`,Tx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ex=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Rx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Px=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#ifdef USE_TRANSMISSION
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ox=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,zx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
}`,Wx=`#if DEPTH_PACKING == 3200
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
}`,Xx=`#define DISTANCE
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
}`,qx=`#define DISTANCE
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
}`,Yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Kx=`uniform float scale;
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
}`,jx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,Qx=`#define LAMBERT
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
}`,ev=`#define LAMBERT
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
}`,tv=`#define MATCAP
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
}`,nv=`#define MATCAP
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
}`,iv=`#define NORMAL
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
}`,sv=`#define NORMAL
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
}`,rv=`#define PHONG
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
}`,ov=`#define PHONG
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
}`,av=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,lv=`#define TOON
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
}`,hv=`#define TOON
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
}`,uv=`uniform float size;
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
}`,dv=`uniform vec3 diffuse;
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
}`,fv=`#include <common>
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
}`,pv=`uniform vec3 color;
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
}`,mv=`uniform float rotation;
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
}`,gv=`uniform vec3 diffuse;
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
}`,wt={alphahash_fragment:Bg,alphahash_pars_fragment:zg,alphamap_fragment:kg,alphamap_pars_fragment:Hg,alphatest_fragment:Vg,alphatest_pars_fragment:Gg,aomap_fragment:Wg,aomap_pars_fragment:Xg,batching_pars_vertex:qg,batching_vertex:Yg,begin_vertex:Zg,beginnormal_vertex:Kg,bsdfs:jg,iridescence_fragment:Jg,bumpmap_pars_fragment:$g,clipping_planes_fragment:Qg,clipping_planes_pars_fragment:e0,clipping_planes_pars_vertex:t0,clipping_planes_vertex:n0,color_fragment:i0,color_pars_fragment:s0,color_pars_vertex:r0,color_vertex:o0,common:a0,cube_uv_reflection_fragment:c0,defaultnormal_vertex:l0,displacementmap_pars_vertex:h0,displacementmap_vertex:u0,emissivemap_fragment:d0,emissivemap_pars_fragment:f0,colorspace_fragment:p0,colorspace_pars_fragment:m0,envmap_fragment:g0,envmap_common_pars_fragment:x0,envmap_pars_fragment:v0,envmap_pars_vertex:y0,envmap_physical_pars_fragment:P0,envmap_vertex:_0,fog_vertex:M0,fog_pars_vertex:b0,fog_fragment:S0,fog_pars_fragment:w0,gradientmap_pars_fragment:T0,lightmap_pars_fragment:E0,lights_lambert_fragment:A0,lights_lambert_pars_fragment:R0,lights_pars_begin:C0,lights_toon_fragment:I0,lights_toon_pars_fragment:D0,lights_phong_fragment:L0,lights_phong_pars_fragment:N0,lights_physical_fragment:F0,lights_physical_pars_fragment:U0,lights_fragment_begin:O0,lights_fragment_maps:B0,lights_fragment_end:z0,logdepthbuf_fragment:k0,logdepthbuf_pars_fragment:H0,logdepthbuf_pars_vertex:V0,logdepthbuf_vertex:G0,map_fragment:W0,map_pars_fragment:X0,map_particle_fragment:q0,map_particle_pars_fragment:Y0,metalnessmap_fragment:Z0,metalnessmap_pars_fragment:K0,morphinstance_vertex:j0,morphcolor_vertex:J0,morphnormal_vertex:$0,morphtarget_pars_vertex:Q0,morphtarget_vertex:ex,normal_fragment_begin:tx,normal_fragment_maps:nx,normal_pars_fragment:ix,normal_pars_vertex:sx,normal_vertex:rx,normalmap_pars_fragment:ox,clearcoat_normal_fragment_begin:ax,clearcoat_normal_fragment_maps:cx,clearcoat_pars_fragment:lx,iridescence_pars_fragment:hx,opaque_fragment:ux,packing:dx,premultiplied_alpha_fragment:fx,project_vertex:px,dithering_fragment:mx,dithering_pars_fragment:gx,roughnessmap_fragment:xx,roughnessmap_pars_fragment:vx,shadowmap_pars_fragment:yx,shadowmap_pars_vertex:_x,shadowmap_vertex:Mx,shadowmask_pars_fragment:bx,skinbase_vertex:Sx,skinning_pars_vertex:wx,skinning_vertex:Tx,skinnormal_vertex:Ex,specularmap_fragment:Ax,specularmap_pars_fragment:Rx,tonemapping_fragment:Cx,tonemapping_pars_fragment:Px,transmission_fragment:Ix,transmission_pars_fragment:Dx,uv_pars_fragment:Lx,uv_pars_vertex:Nx,uv_vertex:Fx,worldpos_vertex:Ux,background_vert:Ox,background_frag:Bx,backgroundCube_vert:zx,backgroundCube_frag:kx,cube_vert:Hx,cube_frag:Vx,depth_vert:Gx,depth_frag:Wx,distanceRGBA_vert:Xx,distanceRGBA_frag:qx,equirect_vert:Yx,equirect_frag:Zx,linedashed_vert:Kx,linedashed_frag:jx,meshbasic_vert:Jx,meshbasic_frag:$x,meshlambert_vert:Qx,meshlambert_frag:ev,meshmatcap_vert:tv,meshmatcap_frag:nv,meshnormal_vert:iv,meshnormal_frag:sv,meshphong_vert:rv,meshphong_frag:ov,meshphysical_vert:av,meshphysical_frag:cv,meshtoon_vert:lv,meshtoon_frag:hv,points_vert:uv,points_frag:dv,shadow_vert:fv,shadow_frag:pv,sprite_vert:mv,sprite_frag:gv},Ke={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},ts={basic:{uniforms:qn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.fog]),vertexShader:wt.meshbasic_vert,fragmentShader:wt.meshbasic_frag},lambert:{uniforms:qn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new et(0)}}]),vertexShader:wt.meshlambert_vert,fragmentShader:wt.meshlambert_frag},phong:{uniforms:qn([Ke.common,Ke.specularmap,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,Ke.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:wt.meshphong_vert,fragmentShader:wt.meshphong_frag},standard:{uniforms:qn([Ke.common,Ke.envmap,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.roughnessmap,Ke.metalnessmap,Ke.fog,Ke.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag},toon:{uniforms:qn([Ke.common,Ke.aomap,Ke.lightmap,Ke.emissivemap,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.gradientmap,Ke.fog,Ke.lights,{emissive:{value:new et(0)}}]),vertexShader:wt.meshtoon_vert,fragmentShader:wt.meshtoon_frag},matcap:{uniforms:qn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,Ke.fog,{matcap:{value:null}}]),vertexShader:wt.meshmatcap_vert,fragmentShader:wt.meshmatcap_frag},points:{uniforms:qn([Ke.points,Ke.fog]),vertexShader:wt.points_vert,fragmentShader:wt.points_frag},dashed:{uniforms:qn([Ke.common,Ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:wt.linedashed_vert,fragmentShader:wt.linedashed_frag},depth:{uniforms:qn([Ke.common,Ke.displacementmap]),vertexShader:wt.depth_vert,fragmentShader:wt.depth_frag},normal:{uniforms:qn([Ke.common,Ke.bumpmap,Ke.normalmap,Ke.displacementmap,{opacity:{value:1}}]),vertexShader:wt.meshnormal_vert,fragmentShader:wt.meshnormal_frag},sprite:{uniforms:qn([Ke.sprite,Ke.fog]),vertexShader:wt.sprite_vert,fragmentShader:wt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:wt.background_vert,fragmentShader:wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:wt.backgroundCube_vert,fragmentShader:wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:wt.cube_vert,fragmentShader:wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:wt.equirect_vert,fragmentShader:wt.equirect_frag},distanceRGBA:{uniforms:qn([Ke.common,Ke.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:wt.distanceRGBA_vert,fragmentShader:wt.distanceRGBA_frag},shadow:{uniforms:qn([Ke.lights,Ke.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:wt.shadow_vert,fragmentShader:wt.shadow_frag}};ts.physical={uniforms:qn([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:wt.meshphysical_vert,fragmentShader:wt.meshphysical_frag};var dl={r:0,b:0,g:0},pr=new Fi,xv=new ut;function vv(i,e,t,n,s,r,o){let a=new et(0),c=r===!0?0:1,l,u,h=null,d=0,f=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function x(S){let y=!1,R=g(S);R===null?p(a,c):R&&R.isColor&&(p(R,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,y){let R=g(y);R&&(R.isCubeTexture||R.mapping===ta)?(u===void 0&&(u=new Nt(new Jr(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:fr(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,I,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),pr.copy(y.backgroundRotation),pr.x*=-1,pr.y*=-1,pr.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(pr.y*=-1,pr.z*=-1),u.material.uniforms.envMap.value=R,u.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(pr)),u.material.toneMapped=Pt.getTransfer(R.colorSpace)!==Xt,(h!==R||d!==R.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=R,d=R.version,f=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Nt(new Yi(2,2),new ln({name:"BackgroundMaterial",uniforms:fr(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(R.colorSpace)!==Xt,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(h!==R||d!==R.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=R,d=R.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function p(S,y){S.getRGB(dl,Hh(i)),n.buffers.color.setClear(dl.r,dl.g,dl.b,y,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(a,c)},render:x,addToRenderList:m,dispose:M}}function yv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,D,L,O,X){let $=!1,k=h(O,L,D);r!==k&&(r=k,l(r.object)),$=f(v,O,L,X),$&&g(v,O,L,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,y(v,D,L,O),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function h(v,D,L){let O=L.wireframe===!0,X=n[v.id];X===void 0&&(X={},n[v.id]=X);let $=X[D.id];$===void 0&&($={},X[D.id]=$);let k=$[O];return k===void 0&&(k=d(c()),$[O]=k),k}function d(v){let D=[],L=[],O=[];for(let X=0;X<t;X++)D[X]=0,L[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:L,attributeDivisors:O,object:v,attributes:{},index:null}}function f(v,D,L,O){let X=r.attributes,$=D.attributes,k=0,le=L.getAttributes();for(let B in le)if(le[B].location>=0){let Ee=X[B],Ae=$[B];if(Ae===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(Ae=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(Ae=v.instanceColor)),Ee===void 0||Ee.attribute!==Ae||Ae&&Ee.data!==Ae.data)return!0;k++}return r.attributesNum!==k||r.index!==O}function g(v,D,L,O){let X={},$=D.attributes,k=0,le=L.getAttributes();for(let B in le)if(le[B].location>=0){let Ee=$[B];Ee===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(Ee=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(Ee=v.instanceColor));let Ae={};Ae.attribute=Ee,Ee&&Ee.data&&(Ae.data=Ee.data),X[B]=Ae,k++}r.attributes=X,r.attributesNum=k,r.index=O}function x(){let v=r.newAttributes;for(let D=0,L=v.length;D<L;D++)v[D]=0}function m(v){p(v,0)}function p(v,D){let L=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;L[v]=1,O[v]===0&&(i.enableVertexAttribArray(v),O[v]=1),X[v]!==D&&(i.vertexAttribDivisor(v,D),X[v]=D)}function M(){let v=r.newAttributes,D=r.enabledAttributes;for(let L=0,O=D.length;L<O;L++)D[L]!==v[L]&&(i.disableVertexAttribArray(L),D[L]=0)}function S(v,D,L,O,X,$,k){k===!0?i.vertexAttribIPointer(v,D,L,X,$):i.vertexAttribPointer(v,D,L,O,X,$)}function y(v,D,L,O){x();let X=O.attributes,$=L.getAttributes(),k=D.defaultAttributeValues;for(let le in $){let B=$[le];if(B.location>=0){let Se=X[le];if(Se===void 0&&(le==="instanceMatrix"&&v.instanceMatrix&&(Se=v.instanceMatrix),le==="instanceColor"&&v.instanceColor&&(Se=v.instanceColor)),Se!==void 0){let Ee=Se.normalized,Ae=Se.itemSize,Ue=e.get(Se);if(Ue===void 0)continue;let ke=Ue.buffer,Xe=Ue.type,Le=Ue.bytesPerElement,G=Xe===i.INT||Xe===i.UNSIGNED_INT||Se.gpuType===Dc;if(Se.isInterleavedBufferAttribute){let ie=Se.data,ve=ie.stride,Ie=Se.offset;if(ie.isInstancedInterleavedBuffer){for(let De=0;De<B.locationSize;De++)p(B.location+De,ie.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let De=0;De<B.locationSize;De++)m(B.location+De);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let De=0;De<B.locationSize;De++)S(B.location+De,Ae/B.locationSize,Xe,Ee,ve*Le,(Ie+Ae/B.locationSize*De)*Le,G)}else{if(Se.isInstancedBufferAttribute){for(let ie=0;ie<B.locationSize;ie++)p(B.location+ie,Se.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ie=0;ie<B.locationSize;ie++)m(B.location+ie);i.bindBuffer(i.ARRAY_BUFFER,ke);for(let ie=0;ie<B.locationSize;ie++)S(B.location+ie,Ae/B.locationSize,Xe,Ee,Ae*Le,Ae/B.locationSize*ie*Le,G)}}else if(k!==void 0){let Ee=k[le];if(Ee!==void 0)switch(Ee.length){case 2:i.vertexAttrib2fv(B.location,Ee);break;case 3:i.vertexAttrib3fv(B.location,Ee);break;case 4:i.vertexAttrib4fv(B.location,Ee);break;default:i.vertexAttrib1fv(B.location,Ee)}}}}M()}function R(){U();for(let v in n){let D=n[v];for(let L in D){let O=D[L];for(let X in O)u(O[X].object),delete O[X];delete D[L]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let D=n[v.id];for(let L in D){let O=D[L];for(let X in O)u(O[X].object),delete O[X];delete D[L]}delete n[v.id]}function I(v){for(let D in n){let L=n[D];if(L[v.id]===void 0)continue;let O=L[v.id];for(let X in O)u(O[X].object),delete O[X];delete L[v.id]}}function U(){b(),o=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function _v(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];t.update(f,n,1)}function c(l,u,h,d){if(h===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*d[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Mv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(I){return!(I!==zn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let U=I===es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Bn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==li&&!U)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function bv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Wn,a=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||s;return s=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let M=r?0:n,S=M*4,y=p.clippingState||null;c.value=y,y=u(g,d,S,f);for(let R=0;R!==S;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=f+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,y=f;S!==x;++S,y+=4)o.copy(h[S]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Sv(i){let e=new WeakMap;function t(o,a){return a===Cc?o.mapping=hr:a===Pc&&(o.mapping=ur),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Cc||a===Pc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ac(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var po=4,Hf=[.125,.215,.35,.446,.526,.582],xr=20,Xh=new ys,Vf=new et,qh=null,Yh=0,Zh=0,Kh=!1,gr=(1+Math.sqrt(5))/2,fo=1/gr,Gf=[new F(-gr,fo,0),new F(gr,fo,0),new F(-fo,0,gr),new F(fo,0,gr),new F(0,gr,-fo),new F(0,gr,fo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],wv=new F,ml=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=wv}=r;qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Zh=this._renderer.getActiveMipmapLevel(),Kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qh,Yh,Zh),this._renderer.xr.enabled=Kh,e.scissorTest=!1,fl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qh=this._renderer.getRenderTarget(),Yh=this._renderer.getActiveCubeFace(),Zh=this._renderer.getActiveMipmapLevel(),Kh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:tn,minFilter:tn,generateMipmaps:!1,type:es,format:zn,colorSpace:On,depthBuffer:!1},s=Wf(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wf(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tv(r)),this._blurMaterial=Ev(r,e,t)}return s}_compileMaterial(e){let t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,Xh)}_sceneToCubeUV(e,t,n,s,r){let c=new In(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Vf),h.toneMapping=bs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(s),h.clearDepth(),h.setRenderTarget(null));let x=new jn({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),m=new Nt(new Jr,x),p=!1,M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,p=!0):(x.color.copy(Vf),p=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[S],r.y,r.z)):y===1?(c.up.set(0,0,l[S]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[S],r.z)):(c.up.set(0,l[S],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[S]));let R=this._cubeSize;fl(s,y*R,S>2?R:0,R,R),h.setRenderTarget(s),p&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===hr||e.mapping===ur;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xf());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;fl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Xh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gf[(s-r-1)%Gf.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Nt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*xr-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):xr;m>xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xr}`);let p=[],M=0;for(let I=0;I<xr;++I){let U=I/x,b=Math.exp(-U*U/2);p.push(b),I===0?M+=b:I<m&&(M+=2*b)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let y=this._sizeLods[s],R=3*y*(s>S-po?s-S+po:0),E=4*(this._cubeSize-y);fl(t,R,E,3*y,2*y),c.setRenderTarget(t),c.render(h,Xh)}};function Tv(i){let e=[],t=[],n=[],s=i,r=i-po+1+Hf.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-po?c=Hf[o-i+po-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,M=new Float32Array(x*g*f),S=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let E=0;E<f;E++){let I=E%3*2/3-1,U=E>2?0:-1,b=[I,U,0,I+2/3,U,0,I+2/3,U+1,0,I,U,0,I+2/3,U+1,0,I,U+1,0];M.set(b,x*g*E),S.set(d,m*g*E);let v=[E,E,E,E,E,E];y.set(v,p*g*E)}let R=new Dt;R.setAttribute("position",new Mt(M,x)),R.setAttribute("uv",new Mt(S,m)),R.setAttribute("faceIndex",new Mt(y,p)),e.push(R),s>po&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Wf(i,e,t){let n=new ii(i,e,t);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function fl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Ev(i,e,t){let n=new Float32Array(xr),s=new F(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:xr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function Xf(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ou(),fragmentShader:`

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
		`,blending:Ms,depthTest:!1,depthWrite:!1})}function qf(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ou(),fragmentShader:`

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
	`}function Av(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Cc||c===Pc,u=c===hr||c===ur;if(l||u){let h=e.get(a),d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ml(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let f=a.image;return l&&f&&f.height>0||u&&f&&s(f)?(t===null&&(t=new ml(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Rv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Cv(i,e,t,n){let s={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function c(h){let d=h.attributes;for(let f in d)e.update(d[f],i.ARRAY_BUFFER)}function l(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let M=f.array;x=f.version;for(let S=0,y=M.length;S<y;S+=3){let R=M[S+0],E=M[S+1],I=M[S+2];d.push(R,E,E,I,I,R)}}else if(g!==void 0){let M=g.array;x=g.version;for(let S=0,y=M.length/3-1;S<y;S+=3){let R=S+0,E=S+1,I=S+2;d.push(R,E,E,I,I,R)}}else return;let m=new(kh(d)?Oo:Uo)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Pv(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,n,1)}function h(d,f,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*x[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Iv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Dv(i,e,t){let n=new WeakMap,s=new vt;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==h){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let y=a.attributes.position.count*S,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*R*4*h),I=new Fo(E,y,R,h);I.type=li,I.needsUpdate=!0;let U=S*4;for(let v=0;v<h;v++){let D=m[v],L=p[v],O=M[v],X=y*R*4*v;for(let $=0;$<D.count;$++){let k=$*U;f===!0&&(s.fromBufferAttribute(D,$),E[X+k+0]=s.x,E[X+k+1]=s.y,E[X+k+2]=s.z,E[X+k+3]=0),g===!0&&(s.fromBufferAttribute(L,$),E[X+k+4]=s.x,E[X+k+5]=s.y,E[X+k+6]=s.z,E[X+k+7]=0),x===!0&&(s.fromBufferAttribute(O,$),E[X+k+8]=s.x,E[X+k+9]=s.y,E[X+k+10]=s.z,E[X+k+11]=O.itemSize===4?s.w:1)}}d={count:h,texture:I,size:new tt(y,R)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Lv(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var up=new bn,Yf=new rr(1,1),dp=new Fo,fp=new rc,pp=new Bo,Zf=[],Kf=[],jf=new Float32Array(16),Jf=new Float32Array(9),$f=new Float32Array(4);function go(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Zf[s];if(r===void 0&&(r=new Float32Array(s),Zf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xl(i,e){let t=Kf[e];t===void 0&&(t=new Int32Array(e),Kf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Nv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2fv(this.addr,e),wn(t,e)}}function Uv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;i.uniform3fv(this.addr,e),wn(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4fv(this.addr,e),wn(t,e)}}function Bv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,n))return;$f.set(n),i.uniformMatrix2fv(this.addr,!1,$f),wn(t,n)}}function zv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,n))return;Jf.set(n),i.uniformMatrix3fv(this.addr,!1,Jf),wn(t,n)}}function kv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Sn(t,n))return;jf.set(n),i.uniformMatrix4fv(this.addr,!1,jf),wn(t,n)}}function Hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2iv(this.addr,e),wn(t,e)}}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3iv(this.addr,e),wn(t,e)}}function Wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4iv(this.addr,e),wn(t,e)}}function Xv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function qv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;i.uniform2uiv(this.addr,e),wn(t,e)}}function Yv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;i.uniform3uiv(this.addr,e),wn(t,e)}}function Zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;i.uniform4uiv(this.addr,e),wn(t,e)}}function Kv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Yf.compareFunction=Oh,r=Yf):r=up,t.setTexture2D(e||r,s)}function jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fp,s)}function Jv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pp,s)}function $v(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||dp,s)}function Qv(i){switch(i){case 5126:return Nv;case 35664:return Fv;case 35665:return Uv;case 35666:return Ov;case 35674:return Bv;case 35675:return zv;case 35676:return kv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return jv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return $v}}function ey(i,e){i.uniform1fv(this.addr,e)}function ty(i,e){let t=go(e,this.size,2);i.uniform2fv(this.addr,t)}function ny(i,e){let t=go(e,this.size,3);i.uniform3fv(this.addr,t)}function iy(i,e){let t=go(e,this.size,4);i.uniform4fv(this.addr,t)}function sy(i,e){let t=go(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ry(i,e){let t=go(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function oy(i,e){let t=go(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ay(i,e){i.uniform1iv(this.addr,e)}function cy(i,e){i.uniform2iv(this.addr,e)}function ly(i,e){i.uniform3iv(this.addr,e)}function hy(i,e){i.uniform4iv(this.addr,e)}function uy(i,e){i.uniform1uiv(this.addr,e)}function dy(i,e){i.uniform2uiv(this.addr,e)}function fy(i,e){i.uniform3uiv(this.addr,e)}function py(i,e){i.uniform4uiv(this.addr,e)}function my(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||up,r[o])}function gy(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fp,r[o])}function xy(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pp,r[o])}function vy(i,e,t){let n=this.cache,s=e.length,r=xl(t,s);Sn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||dp,r[o])}function yy(i){switch(i){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return oy;case 5124:case 35670:return ay;case 35667:case 35671:return cy;case 35668:case 35672:return ly;case 35669:case 35673:return hy;case 5125:return uy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return vy}}var Jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Qv(t.type)}},$h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=yy(t.type)}},Qh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},jh=/(\w+)(\])?(\[|\.)?/g;function Qf(i,e){i.seq.push(e),i.map[e.id]=e}function _y(i,e,t){let n=i.name,s=n.length;for(jh.lastIndex=0;;){let r=jh.exec(n),o=jh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Qf(t,l===void 0?new Jh(a,i,e):new $h(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Qh(a),Qf(t,h)),t=h}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);_y(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ep(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var My=37297,by=0;function Sy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var tp=new St;function wy(i){Pt._getMatrix(tp,Pt.workingColorSpace,i);let e=`mat3( ${tp.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case Lo:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function np(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+Sy(i.getShaderSource(e),a)}else return r}function Ty(i,e){let t=wy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ey(i,e){let t;switch(e){case xf:t="Linear";break;case vf:t="Reinhard";break;case yf:t="Cineon";break;case Rc:t="ACESFilmic";break;case Mf:t="AgX";break;case bf:t="Neutral";break;case _f:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pl=new F;function Ay(){Pt.getLuminanceCoefficients(pl);let i=pl.x.toFixed(4),e=pl.y.toFixed(4),t=pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ry(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function Cy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Py(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ca(i){return i!==""}function ip(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function eu(i){return i.replace(Iy,Ly)}var Dy=new Map;function Ly(i,e){let t=wt[e];if(t===void 0){let n=Dy.get(e);if(n!==void 0)t=wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return eu(t)}var Ny=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rp(i){return i.replace(Ny,Fy)}function Fy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function op(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Uy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===yc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function Oy(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case ta:e="ENVMAP_TYPE_CUBE_UV";break}return e}function By(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function zy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eh:e="ENVMAP_BLENDING_MULTIPLY";break;case mf:e="ENVMAP_BLENDING_MIX";break;case gf:e="ENVMAP_BLENDING_ADD";break}return e}function ky(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Hy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Uy(t),l=Oy(t),u=By(t),h=zy(t),d=ky(t),f=Ry(t),g=Cy(r),x=s.createProgram(),m,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ca).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ca).join(`
`),p.length>0&&(p+=`
`)):(m=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),p=[op(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bs?"#define TONE_MAPPING":"",t.toneMapping!==bs?wt.tonemapping_pars_fragment:"",t.toneMapping!==bs?Ey("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",wt.colorspace_pars_fragment,Ty("linearToOutputTexel",t.outputColorSpace),Ay(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ca).join(`
`)),o=eu(o),o=ip(o,t),o=sp(o,t),a=eu(a),a=ip(a,t),a=sp(a,t),o=rp(o),a=rp(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=M+m+o,y=M+p+a,R=ep(s,s.VERTEX_SHADER,S),E=ep(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(D){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(R)||"",X=s.getShaderInfoLog(E)||"",$=L.trim(),k=O.trim(),le=X.trim(),B=!0,Se=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,E);else{let Ee=np(s,R,"vertex"),Ae=np(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+$+`
`+Ee+`
`+Ae)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(k===""||le==="")&&(Se=!1);Se&&(D.diagnostics={runnable:B,programLog:$,vertexShader:{log:k,prefix:m},fragmentShader:{log:le,prefix:p}})}s.deleteShader(R),s.deleteShader(E),U=new mo(s,x),b=Py(s,x)}let U;this.getUniforms=function(){return U===void 0&&I(this),U};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,My)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=by++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=E,this}var Vy=0,tu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new nu(e),t.set(e,n)),n}},nu=class{constructor(e){this.id=Vy++,this.code=e,this.usedTimes=0}};function Gy(i,e,t,n,s,r,o){let a=new jr,c=new tu,l=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,v,D,L,O){let X=L.fog,$=O.geometry,k=b.isMeshStandardMaterial?L.environment:null,le=(b.isMeshStandardMaterial?t:e).get(b.envMap||k),B=le&&le.mapping===ta?le.image.height:null,Se=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ae=Ee!==void 0?Ee.length:0,Ue=0;$.morphAttributes.position!==void 0&&(Ue=1),$.morphAttributes.normal!==void 0&&(Ue=2),$.morphAttributes.color!==void 0&&(Ue=3);let ke,Xe,Le,G;if(Se){let je=ts[Se];ke=je.vertexShader,Xe=je.fragmentShader}else ke=b.vertexShader,Xe=b.fragmentShader,c.update(b),Le=c.getVertexShaderID(b),G=c.getFragmentShaderID(b);let ie=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),Ie=O.isInstancedMesh===!0,De=O.isBatchedMesh===!0,z=!!b.map,he=!!b.matcap,T=!!le,xe=!!b.aoMap,we=!!b.lightMap,K=!!b.bumpMap,q=!!b.normalMap,be=!!b.displacementMap,se=!!b.emissiveMap,Oe=!!b.metalnessMap,Pe=!!b.roughnessMap,We=b.anisotropy>0,C=b.clearcoat>0,_=b.dispersion>0,V=b.iridescence>0,N=b.sheen>0,J=b.transmission>0,H=We&&!!b.anisotropyMap,ue=C&&!!b.clearcoatMap,ne=C&&!!b.clearcoatNormalMap,ge=C&&!!b.clearcoatRoughnessMap,me=V&&!!b.iridescenceMap,de=V&&!!b.iridescenceThicknessMap,ce=N&&!!b.sheenColorMap,_e=N&&!!b.sheenRoughnessMap,Ce=!!b.specularMap,pe=!!b.specularColorMap,ze=!!b.specularIntensityMap,A=J&&!!b.transmissionMap,W=J&&!!b.thicknessMap,Y=!!b.gradientMap,ye=!!b.alphaMap,ae=b.alphaTest>0,te=!!b.alphaHash,Me=!!b.extensions,Re=bs;b.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Re=i.toneMapping);let at={shaderID:Se,shaderType:b.type,shaderName:b.name,vertexShader:ke,fragmentShader:Xe,defines:b.defines,customVertexShaderID:Le,customFragmentShaderID:G,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:De,batchingColor:De&&O._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&O.instanceColor!==null,instancingMorph:Ie&&O.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:On,alphaToCoverage:!!b.alphaToCoverage,map:z,matcap:he,envMap:T,envMapMode:T&&le.mapping,envMapCubeUVHeight:B,aoMap:xe,lightMap:we,bumpMap:K,normalMap:q,displacementMap:d&&be,emissiveMap:se,normalMapObjectSpace:q&&b.normalMapType===Af,normalMapTangentSpace:q&&b.normalMapType===Uh,metalnessMap:Oe,roughnessMap:Pe,anisotropy:We,anisotropyMap:H,clearcoat:C,clearcoatMap:ue,clearcoatNormalMap:ne,clearcoatRoughnessMap:ge,dispersion:_,iridescence:V,iridescenceMap:me,iridescenceThicknessMap:de,sheen:N,sheenColorMap:ce,sheenRoughnessMap:_e,specularMap:Ce,specularColorMap:pe,specularIntensityMap:ze,transmission:J,transmissionMap:A,thicknessMap:W,gradientMap:Y,opaque:b.transparent===!1&&b.blending===pi&&b.alphaToCoverage===!1,alphaMap:ye,alphaTest:ae,alphaHash:te,combine:b.combine,mapUv:z&&x(b.map.channel),aoMapUv:xe&&x(b.aoMap.channel),lightMapUv:we&&x(b.lightMap.channel),bumpMapUv:K&&x(b.bumpMap.channel),normalMapUv:q&&x(b.normalMap.channel),displacementMapUv:be&&x(b.displacementMap.channel),emissiveMapUv:se&&x(b.emissiveMap.channel),metalnessMapUv:Oe&&x(b.metalnessMap.channel),roughnessMapUv:Pe&&x(b.roughnessMap.channel),anisotropyMapUv:H&&x(b.anisotropyMap.channel),clearcoatMapUv:ue&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ge&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:de&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:_e&&x(b.sheenRoughnessMap.channel),specularMapUv:Ce&&x(b.specularMap.channel),specularColorMapUv:pe&&x(b.specularColorMap.channel),specularIntensityMapUv:ze&&x(b.specularIntensityMap.channel),transmissionMapUv:A&&x(b.transmissionMap.channel),thicknessMapUv:W&&x(b.thicknessMap.channel),alphaMapUv:ye&&x(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(q||We),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!$.attributes.uv&&(z||ye),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ve,skinning:O.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Ue,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:z&&b.map.isVideoTexture===!0&&Pt.getTransfer(b.map.colorSpace)===Xt,decodeVideoTextureEmissive:se&&b.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(b.emissiveMap.colorSpace)===Xt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pn,flipSided:b.side===Jn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Me&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&b.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function p(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)v.push(D),v.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(M(v,b),S(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function M(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function S(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let v=g[b.type],D;if(v){let L=ts[v];D=Bf.clone(L.uniforms)}else D=b.uniforms;return D}function R(b,v){let D;for(let L=0,O=u.length;L<O;L++){let X=u[L];if(X.cacheKey===v){D=X,++D.usedTimes;break}}return D===void 0&&(D=new Hy(i,v,b,r),u.push(D)),D}function E(b){if(--b.usedTimes===0){let v=u.indexOf(b);u[v]=u[u.length-1],u.pop(),b.destroy()}}function I(b){c.remove(b)}function U(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:I,programs:u,dispose:U}}function Wy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function ap(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function cp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,f,g,x,m){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},i[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):t.push(p)}function c(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function l(h,d){t.length>1&&t.sort(h||Xy),n.length>1&&n.sort(d||ap),s.length>1&&s.sort(d||ap)}function u(){for(let h=e,d=i.length;h<d;h++){let f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function qy(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new cp,i.set(n,[o])):s>=r.length?(o=new cp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new et};break;case"SpotLight":t={position:new F,direction:new F,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Zy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ky=0;function jy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jy(i){let e=new Yy,t=Zy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new F);let s=new F,r=new ut,o=new ut;function a(l){let u=0,h=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,M=0,S=0,y=0,R=0,E=0,I=0;l.sort(jy);for(let b=0,v=l.length;b<v;b++){let D=l[b],L=D.color,O=D.intensity,X=D.distance,$=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=L.r*O,h+=L.g*O,d+=L.b*O;else if(D.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(D.sh.coefficients[k],O);I++}else if(D.isDirectionalLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let le=D.shadow,B=t.get(D);B.shadowIntensity=le.intensity,B.shadowBias=le.bias,B.shadowNormalBias=le.normalBias,B.shadowRadius=le.radius,B.shadowMapSize=le.mapSize,n.directionalShadow[f]=B,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=D.shadow.matrix,M++}n.directional[f]=k,f++}else if(D.isSpotLight){let k=e.get(D);k.position.setFromMatrixPosition(D.matrixWorld),k.color.copy(L).multiplyScalar(O),k.distance=X,k.coneCos=Math.cos(D.angle),k.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),k.decay=D.decay,n.spot[x]=k;let le=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,le.updateMatrices(D),D.castShadow&&E++),n.spotLightMatrix[x]=le.matrix,D.castShadow){let B=t.get(D);B.shadowIntensity=le.intensity,B.shadowBias=le.bias,B.shadowNormalBias=le.normalBias,B.shadowRadius=le.radius,B.shadowMapSize=le.mapSize,n.spotShadow[x]=B,n.spotShadowMap[x]=$,y++}x++}else if(D.isRectAreaLight){let k=e.get(D);k.color.copy(L).multiplyScalar(O),k.halfWidth.set(D.width*.5,0,0),k.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=k,m++}else if(D.isPointLight){let k=e.get(D);if(k.color.copy(D.color).multiplyScalar(D.intensity),k.distance=D.distance,k.decay=D.decay,D.castShadow){let le=D.shadow,B=t.get(D);B.shadowIntensity=le.intensity,B.shadowBias=le.bias,B.shadowNormalBias=le.normalBias,B.shadowRadius=le.radius,B.shadowMapSize=le.mapSize,B.shadowCameraNear=le.camera.near,B.shadowCameraFar=le.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=D.shadow.matrix,S++}n.point[g]=k,g++}else if(D.isHemisphereLight){let k=e.get(D);k.skyColor.copy(D.color).multiplyScalar(O),k.groundColor.copy(D.groundColor).multiplyScalar(O),n.hemi[p]=k,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ke.LTC_FLOAT_1,n.rectAreaLTC2=Ke.LTC_FLOAT_2):(n.rectAreaLTC1=Ke.LTC_HALF_1,n.rectAreaLTC2=Ke.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;let U=n.hash;(U.directionalLength!==f||U.pointLength!==g||U.spotLength!==x||U.rectAreaLength!==m||U.hemiLength!==p||U.numDirectionalShadows!==M||U.numPointShadows!==S||U.numSpotShadows!==y||U.numSpotMaps!==R||U.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,U.directionalLength=f,U.pointLength=g,U.spotLength=x,U.rectAreaLength=m,U.hemiLength=p,U.numDirectionalShadows=M,U.numPointShadows=S,U.numSpotShadows=y,U.numSpotMaps=R,U.numLightProbes=I,n.version=Ky++)}function c(l,u){let h=0,d=0,f=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let S=l[p];if(S.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),h++}else if(S.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let y=n.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function lp(i){let e=new Jy(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function $y(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new lp(i),e.set(s,[a])):r>=o.length?(a=new lp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Qy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,e_=`uniform sampler2D shadow_pass;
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
}`;function t_(i,e,t){let n=new no,s=new tt,r=new tt,o=new vt,a=new hc({depthPacking:Ef}),c=new uc,l={},u=t.maxTextureSize,h={[Xn]:Jn,[Jn]:Xn,[pn]:pn},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:Qy,fragmentShader:e_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Dt;g.setAttribute("position",new Mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Nt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sh;let p=this.type;this.render=function(E,I,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Ms),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=p!==$i&&this.type===$i,X=p===$i&&this.type!==$i;for(let $=0,k=E.length;$<k;$++){let le=E[$],B=le.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",le,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Se=B.getFrameExtents();if(s.multiply(Se),r.copy(B.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Se.x),s.x=r.x*Se.x,B.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Se.y),s.y=r.y*Se.y,B.mapSize.y=r.y)),B.map===null||O===!0||X===!0){let Ae=this.type!==$i?{minFilter:fn,magFilter:fn}:{};B.map!==null&&B.map.dispose(),B.map=new ii(s.x,s.y,Ae),B.map.texture.name=le.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let Ee=B.getViewportCount();for(let Ae=0;Ae<Ee;Ae++){let Ue=B.getViewport(Ae);o.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),L.viewport(o),B.updateMatrices(le,Ae),n=B.getFrustum(),y(I,U,B.camera,le,this.type)}B.isPointLightShadow!==!0&&this.type===$i&&M(B,U),B.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,D)};function M(E,I){let U=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ii(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,U,d,x,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,U,f,x,null)}function S(E,I,U,b){let v=null,D=U.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)v=D;else if(v=U.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let L=v.uuid,O=I.uuid,X=l[L];X===void 0&&(X={},l[L]=X);let $=X[O];$===void 0&&($=v.clone(),X[O]=$,I.addEventListener("dispose",R)),v=$}if(v.visible=I.visible,v.wireframe=I.wireframe,b===$i?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:h[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,U.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let L=i.properties.get(v);L.light=U}return v}function y(E,I,U,b,v){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===$i)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,E.matrixWorld);let O=e.update(E),X=E.material;if(Array.isArray(X)){let $=O.groups;for(let k=0,le=$.length;k<le;k++){let B=$[k],Se=X[B.materialIndex];if(Se&&Se.visible){let Ee=S(E,Se,b,v);E.onBeforeShadow(i,E,I,U,O,Ee,B),i.renderBufferDirect(U,null,O,Ee,E,B),E.onAfterShadow(i,E,I,U,O,Ee,B)}}}else if(X.visible){let $=S(E,X,b,v);E.onBeforeShadow(i,E,I,U,O,$,null),i.renderBufferDirect(U,null,O,$,E,null),E.onAfterShadow(i,E,I,U,O,$,null)}}let L=E.children;for(let O=0,X=L.length;O<X;O++)y(L[O],I,U,b,v)}function R(E){E.target.removeEventListener("dispose",R);for(let U in l){let b=l[U],v=E.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}var n_={[Mc]:bc,[Sc]:Ec,[wc]:Ac,[$s]:Tc,[bc]:Mc,[Ec]:Sc,[Ac]:wc,[Tc]:$s};function i_(i,e){function t(){let A=!1,W=new vt,Y=null,ye=new vt(0,0,0,0);return{setMask:function(ae){Y!==ae&&!A&&(i.colorMask(ae,ae,ae,ae),Y=ae)},setLocked:function(ae){A=ae},setClear:function(ae,te,Me,Re,at){at===!0&&(ae*=Re,te*=Re,Me*=Re),W.set(ae,te,Me,Re),ye.equals(W)===!1&&(i.clearColor(ae,te,Me,Re),ye.copy(W))},reset:function(){A=!1,Y=null,ye.set(-1,0,0,0)}}}function n(){let A=!1,W=!1,Y=null,ye=null,ae=null;return{setReversed:function(te){if(W!==te){let Me=e.get("EXT_clip_control");te?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),W=te;let Re=ae;ae=null,this.setClear(Re)}},getReversed:function(){return W},setTest:function(te){te?ie(i.DEPTH_TEST):ve(i.DEPTH_TEST)},setMask:function(te){Y!==te&&!A&&(i.depthMask(te),Y=te)},setFunc:function(te){if(W&&(te=n_[te]),ye!==te){switch(te){case Mc:i.depthFunc(i.NEVER);break;case bc:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case $s:i.depthFunc(i.LEQUAL);break;case wc:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ye=te}},setLocked:function(te){A=te},setClear:function(te){ae!==te&&(W&&(te=1-te),i.clearDepth(te),ae=te)},reset:function(){A=!1,Y=null,ye=null,ae=null,W=!1}}}function s(){let A=!1,W=null,Y=null,ye=null,ae=null,te=null,Me=null,Re=null,at=null;return{setTest:function(je){A||(je?ie(i.STENCIL_TEST):ve(i.STENCIL_TEST))},setMask:function(je){W!==je&&!A&&(i.stencilMask(je),W=je)},setFunc:function(je,it,yt){(Y!==je||ye!==it||ae!==yt)&&(i.stencilFunc(je,it,yt),Y=je,ye=it,ae=yt)},setOp:function(je,it,yt){(te!==je||Me!==it||Re!==yt)&&(i.stencilOp(je,it,yt),te=je,Me=it,Re=yt)},setLocked:function(je){A=je},setClear:function(je){at!==je&&(i.clearStencil(je),at=je)},reset:function(){A=!1,W=null,Y=null,ye=null,ae=null,te=null,Me=null,Re=null,at=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,S=null,y=null,R=null,E=null,I=new et(0,0,0),U=0,b=!1,v=null,D=null,L=null,O=null,X=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,le=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(le=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=le>=1):B.indexOf("OpenGL ES")!==-1&&(le=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=le>=2);let Se=null,Ee={},Ae=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),ke=new vt().fromArray(Ae),Xe=new vt().fromArray(Ue);function Le(A,W,Y,ye){let ae=new Uint8Array(4),te=i.createTexture();i.bindTexture(A,te),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Me=0;Me<Y;Me++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(W,0,i.RGBA,1,1,ye,0,i.RGBA,i.UNSIGNED_BYTE,ae):i.texImage2D(W+Me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ae);return te}let G={};G[i.TEXTURE_2D]=Le(i.TEXTURE_2D,i.TEXTURE_2D,1),G[i.TEXTURE_CUBE_MAP]=Le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),G[i.TEXTURE_2D_ARRAY]=Le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),G[i.TEXTURE_3D]=Le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ie(i.DEPTH_TEST),o.setFunc($s),K(!1),q(bh),ie(i.CULL_FACE),xe(Ms);function ie(A){u[A]!==!0&&(i.enable(A),u[A]=!0)}function ve(A){u[A]!==!1&&(i.disable(A),u[A]=!1)}function Ie(A,W){return h[A]!==W?(i.bindFramebuffer(A,W),h[A]=W,A===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=W),A===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=W),!0):!1}function De(A,W){let Y=f,ye=!1;if(A){Y=d.get(W),Y===void 0&&(Y=[],d.set(W,Y));let ae=A.textures;if(Y.length!==ae.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let te=0,Me=ae.length;te<Me;te++)Y[te]=i.COLOR_ATTACHMENT0+te;Y.length=ae.length,ye=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,ye=!0);ye&&i.drawBuffers(Y)}function z(A){return g!==A?(i.useProgram(A),g=A,!0):!1}let he={[Ni]:i.FUNC_ADD,[$d]:i.FUNC_SUBTRACT,[Qd]:i.FUNC_REVERSE_SUBTRACT};he[ef]=i.MIN,he[tf]=i.MAX;let T={[nf]:i.ZERO,[lr]:i.ONE,[sf]:i.SRC_COLOR,[ec]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[of]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[tc]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[uf]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[pf]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(A,W,Y,ye,ae,te,Me,Re,at,je){if(A===Ms){x===!0&&(ve(i.BLEND),x=!1);return}if(x===!1&&(ie(i.BLEND),x=!0),A!==_c){if(A!==m||je!==b){if((p!==Ni||y!==Ni)&&(i.blendEquation(i.FUNC_ADD),p=Ni,y=Ni),je)switch(A){case pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ea:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Th:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Th:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}M=null,S=null,R=null,E=null,I.set(0,0,0),U=0,m=A,b=je}return}ae=ae||W,te=te||Y,Me=Me||ye,(W!==p||ae!==y)&&(i.blendEquationSeparate(he[W],he[ae]),p=W,y=ae),(Y!==M||ye!==S||te!==R||Me!==E)&&(i.blendFuncSeparate(T[Y],T[ye],T[te],T[Me]),M=Y,S=ye,R=te,E=Me),(Re.equals(I)===!1||at!==U)&&(i.blendColor(Re.r,Re.g,Re.b,at),I.copy(Re),U=at),m=A,b=!1}function we(A,W){A.side===pn?ve(i.CULL_FACE):ie(i.CULL_FACE);let Y=A.side===Jn;W&&(Y=!Y),K(Y),A.blending===pi&&A.transparent===!1?xe(Ms):xe(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),r.setMask(A.colorWrite);let ye=A.stencilWrite;a.setTest(ye),ye&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),se(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):ve(i.SAMPLE_ALPHA_TO_COVERAGE)}function K(A){v!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),v=A)}function q(A){A!==jd?(ie(i.CULL_FACE),A!==D&&(A===bh?i.cullFace(i.BACK):A===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ve(i.CULL_FACE),D=A}function be(A){A!==L&&(k&&i.lineWidth(A),L=A)}function se(A,W,Y){A?(ie(i.POLYGON_OFFSET_FILL),(O!==W||X!==Y)&&(i.polygonOffset(W,Y),O=W,X=Y)):ve(i.POLYGON_OFFSET_FILL)}function Oe(A){A?ie(i.SCISSOR_TEST):ve(i.SCISSOR_TEST)}function Pe(A){A===void 0&&(A=i.TEXTURE0+$-1),Se!==A&&(i.activeTexture(A),Se=A)}function We(A,W,Y){Y===void 0&&(Se===null?Y=i.TEXTURE0+$-1:Y=Se);let ye=Ee[Y];ye===void 0&&(ye={type:void 0,texture:void 0},Ee[Y]=ye),(ye.type!==A||ye.texture!==W)&&(Se!==Y&&(i.activeTexture(Y),Se=Y),i.bindTexture(A,W||G[A]),ye.type=A,ye.texture=W)}function C(){let A=Ee[Se];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function _(){try{i.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function N(){try{i.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function J(){try{i.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function H(){try{i.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ne(){try{i.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ge(){try{i.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function me(){try{i.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function de(){try{i.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ce(A){ke.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),ke.copy(A))}function _e(A){Xe.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),Xe.copy(A))}function Ce(A,W){let Y=l.get(W);Y===void 0&&(Y=new WeakMap,l.set(W,Y));let ye=Y.get(A);ye===void 0&&(ye=i.getUniformBlockIndex(W,A.name),Y.set(A,ye))}function pe(A,W){let ye=l.get(W).get(A);c.get(W)!==ye&&(i.uniformBlockBinding(W,ye,A.__bindingPointIndex),c.set(W,ye))}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Se=null,Ee={},h={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,M=null,S=null,y=null,R=null,E=null,I=new et(0,0,0),U=0,b=!1,v=null,D=null,L=null,O=null,X=null,ke.set(0,0,i.canvas.width,i.canvas.height),Xe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ie,disable:ve,bindFramebuffer:Ie,drawBuffers:De,useProgram:z,setBlending:xe,setMaterial:we,setFlipSided:K,setCullFace:q,setLineWidth:be,setPolygonOffset:se,setScissorTest:Oe,activeTexture:Pe,bindTexture:We,unbindTexture:C,compressedTexImage2D:_,compressedTexImage3D:V,texImage2D:me,texImage3D:de,updateUBOMapping:Ce,uniformBlockBinding:pe,texStorage2D:ne,texStorage3D:ge,texSubImage2D:N,texSubImage3D:J,compressedTexSubImage2D:H,compressedTexSubImage3D:ue,scissor:ce,viewport:_e,reset:ze}}function s_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new tt,u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,_){return f?new OffscreenCanvas(C,_):Yr("canvas")}function x(C,_,V){let N=1,J=We(C);if((J.width>V||J.height>V)&&(N=V/Math.max(J.width,J.height)),N<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let H=Math.floor(N*J.width),ue=Math.floor(N*J.height);h===void 0&&(h=g(H,ue));let ne=_?g(H,ue):h;return ne.width=H,ne.height=ue,ne.getContext("2d").drawImage(C,0,0,H,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+H+"x"+ue+")."),ne}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){i.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,_,V,N,J=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let H=_;if(_===i.RED&&(V===i.FLOAT&&(H=i.R32F),V===i.HALF_FLOAT&&(H=i.R16F),V===i.UNSIGNED_BYTE&&(H=i.R8)),_===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.R8UI),V===i.UNSIGNED_SHORT&&(H=i.R16UI),V===i.UNSIGNED_INT&&(H=i.R32UI),V===i.BYTE&&(H=i.R8I),V===i.SHORT&&(H=i.R16I),V===i.INT&&(H=i.R32I)),_===i.RG&&(V===i.FLOAT&&(H=i.RG32F),V===i.HALF_FLOAT&&(H=i.RG16F),V===i.UNSIGNED_BYTE&&(H=i.RG8)),_===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RG8UI),V===i.UNSIGNED_SHORT&&(H=i.RG16UI),V===i.UNSIGNED_INT&&(H=i.RG32UI),V===i.BYTE&&(H=i.RG8I),V===i.SHORT&&(H=i.RG16I),V===i.INT&&(H=i.RG32I)),_===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RGB8UI),V===i.UNSIGNED_SHORT&&(H=i.RGB16UI),V===i.UNSIGNED_INT&&(H=i.RGB32UI),V===i.BYTE&&(H=i.RGB8I),V===i.SHORT&&(H=i.RGB16I),V===i.INT&&(H=i.RGB32I)),_===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(H=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(H=i.RGBA16UI),V===i.UNSIGNED_INT&&(H=i.RGBA32UI),V===i.BYTE&&(H=i.RGBA8I),V===i.SHORT&&(H=i.RGBA16I),V===i.INT&&(H=i.RGBA32I)),_===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(H=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(H=i.R11F_G11F_B10F)),_===i.RGBA){let ue=J?Lo:Pt.getTransfer(N);V===i.FLOAT&&(H=i.RGBA32F),V===i.HALF_FLOAT&&(H=i.RGBA16F),V===i.UNSIGNED_BYTE&&(H=ue===Xt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(H=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(H=i.RGB5_A1)}return(H===i.R16F||H===i.R32F||H===i.RG16F||H===i.RG32F||H===i.RGBA16F||H===i.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function y(C,_){let V;return C?_===null||_===Qi||_===co?V=i.DEPTH24_STENCIL8:_===li?V=i.DEPTH32F_STENCIL8:_===ao&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Qi||_===co?V=i.DEPTH_COMPONENT24:_===li?V=i.DEPTH_COMPONENT32F:_===ao&&(V=i.DEPTH_COMPONENT16),V}function R(C,_){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==fn&&C.minFilter!==tn?Math.log2(Math.max(_.width,_.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?_.mipmaps.length:1}function E(C){let _=C.target;_.removeEventListener("dispose",E),U(_),_.isVideoTexture&&u.delete(_)}function I(C){let _=C.target;_.removeEventListener("dispose",I),v(_)}function U(C){let _=n.get(C);if(_.__webglInit===void 0)return;let V=C.source,N=d.get(V);if(N){let J=N[_.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(C),Object.keys(N).length===0&&d.delete(V)}n.remove(C)}function b(C){let _=n.get(C);i.deleteTexture(_.__webglTexture);let V=C.source,N=d.get(V);delete N[_.__cacheKey],o.memory.textures--}function v(C){let _=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(_.__webglFramebuffer[N]))for(let J=0;J<_.__webglFramebuffer[N].length;J++)i.deleteFramebuffer(_.__webglFramebuffer[N][J]);else i.deleteFramebuffer(_.__webglFramebuffer[N]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[N])}else{if(Array.isArray(_.__webglFramebuffer))for(let N=0;N<_.__webglFramebuffer.length;N++)i.deleteFramebuffer(_.__webglFramebuffer[N]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let N=0;N<_.__webglColorRenderbuffer.length;N++)_.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[N]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=C.textures;for(let N=0,J=V.length;N<J;N++){let H=n.get(V[N]);H.__webglTexture&&(i.deleteTexture(H.__webglTexture),o.memory.textures--),n.remove(V[N])}n.remove(C)}let D=0;function L(){D=0}function O(){let C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function X(C){let _=[];return _.push(C.wrapS),_.push(C.wrapT),_.push(C.wrapR||0),_.push(C.magFilter),_.push(C.minFilter),_.push(C.anisotropy),_.push(C.internalFormat),_.push(C.format),_.push(C.type),_.push(C.generateMipmaps),_.push(C.premultiplyAlpha),_.push(C.flipY),_.push(C.unpackAlignment),_.push(C.colorSpace),_.join()}function $(C,_){let V=n.get(C);if(C.isVideoTexture&&Oe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let N=C.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(V,C,_);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+_)}function k(C,_){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){G(V,C,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+_)}function le(C,_){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){G(V,C,_);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+_)}function B(C,_){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ie(V,C,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_)}let Se={[Xi]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Xr]:i.MIRRORED_REPEAT},Ee={[fn]:i.NEAREST,[Ic]:i.NEAREST_MIPMAP_NEAREST,[dr]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},Ae={[Rf]:i.NEVER,[Nf]:i.ALWAYS,[Cf]:i.LESS,[Oh]:i.LEQUAL,[Pf]:i.EQUAL,[Lf]:i.GEQUAL,[If]:i.GREATER,[Df]:i.NOTEQUAL};function Ue(C,_){if(_.type===li&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===tn||_.magFilter===oo||_.magFilter===dr||_.magFilter===gi||_.minFilter===tn||_.minFilter===oo||_.minFilter===dr||_.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Se[_.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Se[_.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Se[_.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ee[_.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ee[_.minFilter]),_.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Ae[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===fn||_.minFilter!==dr&&_.minFilter!==gi||_.type===li&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function ke(C,_){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,_.addEventListener("dispose",E));let N=_.source,J=d.get(N);J===void 0&&(J={},d.set(N,J));let H=X(_);if(H!==C.__cacheKey){J[H]===void 0&&(J[H]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),J[H].usedTimes++;let ue=J[C.__cacheKey];ue!==void 0&&(J[C.__cacheKey].usedTimes--,ue.usedTimes===0&&b(_)),C.__cacheKey=H,C.__webglTexture=J[H].texture}return V}function Xe(C,_,V){return Math.floor(Math.floor(C/V)/_)}function Le(C,_,V,N){let H=C.updateRanges;if(H.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,V,N,_.data);else{H.sort((de,ce)=>de.start-ce.start);let ue=0;for(let de=1;de<H.length;de++){let ce=H[ue],_e=H[de],Ce=ce.start+ce.count,pe=Xe(_e.start,_.width,4),ze=Xe(ce.start,_.width,4);_e.start<=Ce+1&&pe===ze&&Xe(_e.start+_e.count-1,_.width,4)===pe?ce.count=Math.max(ce.count,_e.start+_e.count-ce.start):(++ue,H[ue]=_e)}H.length=ue+1;let ne=i.getParameter(i.UNPACK_ROW_LENGTH),ge=i.getParameter(i.UNPACK_SKIP_PIXELS),me=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let de=0,ce=H.length;de<ce;de++){let _e=H[de],Ce=Math.floor(_e.start/4),pe=Math.ceil(_e.count/4),ze=Ce%_.width,A=Math.floor(Ce/_.width),W=pe,Y=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ze),i.pixelStorei(i.UNPACK_SKIP_ROWS,A),t.texSubImage2D(i.TEXTURE_2D,0,ze,A,W,Y,V,N,_.data)}C.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ne),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ge),i.pixelStorei(i.UNPACK_SKIP_ROWS,me)}}function G(C,_,V){let N=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(N=i.TEXTURE_3D);let J=ke(C,_),H=_.source;t.bindTexture(N,C.__webglTexture,i.TEXTURE0+V);let ue=n.get(H);if(H.version!==ue.__version||J===!0){t.activeTexture(i.TEXTURE0+V);let ne=Pt.getPrimaries(Pt.workingColorSpace),ge=_.colorSpace===zi?null:Pt.getPrimaries(_.colorSpace),me=_.colorSpace===zi||ne===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let de=x(_.image,!1,s.maxTextureSize);de=Pe(_,de);let ce=r.convert(_.format,_.colorSpace),_e=r.convert(_.type),Ce=S(_.internalFormat,ce,_e,_.colorSpace,_.isVideoTexture);Ue(N,_);let pe,ze=_.mipmaps,A=_.isVideoTexture!==!0,W=ue.__version===void 0||J===!0,Y=H.dataReady,ye=R(_,de);if(_.isDepthTexture)Ce=y(_.format===lo,_.type),W&&(A?t.texStorage2D(i.TEXTURE_2D,1,Ce,de.width,de.height):t.texImage2D(i.TEXTURE_2D,0,Ce,de.width,de.height,0,ce,_e,null));else if(_.isDataTexture)if(ze.length>0){A&&W&&t.texStorage2D(i.TEXTURE_2D,ye,Ce,ze[0].width,ze[0].height);for(let ae=0,te=ze.length;ae<te;ae++)pe=ze[ae],A?Y&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,pe.width,pe.height,ce,_e,pe.data):t.texImage2D(i.TEXTURE_2D,ae,Ce,pe.width,pe.height,0,ce,_e,pe.data);_.generateMipmaps=!1}else A?(W&&t.texStorage2D(i.TEXTURE_2D,ye,Ce,de.width,de.height),Y&&Le(_,de,ce,_e)):t.texImage2D(i.TEXTURE_2D,0,Ce,de.width,de.height,0,ce,_e,de.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){A&&W&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ce,ze[0].width,ze[0].height,de.depth);for(let ae=0,te=ze.length;ae<te;ae++)if(pe=ze[ae],_.format!==zn)if(ce!==null)if(A){if(Y)if(_.layerUpdates.size>0){let Me=Wh(pe.width,pe.height,_.format,_.type);for(let Re of _.layerUpdates){let at=pe.data.subarray(Re*Me/pe.data.BYTES_PER_ELEMENT,(Re+1)*Me/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Re,pe.width,pe.height,1,ce,at)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,pe.width,pe.height,de.depth,ce,pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,Ce,pe.width,pe.height,de.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?Y&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,pe.width,pe.height,de.depth,ce,_e,pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,Ce,pe.width,pe.height,de.depth,0,ce,_e,pe.data)}else{A&&W&&t.texStorage2D(i.TEXTURE_2D,ye,Ce,ze[0].width,ze[0].height);for(let ae=0,te=ze.length;ae<te;ae++)pe=ze[ae],_.format!==zn?ce!==null?A?Y&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,pe.width,pe.height,ce,pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,Ce,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?Y&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,pe.width,pe.height,ce,_e,pe.data):t.texImage2D(i.TEXTURE_2D,ae,Ce,pe.width,pe.height,0,ce,_e,pe.data)}else if(_.isDataArrayTexture)if(A){if(W&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,Ce,de.width,de.height,de.depth),Y)if(_.layerUpdates.size>0){let ae=Wh(de.width,de.height,_.format,_.type);for(let te of _.layerUpdates){let Me=de.data.subarray(te*ae/de.data.BYTES_PER_ELEMENT,(te+1)*ae/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,de.width,de.height,1,ce,_e,Me)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,ce,_e,de.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ce,de.width,de.height,de.depth,0,ce,_e,de.data);else if(_.isData3DTexture)A?(W&&t.texStorage3D(i.TEXTURE_3D,ye,Ce,de.width,de.height,de.depth),Y&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,ce,_e,de.data)):t.texImage3D(i.TEXTURE_3D,0,Ce,de.width,de.height,de.depth,0,ce,_e,de.data);else if(_.isFramebufferTexture){if(W)if(A)t.texStorage2D(i.TEXTURE_2D,ye,Ce,de.width,de.height);else{let ae=de.width,te=de.height;for(let Me=0;Me<ye;Me++)t.texImage2D(i.TEXTURE_2D,Me,Ce,ae,te,0,ce,_e,null),ae>>=1,te>>=1}}else if(ze.length>0){if(A&&W){let ae=We(ze[0]);t.texStorage2D(i.TEXTURE_2D,ye,Ce,ae.width,ae.height)}for(let ae=0,te=ze.length;ae<te;ae++)pe=ze[ae],A?Y&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,ce,_e,pe):t.texImage2D(i.TEXTURE_2D,ae,Ce,ce,_e,pe);_.generateMipmaps=!1}else if(A){if(W){let ae=We(de);t.texStorage2D(i.TEXTURE_2D,ye,Ce,ae.width,ae.height)}Y&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,_e,de)}else t.texImage2D(i.TEXTURE_2D,0,Ce,ce,_e,de);m(_)&&p(N),ue.__version=H.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function ie(C,_,V){if(_.image.length!==6)return;let N=ke(C,_),J=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let H=n.get(J);if(J.version!==H.__version||N===!0){t.activeTexture(i.TEXTURE0+V);let ue=Pt.getPrimaries(Pt.workingColorSpace),ne=_.colorSpace===zi?null:Pt.getPrimaries(_.colorSpace),ge=_.colorSpace===zi||ue===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let me=_.isCompressedTexture||_.image[0].isCompressedTexture,de=_.image[0]&&_.image[0].isDataTexture,ce=[];for(let te=0;te<6;te++)!me&&!de?ce[te]=x(_.image[te],!0,s.maxCubemapSize):ce[te]=de?_.image[te].image:_.image[te],ce[te]=Pe(_,ce[te]);let _e=ce[0],Ce=r.convert(_.format,_.colorSpace),pe=r.convert(_.type),ze=S(_.internalFormat,Ce,pe,_.colorSpace),A=_.isVideoTexture!==!0,W=H.__version===void 0||N===!0,Y=J.dataReady,ye=R(_,_e);Ue(i.TEXTURE_CUBE_MAP,_);let ae;if(me){A&&W&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,ze,_e.width,_e.height);for(let te=0;te<6;te++){ae=ce[te].mipmaps;for(let Me=0;Me<ae.length;Me++){let Re=ae[Me];_.format!==zn?Ce!==null?A?Y&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,Re.width,Re.height,Ce,Re.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,ze,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,0,0,Re.width,Re.height,Ce,pe,Re.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me,ze,Re.width,Re.height,0,Ce,pe,Re.data)}}}else{if(ae=_.mipmaps,A&&W){ae.length>0&&ye++;let te=We(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,ze,te.width,te.height)}for(let te=0;te<6;te++)if(de){A?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ce[te].width,ce[te].height,Ce,pe,ce[te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ze,ce[te].width,ce[te].height,0,Ce,pe,ce[te].data);for(let Me=0;Me<ae.length;Me++){let at=ae[Me].image[te].image;A?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,at.width,at.height,Ce,pe,at.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,ze,at.width,at.height,0,Ce,pe,at.data)}}else{A?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ce,pe,ce[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,ze,Ce,pe,ce[te]);for(let Me=0;Me<ae.length;Me++){let Re=ae[Me];A?Y&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,0,0,Ce,pe,Re.image[te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+te,Me+1,ze,Ce,pe,Re.image[te])}}}m(_)&&p(i.TEXTURE_CUBE_MAP),H.__version=J.version,_.onUpdate&&_.onUpdate(_)}C.__version=_.version}function ve(C,_,V,N,J,H){let ue=r.convert(V.format,V.colorSpace),ne=r.convert(V.type),ge=S(V.internalFormat,ue,ne,V.colorSpace),me=n.get(_),de=n.get(V);if(de.__renderTarget=_,!me.__hasExternalTextures){let ce=Math.max(1,_.width>>H),_e=Math.max(1,_.height>>H);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,H,ge,ce,_e,_.depth,0,ue,ne,null):t.texImage2D(J,H,ge,ce,_e,0,ue,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),se(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,J,de.__webglTexture,0,be(_)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,J,de.__webglTexture,H),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ie(C,_,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),_.depthBuffer){let N=_.depthTexture,J=N&&N.isDepthTexture?N.type:null,H=y(_.stencilBuffer,J),ue=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=be(_);se(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,H,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,H,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,H,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,C)}else{let N=_.textures;for(let J=0;J<N.length;J++){let H=N[J],ue=r.convert(H.format,H.colorSpace),ne=r.convert(H.type),ge=S(H.internalFormat,ue,ne,H.colorSpace),me=be(_);V&&se(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,ge,_.width,_.height):se(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,ge,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ge,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function De(C,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(_.depthTexture);N.__renderTarget=_,(!N.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let J=N.__webglTexture,H=be(_);if(_.depthTexture.format===qr)se(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(_.depthTexture.format===lo)se(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,H):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function z(C){let _=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==C.depthTexture){let N=C.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),N){let J=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,N.removeEventListener("dispose",J)};N.addEventListener("dispose",J),_.__depthDisposeCallback=J}_.__boundDepthTexture=N}if(C.depthTexture&&!_.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let N=C.texture.mipmaps;N&&N.length>0?De(_.__webglFramebuffer[0],C):De(_.__webglFramebuffer,C)}else if(V){_.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[N]),_.__webglDepthbuffer[N]===void 0)_.__webglDepthbuffer[N]=i.createRenderbuffer(),Ie(_.__webglDepthbuffer[N],C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}else{let N=C.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Ie(_.__webglDepthbuffer,C,!1);else{let J=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,H)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(C,_,V){let N=n.get(C);_!==void 0&&ve(N.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&z(C)}function T(C){let _=C.texture,V=n.get(C),N=n.get(_);C.addEventListener("dispose",I);let J=C.textures,H=C.isWebGLCubeRenderTarget===!0,ue=J.length>1;if(ue||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=_.version,o.memory.textures++),H){V.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[ne]=[];for(let ge=0;ge<_.mipmaps.length;ge++)V.__webglFramebuffer[ne][ge]=i.createFramebuffer()}else V.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let ne=0;ne<_.mipmaps.length;ne++)V.__webglFramebuffer[ne]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ue)for(let ne=0,ge=J.length;ne<ge;ne++){let me=n.get(J[ne]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&se(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ne=0;ne<J.length;ne++){let ge=J[ne];V.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ne]);let me=r.convert(ge.format,ge.colorSpace),de=r.convert(ge.type),ce=S(ge.internalFormat,me,de,ge.colorSpace,C.isXRRenderTarget===!0),_e=be(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,ce,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,V.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ie(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(H){t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,_);for(let ne=0;ne<6;ne++)if(_.mipmaps&&_.mipmaps.length>0)for(let ge=0;ge<_.mipmaps.length;ge++)ve(V.__webglFramebuffer[ne][ge],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,ge);else ve(V.__webglFramebuffer[ne],C,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);m(_)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let ne=0,ge=J.length;ne<ge;ne++){let me=J[ne],de=n.get(me),ce=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ce=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,de.__webglTexture),Ue(ce,me),ve(V.__webglFramebuffer,C,me,i.COLOR_ATTACHMENT0+ne,ce,0),m(me)&&p(ce)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,N.__webglTexture),Ue(ne,_),_.mipmaps&&_.mipmaps.length>0)for(let ge=0;ge<_.mipmaps.length;ge++)ve(V.__webglFramebuffer[ge],C,_,i.COLOR_ATTACHMENT0,ne,ge);else ve(V.__webglFramebuffer,C,_,i.COLOR_ATTACHMENT0,ne,0);m(_)&&p(ne),t.unbindTexture()}C.depthBuffer&&z(C)}function xe(C){let _=C.textures;for(let V=0,N=_.length;V<N;V++){let J=_[V];if(m(J)){let H=M(C),ue=n.get(J).__webglTexture;t.bindTexture(H,ue),p(H),t.unbindTexture()}}}let we=[],K=[];function q(C){if(C.samples>0){if(se(C)===!1){let _=C.textures,V=C.width,N=C.height,J=i.COLOR_BUFFER_BIT,H=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=n.get(C),ne=_.length>1;if(ne)for(let me=0;me<_.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let ge=C.texture.mipmaps;ge&&ge.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let me=0;me<_.length;me++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ue.__webglColorRenderbuffer[me]);let de=n.get(_[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,V,N,0,0,V,N,J,i.NEAREST),c===!0&&(we.length=0,K.length=0,we.push(i.COLOR_ATTACHMENT0+me),C.depthBuffer&&C.resolveDepthBuffer===!1&&(we.push(H),K.push(H),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,K)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let me=0;me<_.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ue.__webglColorRenderbuffer[me]);let de=n.get(_[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ue.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,de,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){let _=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function be(C){return Math.min(s.maxSamples,C.samples)}function se(C){let _=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Oe(C){let _=o.render.frame;u.get(C)!==_&&(u.set(C,_),C.update())}function Pe(C,_){let V=C.colorSpace,N=C.format,J=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==On&&V!==zi&&(Pt.getTransfer(V)===Xt?(N!==zn||J!==Bn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),_}function We(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=$,this.setTexture2DArray=k,this.setTexture3D=le,this.setTextureCube=B,this.rebindTextures=he,this.setupRenderTarget=T,this.updateRenderTargetMipmap=xe,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=z,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=se}function r_(i,e){function t(n,s=zi){let r,o=Pt.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ch)return i.SHORT;if(n===ao)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===Qi)return i.UNSIGNED_INT;if(n===li)return i.FLOAT;if(n===es)return i.HALF_FLOAT;if(n===Dh)return i.ALPHA;if(n===Lh)return i.RGB;if(n===zn)return i.RGBA;if(n===qr)return i.DEPTH_COMPONENT;if(n===lo)return i.DEPTH_STENCIL;if(n===ho)return i.RED;if(n===Fc)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===na||n===ia||n===sa||n===ra)if(o===Xt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===sa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===zc||n===kc||n===Hc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Gc||n===Wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Gc)return o===Xt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xc||n===qc||n===Yc||n===Zc||n===Kc||n===jc||n===Jc||n===$c||n===Qc||n===el||n===tl||n===nl||n===il||n===sl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Qc)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===el)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===tl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===il)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sl)return o===Xt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rl||n===ol||n===al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===rl)return o===Xt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===ll||n===hl||n===ul)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===cl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===co?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var o_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a_=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Go(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ln({vertexShader:o_,fragmentShader:a_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new Yi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},su=class extends qi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,g=null,x=typeof XRWebGLBinding<"u",m=new iu,p={},M=t.getContextAttributes(),S=null,y=null,R=[],E=[],I=new tt,U=null,b=new In;b.viewport=new vt;let v=new In;v.viewport=new vt;let D=[b,v],L=new vc,O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ie=R[G];return ie===void 0&&(ie=new $r,R[G]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(G){let ie=R[G];return ie===void 0&&(ie=new $r,R[G]=ie),ie.getGripSpace()},this.getHand=function(G){let ie=R[G];return ie===void 0&&(ie=new $r,R[G]=ie),ie.getHandSpace()};function $(G){let ie=E.indexOf(G.inputSource);if(ie===-1)return;let ve=R[ie];ve!==void 0&&(ve.update(G.inputSource,G.frame,l||o),ve.dispatchEvent({type:G.type,data:G.inputSource}))}function k(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",le);for(let G=0;G<R.length;G++){let ie=E[G];ie!==null&&(E[G]=null,R[G].disconnect(ie))}O=null,X=null,m.reset();for(let G in p)delete p[G];e.setRenderTarget(S),f=null,d=null,h=null,s=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(U),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",k),s.addEventListener("inputsourceschange",le),M.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(I),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,Ie=null,De=null;M.depth&&(De=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=M.stencil?lo:qr,Ie=M.stencil?co:Qi);let z={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(z),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ii(d.textureWidth,d.textureHeight,{format:zn,type:Bn,depthTexture:new rr(d.textureWidth,d.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ve),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ii(f.framebufferWidth,f.framebufferHeight,{format:zn,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Le.setContext(s),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function le(G){for(let ie=0;ie<G.removed.length;ie++){let ve=G.removed[ie],Ie=E.indexOf(ve);Ie>=0&&(E[Ie]=null,R[Ie].disconnect(ve))}for(let ie=0;ie<G.added.length;ie++){let ve=G.added[ie],Ie=E.indexOf(ve);if(Ie===-1){for(let z=0;z<R.length;z++)if(z>=E.length){E.push(ve),Ie=z;break}else if(E[z]===null){E[z]=ve,Ie=z;break}if(Ie===-1)break}let De=R[Ie];De&&De.connect(ve)}}let B=new F,Se=new F;function Ee(G,ie,ve){B.setFromMatrixPosition(ie.matrixWorld),Se.setFromMatrixPosition(ve.matrixWorld);let Ie=B.distanceTo(Se),De=ie.projectionMatrix.elements,z=ve.projectionMatrix.elements,he=De[14]/(De[10]-1),T=De[14]/(De[10]+1),xe=(De[9]+1)/De[5],we=(De[9]-1)/De[5],K=(De[8]-1)/De[0],q=(z[8]+1)/z[0],be=he*K,se=he*q,Oe=Ie/(-K+q),Pe=Oe*-K;if(ie.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Pe),G.translateZ(Oe),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),De[10]===-1)G.projectionMatrix.copy(ie.projectionMatrix),G.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let We=he+Oe,C=T+Oe,_=be-Pe,V=se+(Ie-Pe),N=xe*T/C*We,J=we*T/C*We;G.projectionMatrix.makePerspective(_,V,N,J,We,C),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Ae(G,ie){ie===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ie.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let ie=G.near,ve=G.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),L.near=v.near=b.near=ie,L.far=v.far=b.far=ve,(O!==L.near||X!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),O=L.near,X=L.far),L.layers.mask=G.layers.mask|6,b.layers.mask=L.layers.mask&3,v.layers.mask=L.layers.mask&5;let Ie=G.parent,De=L.cameras;Ae(L,Ie);for(let z=0;z<De.length;z++)Ae(De[z],Ie);De.length===2?Ee(L,b,v):L.projectionMatrix.copy(b.projectionMatrix),Ue(G,L,Ie)};function Ue(G,ie,ve){ve===null?G.matrix.copy(ie.matrixWorld):(G.matrix.copy(ve.matrixWorld),G.matrix.invert(),G.matrix.multiply(ie.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ie.projectionMatrix),G.projectionMatrixInverse.copy(ie.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=tr*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(L)},this.getCameraTexture=function(G){return p[G]};let ke=null;function Xe(G,ie){if(u=ie.getViewerPose(l||o),g=ie,u!==null){let ve=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ie=!1;ve.length!==L.cameras.length&&(L.cameras.length=0,Ie=!0);for(let T=0;T<ve.length;T++){let xe=ve[T],we=null;if(f!==null)we=f.getViewport(xe);else{let q=h.getViewSubImage(d,xe);we=q.viewport,T===0&&(e.setRenderTargetTextures(y,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(y))}let K=D[T];K===void 0&&(K=new In,K.layers.enable(T),K.viewport=new vt,D[T]=K),K.matrix.fromArray(xe.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(xe.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(we.x,we.y,we.width,we.height),T===0&&(L.matrix.copy(K.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ie===!0&&L.cameras.push(K)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){h=n.getBinding();let T=h.getDepthInformation(ve[0]);T&&T.isValid&&T.texture&&m.init(T,s.renderState)}if(De&&De.includes("camera-access")&&x){e.state.unbindTexture(),h=n.getBinding();for(let T=0;T<ve.length;T++){let xe=ve[T].camera;if(xe){let we=p[xe];we||(we=new Go,p[xe]=we);let K=h.getCameraImage(xe);we.sourceTexture=K}}}}for(let ve=0;ve<R.length;ve++){let Ie=E[ve],De=R[ve];Ie!==null&&De!==void 0&&De.update(Ie,ie,l||o)}ke&&ke(G,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let Le=new hp;Le.setAnimationLoop(Xe),this.setAnimationLoop=function(G){ke=G},this.dispose=function(){}}},mr=new Fi,c_=new ut;function l_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,S):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Jn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Jn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=e.get(p),S=M.envMap,y=M.envMapRotation;S&&(m.envMap.value=S,mr.copy(y),mr.x*=-1,mr.y*=-1,mr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(mr.y*=-1,mr.z*=-1),m.envMapRotation.value.setFromMatrix4(c_.makeRotationFromEuler(mr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Jn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let M=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){let y=S.program;n.uniformBlockBinding(M,y)}function l(M,S){let y=s[M.id];y===void 0&&(g(M),y=u(M),s[M.id]=y,M.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(M,R);let E=e.render.frame;r[M.id]!==E&&(d(M),r[M.id]=E)}function u(M){let S=h();M.__bindingPointIndex=S;let y=i.createBuffer(),R=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function h(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let S=s[M.id],y=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,I=y.length;E<I;E++){let U=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,v=U.length;b<v;b++){let D=U[b];if(f(D,E,b,R)===!0){let L=D.__offset,O=Array.isArray(D.value)?D.value:[D.value],X=0;for(let $=0;$<O.length;$++){let k=O[$],le=x(k);typeof k=="number"||typeof k=="boolean"?(D.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,L+X,D.__data)):k.isMatrix3?(D.__data[0]=k.elements[0],D.__data[1]=k.elements[1],D.__data[2]=k.elements[2],D.__data[3]=0,D.__data[4]=k.elements[3],D.__data[5]=k.elements[4],D.__data[6]=k.elements[5],D.__data[7]=0,D.__data[8]=k.elements[6],D.__data[9]=k.elements[7],D.__data[10]=k.elements[8],D.__data[11]=0):(k.toArray(D.__data,X),X+=le.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,S,y,R){let E=M.value,I=S+"_"+y;if(R[I]===void 0)return typeof E=="number"||typeof E=="boolean"?R[I]=E:R[I]=E.clone(),!0;{let U=R[I];if(typeof E=="number"||typeof E=="boolean"){if(U!==E)return R[I]=E,!0}else if(U.equals(E)===!1)return U.copy(E),!0}return!1}function g(M){let S=M.uniforms,y=0,R=16;for(let I=0,U=S.length;I<U;I++){let b=Array.isArray(S[I])?S[I]:[S[I]];for(let v=0,D=b.length;v<D;v++){let L=b[v],O=Array.isArray(L.value)?L.value:[L.value];for(let X=0,$=O.length;X<$;X++){let k=O[X],le=x(k),B=y%R,Se=B%le.boundary,Ee=B+Se;y+=Se,Ee!==0&&R-Ee<le.storage&&(y+=R-Ee),L.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=le.storage}}}let E=y%R;return E>0&&(y+=R-E),M.__size=y,M.__cache={},this}function x(M){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){let S=M.target;S.removeEventListener("dispose",m);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var gl=class{constructor(e={}){let{canvas:t=Ff(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,M=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,R=!1;this._outputColorSpace=on;let E=0,I=0,U=null,b=-1,v=null,D=new vt,L=new vt,O=null,X=new et(0),$=0,k=t.width,le=t.height,B=1,Se=null,Ee=null,Ae=new vt(0,0,k,le),Ue=new vt(0,0,k,le),ke=!1,Xe=new no,Le=!1,G=!1,ie=new ut,ve=new F,Ie=new vt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},z=!1;function he(){return U===null?B:1}let T=n;function xe(w,j){return t.getContext(w,j)}try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ae,!1),T===null){let j="webgl2";if(T=xe(j,w),T===null)throw xe(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let we,K,q,be,se,Oe,Pe,We,C,_,V,N,J,H,ue,ne,ge,me,de,ce,_e,Ce,pe,ze;function A(){we=new Rv(T),we.init(),Ce=new r_(T,we),K=new Mv(T,we,e,Ce),q=new i_(T,we),K.reversedDepthBuffer&&d&&q.buffers.depth.setReversed(!0),be=new Iv(T),se=new Wy,Oe=new s_(T,we,q,se,K,Ce,be),Pe=new Sv(y),We=new Av(y),C=new Og(T),pe=new yv(T,C),_=new Cv(T,C,be,pe),V=new Lv(T,_,C,be),de=new Dv(T,K,Oe),ne=new bv(se),N=new Gy(y,Pe,We,we,K,pe,ne),J=new l_(y,se),H=new qy,ue=new $y(we),me=new vv(y,Pe,We,q,V,f,c),ge=new t_(y,V,K),ze=new h_(T,be,K,q),ce=new _v(T,we,be),_e=new Pv(T,we,be),be.programs=N.programs,y.capabilities=K,y.extensions=we,y.properties=se,y.renderLists=H,y.shadowMap=ge,y.state=q,y.info=be}A();let W=new su(y,T);this.xr=W,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let w=we.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=we.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(w){w!==void 0&&(B=w,this.setSize(k,le,!1))},this.getSize=function(w){return w.set(k,le)},this.setSize=function(w,j,oe=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,le=j,t.width=Math.floor(w*B),t.height=Math.floor(j*B),oe===!0&&(t.style.width=w+"px",t.style.height=j+"px"),this.setViewport(0,0,w,j)},this.getDrawingBufferSize=function(w){return w.set(k*B,le*B).floor()},this.setDrawingBufferSize=function(w,j,oe){k=w,le=j,B=oe,t.width=Math.floor(w*oe),t.height=Math.floor(j*oe),this.setViewport(0,0,w,j)},this.getCurrentViewport=function(w){return w.copy(D)},this.getViewport=function(w){return w.copy(Ae)},this.setViewport=function(w,j,oe,re){w.isVector4?Ae.set(w.x,w.y,w.z,w.w):Ae.set(w,j,oe,re),q.viewport(D.copy(Ae).multiplyScalar(B).round())},this.getScissor=function(w){return w.copy(Ue)},this.setScissor=function(w,j,oe,re){w.isVector4?Ue.set(w.x,w.y,w.z,w.w):Ue.set(w,j,oe,re),q.scissor(L.copy(Ue).multiplyScalar(B).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(w){q.setScissorTest(ke=w)},this.setOpaqueSort=function(w){Se=w},this.setTransparentSort=function(w){Ee=w},this.getClearColor=function(w){return w.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(w=!0,j=!0,oe=!0){let re=0;if(w){let ee=!1;if(U!==null){let Be=U.texture.format;ee=Be===Oc||Be===Uc||Be===Fc}if(ee){let Be=U.texture.type,Ye=Be===Bn||Be===Qi||Be===ao||Be===co||Be===Lc||Be===Nc,rt=me.getClearColor(),Je=me.getClearAlpha(),lt=rt.r,ft=rt.g,ct=rt.b;Ye?(g[0]=lt,g[1]=ft,g[2]=ct,g[3]=Je,T.clearBufferuiv(T.COLOR,0,g)):(x[0]=lt,x[1]=ft,x[2]=ct,x[3]=Je,T.clearBufferiv(T.COLOR,0,x))}else re|=T.COLOR_BUFFER_BIT}j&&(re|=T.DEPTH_BUFFER_BIT),oe&&(re|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),me.dispose(),H.dispose(),ue.dispose(),se.dispose(),Pe.dispose(),We.dispose(),V.dispose(),pe.dispose(),ze.dispose(),N.dispose(),W.dispose(),W.removeEventListener("sessionstart",yt),W.removeEventListener("sessionend",Gt),zt.stop()};function Y(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let w=be.autoReset,j=ge.enabled,oe=ge.autoUpdate,re=ge.needsUpdate,ee=ge.type;A(),be.autoReset=w,ge.enabled=j,ge.autoUpdate=oe,ge.needsUpdate=re,ge.type=ee}function ae(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function te(w){let j=w.target;j.removeEventListener("dispose",te),Me(j)}function Me(w){Re(w),se.remove(w)}function Re(w){let j=se.get(w).programs;j!==void 0&&(j.forEach(function(oe){N.releaseProgram(oe)}),w.isShaderMaterial&&N.releaseShaderCache(w))}this.renderBufferDirect=function(w,j,oe,re,ee,Be){j===null&&(j=De);let Ye=ee.isMesh&&ee.matrixWorld.determinant()<0,rt=Ve(w,j,oe,re,ee);q.setMaterial(re,Ye);let Je=oe.index,lt=1;if(re.wireframe===!0){if(Je=_.getWireframeAttribute(oe),Je===void 0)return;lt=2}let ft=oe.drawRange,ct=oe.attributes.position,At=ft.start*lt,kt=(ft.start+ft.count)*lt;Be!==null&&(At=Math.max(At,Be.start*lt),kt=Math.min(kt,(Be.start+Be.count)*lt)),Je!==null?(At=Math.max(At,0),kt=Math.min(kt,Je.count)):ct!=null&&(At=Math.max(At,0),kt=Math.min(kt,ct.count));let rn=kt-At;if(rn<0||rn===1/0)return;pe.setup(ee,re,rt,oe,Je);let Zt,Ht=ce;if(Je!==null&&(Zt=C.get(Je),Ht=_e,Ht.setIndex(Zt)),ee.isMesh)re.wireframe===!0?(q.setLineWidth(re.wireframeLinewidth*he()),Ht.setMode(T.LINES)):Ht.setMode(T.TRIANGLES);else if(ee.isLine){let P=re.linewidth;P===void 0&&(P=1),q.setLineWidth(P*he()),ee.isLineSegments?Ht.setMode(T.LINES):ee.isLineLoop?Ht.setMode(T.LINE_LOOP):Ht.setMode(T.LINE_STRIP)}else ee.isPoints?Ht.setMode(T.POINTS):ee.isSprite&&Ht.setMode(T.TRIANGLES);if(ee.isBatchedMesh)if(ee._multiDrawInstances!==null)Zr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ht.renderMultiDrawInstances(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount,ee._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))Ht.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let P=ee._multiDrawStarts,Q=ee._multiDrawCounts,Z=ee._multiDrawCount,fe=Je?C.get(Je).bytesPerElement:1,Fe=se.get(re).currentProgram.getUniforms();for(let Ge=0;Ge<Z;Ge++)Fe.setValue(T,"_gl_DrawID",Ge),Ht.render(P[Ge]/fe,Q[Ge])}else if(ee.isInstancedMesh)Ht.renderInstances(At,rn,ee.count);else if(oe.isInstancedBufferGeometry){let P=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Q=Math.min(oe.instanceCount,P);Ht.renderInstances(At,rn,Q)}else Ht.render(At,rn)};function at(w,j,oe){w.transparent===!0&&w.side===pn&&w.forceSinglePass===!1?(w.side=Jn,w.needsUpdate=!0,wi(w,j,oe),w.side=Xn,w.needsUpdate=!0,wi(w,j,oe),w.side=pn):wi(w,j,oe)}this.compile=function(w,j,oe=null){oe===null&&(oe=w),p=ue.get(oe),p.init(j),S.push(p),oe.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),w!==oe&&w.traverseVisible(function(ee){ee.isLight&&ee.layers.test(j.layers)&&(p.pushLight(ee),ee.castShadow&&p.pushShadow(ee))}),p.setupLights();let re=new Set;return w.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Be=ee.material;if(Be)if(Array.isArray(Be))for(let Ye=0;Ye<Be.length;Ye++){let rt=Be[Ye];at(rt,oe,ee),re.add(rt)}else at(Be,oe,ee),re.add(Be)}),p=S.pop(),re},this.compileAsync=function(w,j,oe=null){let re=this.compile(w,j,oe);return new Promise(ee=>{function Be(){if(re.forEach(function(Ye){se.get(Ye).currentProgram.isReady()&&re.delete(Ye)}),re.size===0){ee(w);return}setTimeout(Be,10)}we.get("KHR_parallel_shader_compile")!==null?Be():setTimeout(Be,10)})};let je=null;function it(w){je&&je(w)}function yt(){zt.stop()}function Gt(){zt.start()}let zt=new hp;zt.setAnimationLoop(it),typeof self<"u"&&zt.setContext(self),this.setAnimationLoop=function(w){je=w,W.setAnimationLoop(w),w===null?zt.stop():zt.start()},W.addEventListener("sessionstart",yt),W.addEventListener("sessionend",Gt),this.render=function(w,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(j),j=W.getCamera()),w.isScene===!0&&w.onBeforeRender(y,w,j,U),p=ue.get(w,S.length),p.init(j),S.push(p),ie.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Xe.setFromProjectionMatrix(ie,Di,j.reversedDepth),G=this.localClippingEnabled,Le=ne.init(this.clippingPlanes,G),m=H.get(w,M.length),m.init(),M.push(m),W.enabled===!0&&W.isPresenting===!0){let Be=y.xr.getDepthSensingMesh();Be!==null&&Qt(Be,j,-1/0,y.sortObjects)}Qt(w,j,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Se,Ee),z=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,z&&me.addToRenderList(m,w),this.info.render.frame++,Le===!0&&ne.beginShadows();let oe=p.state.shadowsArray;ge.render(oe,w,j),Le===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let re=m.opaque,ee=m.transmissive;if(p.setupLights(),j.isArrayCamera){let Be=j.cameras;if(ee.length>0)for(let Ye=0,rt=Be.length;Ye<rt;Ye++){let Je=Be[Ye];Cn(re,ee,w,Je)}z&&me.render(w);for(let Ye=0,rt=Be.length;Ye<rt;Ye++){let Je=Be[Ye];Yt(m,w,Je,Je.viewport)}}else ee.length>0&&Cn(re,ee,w,j),z&&me.render(w),Yt(m,w,j);U!==null&&I===0&&(Oe.updateMultisampleRenderTarget(U),Oe.updateRenderTargetMipmap(U)),w.isScene===!0&&w.onAfterRender(y,w,j),pe.resetDefaultState(),b=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],Le===!0&&ne.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Qt(w,j,oe,re){if(w.visible===!1)return;if(w.layers.test(j.layers)){if(w.isGroup)oe=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(j);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Xe.intersectsSprite(w)){re&&Ie.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ie);let Ye=V.update(w),rt=w.material;rt.visible&&m.push(w,Ye,rt,oe,Ie.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Xe.intersectsObject(w))){let Ye=V.update(w),rt=w.material;if(re&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ie.copy(w.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),Ie.copy(Ye.boundingSphere.center)),Ie.applyMatrix4(w.matrixWorld).applyMatrix4(ie)),Array.isArray(rt)){let Je=Ye.groups;for(let lt=0,ft=Je.length;lt<ft;lt++){let ct=Je[lt],At=rt[ct.materialIndex];At&&At.visible&&m.push(w,Ye,At,oe,Ie.z,ct)}}else rt.visible&&m.push(w,Ye,rt,oe,Ie.z,null)}}let Be=w.children;for(let Ye=0,rt=Be.length;Ye<rt;Ye++)Qt(Be[Ye],j,oe,re)}function Yt(w,j,oe,re){let ee=w.opaque,Be=w.transmissive,Ye=w.transparent;p.setupLightsView(oe),Le===!0&&ne.setGlobalState(y.clippingPlanes,oe),re&&q.viewport(D.copy(re)),ee.length>0&&xi(ee,j,oe),Be.length>0&&xi(Be,j,oe),Ye.length>0&&xi(Ye,j,oe),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function Cn(w,j,oe,re){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new ii(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?es:Bn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace}));let Be=p.state.transmissionRenderTarget[re.id],Ye=re.viewport||D;Be.setSize(Ye.z*y.transmissionResolutionScale,Ye.w*y.transmissionResolutionScale);let rt=y.getRenderTarget(),Je=y.getActiveCubeFace(),lt=y.getActiveMipmapLevel();y.setRenderTarget(Be),y.getClearColor(X),$=y.getClearAlpha(),$<1&&y.setClearColor(16777215,.5),y.clear(),z&&me.render(oe);let ft=y.toneMapping;y.toneMapping=bs;let ct=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),Le===!0&&ne.setGlobalState(y.clippingPlanes,re),xi(w,oe,re),Oe.updateMultisampleRenderTarget(Be),Oe.updateRenderTargetMipmap(Be),we.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let kt=0,rn=j.length;kt<rn;kt++){let Zt=j[kt],Ht=Zt.object,P=Zt.geometry,Q=Zt.material,Z=Zt.group;if(Q.side===pn&&Ht.layers.test(re.layers)){let fe=Q.side;Q.side=Jn,Q.needsUpdate=!0,Vi(Ht,oe,re,P,Q,Z),Q.side=fe,Q.needsUpdate=!0,At=!0}}At===!0&&(Oe.updateMultisampleRenderTarget(Be),Oe.updateRenderTargetMipmap(Be))}y.setRenderTarget(rt,Je,lt),y.setClearColor(X,$),ct!==void 0&&(re.viewport=ct),y.toneMapping=ft}function xi(w,j,oe){let re=j.isScene===!0?j.overrideMaterial:null;for(let ee=0,Be=w.length;ee<Be;ee++){let Ye=w[ee],rt=Ye.object,Je=Ye.geometry,lt=Ye.group,ft=Ye.material;ft.allowOverride===!0&&re!==null&&(ft=re),rt.layers.test(oe.layers)&&Vi(rt,j,oe,Je,ft,lt)}}function Vi(w,j,oe,re,ee,Be){w.onBeforeRender(y,j,oe,re,ee,Be),w.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),ee.onBeforeRender(y,j,oe,re,w,Be),ee.transparent===!0&&ee.side===pn&&ee.forceSinglePass===!1?(ee.side=Jn,ee.needsUpdate=!0,y.renderBufferDirect(oe,j,re,ee,w,Be),ee.side=Xn,ee.needsUpdate=!0,y.renderBufferDirect(oe,j,re,ee,w,Be),ee.side=pn):y.renderBufferDirect(oe,j,re,ee,w,Be),w.onAfterRender(y,j,oe,re,ee,Be)}function wi(w,j,oe){j.isScene!==!0&&(j=De);let re=se.get(w),ee=p.state.lights,Be=p.state.shadowsArray,Ye=ee.state.version,rt=N.getParameters(w,ee.state,Be,j,oe),Je=N.getProgramCacheKey(rt),lt=re.programs;re.environment=w.isMeshStandardMaterial?j.environment:null,re.fog=j.fog,re.envMap=(w.isMeshStandardMaterial?We:Pe).get(w.envMap||re.environment),re.envMapRotation=re.environment!==null&&w.envMap===null?j.environmentRotation:w.envMapRotation,lt===void 0&&(w.addEventListener("dispose",te),lt=new Map,re.programs=lt);let ft=lt.get(Je);if(ft!==void 0){if(re.currentProgram===ft&&re.lightsStateVersion===Ye)return Te(w,rt),ft}else rt.uniforms=N.getUniforms(w),w.onBeforeCompile(rt,y),ft=N.acquireProgram(rt,Je),lt.set(Je,ft),re.uniforms=rt.uniforms;let ct=re.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ct.clippingPlanes=ne.uniform),Te(w,rt),re.needsLights=Bt(w),re.lightsStateVersion=Ye,re.needsLights&&(ct.ambientLightColor.value=ee.state.ambient,ct.lightProbe.value=ee.state.probe,ct.directionalLights.value=ee.state.directional,ct.directionalLightShadows.value=ee.state.directionalShadow,ct.spotLights.value=ee.state.spot,ct.spotLightShadows.value=ee.state.spotShadow,ct.rectAreaLights.value=ee.state.rectArea,ct.ltc_1.value=ee.state.rectAreaLTC1,ct.ltc_2.value=ee.state.rectAreaLTC2,ct.pointLights.value=ee.state.point,ct.pointLightShadows.value=ee.state.pointShadow,ct.hemisphereLights.value=ee.state.hemi,ct.directionalShadowMap.value=ee.state.directionalShadowMap,ct.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,ct.spotShadowMap.value=ee.state.spotShadowMap,ct.spotLightMatrix.value=ee.state.spotLightMatrix,ct.spotLightMap.value=ee.state.spotLightMap,ct.pointShadowMap.value=ee.state.pointShadowMap,ct.pointShadowMatrix.value=ee.state.pointShadowMatrix),re.currentProgram=ft,re.uniformsList=null,ft}function vi(w){if(w.uniformsList===null){let j=w.currentProgram.getUniforms();w.uniformsList=mo.seqWithValue(j.seq,w.uniforms)}return w.uniformsList}function Te(w,j){let oe=se.get(w);oe.outputColorSpace=j.outputColorSpace,oe.batching=j.batching,oe.batchingColor=j.batchingColor,oe.instancing=j.instancing,oe.instancingColor=j.instancingColor,oe.instancingMorph=j.instancingMorph,oe.skinning=j.skinning,oe.morphTargets=j.morphTargets,oe.morphNormals=j.morphNormals,oe.morphColors=j.morphColors,oe.morphTargetsCount=j.morphTargetsCount,oe.numClippingPlanes=j.numClippingPlanes,oe.numIntersection=j.numClipIntersection,oe.vertexAlphas=j.vertexAlphas,oe.vertexTangents=j.vertexTangents,oe.toneMapping=j.toneMapping}function Ve(w,j,oe,re,ee){j.isScene!==!0&&(j=De),Oe.resetTextureUnits();let Be=j.fog,Ye=re.isMeshStandardMaterial?j.environment:null,rt=U===null?y.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:On,Je=(re.isMeshStandardMaterial?We:Pe).get(re.envMap||Ye),lt=re.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,ft=!!oe.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),ct=!!oe.morphAttributes.position,At=!!oe.morphAttributes.normal,kt=!!oe.morphAttributes.color,rn=bs;re.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(rn=y.toneMapping);let Zt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,Ht=Zt!==void 0?Zt.length:0,P=se.get(re),Q=p.state.lights;if(Le===!0&&(G===!0||w!==v)){let $e=w===v&&re.id===b;ne.setState(re,w,$e)}let Z=!1;re.version===P.__version?(P.needsLights&&P.lightsStateVersion!==Q.state.version||P.outputColorSpace!==rt||ee.isBatchedMesh&&P.batching===!1||!ee.isBatchedMesh&&P.batching===!0||ee.isBatchedMesh&&P.batchingColor===!0&&ee.colorTexture===null||ee.isBatchedMesh&&P.batchingColor===!1&&ee.colorTexture!==null||ee.isInstancedMesh&&P.instancing===!1||!ee.isInstancedMesh&&P.instancing===!0||ee.isSkinnedMesh&&P.skinning===!1||!ee.isSkinnedMesh&&P.skinning===!0||ee.isInstancedMesh&&P.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&P.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&P.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&P.instancingMorph===!1&&ee.morphTexture!==null||P.envMap!==Je||re.fog===!0&&P.fog!==Be||P.numClippingPlanes!==void 0&&(P.numClippingPlanes!==ne.numPlanes||P.numIntersection!==ne.numIntersection)||P.vertexAlphas!==lt||P.vertexTangents!==ft||P.morphTargets!==ct||P.morphNormals!==At||P.morphColors!==kt||P.toneMapping!==rn||P.morphTargetsCount!==Ht)&&(Z=!0):(Z=!0,P.__version=re.version);let fe=P.currentProgram;Z===!0&&(fe=wi(re,j,ee));let Fe=!1,Ge=!1,Ne=!1,He=fe.getUniforms(),Ze=P.uniforms;if(q.useProgram(fe.program)&&(Fe=!0,Ge=!0,Ne=!0),re.id!==b&&(b=re.id,Ge=!0),Fe||v!==w){q.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),He.setValue(T,"projectionMatrix",w.projectionMatrix),He.setValue(T,"viewMatrix",w.matrixWorldInverse);let qe=He.map.cameraPosition;qe!==void 0&&qe.setValue(T,ve.setFromMatrixPosition(w.matrixWorld)),K.logarithmicDepthBuffer&&He.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&He.setValue(T,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Ge=!0,Ne=!0)}if(ee.isSkinnedMesh){He.setOptional(T,ee,"bindMatrix"),He.setOptional(T,ee,"bindMatrixInverse");let $e=ee.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),He.setValue(T,"boneTexture",$e.boneTexture,Oe))}ee.isBatchedMesh&&(He.setOptional(T,ee,"batchingTexture"),He.setValue(T,"batchingTexture",ee._matricesTexture,Oe),He.setOptional(T,ee,"batchingIdTexture"),He.setValue(T,"batchingIdTexture",ee._indirectTexture,Oe),He.setOptional(T,ee,"batchingColorTexture"),ee._colorsTexture!==null&&He.setValue(T,"batchingColorTexture",ee._colorsTexture,Oe));let st=oe.morphAttributes;if((st.position!==void 0||st.normal!==void 0||st.color!==void 0)&&de.update(ee,oe,fe),(Ge||P.receiveShadow!==ee.receiveShadow)&&(P.receiveShadow=ee.receiveShadow,He.setValue(T,"receiveShadow",ee.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Ze.envMap.value=Je,Ze.flipEnvMap.value=Je.isCubeTexture&&Je.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&j.environment!==null&&(Ze.envMapIntensity.value=j.environmentIntensity),Ge&&(He.setValue(T,"toneMappingExposure",y.toneMappingExposure),P.needsLights&&pt(Ze,Ne),Be&&re.fog===!0&&J.refreshFogUniforms(Ze,Be),J.refreshMaterialUniforms(Ze,re,B,le,p.state.transmissionRenderTarget[w.id]),mo.upload(T,vi(P),Ze,Oe)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(mo.upload(T,vi(P),Ze,Oe),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&He.setValue(T,"center",ee.center),He.setValue(T,"modelViewMatrix",ee.modelViewMatrix),He.setValue(T,"normalMatrix",ee.normalMatrix),He.setValue(T,"modelMatrix",ee.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){let $e=re.uniformsGroups;for(let qe=0,ot=$e.length;qe<ot;qe++){let Qe=$e[qe];ze.update(Qe,fe),ze.bind(Qe,fe)}}return fe}function pt(w,j){w.ambientLightColor.needsUpdate=j,w.lightProbe.needsUpdate=j,w.directionalLights.needsUpdate=j,w.directionalLightShadows.needsUpdate=j,w.pointLights.needsUpdate=j,w.pointLightShadows.needsUpdate=j,w.spotLights.needsUpdate=j,w.spotLightShadows.needsUpdate=j,w.rectAreaLights.needsUpdate=j,w.hemisphereLights.needsUpdate=j}function Bt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(w,j,oe){let re=se.get(w);re.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,re.__autoAllocateDepthBuffer===!1&&(re.__useRenderToTexture=!1),se.get(w.texture).__webglTexture=j,se.get(w.depthTexture).__webglTexture=re.__autoAllocateDepthBuffer?void 0:oe,re.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,j){let oe=se.get(w);oe.__webglFramebuffer=j,oe.__useDefaultFramebuffer=j===void 0};let un=T.createFramebuffer();this.setRenderTarget=function(w,j=0,oe=0){U=w,E=j,I=oe;let re=!0,ee=null,Be=!1,Ye=!1;if(w){let Je=se.get(w);if(Je.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(T.FRAMEBUFFER,null),re=!1;else if(Je.__webglFramebuffer===void 0)Oe.setupRenderTarget(w);else if(Je.__hasExternalTextures)Oe.rebindTextures(w,se.get(w.texture).__webglTexture,se.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ct=w.depthTexture;if(Je.__boundDepthTexture!==ct){if(ct!==null&&se.has(ct)&&(w.width!==ct.image.width||w.height!==ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(w)}}let lt=w.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Ye=!0);let ft=se.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ft[j])?ee=ft[j][oe]:ee=ft[j],Be=!0):w.samples>0&&Oe.useMultisampledRTT(w)===!1?ee=se.get(w).__webglMultisampledFramebuffer:Array.isArray(ft)?ee=ft[oe]:ee=ft,D.copy(w.viewport),L.copy(w.scissor),O=w.scissorTest}else D.copy(Ae).multiplyScalar(B).floor(),L.copy(Ue).multiplyScalar(B).floor(),O=ke;if(oe!==0&&(ee=un),q.bindFramebuffer(T.FRAMEBUFFER,ee)&&re&&q.drawBuffers(w,ee),q.viewport(D),q.scissor(L),q.setScissorTest(O),Be){let Je=se.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+j,Je.__webglTexture,oe)}else if(Ye){let Je=j;for(let lt=0;lt<w.textures.length;lt++){let ft=se.get(w.textures[lt]);T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0+lt,ft.__webglTexture,oe,Je)}}else if(w!==null&&oe!==0){let Je=se.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Je.__webglTexture,oe)}b=-1},this.readRenderTargetPixels=function(w,j,oe,re,ee,Be,Ye,rt=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Je=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ye!==void 0&&(Je=Je[Ye]),Je){q.bindFramebuffer(T.FRAMEBUFFER,Je);try{let lt=w.textures[rt],ft=lt.format,ct=lt.type;if(!K.textureFormatReadable(ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=w.width-re&&oe>=0&&oe<=w.height-ee&&(w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+rt),T.readPixels(j,oe,re,ee,Ce.convert(ft),Ce.convert(ct),Be))}finally{let lt=U!==null?se.get(U).__webglFramebuffer:null;q.bindFramebuffer(T.FRAMEBUFFER,lt)}}},this.readRenderTargetPixelsAsync=async function(w,j,oe,re,ee,Be,Ye,rt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Je=se.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ye!==void 0&&(Je=Je[Ye]),Je)if(j>=0&&j<=w.width-re&&oe>=0&&oe<=w.height-ee){q.bindFramebuffer(T.FRAMEBUFFER,Je);let lt=w.textures[rt],ft=lt.format,ct=lt.type;if(!K.textureFormatReadable(ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let At=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,At),T.bufferData(T.PIXEL_PACK_BUFFER,Be.byteLength,T.STREAM_READ),w.textures.length>1&&T.readBuffer(T.COLOR_ATTACHMENT0+rt),T.readPixels(j,oe,re,ee,Ce.convert(ft),Ce.convert(ct),0);let kt=U!==null?se.get(U).__webglFramebuffer:null;q.bindFramebuffer(T.FRAMEBUFFER,kt);let rn=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Uf(T,rn,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,At),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,Be),T.deleteBuffer(At),T.deleteSync(rn),Be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,j=null,oe=0){let re=Math.pow(2,-oe),ee=Math.floor(w.image.width*re),Be=Math.floor(w.image.height*re),Ye=j!==null?j.x:0,rt=j!==null?j.y:0;Oe.setTexture2D(w,0),T.copyTexSubImage2D(T.TEXTURE_2D,oe,0,0,Ye,rt,ee,Be),q.unbindTexture()};let ni=T.createFramebuffer(),cn=T.createFramebuffer();this.copyTextureToTexture=function(w,j,oe=null,re=null,ee=0,Be=null){Be===null&&(ee!==0?(Zr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Be=ee,ee=0):Be=0);let Ye,rt,Je,lt,ft,ct,At,kt,rn,Zt=w.isCompressedTexture?w.mipmaps[Be]:w.image;if(oe!==null)Ye=oe.max.x-oe.min.x,rt=oe.max.y-oe.min.y,Je=oe.isBox3?oe.max.z-oe.min.z:1,lt=oe.min.x,ft=oe.min.y,ct=oe.isBox3?oe.min.z:0;else{let st=Math.pow(2,-ee);Ye=Math.floor(Zt.width*st),rt=Math.floor(Zt.height*st),w.isDataArrayTexture?Je=Zt.depth:w.isData3DTexture?Je=Math.floor(Zt.depth*st):Je=1,lt=0,ft=0,ct=0}re!==null?(At=re.x,kt=re.y,rn=re.z):(At=0,kt=0,rn=0);let Ht=Ce.convert(j.format),P=Ce.convert(j.type),Q;j.isData3DTexture?(Oe.setTexture3D(j,0),Q=T.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Oe.setTexture2DArray(j,0),Q=T.TEXTURE_2D_ARRAY):(Oe.setTexture2D(j,0),Q=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,j.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,j.unpackAlignment);let Z=T.getParameter(T.UNPACK_ROW_LENGTH),fe=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Fe=T.getParameter(T.UNPACK_SKIP_PIXELS),Ge=T.getParameter(T.UNPACK_SKIP_ROWS),Ne=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,Zt.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Zt.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,lt),T.pixelStorei(T.UNPACK_SKIP_ROWS,ft),T.pixelStorei(T.UNPACK_SKIP_IMAGES,ct);let He=w.isDataArrayTexture||w.isData3DTexture,Ze=j.isDataArrayTexture||j.isData3DTexture;if(w.isDepthTexture){let st=se.get(w),$e=se.get(j),qe=se.get(st.__renderTarget),ot=se.get($e.__renderTarget);q.bindFramebuffer(T.READ_FRAMEBUFFER,qe.__webglFramebuffer),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Qe=0;Qe<Je;Qe++)He&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,se.get(w).__webglTexture,ee,ct+Qe),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,se.get(j).__webglTexture,Be,rn+Qe)),T.blitFramebuffer(lt,ft,Ye,rt,At,kt,Ye,rt,T.DEPTH_BUFFER_BIT,T.NEAREST);q.bindFramebuffer(T.READ_FRAMEBUFFER,null),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(ee!==0||w.isRenderTargetTexture||se.has(w)){let st=se.get(w),$e=se.get(j);q.bindFramebuffer(T.READ_FRAMEBUFFER,ni),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,cn);for(let qe=0;qe<Je;qe++)He?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,st.__webglTexture,ee,ct+qe):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,st.__webglTexture,ee),Ze?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,$e.__webglTexture,Be,rn+qe):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,$e.__webglTexture,Be),ee!==0?T.blitFramebuffer(lt,ft,Ye,rt,At,kt,Ye,rt,T.COLOR_BUFFER_BIT,T.NEAREST):Ze?T.copyTexSubImage3D(Q,Be,At,kt,rn+qe,lt,ft,Ye,rt):T.copyTexSubImage2D(Q,Be,At,kt,lt,ft,Ye,rt);q.bindFramebuffer(T.READ_FRAMEBUFFER,null),q.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else Ze?w.isDataTexture||w.isData3DTexture?T.texSubImage3D(Q,Be,At,kt,rn,Ye,rt,Je,Ht,P,Zt.data):j.isCompressedArrayTexture?T.compressedTexSubImage3D(Q,Be,At,kt,rn,Ye,rt,Je,Ht,Zt.data):T.texSubImage3D(Q,Be,At,kt,rn,Ye,rt,Je,Ht,P,Zt):w.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Be,At,kt,Ye,rt,Ht,P,Zt.data):w.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Be,At,kt,Zt.width,Zt.height,Ht,Zt.data):T.texSubImage2D(T.TEXTURE_2D,Be,At,kt,Ye,rt,Ht,P,Zt);T.pixelStorei(T.UNPACK_ROW_LENGTH,Z),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,fe),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Fe),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ge),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Ne),Be===0&&j.generateMipmaps&&T.generateMipmap(Q),q.unbindTexture()},this.initRenderTarget=function(w){se.get(w).__webglFramebuffer===void 0&&Oe.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Oe.setTextureCube(w,0):w.isData3DTexture?Oe.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Oe.setTexture2DArray(w,0):Oe.setTexture2D(w,0),q.unbindTexture()},this.resetState=function(){E=0,I=0,U=null,q.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var mp={type:"change"},cu={type:"start"},xp={type:"end"},vl=new mi,gp=new Wn,u_=Math.cos(70*aa.DEG2RAD),Tn=new F,hi=2*Math.PI,$t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},au=1e-6,yl=class extends Qo{constructor(e,t=null){super(e,t),this.state=$t.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Bs.ROTATE,MIDDLE:Bs.DOLLY,RIGHT:Bs.PAN},this.touches={ONE:Bi.ROTATE,TWO:Bi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new vn,this._lastTargetPosition=new F,this._quat=new vn().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ro,this._sphericalDelta=new ro,this._scale=1,this._panOffset=new F,this._rotateStart=new tt,this._rotateEnd=new tt,this._rotateDelta=new tt,this._panStart=new tt,this._panEnd=new tt,this._panDelta=new tt,this._dollyStart=new tt,this._dollyEnd=new tt,this._dollyDelta=new tt,this._dollyDirection=new F,this._mouse=new tt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=f_.bind(this),this._onPointerDown=d_.bind(this),this._onPointerUp=p_.bind(this),this._onContextMenu=M_.bind(this),this._onMouseWheel=x_.bind(this),this._onKeyDown=v_.bind(this),this._onTouchStart=y_.bind(this),this._onTouchMove=__.bind(this),this._onMouseDown=m_.bind(this),this._onMouseMove=g_.bind(this),this._interceptControlDown=b_.bind(this),this._interceptControlUp=S_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(mp),this.update(),this.state=$t.NONE}update(e=null){let t=this.object.position;Tn.copy(t).sub(this.target),Tn.applyQuaternion(this._quat),this._spherical.setFromVector3(Tn),this.autoRotate&&this.state===$t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=hi:n>Math.PI&&(n-=hi),s<-Math.PI?s+=hi:s>Math.PI&&(s-=hi),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Tn.setFromSpherical(this._spherical),Tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Tn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(vl.origin.copy(this.object.position),vl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(vl.direction))<u_?this.object.lookAt(this.target):(gp.setFromNormalAndCoplanarPoint(this.object.up,this.target),vl.intersectPlane(gp,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>au||8*(1-this._lastQuaternion.dot(this.object.quaternion))>au||this._lastTargetPosition.distanceToSquared(this.target)>au?(this.dispatchEvent(mp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?hi/60*this.autoRotateSpeed*e:hi/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Tn.setFromMatrixColumn(t,0),Tn.multiplyScalar(-e),this._panOffset.add(Tn)}_panUp(e,t){this.screenSpacePanning===!0?Tn.setFromMatrixColumn(t,1):(Tn.setFromMatrixColumn(t,0),Tn.crossVectors(this.object.up,Tn)),Tn.multiplyScalar(e),this._panOffset.add(Tn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Tn.copy(s).sub(this.target);let r=Tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hi*this._rotateDelta.x/t.clientHeight),this._rotateUp(hi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-hi*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(hi*this._rotateDelta.x/t.clientHeight),this._rotateUp(hi*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new tt,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function d_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function f_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function p_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(xp),this.state=$t.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function m_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Bs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=$t.DOLLY;break;case Bs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=$t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=$t.ROTATE}break;case Bs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=$t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=$t.PAN}break;default:this.state=$t.NONE}this.state!==$t.NONE&&this.dispatchEvent(cu)}function g_(i){switch(this.state){case $t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case $t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case $t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function x_(i){this.enabled===!1||this.enableZoom===!1||this.state!==$t.NONE||(i.preventDefault(),this.dispatchEvent(cu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(xp))}function v_(i){this.enabled!==!1&&this._handleKeyDown(i)}function y_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Bi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=$t.TOUCH_ROTATE;break;case Bi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=$t.TOUCH_PAN;break;default:this.state=$t.NONE}break;case 2:switch(this.touches.TWO){case Bi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=$t.TOUCH_DOLLY_PAN;break;case Bi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=$t.TOUCH_DOLLY_ROTATE;break;default:this.state=$t.NONE}break;default:this.state=$t.NONE}this.state!==$t.NONE&&this.dispatchEvent(cu)}function __(i){switch(this._trackPointer(i),this.state){case $t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case $t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case $t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case $t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=$t.NONE}}function M_(i){this.enabled!==!1&&i.preventDefault()}function b_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function S_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var qt=Math.round(140)+1;var vp=14,xo=14,lu=-8.5,mn=Math.PI*2,_p=i=>Math.max(0,Math.min(1,i)),hu=(i,e,t)=>i+(e-i)*t,Nn=(i,e,t)=>{let n=_p((t-i)/(e-i));return n*n*(3-2*n)},zs=(i,e,t,n,s,r)=>Math.exp(-(((i-t)/s)**2+((e-n)/r)**2)),Mp=i=>2.8+.3*Math.cos(mn*i/28);function vo(i){return-1.16-1.52*Math.cos((i-.48)*.43)+.43*Math.sin(i*.83+.4)+.15*Math.sin(i*1.64)+Nn(9,14,Math.abs(i))*(i<0?2.5:1.72)*Math.exp(-(((Math.abs(i)-12.8)/2.6)**2))-Mp(i)}function kn(i,e){let t=i-vo(e),n=-t;if(t>=0){let u=-3.42*(1-Math.exp(-t*.117))-.26*Nn(3,11,t),h=.6*zs(i,e,6,-4.8,3.35,2.1)+.28*zs(i,e,7.3,7.2,2.35,2.1),d=.07*Math.sin(.88*i+.27*e)*Math.sin(.65*e+.22*i)+.035*Math.sin(2.4*e+.82*i),f=Nn(9,10.8,Math.abs(e)),g=Nn(12,14,i),x=.54*zs(i,e,10.6,-10.2,2.8,1.5)+.42*zs(i,e,11.1,9.8,3,1.8);return 0+u+Nn(0,3.5,t)*(h+d+f*(x+.32*Math.sin(e*.65)*Math.sin(i*.51))-g*.11*Math.sin(e*.44))}let s=1.06*Nn(3.6,8.9,n),r=.16*n+(.42*Math.sin(e*.38-.5)+.16*Math.sin(i*.91+e*.37))*Nn(2.8,8,n),o=1.45*zs(i,e,-7.8,-6,3.45,2.6)+.6*zs(i,e,-8.2,6.1,2.8,2.4),a=Nn(9,11,Math.abs(e)),c=Nn(12,14,-i),l=.63*zs(i,e,-8.3,-10.5,3.6,2.5)+.48*zs(i,e,-8.8,10.9,2.7,2.4)+.28*Math.sin(.43*e-.81)*Math.cos(.66*i);return 0+s+r+Nn(.6,4.4,n)*o+Nn(.45,3.2,n)*(.035*Math.sin(1.72*i+e*.46)+.04*Math.sin(i*.64-e*1.3))+Nn(2.5,6.5,n)*(a*l-c*.3)}var uu=[[5.6,-4.15,1.52,.77],[7.3,-4.15,1.5,.78],[1.95,6.65,1.3,.56],[6.8,5.85,.91,.47],[10.6,-10.2,1.7,.95],[11.1,9.8,1.55,.75],[2.9,-11.65,1,.54],[3.6,11.35,1.25,.52]],Ut=i=>new et(i);function yp(i){return()=>{i|=0,i=i+1831565813|0;let e=Math.imul(i^i>>>15,1|i);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var vr=class{constructor(){this.p=[],this.col=[]}tri(e,t,n,s,r=s,o=s){this.p.push(...e,...t,...n),this.col.push(s.r,s.g,s.b,r.r,r.g,r.b,o.r,o.g,o.b)}quad(e,t,n,s,r){this.tri(e,t,n,r),this.tri(e,n,s,r)}geom(){let e=new Dt;return e.setAttribute("position",new It(this.p,3)),e.setAttribute("color",new It(this.col,3)),e.computeVertexNormals(),e.computeBoundingSphere(),e}};function la(i,e,t,n,s=!1){if(!i.p.length)return null;let r=new Nt(i.geom(),e);return r.name=t,r.receiveShadow=!0,r.castShadow=s,n.add(r),r}var gt=(i,e,t)=>hu(e,t,i()),ki=(i,e,t)=>i.clone().lerp(e,_p(t));function bp(i){let e=new dn;e.name="Tidal notch \xB7 earth / reef / palms",i.add(e);let t=yp(1828317),n=new Ln({vertexColors:!0,roughness:.88,metalness:0,side:pn}),s=new Ln({vertexColors:!0,roughness:.94}),r=new oi(new Uint8Array([98,98,98,255]),1,1);r.needsUpdate=!0;let o=null,a=!0,c={value:r};typeof document<"u"&&new or().load("./assets/shore-sand-03.webp",P=>{if(!a){P.dispose();return}P.wrapS=P.wrapT=Xi,P.anisotropy=4,P.colorSpace=zi,P.needsUpdate=!0,o=P,c.value=P},void 0,()=>{}),s.onBeforeCompile=P=>{P.uniforms.uShoreSand=c,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vShoreGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShoreGround = position;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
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
    `)},s.customProgramCacheKey=()=>"shoregrain-v4-waterline";let l=Ut(15387796),u=Ut(12033138),h=Ut(9868410),d=Ut(14143919),f=Ut(9218656),g=Ut(6785366);function x(P,Q){let Z=vo(Q)-P;return Nn(4.65,7.1,Z+.45*Math.sin(Q*.88)+.38*Math.sin(Q*.39+P*1.4))}let m=qt-1,p=qt-1,M=[],S=[],y=[];for(let P=0;P<=p;P++){let Q=-14+P*.2;for(let Z=0;Z<=m;Z++){let fe=-14+Z*.2,Fe=kn(fe,Q),Ge=x(fe,Q);M.push(fe,Fe,Q);let Ne=.5+.26*Math.sin(fe*.88+Q*.4)+.18*Math.sin(Q*1.3-fe*.31),He=ki(u,l,Nn(.02,.53,Fe+.05*Math.sin(Q*1.46)));if(Fe<0&&He.lerp(ki(h,d,.4+Ne*.6),Nn(0,1.85,-Fe)),He.lerp(ki(g,f,Ne),Ge).multiplyScalar(.96+.055*Ne),S.push(He.r,He.g,He.b),Z<m&&P<p){let Ze=P*(m+1)+Z,st=Ze+1,$e=Ze+m+1,qe=$e+1;y.push(Ze,$e,st,st,$e,qe)}}}let R=new Dt;R.setAttribute("position",new It(M,3)),R.setAttribute("color",new It(S,3)),R.setIndex(y),R.computeVertexNormals(),R.computeBoundingSphere();let E=new Nt(R,s);E.castShadow=!0,E.receiveShadow=!0,E.name="Continuous beach, grass dune and bathymetry",e.add(E);let I=new Ln({roughness:.98,metalness:0,side:Xn}),U=["#77776b","#8e8676","#ab9277","#857f70","#bbaa8a","#c8b38c","#7e7152","#a98d65"].map(Ut);I.onBeforeCompile=P=>{P.uniforms.uGeoColors={value:U},P.uniforms.uCutSand=c,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
      attribute vec2 cutProfile;varying vec3 vGeoP;varying vec2 vCutProfile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vGeoP=position;vCutProfile=cutProfile;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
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
    `)},I.customProgramCacheKey=()=>"coast-geology-v4";let b=[],v=[],D=[];function L(P,Q,Z){let fe=b.length/3;return b.push(P,Q,Z),v.push(kn(P,Z),x(P,Z)),fe}let O=[];for(let P=0;P<m;P++)O.push(P);for(let P=0;P<p;P++)O.push(P*(m+1)+m);for(let P=m;P>0;P--)O.push(p*(m+1)+P);for(let P=p;P>0;P--)O.push(P*(m+1));for(let P=0;P<O.length;P++){let Q=O[P]*3,Z=M[Q],fe=M[Q+2];L(Z,lu,fe),L(Z,M[Q+1],fe)}let X=L(0,lu,0);for(let P=0;P<O.length;P++){let Q=(P+1)%O.length,Z=P*2,fe=Q*2;D.push(Z,Z+1,fe,fe,Z+1,fe+1,X,Z,fe)}let $=new Dt;$.setAttribute("position",new It(b,3)),$.setAttribute("cutProfile",new It(v,2)),$.setIndex(D);let k=$.toNonIndexed();$.dispose(),k.computeVertexNormals(),k.computeBoundingSphere();let le=new Nt(k,I);le.name="Continuous lithology \xB7 inclined sandstone, silt and weathered soil",le.castShadow=!0,le.receiveShadow=!0,e.add(le);let B=new vr,Se=[],Ee=[["#68665c","#aaa48c"],["#73756a","#b2aaa0"],["#646c66","#aca993"],["#8c7967","#c1ae91"],["#797b70","#bbaf91"]].map(P=>P.map(Ut));function Ae(P,Q,Z,fe,Fe,Ge,Ne,He=0){let Ze=B.p.length/9,st=kn(P,Q)-.08*Fe-He,$e=7+Math.floor(t()*4),qe=t()*mn,ot=Array.from({length:$e},()=>gt(t,.82,1.15)),Qe=Array.from({length:$e},()=>gt(t,-.16,.16)),_t=Array.from({length:$e},()=>gt(t,.78,1.19)),ht=Math.cos(Ge),Ot=Math.sin(Ge),Kt=Ee[Ne%Ee.length],sn=Ut("#677872"),mt=gt(t,-.2,.2),jt=gt(t,-.08,.08),Vt=[[.76,-.14],[1,.13],[.91,.57],[.58,.86],[.29,.98]].map(([xt,Mn],Es)=>ot.map((Ti,Ei)=>{let as=qe+(Ei+Qe[Ei])/$e*mn,Ai=Z*(Math.cos(as)*xt*Ti+Mn*mt),Cr=fe*(Math.sin(as)*xt*Ti+Mn*jt);return[P+ht*Ai-Ot*Cr,st+Fe*(Mn*_t[Ei]+.052*Math.sin(as*2)),Q+Ot*Ai+ht*Cr]}));for(let xt=0;xt<4;xt++)for(let Mn=0;Mn<$e;Mn++){let Es=(Mn+1)%$e,Ti=.2+xt*.15+.09*Math.cos(Mn*2.9+xt*.41)+gt(t,-.07,.07),Ei=ki(Kt[0],Kt[1],Ti);st+Fe*xt/4<.09&&Ei.lerp(sn,.33),B.quad(Vt[xt][Mn],Vt[xt+1][Mn],Vt[xt+1][Es],Vt[xt][Es],Ei)}let Yn=[P+Z*mt*.9,st+Fe*1.03,Q+fe*jt*.9];for(let xt=0;xt<$e;xt++)B.tri(Vt[4][xt],Yn,Vt[4][(xt+1)%$e],ki(Kt[0],Kt[1],.73+t()*.12));Se.push({first:Ze,end:B.p.length/9,last:-1/0})}function Ue(P){return P.map(Q=>[Q[0]-Mp(Q[1]),...Q.slice(1)])}let ke=Ue([[-5.75,-5,1.72,1.18,1.82,-.39,1],[-3.92,-6.35,1.14,.95,1.12,.22,0],[-4.3,-4.82,.98,.8,.84,-.54,2],[-4.85,5.65,1.38,.94,1.21,.31,3],[-3.72,5.85,.94,.71,.7,-.3,0],[-5.57,6.69,.76,.55,.57,.42,1]]),Xe=[[1.35,6.45,.96,.73,.49,.22,0],[2.63,6.81,.69,.44,.38,-.25,1],[5.6,-4.15,1.15,.92,.78,.35,2],[6.8,-4.51,.74,.55,.62,.15,2],[7.72,-4.02,.6,.52,.42,-.24,0],[6.83,5.85,.69,.45,.37,.16,2],[2.9,-11.65,.72,.55,.49,.48,0],[10.6,-10.2,1.35,1.02,.8,.42,2],[11.4,-10.4,.69,.62,.52,-.27,1],[3.6,11.35,1.05,.79,.44,-.13,3],[11.1,9.8,1.17,.92,.66,.32,2],[11.9,9.5,.67,.61,.49,-.26,0]],Le=Ue([[-6.25,-10.8,1.1,.91,1.03,.34,1],[-4.7,-10.72,.81,.66,.61,.46,0],[-7.65,11.65,.79,.63,.61,-.56,1],[-4.95,11.35,.68,.57,.43,.38,3]]);for(let P of[...ke,...Le,...Xe])Ae(...P);function G(P,Q,Z,fe,Fe,Ge){for(let Ne=0;Ne<Q;Ne++){let He=P[Math.floor(t()*P.length)],Ze=t()*mn,st=gt(t,.9,1.67),$e=He[0]+Math.cos(Ze)*st*He[2],qe=He[1]+Math.sin(Ze)*st*He[3],ot=gt(t,Z,fe),Qe=kn($e,qe);Math.abs($e)>vp-.75||Math.abs(qe)>xo-.75||Qe<Fe||Qe>Ge||Ae($e,qe,ot*1.1,ot*.8,ot*gt(t,.4,.75),Ze,Ne%5)}}G([...ke,...Le],37,.065,.22,.08,5),G(Xe,77,.065,.24,-5,-.47);for(let P=0;P<98;P++){let Q=gt(t,-xo+.45,xo-.45),Z=vo(Q)-gt(t,.64,2.15)-.16*Math.sin(Q*1.6),fe=gt(t,.025,.091);.5+.5*Math.sin(Q*1.44)<.2&&t()<.8||Ae(Z,Q,fe*1.3,fe*.74,fe*gt(t,.25,.51),t()*mn,P%5)}let ie=n.clone(),ve={value:new tt(-1,0)};ie.onBeforeCompile=P=>{P.uniforms.uWeatheredDetail=c,P.uniforms.uStoneTap=ve,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
attribute float stoneId;varying vec3 vStoneP;varying float vStoneId;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStoneP=position;vStoneId=stoneId;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D uWeatheredDetail;uniform vec2 uStoneTap;varying vec3 vStoneP;varying float vStoneId;`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 p=vStoneP,w=abs(normalize(cross(dFdx(p),dFdy(p))));w=max(w,vec3(.0001));w/=w.x+w.y+w.z;
      float grain=dot(vec3(texture2D(uWeatheredDetail,p.yz*.88).r,texture2D(uWeatheredDetail,p.xz*.88).r,texture2D(uWeatheredDetail,p.xy*.88).r),w)-.3831;
      diffuseColor.rgb*=1.+.72*grain+.035*sin(p.x*5.2+p.y*8.5+p.z*1.54)*grain;
      // A readable, quick warm highlight affects only the tapped stone. No
      // geometry displacement, no collision, depth or shadow silhouette change.
      float tapped=(1.-step(.35,abs(vStoneId-uStoneTap.x)))*uStoneTap.y;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*1.6+vec3(.080,.050,.025),tapped);
    `)},ie.customProgramCacheKey=()=>"coast-realstone-tap-v2";let Ie=la(B,ie,"Weathered reef and sandstone ledges",e,!0),De=new Float32Array(Ie.geometry.attributes.position.count);for(let P=0;P<Se.length;P++)De.fill(P,Se[P].first*3,Se[P].end*3);Ie.geometry.setAttribute("stoneId",new Mt(De,1));let z=new vr,he=new vr,T=["#728747","#87954d","#9ba353","#668258","#81a26a","#b4a263"].map(Ut),xe=["#4f8471","#66917c","#568877","#79957b"].map(Ut),we=["#416f5c","#518668","#6c9766","#6e9e71","#849f69","#548869"].map(Ut);function K(P,Q,Z,fe,Fe,Ge=!1){let Ne=kn(P,Q)-.014,He=3+Math.floor(t()*6),Ze=Fe?xe:T;for(let st=0;st<He;st++){let $e=mn*(st+t()*.6)/He,qe=Math.cos($e),ot=Math.sin($e),Qe=fe*gt(t,.13,.4),_t=gt(t,0,fe*.29),ht=P+qe*_t,Ot=Q+ot*_t,Kt=Z*gt(t,.48,1.16),sn=fe*gt(t,.69,1.65),mt=[ht-ot*Qe,Ne,Ot+qe*Qe],jt=[ht+ot*Qe,Ne,Ot-qe*Qe],Jt=[ht+qe*sn*.28,Ne+Kt*.61,Ot+ot*sn*.28],Vt=[ht+qe*sn*(Ge?.65:1),Ne+Kt,Ot+ot*sn],Yn=Ze[Math.floor(t()*Ze.length)],xt=Yn.clone().multiplyScalar(.75);z.tri(mt,Jt,Vt,Yn),z.tri(jt,Vt,Jt,xt),z.tri(mt,jt,Jt,xt)}}for(let P=0;P<1320;P++){let Q=gt(t,-14+.42,-3.1),Z=gt(t,-14+.42,14-.42),fe=x(Q,Z);if(fe<.12||t()>fe*(.4+.27*Math.cos(Q*.69-Z*.81)))continue;let Fe=.79+.22*Math.sin(Q*.43+Z*.26);K(Q,Z,gt(t,.16,.38)*Fe,gt(t,.08,.2),!1)}for(let P=0;P<54;P++){let Q=gt(t,-xo+.46,xo-.46),Z=vo(Q)-gt(t,4.3,6.55);Z<-14+.5||K(Z,Q,gt(t,.18,.43),gt(t,.1,.22),!1,!0)}for(let P=0;P<145;P++){let Q=[[7,-4.4],[7,5.3],[10.6,-10.2],[10.9,10],[.3,-8.8],[-.4,8.4]][Math.floor(t()*6)],Z=Q[0]+gt(t,-1.95,1.95),fe=Q[1]+gt(t,-1.65,1.65);Math.abs(Z)>vp-.56||Math.abs(fe)>xo-.56||kn(Z,fe)>-.42||K(Z,fe,gt(t,.15,.46),gt(t,.09,.21),!0)}let q=["#5f8759","#75985d","#8d9c56","#567754","#a0a66a"].map(Ut);function be(P,Q,Z){let fe=kn(P,Q)-.02,Fe=7+Math.floor(t()*6);for(let Ge=0;Ge<Fe;Ge++){let Ne=Ge/Fe*mn+t()*.4,He=gt(t,.32,.59)*Z,Ze=Math.cos(Ne),st=Math.sin(Ne),$e=[P+Ze*He*.11,fe+Z*.11,Q+st*He*.11],qe=[P+Ze*He*.85,fe+Z*gt(t,.33,.56),Q+st*He*.85],ot=[P+Ze*He*1.25,fe+Z*gt(t,.58,.84),Q+st*He*1.25];z.tri($e,[qe[0]-st*.024*Z,qe[1],qe[2]+Ze*.024*Z],ot,Ut("#887654"));for(let Qe=0;Qe<4;Qe++){let _t=.18+.19*Qe,ht=$e.map((Ei,as)=>hu(Ei,ot[as],_t)),Ot=ht[0],Kt=ht[2],sn=Ne+(Qe%2?1:-1)*gt(t,.65,1.45),mt=Math.cos(sn),jt=Math.sin(sn),Jt=gt(t,.12,.21)*Z,Vt=gt(t,.24,.39)*Z,Yn=[Ot+mt*Vt,ht[1]+Vt*.29,Kt+jt*Vt],xt=[Ot+mt*Vt*.47,ht[1]+Vt*.27,Kt+jt*Vt*.47],Mn=[xt[0]-jt*Jt,xt[1]-.035*Z,xt[2]+mt*Jt],Es=[xt[0]+jt*Jt,xt[1]-.038*Z,xt[2]-mt*Jt],Ti=q[(Ge+Qe)%q.length];z.tri(ht,Mn,xt,Ti),z.tri(Mn,Yn,xt,Ti),z.tri(ht,xt,Es,Ti.clone().multiplyScalar(.82)),z.tri(Es,xt,Yn,Ti.clone().multiplyScalar(.82))}}}[[-11.35,-8.55,.68],[-11.2,8.9,.72],[-9.85,11.1,.61],[-11.75,3.8,.67]].forEach(P=>be(...P));let se=yp(290173),Oe=[];function Pe(P,Q,Z,fe){let Fe=z.p.length/9;fe();let Ge=z.p.length/9;Ge>Fe&&Oe.push({kind:P,x:Q,z:Z,first:Fe,end:Ge})}let We=(P,Q,Z)=>[P,kn(P,Q)+Z,Q],C=Ut("#e7cea8"),_=Ut("#ad794c"),V=Ut("#d6a192");function N(P,Q,Z,fe,Fe){Pe("scallop",P,Q,()=>{let Ge=Math.cos(fe),Ne=Math.sin(fe),He=Fe%2?V:C,Ze=32,st=5,$e=(qe,ot)=>{let Qe=qe/st,_t=hu(-1.09,1.09,ot/Ze),ht=.5+.5*Math.cos(ot/Ze*mn*10),Ot=Z*Qe*(1+.036*ht*Qe),Kt=Ot*Math.cos(_t)-.42*Z,sn=Ot*Math.sin(_t)*.77,mt=P+Ge*Kt-Ne*sn,jt=Q+Ne*Kt+Ge*sn,Jt=.027+.12*Z*Math.sin(Qe*Math.PI*.9)*(.75+.36*Math.cos(_t))+.015*Z*ht;return We(mt,jt,Jt)};for(let qe=0;qe<st;qe++)for(let ot=0;ot<Ze;ot++){let Qe=$e(qe,ot),_t=$e(qe+1,ot),ht=$e(qe+1,ot+1),Ot=$e(qe,ot+1),Kt=.5+.5*Math.cos((ot+.48)/Ze*mn*10),sn=ki(_,He,(.4+.57*Kt)*(.78+.21*qe/st)).multiplyScalar(.95+.07*se());z.tri(Qe,ht,_t,sn),qe&&z.tri(Qe,Ot,ht,sn)}})}let J=[[-11.9,-1.02,.2,.78,0],[-11.43,-1.48,.145,-.63,1],[-12.22,-.83,.118,1.9,0],[-4.65,-1.23,.19,-.21,1],[-4.26,-.84,.14,.55,0],[5.15,-.92,.19,1.12,0],[5.68,-.91,.125,-1.04,1],[12.35,-1.44,.21,.22,1],[12.78,-1.02,.142,-.91,0],[12.1,-1.15,.11,2.4,0]];for(let[P,Q,Z,fe,Fe]of J)N(vo(P)+Q,P,Z,fe,Fe);function H(P,Q,Z,fe,Fe){Pe("sea-star",P,Q,()=>{let Ne=We(P,Q,.047),He=Ut(Fe?13007458:10311230),Ze=Ut(Fe?15052421:14258786),st=Ut(15780245),$e=(qe,ot)=>{let Qe=qe/50*mn+fe,_t=Math.pow(.5+.5*Math.cos(qe/50*mn*5),2.35),ht=Z*ot*(.38+.62*_t),Ot=P+Math.cos(Qe)*ht,Kt=Q+Math.sin(Qe)*ht,sn=.007*Math.sin(qe*1.57)*_t;return We(Ot,Kt,(ot===1?.009:.039+.007*_t)+sn)};for(let qe=0;qe<50;qe++){let ot=$e(qe,.55),Qe=$e(qe+1,.55),_t=$e(qe,1),ht=$e(qe+1,1);z.tri(Ne,Qe,ot,Ze,st,Ze),z.tri(ot,Qe,_t,Ze,Ze,He),z.tri(_t,Qe,ht,He,Ze,He)}})}H(-1.23,-8.21,.218,.7,0),H(-1.72,6.34,.194,.37,1);let ue=[Ut("#916250"),Ut("#937c58")],ne=[Ut("#e2a897"),Ut("#e7d0a0")],ge=[Ut("#c17f6d"),Ut("#bc976d")];function me(P,Q,Z){let Fe=[],Ge=P.map(Ne=>new F(...Ne));for(let Ne=0;Ne<Ge.length;Ne++){let He=Ge[Ne],Ze=Ge[Math.min(Ge.length-1,Ne+1)].clone().sub(Ge[Math.max(0,Ne-1)]).normalize(),st=new F(Math.abs(Ze.y)<.85?0:1,Math.abs(Ze.y)<.85?1:0,0).cross(Ze).normalize(),$e=new F().crossVectors(Ze,st),qe=Q[Ne],ot=[];for(let Qe=0;Qe<7;Qe++){let _t=Qe/7*mn,ht=qe*(.94+.11*se());ot.push(He.clone().addScaledVector(st,Math.cos(_t)*ht).addScaledVector($e,Math.sin(_t)*ht).toArray())}Fe.push(ot)}for(let Ne=0;Ne<Fe.length-1;Ne++)for(let He=0;He<7;He++){let Ze=(He+1)%7,st=Ne/(Fe.length-1),$e=st<.52?ki(ue[Z],ge[Z],st/.52):ki(ge[Z],ne[Z],(st-.52)/.48);$e.multiplyScalar(.95+.13*se()),z.quad(Fe[Ne][He],Fe[Ne+1][He],Fe[Ne+1][Ze],Fe[Ne][Ze],$e)}for(let Ne=0;Ne<7;Ne++)z.tri(Fe.at(-1)[Ne],Ge.at(-1).toArray(),Fe.at(-1)[(Ne+1)%7],ne[Z])}function de(P,Q,Z,fe,Fe){Pe("branch-coral",P,Q,()=>{let Ge=kn(P,Q)-.018,Ne=(ot,Qe,_t)=>[P+Math.cos(ot)*Qe*Z,Ge+_t*Z,Q+Math.sin(ot)*Qe*Z],He=Ne(fe,.02,0),Ze=Ne(fe,.08,.28),st=Ne(fe,.11,.51),$e=Ne(fe,.18,.72);me([He,Ze,st,$e],[.145*Z,.121*Z,.095*Z,.056*Z],Fe);let qe=5;for(let ot=0;ot<qe;ot++){let Qe=fe+ot/qe*mn+.27*se(),_t=.39+.29*se(),ht=.71+.25*se(),Ot=ot%2?Ze:st,Kt=Ne(Qe,_t*.42,.53),sn=Ne(Qe,_t*.77,ht*.83),mt=Ne(Qe+.13,_t,ht);if(me([Ot,Kt,sn,mt],[.087*Z,.067*Z,.052*Z,.032*Z],Fe),ot!==qe-1){let jt=Qe+(ot%2?1:-1)*.67,Jt=Ne(jt,_t*.95,ht*.95),Vt=Ne(jt,_t*1.13,Math.min(1,ht+.12));me([Kt,Jt,Vt],[.065*Z,.041*Z,.024*Z],Fe)}}})}let ce=Ut("#98785d"),_e=Ut("#e1ba9b"),Ce=Ut("#ca998a");function pe(P,Q,Z,fe){Pe("plate-coral",P,Q,()=>{let Fe=kn(P,Q)-.014;for(let Ge=0;Ge<2;Ge++){let Ne=Z*(Ge===0?1:.7),He=Ge===0?0:Math.cos(fe)*Z*.28,Ze=Ge===0?0:Math.sin(fe)*Z*.28,st=Z*(Ge===0?.38:.79),$e=22,qe=(Qe,_t)=>{let ht=_t/$e*mn+fe,Ot=.94+.08*Math.sin(ht*4+Ge)+.045*Math.sin(ht*8+fe),Kt=P+He+Math.cos(ht)*Ne*Qe*Ot,sn=Q+Ze+Math.sin(ht)*Ne*Qe*Ot,mt=Fe+st+Ne*(.22*Math.pow(Qe,2)+.07*Math.sin(ht*5+fe)*Qe*Qe);return[Kt,mt,sn]},ot=[P+He,Fe+st+Z*.025,Q+Ze];me([[P+He,Fe,Q+Ze],ot],[Z*.15,Z*.1],1);for(let Qe=0;Qe<$e;Qe++){let _t=qe(.37,Qe),ht=qe(.37,Qe+1),Ot=qe(.82,Qe),Kt=qe(.82,Qe+1),sn=qe(1,Qe),mt=qe(1,Qe+1),jt=ki(ce,Ce,.48+.33*Math.sin((Qe+.3)*mn/$e*3+fe));z.tri(ot,ht,_t,jt),z.quad(_t,ht,Kt,Ot,jt),z.tri(Ot,Kt,mt,Ce,Ce,_e),z.tri(Ot,mt,sn,Ce,_e,_e)}}})}de(-.33,-8.49,.42,.69,0),pe(.33,-8.91,.29,1.17),de(.8,-8.37,.3,2.1,1),pe(.42,8.51,.31,2.35),de(1.08,8.71,.34,1.24,0),de(.06,7.93,.27,.29,1);let ze=la(z,n,"Dune marram, sea-grapes, salt grass and eelgrass",e,!0),A=[];function W(P,Q,Z,fe,Fe,Ge){let Ne=he.p.length/9,He=kn(P,Q)-.04,Ze=26,st=9,$e=t()*mn,qe=mt=>[P+fe*mt*mt+.16*Math.sin(mt*3.1),He+Z*mt,Q+Fe*mt*mt],ot=(mt,jt)=>{let Jt=jt/st*mn+$e,Vt=qe(mt),Yn=(.135+.081*(1-mt)+.076*Math.pow(1-mt,9))*(.97+.04*Math.sin(jt*2+1));return[Vt[0]+Yn*Math.cos(Jt),Vt[1],Vt[2]+Yn*Math.sin(Jt)]};for(let mt=0;mt<Ze;mt++){let jt=mt/Ze,Jt=(mt+1)/Ze,Vt=jt+(Jt-jt)*.82,Yn=ki(Ut("#8e7259"),Ut("#a78c68"),.5+.35*Math.sin(mt*.61));for(let xt=0;xt<st;xt++){let Mn=Yn.clone().multiplyScalar(1+.07*Math.sin(xt*2.13));he.quad(ot(jt,xt),ot(Vt,xt),ot(Vt,xt+1),ot(jt,xt+1),Mn),he.quad(ot(Vt,xt),ot(Jt,xt),ot(Jt,xt+1),ot(Vt,xt+1),Mn.clone().multiplyScalar(.8))}}let Qe=qe(1),_t=new dn;_t.position.fromArray(Qe),e.add(_t);let ht=new vr,Ot=Z/4.85,Kt=(mt,jt,Jt)=>{let Vt=mt/jt*mn+Ge+(Jt?.29:0)+gt(t,-.08,.08),Yn=Math.cos(Vt),xt=Math.sin(Vt),Mn=(Jt?gt(t,1.22,1.77):gt(t,1.86,2.52))*Ot,Es=(Jt?gt(t,.75,1.15):gt(t,.69,1))*Ot,Ti=(Jt?gt(t,.02,.36):gt(t,.37,.98))*Ot,Ei=gt(t,-.27,.27)*Ot,as=we[(mt+(Jt?1:0))%we.length],Ai=(Zn,As=0,wa=0)=>[Yn*Mn*Zn-xt*(Ei*Zn*Zn+As),Math.sin(Zn*Math.PI*.95)*Es-Zn*Zn*Ti+wa,xt*Mn*Zn+Yn*(Ei*Zn*Zn+As)],Cr=Jt?15:20;for(let Zn=0;Zn<Cr;Zn++){let As=Zn/Cr,wa=(Zn+1)/Cr,Ta=(.018+.019*(1-As))*Ot;if(ht.quad(Ai(As,-Ta),Ai(wa,-Ta*.84),Ai(wa,Ta*.84),Ai(As,Ta),ki(as,Ut("#bdac66"),.26)),Zn===0)continue;let Fm=(.11+.36*Math.pow(Math.sin(As*Math.PI),.75))*(Jt?.8:1)*Ot;for(let Ea of[-1,1]){let Aa=As+gt(t,-.008,.01),Ra=Fm*gt(t,.88,1.1),Um=Aa+.042,cd=Ai(Aa-.01,Ea*.016),ld=Ai(Aa+.045,Ea*.018),Ul=Ai(Um,Ea*Ra*.61,-Ra*.065),hd=Ai(Aa+.096,Ea*Ra,-Ra*.43),ud=as.clone().multiplyScalar(gt(t,.97,1.07)),Om=as.clone().multiplyScalar(.87);ht.tri(cd,hd,Ul,ud),ht.tri(ld,Ul,hd,Om),ht.tri(cd,Ul,ld,ud)}}};for(let mt=0;mt<10;mt++)Kt(mt,10,!1);for(let mt=0;mt<6;mt++)Kt(mt,6,!0);let sn=la(ht,n,"Folded palm fronds",_t,!0);A.push({can:_t,fronds:sn,first:Ne,end:he.p.length/9,last:-1/0,phase:Ge,speed:gt(t,.64,.88)})}W(-10.65,-4.65,4.25,.75,.28,.13),W(-10.95,8.85,3.52,.52,-.38,1.29),W(-11.15,-9.85,3,.42,.33,.77);let Y=la(he,n,"Ringed palm trunks",e,!0),ye=new vr,ae=Ut("#f2e0bc"),te=Ut("#c96f50"),Me={x:5.28,z:-8.5},Re=.368,at=.112,je=64,it=12;function yt(P,Q){let Z=P/je*mn,fe=Q/it*mn,Fe=Re+at*Math.cos(fe);return[Fe*Math.cos(Z),at*Math.sin(fe),Fe*Math.sin(Z)]}for(let P=0;P<je;P++)for(let Q=0;Q<it;Q++){let Z=Math.floor(P/8)%2,fe=(Z?te:ae).clone().multiplyScalar(.94+.06*Math.sin(Q/it*mn));ye.quad(yt(P,Q),yt(P,Q+1),yt(P+1,Q+1),yt(P+1,Q),fe)}let Gt=la(ye,n,"Quiet striped floating swim ring",e,!1);Gt.userData.excludeFromRefraction=!0;function zt(P){let Q=Gt.visible;Gt.visible=!1;try{return P()}finally{Gt.visible=Q}}let Qt=[Y,...A.map(P=>P.fronds)];for(let P of Qt)P.userData.excludeFromNativeRefraction=!0;let Yt=1/0,Cn=Y.geometry.attributes.position;for(let P=0;P<Cn.count;P++)Yt=Math.min(Yt,Cn.getY(P));for(let{can:P,fronds:Q}of A){let Z=Q.geometry.attributes.position,fe=0;for(let Fe=0;Fe<Z.count;Fe++)fe=Math.max(fe,Math.hypot(Z.getX(Fe),Z.getY(Fe),Z.getZ(Fe)));Yt=Math.min(Yt,P.position.y-1.213*fe)}Yt-=.05;function xi(P,Q=1/0){if(!Number.isFinite(Q)||Q>=Yt)return P();let Z=0;for(let fe=0;fe<Qt.length;fe++)Qt[fe].visible&&(Z|=1<<fe),Qt[fe].visible=!1;try{return P()}finally{for(let fe=0;fe<Qt.length;fe++)Qt[fe].visible=!!(Z&1<<fe)}}let Vi=null,wi=new F(0,1,0),vi=new F,Te=new vn,Ve=new vn,pt=(P,Q)=>{let Z=Vi?.(P,Q);return Number.isFinite(Z)?Z:0};function Bt(P){let Q=Me.x+.055*Math.sin(P*.43),Z=Me.z+.062*Math.sin(P*.36+.9),fe=.36,Fe=pt(Q,Z),Ge=pt(Q-fe,Z),Ne=pt(Q+fe,Z),He=pt(Q,Z+fe),Ze=pt(Q,Z-fe),st=qe=>Math.max(-.33,Math.min(.33,qe)),$e=.52*Fe+.12*(Ge+Ne+He+Ze);vi.set(-st((Ne-Ge)/(2*fe)),1,-st((He-Ze)/(2*fe))).normalize(),Te.setFromUnitVectors(wi,vi),Ve.setFromAxisAngle(wi,.44+.12*Math.sin(P*.29)),Gt.position.set(Q,$e+.043,Z),Gt.quaternion.copy(Te).multiply(Ve)}function un(P){Vi=typeof P=="function"?P:null,Bt(Number.isFinite(Je)?Je:0)}Bt(0);let ni=8,cn=new dn;cn.name="Momentary diorama feedback",i.add(cn);function w(P){let Z=new Uint8Array(1024);for(let Fe=0;Fe<16;Fe++)for(let Ge=0;Ge<16;Ge++){let Ne=(Ge+.5)/16*2-1,He=(Fe+.5)/16*2-1,Ze=(Fe*16+Ge)*4,st=Ne*.77+He*.64,$e=He*.77-Ne*.64,qe=P?Math.hypot(st*2.3,$e*.95):Math.hypot(Ne,He);Z[Ze]=Z[Ze+1]=Z[Ze+2]=255,Z[Ze+3]=Math.round(255*(1-Nn(.56,1.01,qe)))}let fe=new oi(Z,16,16,zn);return fe.minFilter=fe.magFilter=tn,fe.needsUpdate=!0,fe}function j(P){let Q=new Dt,Z=new Float32Array(ni*3),fe=new Mt(Z,3).setUsage(an);Q.setAttribute("position",fe);let Fe=w(P),Ge=new Fs({size:P?6.2:5.2,sizeAttenuation:!1,color:P?10073707:13744013,map:Fe,transparent:!0,depthWrite:!1,alphaTest:.035,opacity:.84}),Ne=new Oi(Q,Ge);return Ne.frustumCulled=!1,Ne.visible=!1,Ne.name=P?"Petal-size leaf gust":"Stone grains",cn.add(Ne),{points:Ne,geo:Q,attr:fe,mat:Ge,tex:Fe,coordinates:Z,origin:new F,start:-1/0,wet:!1}}let oe=j(!0),re=j(!1),ee=new F,Be=[Ie,Y,...A.map(P=>P.fronds)],Ye=[E,le,ze,Gt].filter(Boolean),rt=new Map(A.map((P,Q)=>[P.fronds,Q])),Je=0,lt=-1,ft=-1/0;function ct(P,Q){if(!Number.isInteger(Q))return-1;let Z=0,fe=P.length-1;for(;Z<=fe;){let Fe=Z+fe>>1,Ge=P[Fe];if(Q<Ge.first)fe=Fe-1;else if(Q>=Ge.end)Z=Fe+1;else return Fe}return-1}function At(P){return!a||!P?.intersectObjects?1/0:(e.updateWorldMatrix(!0,!0),P.intersectObjects([...Ye,...Be],!1)[0]?.distance??1/0)}function kt(P){if(!a||!P?.intersectObjects)return null;e.updateWorldMatrix(!0,!0);let Q=P.intersectObjects(Be,!1)[0];if(!Q)return null;let Z=P.intersectObjects(Ye,!1)[0];if(Z&&Z.distance<Q.distance-1e-4)return null;let fe=Q.object===Ie,Fe=fe?ct(Se,Q.faceIndex):Q.object===Y?ct(A,Q.faceIndex):rt.get(Q.object);return!Number.isInteger(Fe)||Fe<0?null:{kind:fe?"stone":"tree",index:Fe,distance:Q.distance,point:Q.point.clone()}}function rn(P,Q=Je){if(!a||!P||!Number.isFinite(Q)||!Number.isInteger(P.index)||!P.point?.isVector3||![P.point.x,P.point.y,P.point.z].every(Number.isFinite))return!1;let Z=P.kind==="tree",fe=P.kind==="stone";if(!Z&&!fe)return!1;let Fe=(Z?A:Se)[P.index];if(!Fe)return!1;let Ge=Z?2.25:1.25;return Q>=Fe.last&&Q-Fe.last<Ge||(Je=Q,Fe.last=Q,Z?(Fe.can.getWorldPosition(ee),oe.origin.copy(ee),oe.start=Q,oe.points.visible=!0):(lt=P.index,ft=Q,ve.value.set(lt,.9),re.origin.copy(P.point),re.start=Q,re.wet=P.point.y<0,re.mat.color.setHex(re.wet?12181964:14137998),re.points.visible=!0),Ht(Q)),!0}function Zt(P,Q,Z){if(!P.points.visible)return;let fe=Q-P.start,Fe=Z?2:1.05;if(fe<0||fe>=Fe){P.points.visible=!1;return}let Ge=fe/Fe;P.mat.opacity=(Z?.88:.92)*(1-Nn(.38,1,Ge));for(let Ne=0;Ne<ni;Ne++){let He=Ne*2.39996,Ze=Math.cos(He),st=Math.sin(He),$e=P.origin,qe=.2*Math.sin(fe*4.7+Ne*1.4)*(Z?Ge:.4),ot=Z?.17+.54*Ge:(.035+.26*Ge)*(1+Ne*.04),Qe=$e.x+Ze*ot+qe,_t=$e.z+st*ot+.12*Ge,ht;Z?ht=$e.y+.18+.14*Math.cos(He)-(.32+.38*(Ne%3))*fe:P.wet?ht=Math.min(0-.03,$e.y+.02+(.24+.12*(Ne%3))*fe):ht=$e.y+.04+(.28+.035*Ne)*Math.sin(Math.PI*Ge)-.04*Ge,Qe=Math.max(-14+.03,Math.min(14-.03,Qe)),_t=Math.max(-14+.03,Math.min(14-.03,_t)),ht=Math.max(lu+.04,ht),P.coordinates[3*Ne]=Qe,P.coordinates[3*Ne+1]=ht,P.coordinates[3*Ne+2]=_t}P.attr.needsUpdate=!0}function Ht(P){let Q=P-ft;if(lt>=0&&Q>=0&&Q<.92){let Z=Q/.92;ve.value.set(lt,(1-Nn(.22,1,Z))*(.78+.22*Math.cos(Z*Math.PI)))}else lt=-1,ve.value.set(-1,0);Zt(oe,P,!0),Zt(re,P,!1)}return{root:e,ground:E,cutFace:le,heightAt:kn,shorelineAt:vo,reefObstacles:uu,tideDetails:Oe,ring:Gt,ringCenter:Me,setWaveSampler:un,withRefractionProps:zt,withNativeRefractionProps:xi,pickInteraction:kt,triggerInteraction:rn,occlusionDistance:At,update(P,Q){if(!(!Number.isFinite(Q)||!a)){Je=Q;for(let{can:Z,phase:fe,speed:Fe,last:Ge}of A){let Ne=Q-Ge,He=Ne/1.55,Ze=Ne>=0&&He<1,st=Ze?Math.sin(He*Math.PI)*Math.exp(-He*1.8):0;Z.scale.setScalar(1+.18*st*(1+.18*(Ze?Math.cos(Ne*11):0))),Z.rotation.z=Math.sin(Q*Fe+fe)*.023+Math.sin(Q*1.33+fe)*.004+(Ze?.22*st*Math.sin(Ne*12):0),Z.rotation.x=.012*Math.sin(Q*.73+fe+.9)+(Ze?.13*st*Math.cos(Ne*9):0)}Bt(Q),Ht(Q)}},dispose(){a=!1,o?.dispose(),r.dispose(),i.remove(e),i.remove(cn),e.traverse(P=>P.geometry?.dispose()),n.dispose(),s.dispose(),I.dispose(),ie.dispose();for(let P of[oe,re])P.geo.dispose(),P.mat.dispose(),P.tex.dispose()}}}var dt=qt,_r=dt*dt,yn=.2,yr=9.81,Sp=1/70,Hn=i=>Math.max(0,Math.min(1,i)),Mr=(i,e,t)=>Math.max(e,Math.min(t,i)),Fn=()=>new Float32Array(_r),wp=1.45,fu=wp,_l=8e-5;function du(i,e,t){let n=Mr((e- -14)/yn,0,dt-1),s=Mr((t- -14)/yn,0,dt-1),r=Math.min(dt-2,Math.floor(n)),o=Math.min(dt-2,Math.floor(s)),a=o*dt+r,c=n-r,l=s-o;return(i[a]*(1-c)+i[a+1]*c)*(1-l)+(i[a+dt]*(1-c)+i[a+dt+1]*c)*l}function Tp(i,{forcing:e=!0,initialWaves:t=e}={}){let n=Fn(),s=Fn(),r=Fn(),o=Fn(),a=Fn(),c=Fn(),l=Fn(),u=Fn(),h=Fn(),d=Fn(),f=Fn(),g=Fn(),x=Fn(),m=Fn(),p=new Float32Array(dt),M=Fn(),S=Fn(),y=Fn(),R=Fn(),E=new Uint8Array(_r),I=new Uint8Array(_r),U=new Uint8Array(_r),b=new Float64Array(dt),v=new Float64Array(dt),D=0,L=.47,O=0,X=0,$=0;for(let z=0;z<dt;z++){let he=-14+z*yn;b[z]=he*.135+.44*Math.sin(he*.39),v[z]=-he*.21+.69*Math.sin(he*.25+1.5);for(let T=0;T<dt;T++){let xe=z*dt+T,we=i(-14+T*yn,he);n[xe]=Number.isFinite(we)?we:0,s[xe]=n[xe]-0,r[xe]=Math.max(0,-s[xe]),D=Math.max(D,r[xe]),E[xe]=s[xe]<wp?1:0,E[xe]&&(o[xe]=r[xe],M[xe]=Math.sqrt(yr*o[xe]))}}let k=Math.min(Sp,.9*yn/Math.sqrt(2*yr*Math.max(.12,D+.5))),le=k/Sp,B=k/yn,Se=Math.exp(-k/1.15),Ee=Math.exp(-k/.5),Ae=dt-7;for(let z=Ae;z<dt;z++)if(z>=0){let he=(z-(Ae-1))/7;p[z]=1-Math.pow(1-.31*he*he,le)}for(let z=0;z<dt;z++)for(let he=0;he<dt;he++){let T=z*dt+he;if(!E[T])continue;I[T]=he+1<dt&&E[T+1]?1:0,U[T]=z+1<dt&&E[T+dt]?1:0;let xe=Math.min(z,dt-1-z)*yn,we=he*yn,K=s[z*dt+Math.min(dt-1,he+1)]-s[z*dt+Math.max(0,he-1)],q=s[Math.min(dt-1,z+1)*dt+he]-s[Math.max(0,z-1)*dt+he],be=Math.hypot(K,q);be>1e-6&&(S[T]=K/be,y[T]=q/be),x[T]=Math.exp(-k*(.024+(e?.95:0)*Hn(1-xe/1.45)**2+(e?1.1:0)*Hn(1-we/1.5)**2))}function Ue(z,he){let T=.74+.26*Math.sin(.39*z-.061*he+.4),xe=Math.sin(z*2.63+b[he]),we=Math.sin(z*3.41+v[he]+.8),K=Math.sin(z*1.94+.21*Math.sin(he*.1)-.09*he),q=Math.sin(z*4.51+b[he]*1.9+1.8);return(.042+.125*L)*T*(.72*xe+.24*we+.17*K+.085*q+.125*(xe*xe-.5))}function ke(){for(let z=0;z<_r;z++){let he=s[z]+o[z];c[z]=o[z]>_l?he:0,l[z]=he}}if(t)for(let z=0;z<dt;z++){let he=0;for(let T=dt-1;T>=0;T--){let xe=z*dt+T,we=r[xe];if(he+=yn/Math.sqrt(yr*Math.max(.13,we)),!E[xe]||we<.025)continue;let K=Ue(-he,z)*Hn(we*4);o[xe]=Math.max(0,we+K),I[xe]&&(u[xe]=-Math.sqrt(yr*we)*K)}}ke();function Xe(z,he,T){let xe=Math.max(s[z],s[he]),we=Math.max(0,l[z]-xe),K=Math.max(0,l[he]-xe),q=.5*(we+K);if(q<_l)return 0;let be=(T-yr*B*q*(l[he]-l[z]))*x[z];be/=1+k*(.045+.105/(q+.045))*Math.abs(be)/(q+.035);let se=Math.sqrt(yr*q),Oe=1.45*q*se;if(Math.abs(be)>Oe){let Pe=Hn((Math.abs(be)-Oe)/(Oe+.005)),We=be>0?z:he;m[We]=Math.max(m[We],Pe),be=Math.sign(be)*Oe}return be}function Le(){X+=k,m.fill(0);for(let z=0;z<_r;z++)u[z]=I[z]?Xe(z,z+1,u[z]):0,h[z]=U[z]?Xe(z,z+dt,h[z]):0;for(let z=0;z<dt;z++)for(let he=0;he<dt;he++){let T=z*dt+he,xe=Math.max(u[T],0)+Math.max(h[T],0);he&&(xe+=Math.max(-u[T-1],0)),z&&(xe+=Math.max(-h[T-dt],0)),g[T]=Math.min(1,o[T]/Math.max(1e-12,B*xe))}for(let z=0;z<_r;z++)I[z]&&(u[z]*=u[z]>=0?g[z]:g[z+1]),U[z]&&(h[z]*=h[z]>=0?g[z]:g[z+dt]);for(let z=0;z<dt;z++)for(let he=0;he<dt;he++){let T=z*dt+he;if(R[T]=0,!E[T]){a[T]=0,f[T]=0;continue}let xe=u[T],we=he?u[T-1]:0,K=h[T],q=z?h[T-dt]:0,be=Math.max(0,o[T]-B*(xe-we+K-q));if(a[T]=be,be<_l){f[T]=0;continue}let se=o[T]*d[T];se-=B*((xe>=0?xe*d[T]:xe*d[T+1])-(we>=0&&he?we*d[T-1]:we*d[T])+(K>=0?K*d[T]:K*d[T+dt])-(q>=0&&z?q*d[T-dt]:q*d[T]));let Oe=1-Hn((be-.07)/.72),Pe=be>.26&&be<2.05&&l[T]>.032,We=0,C=0,_=0,V=0;if((Oe>0||Pe)&&(We=(xe+we)/(2*Math.max(.03,be)),C=(K+q)/(2*Math.max(.03,be)),_=Math.max(0,(we-xe+q-K)/(yn*Math.max(.035,be))),Oe>0)){let ue=Math.hypot(We,C),ne=ue/Math.sqrt(yr*Math.max(.035,be)),ge=o[T]<.015&&be>.017?Hn(ue*.9):0;V=Oe*Math.max(m[T]*.6,ge*.62,Hn((ne-.33)*1.8)*Hn(_*.62+Math.max(0,ue-.35)*.42))}let N=0;if(Pe&&_>.025){let ue=We*S[T]+C*y[T],ne=Hn((be-.26)/.38)*Hn((2.05-be)/.63),ge=Hn((l[T]-.032)/.074),me=Hn((ue-.048)/.16),de=Hn((_-.025)/.2);N=ne*ge*me*de,N*=.69+.45*L}R[T]=N;let J=Se+(Ee-Se)*Hn((be-.28)/.5),H=Hn(Math.max(0,se)/Math.max(_l,be))*J;f[T]=Hn(H+(1-H)*Math.max(V*5.5,N*5.6)*k)}if(o.set(a),d.set(f),e)for(let z=0;z<dt;z++){let he=Ue(X,z);for(let T=Ae;T<dt;T++)if(T>=0){let xe=z*dt+T;if(!E[xe]||r[xe]<.02)continue;let we=Math.max(0,r[xe]+he),K=o[xe];o[xe]+=(we-K)*p[T],$+=(o[xe]-K)*yn*yn,u[xe]+=(-M[xe]*he-u[xe])*p[T]}}ke()}function G(z){if(!(!Number.isFinite(z)||z<=0))for(O+=Math.min(.12,z);O+1e-12>=k;)Le(),O-=k}function ie(z,he,T,xe,we,K){if(!Number.isFinite(z)||!Number.isFinite(he)||z<-14||z>14||he<-14||he>14||du(o,z,he)<.008)return!1;let q=T,be=Mr(Math.floor((z- -14-xe)/yn),0,dt-1),se=Mr(Math.ceil((z- -14+xe)/yn),0,dt-1),Oe=Mr(Math.floor((he- -14-xe)/yn),0,dt-1),Pe=Mr(Math.ceil((he- -14+xe)/yn),0,dt-1),We=[],C=0,_=0;for(let H=Oe;H<=Pe;H++)for(let ue=be;ue<=se;ue++){let ne=H*dt+ue;if(o[ne]<.004)continue;let ge=((-14+ue*yn-z)**2+(-14+H*yn-he)**2)/we;if(ge>7)continue;let me=q*.27*(1-ge)*Math.exp(-ge);We.push({i:ne,v:me,r2:ge}),me>0?C+=me:_+=Math.min(-me,o[ne])}if(!(C>0&&_>0))return!1;let V=Math.min(C,_),N=V/C,J=V/_;for(let{i:H,v:ue,r2:ne}of We)o[H]+=ue>=0?ue*N:-Math.min(-ue,o[H])*J,K>0&&(d[H]=Math.max(d[H],Math.min(1,q*K*Math.exp(-ne*.55))));return ke(),!0}function ve(z,he,T=1){return ie(z,he,Mr(Number.isFinite(T)?T:1,.12,2),1.15,.17,.58)}function Ie(z,he){return ie(z,he,.055,.78,.08,0)}function De(){let z=0;for(let he of o)z+=he;return z*yn*yn}return{bed:n,depth:r,wetDepth:o,eta:c,surface:l,foam:d,breakers:R,advance:G,disturb:ve,hoverRipple:Ie,heightAt:(z,he)=>0+du(l,z,he),waterDepthAt:(z,he)=>du(o,z,he),timeStep:k,maxModelDepth:D,get volumeExchange(){return $},volume:De,setWind(z){Number.isFinite(z)&&(L=Hn(z))},get wind(){return L},get time(){return X}}}var w_=Object.freeze([Object.freeze({x:6,z:5.05,rx:1.83,rz:1.24,ry:.62,extinction:.45,phase:.8}),Object.freeze({x:8.45,z:-3.1,rx:1.49,rz:1.76,ry:.68,extinction:.425,phase:3.2}),Object.freeze({x:1,z:8.4,rx:1.02,rz:.72,ry:.31,extinction:.255,phase:5})]),Ml=.12;function Ep(i){return w_.map(e=>{let t=1/0;for(let c=-4;c<=4;c++)for(let l=-4;l<=4;l++){let u=e.x+l/4*(e.rx+Ml),h=e.z+c/4*(e.rz+Ml),d=i(u,h);u<-14||u>14||h<-14||h>14||!Number.isFinite(d)?t=0:t=Math.min(t,0-d)}let n=0-.31,s=0-t+.12,r=n-s,o=r>.17,a=o?Math.min(e.ry,r*.37):.08;return{...e,minDepth:t,cy:o?s+r*.41:0-.5,ry:a,extinction:o?e.extinction:0}})}function pu(i,e,t=.55){let n=Number.isFinite(e)?e:0,s=Math.max(0,Math.min(1,t));return[i.x+Ml*(.45+.55*s)*Math.sin(n*.115+i.phase),i.cy,i.z+Ml*(.4+.6*s)*Math.sin(n*.091+i.phase*1.7),i.extinction*(.92+.15*s)]}var T_=9.81,bl=2*Math.PI,ui=qt,ha=ui*ui,Ap=(i,e,t)=>Math.min(t,Math.max(e,i)),E_=(i,e,t)=>{let n=Ap((t-i)/(e-i),0,1);return n*n*(3-2*n)},A_=Object.freeze([[4.65,.109,-.24,.38],[3.73,.089,.53,2.69],[2.77,.066,.96,4.81],[2.05,.043,-.78,1.38],[1.5,.021,1.12,5.46],[1.24,.014,-.33,3.83],[3.16,.05,-1.02,2.21]].map(Object.freeze));function R_(i,e){let t=bl/i,n=Math.sqrt(T_*t*Math.tanh(t*e)),s=t*e,r=n/t*.5*(1+2*s/Math.sinh(2*s));return{k:t,omega:n,celerity:n/t,period:bl/n,groupVelocity:r}}function Rp(i,e=!0){if(i.length!==ha)throw new RangeError("wave bed must share world grid");let t=new Float32Array(ha),n=new Float32Array(ha),s=new Int16Array(ui*2),r=0,o=0,a=.55,c=NaN;for(let f=0;f<ui;f++){let g=ui,x=-1;for(let m=0;m<ui;m++){let p=f*ui+m,M=0-i[p],S=e?E_(.58,1.52,M):0;t[p]=S,r+=S,S>0&&(g=Math.min(g,m),x=Math.max(x,m))}s[2*f]=g,s[2*f+1]=x}let l=2.4;function u(f,g,x){let m=new Float32Array(ui),p=new Float32Array(ui),M=new Float32Array(ui),S=new Float32Array(ui);for(let y=0;y<ui;y++){let R=f*(-14+y*.2),E=g*(-14+y*.2)+x;m[y]=Math.cos(R),p[y]=Math.sin(R),M[y]=Math.cos(E),S[y]=Math.sin(E)}return{cx:m,sx:p,cz:M,sz:S}}let h=A_.map(([f,g,x,m],p)=>{let{k:M,omega:S,celerity:y,period:R,groupVelocity:E}=R_(f,l),I=-Math.cos(x),U=Math.sin(x),b=bl/(6.3+1.17*(p*3%5)),v=bl/(3.6+2.9*f),D=m*1.61+p*.77,L=m*2.13-p*.63,O=u(M*I,M*U,m),X=u(-b*U,b*I,D),$=u(v*I,v*U,L);return{wavelength:f,a:g,k:M,omega:S,celerity:y,period:R,groupVelocity:E,direction:[I,U],phase:m,...O,cross:X,packet:$,crossK:b,packetK:v,crossPhase:D,packetPhase:L,nonlinear:f>=2.7}});function d(f,g){if(!Number.isFinite(f)||!r)return n;let x=Number.isFinite(g)?Ap(g,0,1):.55;Number.isFinite(c)?a+=(x-a)*(1-Math.exp(-Math.max(0,Math.min(.15,f-c))/.32)):a=x,c=f;let m=.4+1.06*a;n.fill(0);for(let M of h){let S=Math.cos(M.omega*f),y=Math.sin(M.omega*f),R=M.packetK*M.groupVelocity*f,E=Math.cos(R),I=Math.sin(R),U=M.a*m,b=M.nonlinear?.5*M.k*U*U:0;for(let v=0;v<ui;v++){let D=M.cz[v]*S+M.sz[v]*y,L=M.sz[v]*S-M.cz[v]*y,O=M.packet.cz[v]*E+M.packet.sz[v]*I,X=M.packet.sz[v]*E-M.packet.cz[v]*I,$=M.cross.cz[v],k=M.cross.sz[v],le=v*ui,B=s[2*v],Se=s[2*v+1];for(let Ee=B;Ee<=Se;Ee++){let Ae=D*M.cx[Ee]-L*M.sx[Ee],Ue=.5+.5*($*M.cross.cx[Ee]-k*M.cross.sx[Ee]),ke=O*M.packet.cx[Ee]-X*M.packet.sx[Ee],Xe=(.38+.62*Ue*Ue)*(.86+.14*ke);n[le+Ee]+=U*Xe*Ae+b*Xe*Xe*(2*Ae*Ae-1)}}}let p=0;for(let M=0;M<ha;M++)t[M]>0&&(p+=n[M]*t[M]);o=p/r;for(let M=0;M<ha;M++)n[M]=t[M]>0?(n[M]-o)*t[M]:0;return n}return{update:d,field:n,weight:t,get effectiveWind(){return a},get removedMean(){return o},info:h.map(({wavelength:f,a:g,k:x,omega:m,celerity:p,period:M,groupVelocity:S,direction:y,phase:R,crossK:E,crossPhase:I,packetK:U,packetPhase:b,nonlinear:v})=>({wavelength:f,a:g,k:x,omega:m,celerity:p,period:M,groupVelocity:S,direction:y,phase:R,crossK:E,crossPhase:I,packetK:U,packetPhase:b,nonlinear:v}))}}var bi=qt,BS=bi*bi,ua=9.81,Mi=64,Sl=(i,e,t)=>Math.max(e,Math.min(t,i)),Cp=i=>Sl(i,0,1);function Hi(i,e,t){let n=Cp((t-i)/(e-i));return n*n*(3-2*n)}function da(i,e,t){let n=Sl((e- -14)/.2,0,bi-1),s=Sl((t- -14)/.2,0,bi-1),r=Math.min(bi-2,Math.floor(n)),o=Math.min(bi-2,Math.floor(s)),a=n-r,c=s-o,l=o*bi+r;return(i[l]*(1-a)+i[l+1]*a)*(1-c)+(i[l+bi]*(1-a)+i[l+bi+1]*a)*c}var C_=`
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
}`,P_=`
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
}`;function Pp(i,e,t,n,s,r){let o=new Float32Array(Mi*3),a=new Float32Array(Mi*2),c=new Float32Array(Mi*3),l=new Float32Array(Mi),u=new Float32Array(Mi),h=new Float32Array(Mi),d=new Uint8Array(Mi),f=new Dt,g=new Mt(o,3).setUsage(an),x=new Mt(a,2).setUsage(an);f.setAttribute("position",g),f.setAttribute("mistSizeAlpha",x);let m=new ln({vertexShader:C_,fragmentShader:P_,uniforms:r,transparent:!0,depthTest:!0,depthWrite:!1,blending:pi}),p=new Oi(f,m);p.name="Coastal crest \xB7 ballistic droplets",p.renderOrder=6,p.frustumCulled=!1,p.visible=!1,p.castShadow=!1,p.receiveShadow=!1,p.userData.nonInteractive=!0,p.raycast=()=>{},i.add(p);let M=[];for(let Le=1;Le<bi-1;Le++)for(let G=1;G<bi-1;G++){let ie=Le*bi+G,ve=e.bed[ie]-0,Ie=Math.hypot(n[ie*2],n[ie*2+1]);ve>=-1.28&&ve<=.185&&Ie>=.035&&M.push(ie)}let S=new Float32Array(M.length),y=new Float32Array(M.length);M.forEach((Le,G)=>S[G]=e.wetDepth[Le]);let R=81941,E=0,I=0,U=0,b=!1,v=0,D=0,L=0,O=0,X=0,$=0,k=null,le=()=>(R=Math.imul(R,1664525)+1013904223>>>0)/4294967296;function B(Le){v=0,D=0;for(let G=0;G<M.length;G++){let ie=M[G],ve=e.wetDepth[ie],Ie=e.foam[ie],De=(ve-S[G])/Le;S[G]=ve;let z=0;if(ve>=.026&&ve<=1.04){let T=Hi(.026,.073,ve)*(1-Hi(.24,.65,ve))*Hi(.052,.31,De)*Hi(.035,.21,Ie),xe=Hi(.085,.36,e.breakers[ie])*Hi(.17,.32,ve)*(1-Hi(.64,1.04,ve))*(.5+.5*Hi(.025,.21,Ie));z=Math.max(T,xe)}z=z>.075?z:0,y[G]=z,z&&(v++,D+=z)}}function Se(){let Le=le()*D;for(let G=0;G<y.length;G++)if(y[G]&&(Le-=y[G],Le<=0))return G;return-1}function Ee(){for(let Le=0;Le<Mi;Le++){let G=(I+Le)%Mi;if(!d[G]&&(u[G]<=0||l[G]>=u[G]))return I=(G+1)%Mi,G}return-1}function Ae(Le,G,ie){let ve=Ee();if(ve<0)return!1;let Ie=n[Le*2],De=n[Le*2+1],z=Math.hypot(Ie,De)||1,he=Ie/z,T=De/z,xe=-T,we=he,K=t[Le*3],q=t[Le*3+2],be=K+(le()-.5)*.105,se=q+(le()-.5)*.105;da(e.wetDepth,be,se)<.018&&(be=K,se=q);let Oe=da(e.wetDepth,be,se);if(Oe<.018||be<=-14+.035||be>=14-.035||se<=-14+.035||se>=14-.035)return!1;let Pe=ve*3,We=ve*2,C=.028+.046*le()+.02*G,_=da(e.bed,be,se),V=s(be,se),N=Math.max(_,V)+Math.max(.027,C*.62),J=.25+.61*le()+.27*G,H=(le()-.5)*.62,ue=.78+.6*le()+.54*G+.13*(ie%3);return o[Pe]=be,o[Pe+1]=N,o[Pe+2]=se,c[Pe]=he*J+xe*H,c[Pe+1]=ue,c[Pe+2]=T*J+we*H,l[ve]=0,u[ve]=Math.min(.58,(ue+Math.sqrt(ue*ue+2*ua*.06))/ua+.045),h[ve]=G,a[We]=C,a[We+1]=.06,O++,k={x:be,z:se,source:Le,score:G,wetDepth:Oe},!0}function Ue(Le){l[Le]=u[Le],a[2*Le+1]=0}function ke(Le,G){if(b||!Number.isFinite(Le)||Le<=0)return;let ie=Math.min(.12,Le),ve=0;d.fill(0);for(let Ie=0;Ie<Mi;Ie++){let De=Ie*3,z=Ie*2;if(u[Ie]<=0||l[Ie]>=u[Ie]){a[z+1]=0;continue}d[Ie]=1;let he=l[Ie]+ie;if(l[Ie]=he,he>=u[Ie]){Ue(Ie);continue}let T=o[De]+c[De]*ie,xe=o[De+2]+c[De+2]*ie,we=o[De+1]+c[De+1]*ie-.5*ua*ie*ie;c[De+1]-=ua*ie;let K=Math.exp(-ie*.52);c[De]*=K,c[De+2]*=K;let q=.37*a[z];if(T<=-14+.012||T>=14-.012||xe<=-14+.012||xe>=14-.012){Ue(Ie),X++;continue}let be=da(e.bed,T,xe),Oe=da(e.wetDepth,T,xe)>.009?s(T,xe):be,Pe=we-Math.max(be,Oe);if(Pe<=q){Ue(Ie),X++;continue}o[De]=T,o[De+1]=we,o[De+2]=xe;let We=Hi(0,.034,he),C=1-Hi(u[Ie]*.57,u[Ie],he);if(a[z+1]=(.38+.33*h[Ie])*We*C*(1-Hi(.28,.425,Pe)),Pe>=.425){Ue(Ie);continue}a[z+1]>.002&&ve++}if(B(ie),D>0){let Ie=Sl(Number.isFinite(e.wind)?e.wind:.55,0,1);for(E+=ie*(7+8*Ie)*Cp(D/12);E>=1;){E-=1;let De=Se();if(De<0)break;let z=M[De],he=y[De],T=3+ +(he>.46)+ +(he>.8&&le()>.5),xe=0;for(let we=0;we<T;we++)Ae(z,he,we)&&xe++;xe&&(L++,ve+=xe)}}else E=Math.min(.25,E);U=ve,$=Math.max($,ve),p.visible=U>0,g.needsUpdate=x.needsUpdate=!0}function Xe(){b||(b=!0,p.removeFromParent(),f.dispose(),m.dispose())}return{points:p,update:ke,dispose:Xe,get info(){return{active:U,capacity:Mi,maxActive:$,emittedBursts:L,spawnedDroplets:O,landed:X,eligible:v,weight:D,lastSpawn:k,drawBatches:1,bufferBytes:o.byteLength+a.byteLength,textures:0,gravity:ua}}}}var mu=(i,e,t)=>Math.min(t,Math.max(e,i));function Ip(i=1){let e=Number.isFinite(i)?mu(i,.5,1.25):1,t=e,n=e,s=0,r=0,o=!1;function a(l){return Number.isFinite(l)&&(n=mu(l,.5,1.25)),n}function c(l,u){let h=Number.isFinite(l)?mu(l,0,.12):0;if(!h)return{delta:0,realDelta:h,time:s,realTime:r};if(!o){let g=Number.isFinite(u)?u-h:0;s=g,r=g,o=!0}let d=-Math.expm1(-h/.24),f=n*h+(t-n)*.24*d;return t+=(n-t)*d,s+=f,r=Number.isFinite(u)?u:r+h,{delta:f,realDelta:h,time:s,realTime:r}}return{setFactor:a,advance:c,get info(){return{target:n,current:t,time:s}}}}var wl=`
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

`;var I_=241;function D_(i,e,{mobile:t=!1,quality:n="auto"}={}){let s=Math.max(1,i*e),r={grid:161,size:384,interval:.058},o={grid:201,size:512,interval:.043},a={grid:241,size:640,interval:.039},c={grid:281,size:768,interval:.032};return t?n==="fluid"?r:n==="clear"&&s>=65e4?a:o:n==="fluid"?s<65e4?r:o:s<65e4?o:s<14e5?a:c}var Tl=1.6,El=[.48,1.19],L_=.125,gu=[-14-Tl,14+Tl,-14-Tl,14+Tl],N_=`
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
${wl}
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
}`,F_=`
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
}`;function U_(i,e=I_){let t=e,n=t*t,s=28/(t-1),r=28/(t-1);if(!i||i.length!==qt*qt)throw new RangeError("bad caustic bed");let o=new Float32Array(n*3),a=new Float32Array(n),c=[];for(let u=0;u<t;u++)for(let h=0;h<t;h++){let d=u*t+h,f=-14+h*s,g=-14+u*r,x=Math.min(qt-1,(f- -14)/.2),m=Math.min(qt-1,(g- -14)/.2),p=Math.min(qt-2,Math.floor(x)),M=Math.min(qt-2,Math.floor(m)),S=x-p,y=m-M,R=M*qt+p;a[d]=(1-y)*((1-S)*i[R]+S*i[R+1])+y*((1-S)*i[R+qt]+S*i[R+qt+1]),o[3*d]=f,o[3*d+2]=g}for(let u=0;u<t-1;u++)for(let h=0;h<t-1;h++){let d=u*t+h;Math.min(a[d],a[d+1],a[d+t],a[d+t+1])>0+.42||c.push(d,d+t,d+1,d+1,d+t,d+t+1)}let l=new Dt;return l.setAttribute("position",new Mt(o,3)),l.setAttribute("bedY",new Mt(a,1)),l.setIndex(c),l}function Dp(i,e){let t=null,n=null,s=null,r=null,o=null,a=[],c=0,l=0,u=!1,h=!1,d=-1/0,f=-1,g=new F,x=0,m=new vt(-14,14,-14,14),p=new vt(...gu);function M(R){if(!(n&&l===R)){s?.dispose();for(let E of a)E.dispose();a=[],s=U_(e,R),l=R,r||(r=new oi(i,qt,qt,zn,li)),r.minFilter=r.magFilter=fn,r.generateMipmaps=!1,n=new ir,n.background=new et(0),o=new nr;for(let E=0;E<2;E++){let I=new ln({vertexShader:N_,fragmentShader:F_,uniforms:{uWave:{value:r},uDomain:{value:m},uAtlasBounds:{value:p},uSun:{value:g},uGrid:{value:qt},uTime:{value:0},uWind:{value:.55},uSeaLevel:{value:0},uPlane:{value:El[E]},uRayStep:{value:28/(R-1)},uPlaneChannel:{value:new tt(E===0?1:0,E===1?1:0)},uFluxScale:{value:L_},uAtlasPixelArea:{value:1}},transparent:!0,side:pn,depthWrite:!1,depthTest:!1,toneMapped:!1,blending:_c,blendEquation:Ni,blendSrc:lr,blendDst:lr,blendEquationAlpha:Ni,blendSrcAlpha:lr,blendDstAlpha:lr});I.forceSinglePass=!0,a.push(I);let U=new Nt(s,I);U.frustumCulled=!1,U.renderOrder=E,n.add(U)}}}function S(){t?.dispose(),r?.dispose(),s?.dispose();for(let R of a)R.dispose();t=n=s=r=o=null,a=[],c=l=0}function y(R,E,I,U,b,v,D){if(u||h||!R?.isWebGLRenderer)return!1;try{let L=R.getContext?.();if(typeof L?.texImage2D!="function")return!1;let O=D_(b,v,D);M(O.grid);let X=O.size,$=!1;if((X!==c||!t)&&($=!0,t?.dispose(),t=new ii(X,X,{type:Bn,depthBuffer:!1,stencilBuffer:!1,minFilter:gi,magFilter:tn,generateMipmaps:!0}),t.texture.name="Water \u2022 refracted sunlight density, two depth slices",c=X,d=-1/0),E-d<O.interval&&Math.abs(I-f)<1e-4&&g.distanceToSquared(U)<1e-8)return!!t;r.needsUpdate=!0,g.copy(U);for(let k of a)k.uniforms.uTime.value=E,k.uniforms.uWind.value=I,k.uniforms.uAtlasPixelArea.value=(p.y-p.x)/c*((p.w-p.z)/c);if(R.setRenderTarget(t),$&&L.checkFramebufferStatus&&L.checkFramebufferStatus(L.FRAMEBUFFER)!==L.FRAMEBUFFER_COMPLETE)throw new Error("caustic atlas framebuffer incomplete");if(R.render(n,o),$&&typeof L.getError=="function"&&L.getError()!==(L.NO_ERROR??0))throw new Error("caustic atlas GPU submission failed");return d=E,f=I,x++,!0}catch{return u=!0,S(),!1}}return{render:y,get texture(){return t?.texture??null},get info(){return{size:c,grid:l,renders:x,ready:!!t&&!u&&!h,triangles:s?s.index.count/3*2:0,planes:El,textureBytes:Math.ceil(c*c*4*4/3)+(r?i.byteLength:0),geometryBytes:s?s.attributes.position.array.byteLength+s.attributes.bedY.array.byteLength+s.index.array.byteLength:0,failed:u}},dispose(){h||(h=!0,S())}}}var is=qt,br=is*is,xu=.2,vu=(i,e,t)=>Math.min(t,Math.max(e,i)),fa=(i,e,t)=>{let n=vu((t-i)/(e-i),0,1);return n*n*(3-2*n)},Lp=.48,Np=.38;function Fp(i,e=!0){if(i.length!==br)throw new RangeError("offshore foam requires the shared world lattice");let t=new Float32Array(br),n=new Float32Array(br),s=new Float32Array(br),r=new Float32Array(br),o=new Float32Array(br),a=[];for(let h=0;h<is;h++)for(let d=0;d<is;d++){let f=h*is+d,g=Math.min(d,h,is-1-d,is-1-h)*xu,x=e?fa(1,1.75,0-i[f])*fa(.2,.65,g):0;t[f]=x,x>0&&a.push(f)}let c=Uint16Array.from(a),l=0;function u(h,d,f,g,x,m){if(!e)return n;let p=Number.isFinite(m)?vu(m,0,.12):0,M=Number.isFinite(x)?vu(x,0,1):.55,S=fa(.16,.57,M),y=.23+.2*Math.max(0,M-.55),R=(.22+.22*M)*p/xu,E=-.04*p/xu,I=Math.floor(R),U=Math.floor(E),b=R-I,v=E-U,D=Math.exp(-p/Lp);for(let L=0;L<c.length;L++){let O=c[L],X=O*4;if(g[O]<.025){s[O]=n[O]=o[O]=0;continue}let $=0,k=h[O]+.32*(d[O]-h[O]);if(k>.042&&S>0){let Ee=f[X],Ae=f[X+3],Ue=.5*(f[X+1]+f[X+2]),ke=Ee-Ae,Xe=Math.max(0,.5*(Math.sqrt(ke*ke+4*Ue*Ue)-Ee-Ae)),Le=Math.sqrt(k*Xe);Le>y&&($=.72*t[O]*S*fa(.042,.105,k)*fa(y,y+.11,Le))}let le=O+U*is+I,B=((1-b)*r[le]+b*r[le+1])*(1-v)+((1-b)*r[le+is]+b*r[le+is+1])*v,Se=Math.max(Np*$,D*B)*t[O];s[O]=$,o[O]=Se,n[O]=Math.max($,Se)}return[r,o]=[o,r],l++,n}return{coverage:n,fresh:s,weight:t,update:u,get residual(){return r},get info(){return{activeCells:c.length,totalUpdates:l,capacity:br,stateBytes:n.byteLength+s.byteLength+t.byteLength+r.byteLength+o.byteLength+c.byteLength,decaySeconds:Lp,trailGain:Np}}}}var bt=qt,Qn=qt,ks=bt*Qn,$n=.2,nw=1/70;var iw=Math.max(.035,0- -8.5+.1),O_=.075,sw=Object.freeze({x0:-14,x1:14,z0:-14,z1:14,nx:bt,nz:Qn,cell:$n,seaY:0,baseY:-8.5}),Ss=(i,e,t)=>Math.max(e,Math.min(t,i)),Al=i=>Ss(i,0,1),yu=(i,e,t)=>i+(e-i)*t;function Up(i,e,t){let n=Ss((e- -14)/$n,0,bt-1),s=Ss((t- -14)/$n,0,Qn-1),r=Math.min(bt-2,Math.floor(n)),o=Math.min(Qn-2,Math.floor(s)),a=o*bt+r,c=n-r,l=s-o;return yu(yu(i[a],i[a+1],c),yu(i[a+bt],i[a+bt+1],c),l)}var B_=()=>new Float32Array(ks);function z_(i,e,t,n,s=O_){let r={x:0,y:0,width:t,height:n};if(!i?.matrixWorldInverse||!i?.projectionMatrix||!e||![e.minX,e.maxX,e.minY,e.maxY,e.minZ,e.maxZ].every(Number.isFinite))return r;let o=new ut().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),a=1/0,c=1/0,l=-1/0,u=-1/0;for(let x of[e.minX,e.maxX])for(let m of[e.minY,e.maxY])for(let p of[e.minZ,e.maxZ]){let M=new vt(x,m,p,1).applyMatrix4(o);if(!(M.w>0)||M.z<-M.w)return r;let S=M.x/M.w*.5+.5,y=M.y/M.w*.5+.5;a=Math.min(S,a),l=Math.max(S,l),c=Math.min(y,c),u=Math.max(y,u)}let h=Ss(Math.floor((a-s)*t)-2,0,t),d=Ss(Math.ceil((l+s)*t)+2,0,t),f=Ss(Math.floor((c-s)*n)-2,0,n),g=Ss(Math.ceil((u+s)*n)+2,0,n);return d<=h||g<=f?r:{x:h,y:f,width:d-h,height:g-f}}function k_(i,e){return Tp(i,e)}var H_=`
float hash21(vec2 p){ p=fract(p*vec2(.1031,.11369));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.),f.x),f.y);}
`,Op=`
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
`,V_=`
attribute float floorY;attribute vec4 swell,curvature;attribute float offshoreFoam;
uniform float uSeaLevel;
varying vec3 vP,vCrestCurvature;varying vec4 vS;varying float vFloor,vOffshoreFoam;varying vec4 vClip;
void main(){
  vS=swell;vFloor=floorY;vOffshoreFoam=offshoreFoam;
  vCrestCurvature=vec3(curvature.x,.5*(curvature.y+curvature.z),curvature.w);
  vP=vec3(position.x,uSeaLevel+swell.x,position.z);
  vClip=projectionMatrix*modelViewMatrix*vec4(vP,1);gl_Position=vClip;
}`,G_=`
varying vec3 vP,vCrestCurvature;varying vec4 vS;varying float vFloor,vOffshoreFoam;varying vec4 vClip;
${H_}
${wl}
${Op}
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
}`,W_=`
attribute float floorY;attribute float upper;attribute float topY;
attribute vec2 outward;
varying float vD,vBed,vLight;varying vec3 vPos;varying vec3 vN;varying vec4 vSideClip;
void main(){
  float y=mix(floorY,topY,upper);vPos=vec3(position.x,y,position.z);vD=topY-y;vBed=floorY;vLight=upper;
  vN=vec3(outward.x,0,outward.y);
  vSideClip=projectionMatrix*modelViewMatrix*vec4(vPos,1.);gl_Position=vSideClip;
}`,X_=`
varying float vD,vBed,vLight;varying vec3 vPos,vN;varying vec4 vSideClip;
${Op}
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
}`,q_=`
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
}`,Y_=`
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
}`;function Z_(i,e=0){if(!i?.clone||!i.getWorldPosition||!i.getWorldDirection)return null;i.updateMatrixWorld(!0);let t=i.clone(),n=i.getWorldPosition(new F),s=i.getWorldDirection(new F),r=new F(0,1,0).transformDirection(i.matrixWorld);n.y=2*e-n.y,s.y*=-1,r.y*=-1,t.position.copy(n),t.up.copy(r),t.lookAt(n.clone().add(s)),t.updateMatrixWorld(!0),t.projectionMatrix.copy(i.projectionMatrix);let o=new Wn(new F(0,1,0),-e+.006);o.applyMatrix4(t.matrixWorldInverse);let a=new vt(o.normal.x,o.normal.y,o.normal.z,o.constant),c=new ut().copy(t.projectionMatrix).invert(),l=new vt(Math.sign(a.x)||1,Math.sign(a.y)||1,1,1).applyMatrix4(c),u=a.dot(l);if(!(u>1e-7))return null;a.multiplyScalar(2/u);let h=t.projectionMatrix.elements;return h[2]=a.x-h[3],h[6]=a.y-h[7],h[10]=a.z-h[11],h[14]=a.w-h[15],t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t}function Bp(i,e,t,{dispersive:n=!0,initialWaveSpeedFactor:s=1,offshoreFoam:r=!0}={}){let o=k_(t),a=Ip(s),c=Rp(o.bed,n),l=B_(),u=Fp(o.bed,r&&n),h=(A,W)=>0+Up(o.surface,A,W)+Up(c.field,A,W),d=100,f=!1,g=!0,x=1,m=null,p={minX:1/0,maxX:-1/0,minY:0,maxY:0,minZ:1/0,maxZ:-1/0},M=new dn;M.name="Tide \u2022 simulated surface and water cutaway",i.add(M);let S=new Float32Array(3*ks),y=new Float32Array(4*ks),R=[],E=new Uint8Array(ks);for(let A=0;A<Qn;A++)for(let W=0;W<bt;W++){let Y=A*bt+W;S[Y*3]=-14+W*$n,S[Y*3+1]=0,S[Y*3+2]=-14+A*$n,W+1<bt&&A+1<Qn&&Math.min(o.bed[Y],o.bed[Y+1],o.bed[Y+bt],o.bed[Y+bt+1])-0<fu&&(R.push(Y,Y+bt,Y+1,Y+1,Y+bt,Y+bt+1),E[Y]=E[Y+1]=E[Y+bt]=E[Y+bt+1]=1,p.minX=Math.min(p.minX,-14+W*$n),p.maxX=Math.max(p.maxX,-14+(W+1)*$n),p.minZ=Math.min(p.minZ,-14+A*$n),p.maxZ=Math.max(p.maxZ,-14+(A+1)*$n))}let I=new Dt;I.setIndex(R),I.setAttribute("position",new Mt(S,3)),I.setAttribute("floorY",new Mt(o.bed,1));let U=new Mt(y,4).setUsage(an);I.setAttribute("swell",U);let b=new Mt(u.coverage,1).setUsage(an);I.setAttribute("offshoreFoam",b);let v=new Float32Array(4*ks),D=new Float32Array(2*ks);for(let A=0;A<Qn;A++)for(let W=0;W<bt;W++){let Y=A*bt+W,ye=W?Y-1:Y,ae=W+1<bt?Y+1:Y,te=A?Y-bt:Y,Me=A+1<Qn?Y+bt:Y;D[Y*2]=(o.bed[ae]-o.bed[ye])/((ae-ye)*$n),D[Y*2+1]=(o.bed[Me]-o.bed[te])/((Me-te)/bt*$n)}I.setAttribute("bedSlope",new Mt(D,2));let L=new Mt(v,4).setUsage(an);I.setAttribute("curvature",L);let O=new oi(new Uint8Array([0,0,0,0]),1,1);O.needsUpdate=!0;let X=Ep(t),$=X.map(A=>new vt(...pu(A,0,o.wind))),k=X.map(A=>new F(1/A.rx,1/A.ry,1/A.rz));function le(A){for(let W=0;W<X.length;W++)$[W].set(...pu(X[W],A,o.wind))}let B={uTime:{value:0},uSeaLevel:{value:0},uBaseY:{value:-8.5},uBounds:{value:new vt(-14,14,-14,14)},uCausticBounds:{value:new vt(...gu)},uCausticRayStep:{value:.14},uCausticPlanes:{value:new tt(...El)},uCausticReady:{value:0},uCausticTexel:{value:1},uCausticMap:{value:O},uCapturePixels:{value:new tt(1,1)},uWind:{value:o.wind},uRefract:{value:0},uReflectionReady:{value:0},uNight:{value:0},uSuspensionSites:{value:$},uSuspensionInvR:{value:k},uMirror:{value:O},uMirrorVP:{value:new ut},uSun:{value:new F(-.46,.79,.4).normalize()},uSunColor:{value:new et(16772557)},uSunPower:{value:2.35},uSkyPower:{value:1},uScene:{value:O},uDepthReady:{value:0},uProjectionReady:{value:0},uDepth:{value:O},uClipToWorld:{value:new ut},uViewToClip:{value:new ut}},Se=new ln({vertexShader:V_,fragmentShader:G_,uniforms:B,transparent:!0,side:Xn,depthWrite:!0});Se.forceSinglePass=!0;let Ee=new Nt(I,Se);Ee.name="Ocean surface \xB7 variable-depth long waves",Ee.renderOrder=5,Ee.frustumCulled=!1,M.add(Ee);let Ae=new ln({vertexShader:q_,fragmentShader:Y_,uniforms:B,transparent:!0,depthWrite:!1,blending:ea,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),Ue=new Nt(I,Ae);Ue.name="Shallow sand \xB7 caustic light",Ue.renderOrder=1,Ue.frustumCulled=!1,i.add(Ue);let ke=Dp(y,o.bed),Xe={mobile:!1,quality:"auto"},Le=[],G=[],ie=[],ve=[],Ie=[],De=[];function z(A,W,Y){for(let ye=0;ye+1<A.length;ye++){let ae=A[ye],te=A[ye+1];if(Math.min(o.bed[ae],o.bed[te])-0>=fu)continue;let Me=ie.length;for(let[Re,at]of[[ae,0],[te,0],[ae,1],[te,1]])Le.push(S[Re*3],0,S[Re*3+2]),G.push(o.bed[Re]),ie.push(at),ve.push(Re),De.push(W,Y);Ie.push(Me,Me+2,Me+1,Me+1,Me+2,Me+3)}}z(Array.from({length:bt},(A,W)=>W),0,-1),z(Array.from({length:Qn},(A,W)=>W*bt+bt-1),1,0),z(Array.from({length:bt},(A,W)=>ks-1-W),0,1),z(Array.from({length:Qn},(A,W)=>(Qn-1-W)*bt),-1,0);let he=new Dt;he.setIndex(Ie),he.setAttribute("position",new It(Le,3)),he.setAttribute("floorY",new It(G,1)),he.setAttribute("upper",new It(ie,1)),he.setAttribute("outward",new It(De,2));let T=new Mt(new Float32Array(ve.length),1).setUsage(an);he.setAttribute("topY",T);let xe=new ln({vertexShader:W_,fragmentShader:X_,uniforms:B,transparent:!0,depthWrite:!0,side:Xn});xe.forceSinglePass=!0;let we=new Nt(he,xe);we.name="Cut edge \xB7 open water section",we.renderOrder=4,we.frustumCulled=!1,M.add(we);let K=Pp(M,o,S,D,h,B),q=K.points,be=0;for(let A of G)be=Math.min(be,A);function se(A=o.time,W=0){let Y=o.wetDepth,ye=o.foam,ae=c.update(A,o.wind);for(let Re=0;Re<ks;Re++)l[Re]=o.surface[Re]+ae[Re];let te=l;p.minY=be,p.maxY=0+.04;for(let Re=0;Re<Qn;Re++)for(let at=0;at<bt;at++){let je=Re*bt+at,it=je*4,yt=te[je];y[it]=yt,E[je]&&(p.minY=Math.min(p.minY,0+yt),p.maxY=Math.max(p.maxY,0+yt+.04));let Gt=at&&Y[je-1]>.002?te[je-1]:yt,zt=at+1<bt&&Y[je+1]>.002?te[je+1]:yt,Qt=Re&&Y[je-bt]>.002?te[je-bt]:yt,Yt=Re+1<Qn&&Y[je+bt]>.002?te[je+bt]:yt;y[it+1]=(zt-Gt)/(2*$n),y[it+2]=(Yt-Qt)/(2*$n),y[it+3]=ye[je]}U.needsUpdate=!0;let Me=Al((c.effectiveWind-.3)/.65);for(let Re=0;Re<Qn;Re++)for(let at=0;at<bt;at++){let je=Re*bt+at,it=4*je;if(!E[je]||Y[je]<.008){v[it]=v[it+1]=v[it+2]=v[it+3]=0;continue}let yt=at&&Y[je-1]>.008?it-4:it,Gt=at+1<bt&&Y[je+1]>.008?it+4:it,zt=Re&&Y[je-bt]>.008?it-4*bt:it,Qt=Re+1<Qn&&Y[je+bt]>.008?it+4*bt:it,Yt=yt===Gt?0:4/((Gt-yt)*$n),Cn=zt===Qt?0:4*bt/((Qt-zt)*$n);if(v[it]=(y[Gt+1]-y[yt+1])*Yt,v[it+1]=(y[Gt+2]-y[yt+2])*Yt,v[it+2]=(y[Qt+1]-y[zt+1])*Cn,v[it+3]=(y[Qt+2]-y[zt+2])*Cn,Me>0&&ae[je]>.095&&-v[it]-v[it+3]>.26){let xi=c.weight[je]*Al((ae[je]-.095)/.075)*Al((-v[it]-v[it+3]-.26)/.62)*Al((Math.hypot(y[it+1],y[it+2])-.105)/.18)*Me;y[it+3]=Math.max(y[it+3],.58*xi)}}L.needsUpdate=!0,u.update(ae,l,v,Y,c.effectiveWind,W),b.needsUpdate=!0;for(let Re=0;Re<ve.length;Re++)T.array[Re]=Math.max(o.bed[ve[Re]],0+te[ve[Re]]);T.needsUpdate=!0}se();function Oe(){if(!i?.children)return;let A=null,W=null;for(let Y of i.children)Y.isDirectionalLight&&(!A||Y.intensity>A.intensity)&&(A=Y),Y.isHemisphereLight&&(W=Y);A&&(B.uSunColor.value.copy(A.color),B.uSunPower.value=A.intensity),W&&(B.uSkyPower.value=Ss(W.intensity/1.55,.45,1.5))}Oe();let Pe=null,We=0,C=0,_=!0,V=null,N="";function J(A,W,Y){let ye=new ii(A,W,{minFilter:tn,magFilter:tn,generateMipmaps:!1,depthBuffer:!0,stencilBuffer:!1,type:Y.hdr?es:Bn});return Y.depth&&(ye.depthTexture=new rr(A,W,Qi),ye.depthTexture.minFilter=ye.depthTexture.magFilter=fn,ye.depthTexture.name="Water \u2022 refracted opaque depth"),ye.texture.name="Water \u2022 refracted scene",ye}let H=new et().setRGB(.014,.038,.056),ue=new tt,ne=new ut,ge=new ut,me=null,de=!1,ce=100,_e=!1,Ce=null;function pe(A,W,Y,ye){if(!_e||de||!A.getWorldDirection||!e?.getClearColor||!e?.setClearColor||!e?.getClearAlpha){B.uReflectionReady.value=0;return}let ae=A.getWorldDirection(new F);if(Math.abs(ae.y)>.74){B.uReflectionReady.value=0;return}if(ce<1/12&&!ye&&B.uReflectionReady.value)return;let te=Z_(A);if(!te){B.uReflectionReady.value=0;return}let Me=Math.min(.46,896/Math.max(1,W,Y)),Re=Math.max(4,Math.floor(W*Me)),at=Math.max(4,Math.floor(Y*Me));if(!me||me.width!==Re||me.height!==at){me?.dispose(),me=null;let zt=V?.hdr;for(let Qt of zt?[!0,!1]:[!1]){let Yt=J(Re,at,{hdr:Qt,depth:!1});try{e.setRenderTarget(Yt);let Cn=e.getContext?.();if(Cn?.checkFramebufferStatus&&Cn.checkFramebufferStatus(Cn.FRAMEBUFFER)!==Cn.FRAMEBUFFER_COMPLETE){e.setRenderTarget(Pe),Yt.dispose();continue}me=Yt;break}catch{e.setRenderTarget(Pe),Yt.dispose()}}if(!me){de=!0,B.uReflectionReady.value=0;return}me.texture.name="Water \u2022 planar coast reflection"}let je=i.background,it=e.getClearColor(new et).clone(),yt=e.getClearAlpha(),Gt=Ue.visible;try{i.background=null,e.setClearColor(0,0),Ue.visible=!1,e.setRenderTarget(me),e.state?.buffers?.depth?.setMask?.(!0),e.render(i,te),B.uMirror.value=me.texture,B.uMirrorVP.value.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),B.uReflectionReady.value=1,ce=0,Ce={width:Re,height:at,updateHz:12}}catch{B.uReflectionReady.value=0,de=!0}finally{Ue.visible=Gt,i.background=je,e.setClearColor(it,yt)}}function ze(A,W=!1,Y=null){if(f||!e?.isWebGLRenderer||!A||!M.visible||e.getRenderTarget())return!1;A.updateMatrixWorld(),Oe();let ye=!ne.equals(A.matrixWorld)||!ge.equals(A.projectionMatrix);e.getDrawingBufferSize(ue);let ae=e.capabilities?.maxTextureSize||1/0,te=Math.min(x,ae/Math.max(1,ue.x,ue.y)),Me=Math.max(1,Math.floor(ue.x*te)),Re=Math.max(1,Math.floor(ue.y*te)),at=Me!==We||Re!==C,je=Me+"x"+Re;if(N===je||!W&&!_&&!g&&!at&&d<1/19&&!ye)return!1;let it=z_(A,p,Me,Re),yt=i.background,Gt=[],zt=e.getRenderTarget(),Qt=e.shadowMap.autoUpdate,Yt=e.shadowMap.needsUpdate,Cn=e.autoClear,xi=e.getScissorTest(),Vi=e.getViewport(new vt),wi=e.getScissor(new vt);function vi(Te){Te.scissor.set(it.x,it.y,it.width,it.height),Te.scissorTest=it.width<Me||it.height<Re,e.setRenderTarget(Te)}try{if(M.visible=!1,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!1,e.autoClear=!0,B.uNight.value>.5){i.background=H;for(let un of i.children||[])un.userData?.waterBackdrop&&un.visible&&(Gt.push(un),un.visible=!1)}if(!Pe||at){Pe&&(Pe.dispose(),Pe=null);let un=!!(e.extensions?.has("EXT_color_buffer_float")||e.extensions?.has("EXT_color_buffer_half_float")),ni=new Set;for(let cn of[V,{hdr:un,depth:!0},{hdr:!1,depth:!0},{hdr:!1,depth:!1}]){if(!cn||ni.has(String(cn.hdr)+cn.depth))continue;ni.add(String(cn.hdr)+cn.depth);let w;try{w=J(Me,Re,cn),vi(w);let j=e.getContext?.();if(j?.checkFramebufferStatus&&j.checkFramebufferStatus(j.FRAMEBUFFER)!==j.FRAMEBUFFER_COMPLETE){e.setRenderTarget(zt),w.dispose();continue}Pe=w,V=cn;break}catch{e.setRenderTarget(zt),w?.dispose()}}if(!Pe)return B.uScene.value=B.uDepth.value=O,B.uRefract.value=B.uDepthReady.value=B.uProjectionReady.value=B.uReflectionReady.value=0,B.uCausticReady.value=0,Ue.visible=B.uNight.value<.5,N=je,m={width:Me,height:Re,scale:te,scissor:it,available:!1,reason:"framebuffer-incomplete",depthTexture:!1,estimatedMiB:0},!1;We=Me,C=Re,N=""}else vi(Pe);let Te=B.uNight.value<.5,Ve=Te&&!!Pe.depthTexture&&ke.render(e,B.uTime.value,B.uWind.value,B.uSun.value,Me,Re,Xe);vi(Pe),B.uCausticReady.value=Ve?1:0,B.uCausticMap.value=Ve?ke.texture:O,B.uCausticTexel.value=Ve?1/ke.info.size:1,Ve&&(B.uCausticRayStep.value=28/(ke.info.grid-1)),Ue.visible=Te&&!Ve,typeof Y=="function"?Y(()=>e.render(i,A),p.maxY):e.render(i,A),B.uScene.value=Pe.texture,B.uRefract.value=1,B.uCapturePixels.value.set(Me,Re),B.uDepth.value=Pe.depthTexture||O,A.projectionMatrixInverse&&A.matrixWorld?(B.uClipToWorld.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),B.uViewToClip.value.copy(A.projectionMatrix),B.uProjectionReady.value=1,B.uDepthReady.value=Pe.depthTexture?1:0):B.uDepthReady.value=B.uProjectionReady.value=0;let pt=Me*Re,Bt=Pe.texture.type===es?12:8;return m={width:Me,height:Re,scale:te,scissor:it,available:!0,sampledPixels:pt,shadedPixelUpperBound:it.width*it.height,colorPrecision:Pe.texture.type===es?"RGBA16F":"RGBA8",depthTexture:!!Pe.depthTexture,estimatedMiB:pt*Bt/(1024*1024)},pe(A,Me,Re,W),m.mirror=B.uReflectionReady.value?Ce:null,_=!1,g=!1,d=0,ne.copy(A.matrixWorld),ge.copy(A.projectionMatrix),!0}finally{if(e.setRenderTarget(zt),e.setViewport(Vi),e.setScissor(wi),e.setScissorTest(xi),e.autoClear=Cn,e.shadowMap.autoUpdate=Qt,e.shadowMap.needsUpdate=Yt,M.visible=!0,B.uNight.value>.5){i.background=yt;for(let Te of Gt)Te.visible=!0}}}return{update(A,W){if(f)return;let Y=a.advance(A,W);if(!Y.realDelta)return;let ye=Y.delta,ae=Y.time-Y.delta;for(;ye>1e-12;){let te=Math.min(.12,ye);ye-=te,ae=ye>1e-12?ae+te:Y.time,o.advance(te),se(ae,te),K.update(te,ae)}B.uTime.value=Y.time,le(Y.realTime),d+=Y.realDelta,ce+=Y.realDelta},setWaveSpeedFactor(A){return a.setFactor(A)},get waveSpeedInfo(){return a.info},disturb(A,W,Y){return o.disturb(A,W,Y)},hoverRipple(A,W){return o.hoverRipple(A,W)},heightAt:h,get dispersiveInfo(){return{waves:c.info,effectiveWind:c.effectiveWind,removedMean:c.removedMean}},setWind(A){o.setWind(A),B.uWind.value=o.wind},captureRefraction:ze,setRefractionQuality(A){Number.isFinite(A)&&(x=Ss(A,.5,1),g=!0,N="")},setPlanarReflections(A){_e=!!A,_e?(de=!1,ce=100,g=!0):(B.uReflectionReady.value=0,B.uMirror.value=O,me?.dispose(),me=null,Ce=null,m&&(m.mirror=null))},get refractionInfo(){return m?{...m,scissor:{...m.scissor}}:null},setLightMode(A){let W=A==="night"?1:0;B.uNight.value!==W&&(B.uNight.value=W,W&&(B.uCausticReady.value=0,Ue.visible=!1),g=!0)},setSunDirection(A,W,Y){if(A?.isVector3)B.uSun.value.copy(A).normalize();else if([A,W,Y].every(Number.isFinite))B.uSun.value.set(A,W,Y).normalize();else return;g=!0,Oe()},get suspensionInfo(){return X.map((A,W)=>({...A,center:$[W].toArray(),inverseR:k[W].toArray()}))},get offshoreFoamInfo(){return u.info},get causticInfo(){return ke.info},setCausticQuality({mobile:A=!1,quality:W="auto"}={}){let Y={mobile:!!A,quality:["auto","clear","fluid"].includes(W)?W:"auto"};(Y.mobile!==Xe.mobile||Y.quality!==Xe.quality)&&(Xe=Y,g=!0)},get sprayInfo(){return K.info},group:M,surface:Ee,walls:we,caustics:Ue,mist:q,dispose(){f||(f=!0,i.remove(M,Ue),I.dispose(),he.dispose(),Se.dispose(),xe.dispose(),Ae.dispose(),K.dispose(),ke.dispose(),Pe?.dispose(),me?.dispose(),O.dispose())}}}function _u(i,e){if(e===Fh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===uo||e===oa){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===uo)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var ma=class extends Ji{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Au(t)}),this.register(function(t){return new Ru(t)}),this.register(function(t){return new Ou(t)}),this.register(function(t){return new Bu(t)}),this.register(function(t){return new zu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Iu(t)}),this.register(function(t){return new Du(t)}),this.register(function(t){return new Lu(t)}),this.register(function(t){return new Eu(t)}),this.register(function(t){return new Nu(t)}),this.register(function(t){return new Cu(t)}),this.register(function(t){return new Uu(t)}),this.register(function(t){return new Fu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new ku(t)}),this.register(function(t){return new Hu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=_s.extractUrlBase(e);o=_s.resolveURL(l,this.path)}else o=_s.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new so(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Gp){try{o[Rt.KHR_BINARY_GLTF]=new Vu(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Rt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Ku(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Rt.KHR_MATERIALS_UNLIT:o[h]=new Tu;break;case Rt.KHR_DRACO_MESH_COMPRESSION:o[h]=new Gu(r,this.dracoLoader);break;case Rt.KHR_TEXTURE_TRANSFORM:o[h]=new Wu;break;case Rt.KHR_MESH_QUANTIZATION:o[h]=new Xu;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function K_(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Rt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wu=class{constructor(e){this.parser=e,this.name=Rt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new et(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],On);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Os(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Jo(u),l.distance=h;break;case"spot":l=new jo(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ss(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Tu=class{constructor(){this.name=Rt.KHR_MATERIALS_UNLIT}getMaterialType(){return jn}extendParams(e,t,n){let s=[];e.color=new et(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],On),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,on))}return Promise.all(s)}},Eu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Au=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new tt(a,a)}return Promise.all(r)}},Ru=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Cu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Pu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new et(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],On)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,on)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Iu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Du=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new et().setRGB(a[0],a[1],a[2],On),Promise.all(r)}},Lu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Nu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new et().setRGB(a[0],a[1],a[2],On),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,on)),Promise.all(r)}},Fu=class{constructor(e){this.parser=e,this.name=Rt.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Uu=class{constructor(e){this.parser=e,this.name=Rt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ai}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},Ou=class{constructor(e){this.parser=e,this.name=Rt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Bu=class{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},zu=class{constructor(e){this.parser=e,this.name=Rt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(e,o.source,c)}},ku=class{constructor(e){this.name=Rt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,s.mode,s.filter),f})})}else return null}},Hu=class{constructor(e){this.name=Rt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Si.TRIANGLES&&l.mode!==Si.TRIANGLE_STRIP&&l.mode!==Si.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(let g of h){let x=new ut,m=new F,p=new vn,M=new F(1,1,1),S=new ms(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&M.fromBufferAttribute(c.SCALE,y),S.setMatrixAt(y,x.compose(m,p,M));for(let y in c)if(y==="_COLOR_0"){let R=c[y];S.instanceColor=new Ui(R.array,R.itemSize,R.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);nn.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),f.push(S)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Gp="glTF",pa=12,zp={JSON:1313821514,BIN:5130562},Vu=class{constructor(e){this.name=Rt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,pa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gp)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-pa,r=new DataView(e,pa),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===zp.JSON){let l=new Uint8Array(e,pa+o,a);this.content=n.decode(l)}else if(c===zp.BIN){let l=pa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Rt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=Yu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Yu[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=yo[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=c[g];m!==void 0&&(x.normalized=m)}h(f)},a,l,On,d)})})}},Wu=class{constructor(){this.name=Rt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Xu=class{constructor(){this.name=Rt.KHR_MESH_QUANTIZATION}},Rl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,d=h*h,f=d*h,g=e*l,x=g-l,m=-2*f+3*d,p=f-d,M=1-m,S=p-d+h;for(let y=0;y!==a;y++){let R=o[x+y+a],E=o[x+y+c]*u,I=o[g+y+a],U=o[g+y]*u;r[y]=M*R+S*E+m*I+p*U}return r}},j_=new vn,qu=class extends Rl{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return j_.fromArray(r).normalize().toArray(r),r}},Si={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},yo={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},kp={9728:fn,9729:tn,9984:Ic,9985:oo,9986:dr,9987:gi},Hp={33071:Gi,33648:Xr,10497:Xi},Mu={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Hs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},J_={CUBICSPLINE:void 0,LINEAR:er,STEP:Qs},bu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $_(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ln({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xn})),i.DefaultMaterial}function Sr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ss(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Q_(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],d=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function eM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function tM(i){let e,t=i.extensions&&i.extensions[Rt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Su(t.attributes):e=i.indices+":"+Su(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Su(i.targets[n]);return e}function Su(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Zu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function nM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var iM=new ut,Ku=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new or(this.options.manager):this.textureLoader=new $o(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new so(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Sr(r,a,s),ss(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Rt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(_s.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Mu[s.type],a=yo[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Mt(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Mu[s.type],l=yo[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(M);S||(x=new l(a,p*f,s.count*f/u),S=new Qr(x,f/u),t.cache.add(M,S)),m=new eo(S,c,d%f/u,g)}else a===null?x=new l(s.count*c):x=new l(a,d,s.count*c),m=new Mt(x,c,g);if(s.sparse!==void 0){let p=Mu.SCALAR,M=yo[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,R=new M(o[1],S,s.sparse.count*p),E=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new Mt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,U=R.length;I<U;I++){let b=R[I];if(m.setX(b,E[I*c]),c>=2&&m.setY(b,E[I*c+1]),c>=3&&m.setZ(b,E[I*c+2]),c>=4&&m.setW(b,E[I*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=kp[d.magFilter]||tn,u.minFilter=kp[d.minFilter]||gi,u.wrapS=Hp[d.wrapS]||Xi,u.wrapT=Hp[d.wrapT]||Xi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==fn&&u.minFilter!==tn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new bn(x);m.needsUpdate=!0,d(m)}),t.load(_s.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),ss(h,o),h.userData.mimeType=o.mimeType||nM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Rt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Rt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Rt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Fs,ri.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new io,ri.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ln}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Rt.KHR_MATERIALS_UNLIT]){let h=s[Rt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new et(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],On),a.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,on)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=pn);let u=r.alphaMode||bu.OPAQUE;if(u===bu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===bu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==jn&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new tt(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==jn&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==jn){let h=r.emissiveFactor;a.emissive=new et().setRGB(h[0],h[1],h[2],On)}return r.emissiveTexture!==void 0&&o!==jn&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,on)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ss(h,r),t.associations.set(h,{materials:e}),r.extensions&&Sr(s,h,r),h})}createUniqueName(e){let t=en.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Rt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Vp(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=tM(l),h=s[u];if(h)o.push(h.promise);else{let d;l.extensions&&l.extensions[Rt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Vp(new Dt,l,t),s[u]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?$_(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,M=l[f];if(m.mode===Si.TRIANGLES||m.mode===Si.TRIANGLE_STRIP||m.mode===Si.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new zo(x,M):new Nt(x,M),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Si.TRIANGLE_STRIP?p.geometry=_u(p.geometry,oa):m.mode===Si.TRIANGLE_FAN&&(p.geometry=_u(p.geometry,uo));else if(m.mode===Si.LINES)p=new Ho(x,M);else if(m.mode===Si.LINE_STRIP)p=new sr(x,M);else if(m.mode===Si.LINE_LOOP)p=new Vo(x,M);else if(m.mode===Si.POINTS)p=new Oi(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&eM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ss(p,r),m.extensions&&Sr(s,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Sr(s,h[0],r),h[0];let d=new dn;r.extensions&&Sr(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new In(aa.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new ys(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ss(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let d=new ut;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new ko(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){let f=s.channels[h],g=s.samplers[f.sampler],x=f.target,m=x.node,p=s.parameters!==void 0?s.parameters[g.input]:g.input,M=s.parameters!==void 0?s.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",M)),l.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let S=0,y=d.length;S<y;S++){let R=d[S],E=f[S],I=g[S],U=x[S],b=m[S];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();let v=n._createAnimationTracks(R,E,I,U,b);if(v)for(let D=0;D<v.length;D++)p.push(v[D])}let M=new Yo(r,void 0,p);return ss(M,s),M})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,iM)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new to:l.length>1?u=new dn:l.length===1?u=l[0]:u=new nn,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ss(u,r),r.extensions&&Sr(n,u,r),r.matrix!==void 0){let h=new ut;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let h=s.associations.get(u);s.associations.set(u,{...h})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new dn;n.name&&(r.name=s.createUniqueName(n.name)),ss(r,n),n.extensions&&Sr(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[d,f]of s.associations)(d instanceof ri||d instanceof bn)&&h.set(d,f);return u.traverse(d=>{let f=s.associations.get(d);f!=null&&h.set(d,f)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];Hs[r.path]===Hs.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Hs[r.path]){case Hs.weights:l=Zi;break;case Hs.rotation:l=Ki;break;case Hs.translation:case Hs.scale:l=ji;break;default:switch(n.itemSize){case 1:l=Zi;break;case 2:case 3:default:l=ji;break}break}let u=s.interpolation!==void 0?J_[s.interpolation]:er,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){let g=new l(c[d]+"."+Hs[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Zu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Ki?qu:Rl;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function sM(i,e,t){let n=e.attributes,s=new Dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let u=Zu(yo[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,c=new F;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=Zu(yo[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new si;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Vp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Yu[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Pt.workingColorSpace!==On&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Pt.workingColorSpace}" not supported.`),ss(i,e),sM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Q_(i,e.targets,t):i})}var Wp=Object.freeze([Object.freeze({x:6,z:5.05,radius:.94,bubbles:6,grains:10}),Object.freeze({x:8.45,z:-3.1,radius:.96,bubbles:6,grains:10}),Object.freeze({x:1,z:8.4,radius:.72,bubbles:0,grains:6})]),ju=Math.PI*2,wr=(i,e,t)=>Math.max(e,Math.min(t,i)),rM=i=>wr(i,0,1);function _o(i,e,t){let n=rM((t-i)/(e-i));return n*n*(3-2*n)}function oM(i){let e=Math.sin(i*12.9898+78.233)*43758.5453123;return e-Math.floor(e)}var ei=(i,e)=>oM(i*1.173+e*19.19),aM=`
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
}`,cM=`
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
}`;function Xp(i,e,t,n=e){let s=[],r=0,o=0;Wp.forEach((v,D)=>{for(let L=0;L<v.bubbles;L++){let O=217+71*D+L*11,X=.24+.13*ei(O,1),$=Math.max(.4,0-n(v.x,v.z)),k=Math.max(2.6,($-.24)/X);s.push({kind:0,patch:v,seed:O,speed:X,duration:k,period:k+1.7+ei(O,4)*1.45,offset:k*(L+.36*ei(O,2))/Math.max(1,v.bubbles),size:.046+.043*ei(O,5)}),r++}for(let L=0;L<v.grains;L++){let O=541+97*D+L*17,X=v.radius*.8*Math.sqrt(ei(O,1)),$=ju*ei(O,2);s.push({kind:1,patch:v,seed:O,ox:Math.cos($)*X,oz:Math.sin($)*X,vertical:.16+.58*ei(O,3),rate:.13+.22*ei(O,4),size:.013+.014*ei(O,5),tint:ei(O,6)}),o++}});let a=s.length,c=new Float32Array(a*3),l=new Float32Array(a*4),u=new Dt,h=new Mt(c,3).setUsage(an),d=new Mt(l,4).setUsage(an);u.setAttribute("position",h),u.setAttribute("particleStyle",d);let f={uDrawHeight:{value:720},uLight:{value:1},uTint:{value:new et(1,1,1)},uTime:{value:0}},g=new ln({uniforms:f,vertexShader:aM,fragmentShader:cM,transparent:!0,depthTest:!0,depthWrite:!1,blending:pi}),x=new Oi(u,g);x.name="Local reef \xB7 underwater air and suspended grains",x.userData.underwaterParticles=!0,x.userData.nonInteractive=!0,x.renderOrder=2,x.frustumCulled=!1,x.castShadow=!1,x.receiveShadow=!1,x.raycast=()=>{};let m=i.children?.find(v=>v.isDirectionalLight&&v.castShadow),p=i.children?.find(v=>v.isHemisphereLight),M=new tt;x.onBeforeRender=v=>{let L=v.getRenderTarget?.()?.height||v.getDrawingBufferSize?.(M)?.y||720;f.uDrawHeight.value=L,f.uLight.value=m||p?wr(.15+.23*(m?.intensity||0)+.15*(p?.intensity||0),.14,1.05):.96,m&&f.uTint.value.setRGB(.82+.18*m.color.r,.82+.18*m.color.g,.82+.18*m.color.b)},i.add(x);let S=(v,D)=>{let L=t?.(v,D);return Number.isFinite(L)?L:0},y=!0,R=0,E=0,I=NaN;function U(v){if(!(!y||!Number.isFinite(v)||v===I)){I=v,f.uTime.value=v,R=E=0;for(let D=0;D<a;D++){let L=s[D],O=L.patch,X,$,k,le,B,Se;if(L.kind===0){let ke=Math.floor((v+L.offset)/L.period),Xe=v+L.offset-ke*L.period,Le=L.seed+ke*29.7,G=ju*ei(Le,9),ie=.1+.24*ei(Le,8),ve=O.x+Math.cos(G)*ie,Ie=O.z+Math.sin(G)*ie,De=wr(Xe/L.duration,0,1),z=ei(Le,6)*ju;X=ve+.09*De*Math.sin(Xe*1.73+z)+.17*De*Math.cos(G+.6),k=Ie+.09*De*Math.cos(Xe*1.47+z)+.17*De*Math.sin(G+.6);let he=n(X,k),T=S(X,k),xe=n(ve,Ie)+.115,we=he+.075,K=T-.105;$=xe+L.speed*Xe,le=(.6+.18*ei(Le,3))*_o(0,.3,Xe)*(1-_o(L.duration-.7,L.duration,Xe)),le*=_o(.07,.19,$-he)*_o(.11,.25,T-$),K<=we&&(le=0),$=wr($,Math.min(we,K),Math.max(we,K)),B=L.size*(.84+.26*De),Se=ei(Le,5)}else{let ke=v*L.rate+L.seed*.023;X=O.x+L.ox+.105*Math.sin(ke)+.048*Math.sin(ke*1.8+L.seed),k=O.z+L.oz+.098*Math.cos(ke*1.13)+.052*Math.sin(ke*.61-L.seed);let Xe=n(X,k),Le=S(X,k),G=Le-Xe,ie=Xe+.09,ve=Le-.11;$=Xe+wr(L.vertical+.055*Math.sin(ke*.91+L.seed),.11,Math.max(.11,G*.72)),le=(.15+.1*L.tint)*(.72+.28*Math.sin(ke*1.39+L.seed)),ve<=ie&&(le=0),le*=_o(.1,.23,Le-$)*_o(.075,.14,$-Xe),$=wr($,Math.min(ie,ve),Math.max(ie,ve)),B=L.size,Se=L.tint}(!Number.isFinite(X+$+k+le)||Math.abs(X)>14-.15||Math.abs(k)>14-.15)&&(X=O.x,k=O.z,$=0-.2,le=0);let Ee=D*3,Ae=D*4,Ue=wr(le,0,.8);c[Ee]=X,c[Ee+1]=$,c[Ee+2]=k,l[Ae]=B,l[Ae+1]=Ue,l[Ae+2]=L.kind,l[Ae+3]=Se,Ue>=.012&&(L.kind===0?R++:E++)}h.needsUpdate=!0,d.needsUpdate=!0}}function b(){y&&(y=!1,x.removeFromParent(),u.dispose(),g.dispose())}return U(0),{points:x,update:U,dispose:b,patches:Wp,get info(){return{bubbleCapacity:r,grainCapacity:o,activeBubbles:R,activeGrains:E,drawBatches:1,bufferBytes:c.byteLength+l.byteLength,textures:0}}}}var lM=2*Math.PI;var os=i=>Math.max(0,Math.min(1,i)),An=(i,e,t)=>new F(i,e,t),hM=An(0,1,0),ti=new nn,uM=new vn,qp={},va=class{constructor(){this.p=[],this.c=[],this.n=[],this.a=[]}add(e,t,n=[0,0],s=null){let r=e.index?e.toNonIndexed():e,o=r.attributes.position,a=r.attributes.normal,c=qp[t]||(qp[t]=new et(t));for(let l=0;l<o.count;l++){let u=o.getX(l),h=o.getY(l),d=o.getZ(l),f=s?s(u,h,d):c;this.p.push(u,h,d),this.c.push(f.r,f.g,f.b),this.n.push(a.getX(l),a.getY(l),a.getZ(l)),this.a.push(n[0],n[1])}r!==e&&r.dispose(),e.dispose()}ell(e,t,n,s=[0,0],r=null,o=null){let a=new Xo(1,12,9);a.scale(...t),o&&a.applyQuaternion(o),a.translate(...e),this.add(a,n,s,r)}limb(e,t,n,s,r,o=[0,0]){let a=An(...t).sub(An(...e)),c=a.length();if(c<1e-5)return;let l=new Wo(s,n,c,7,1);l.applyQuaternion(uM.setFromUnitVectors(hM,a.normalize())),l.translate((e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2),this.add(l,r,o)}fin(e,t,n,s){let o=e,a=t,c=n,l=[],u=(x,m,p)=>l.push(...x,...m,...p),h=(x,m)=>[x[0],x[1],x[2]+m],d=[o,a,c].map(x=>h(x,.009)),f=[o,a,c].map(x=>h(x,-.009));u(d[0],d[1],d[2]),u(f[2],f[1],f[0]);for(let x=0;x<3;x++){let m=(x+1)%3;u(d[x],f[x],d[m]),u(d[m],f[x],f[m])}let g=new Dt;g.setAttribute("position",new It(l,3)),g.computeVertexNormals(),this.add(g,s)}geo(){let e=new Dt;for(let[t,n,s]of[["position",this.p,3],["normal",this.n,3],["color",this.c,3],["lifePart",this.a,2]])e.setAttribute(t,new It(n,s));return e.computeBoundingSphere(),e}},Qp=[{back:"#345a70",lateral:"#91d9d2",belly:"#f5e2aa",fin:"#efb24d",accent:"#426b78",shape:1},{back:"#ad5934",lateral:"#f5b45b",belly:"#ffe8a4",fin:"#a84a31",accent:"#926344",shape:1.17},{back:"#385c62",lateral:"#aad0ae",belly:"#dbdbba",fin:"#728773",accent:"#538a83",shape:.88}];function dM(i){let e=new va,t=Qp[i],n=t.shape,s=[t.back,t.lateral,t.belly,t.accent].map(o=>new et(o)),r=new et;e.ell([.018,0,0],[.39,.152*n,.116],t.lateral,[0,0],(o,a,c)=>{let l=a/(.152*n);if(r.copy(s[1]).lerp(l>0?s[0]:s[2],l>0?os(l*1.35):os(-l*1.5)),o<.18&&l>-.22&&l<.82){let u=Math.pow(Math.max(0,Math.cos(o*59+l*.82)),6);r.lerp(s[3],u*(i===1?.72:.36)*(1-os(Math.abs(l-.32)*1.4)))}return r}),e.ell([-.32,.013,0],[.155,.062,.046],t.lateral),e.fin([-.365,.02,0],[-.597,.196,.012],[-.5,.006,.005],t.fin),e.fin([-.365,.02,0],[-.5,.006,.005],[-.571,-.145,.013],t.fin),e.fin([.115,.112*n,0],[-.13,.244*n,0],[-.238,.075*n,0],t.back),e.fin([-.11,-.1*n,0],[-.28,-.19*n,0],[-.23,-.046,0],t.fin);for(let o of[-1,1]){let a=o*.086;e.fin([.13,-.04,a],[-.045,-.125,a+o*.065],[.018,.02,a+o*.023],t.fin),e.ell([.279,.04,o*.084],[.033,.035,.02],"#efdfaf"),e.ell([.282,.041,o*.099],[.022,.024,.015],"#102d37")}return e.geo()}function fM(){let i=new va,e="#748d98",t="#344c56",n="#dedbcb",s="#718c9a",r="#26363e",o=[[-.415,.024,.022],[-.3,.041,.032],[-.17,.077,.062],[-.04,.087,.081],[.11,.094,.092],[.25,.08,.082],[.38,.048,.057],[.47,.017,.021],[.5,.004,.004]],a=[],c=[],l=16;for(let[f,g,x]of o)for(let m=0;m<l;m++){let p=m/l*lM;a.push(f,g*Math.cos(p)-.007,x*Math.sin(p))}for(let f=0;f<o.length-1;f++)for(let g=0;g<l;g++){let x=f*l+g,m=f*l+(g+1)%l,p=x+l,M=m+l;c.push(x,m,p,m,M,p)}let u=new Dt;u.setAttribute("position",new It(a,3)),u.setIndex(c),u.computeVertexNormals();let h=[e,t,n,r].map(f=>new et(f)),d=new et;i.add(u,e,[0,0],(f,g)=>d.copy(h[0]).lerp(g<-.018?h[2]:h[1],g<-.018?os((-g-.02)*19):os(g*8)*.8)),i.fin([.06,.062,0],[-.07,.194,0],[-.142,.066,0],s),i.fin([-.035,.144,0],[-.07,.194,0],[-.09,.129,0],r),i.fin([-.27,.035,0],[-.316,.077,0],[-.345,.02,0],s),i.fin([-.378,.004,0],[-.5,.155,0],[-.463,.005,0],s),i.fin([-.378,.004,0],[-.463,.005,0],[-.489,-.1,0],e),i.fin([-.463,.107,0],[-.5,.155,0],[-.488,.073,0],r);for(let f of[-1,1]){let g=[.1,-.046,.059*f],x=[-.192,-.09,.186*f],m=[-.082,-.054,.071*f],p=[-.016,-.054,.16*f],M=[g,x,m,g,p,x],S=[];for(let R=0;R<M.length;R+=3){let E=M.slice(R,R+3);S.push(...E.flat(),...E.slice().reverse().map(I=>[I[0],I[1]-.007,I[2]]).flat())}let y=new Dt;y.setAttribute("position",new It(S,3)),y.computeVertexNormals(),i.add(y,e,[0,0],(R,E,I)=>d.copy(h[0]).lerp(h[3],os((Math.abs(I)-.12)*16))),i.ell([.294,.022,f*.068],[.016,.017,.009],"#253036");for(let R=0;R<4;R++)i.limb([.2-R*.029,.035,f*.082],[.18-R*.027,-.026,f*.082],.0028,.0028,"#425963")}return i.geo()}function pM(){let i=new va,e="#c95c34",t="#f3ab6e",n="#ae5138",s="#6d4033",r="#edb67b";i.ell([0,.195,0],[.363,.143,.252],e,[0,0],(o,a,c)=>new et(e).lerp(new et("#f48d50"),os((a-.21)*7)*.58).lerp(new et(s),os((c+.14)*.9+(-a+.18)*2)*.38)),i.ell([0,.14,.119],[.267,.069,.15],r);for(let o of[-1,1]){for(let g=0;g<4;g++){let x=.09-g*.095,m=1-Math.abs(g-1.5)*.23,p=(g-1.5)*-.097,M=[o*.236,.165,x],S=[o*(.372+.056*m),.184,x+p*.36],y=[o*(.474+.115*m),.083,x+p],R=[o*(.572+.09*m),.022,x+p*1.17],E=[1,(o>0?0:Math.PI)+g*2.34];i.limb(M,S,.045,.038,n,E),i.limb(S,y,.04,.029,e,E),i.limb(y,R,.03,.007,t,E)}let a=o>0?1:.85,c=[o*.231,.166,.1],l=[o*.397,.21,.238],u=[o*(.357+.074*a),.287,.36];i.limb(c,l,.068,.059,s,[2,0]),i.limb(l,u,.069,.058,e,[2,0]),i.ell(u,[.11*a,.095*a,.118*a],e,[2,0]);let h=[o*.399,.29,.443],d=[o*.409,.302,.563],f=[o*.374,.307,.588];i.limb(h,d,.059,.028,e,[2,0]),i.limb(d,f,.029,.004,t,[2,0]),i.limb([o*.373,.322,.409],[o*.303,.348,.49],.043,.029,t,[2,0]),i.limb([o*.303,.348,.49],[o*.318,.329,.54],.031,.005,t,[2,0]),i.limb([o*.104,.253,.151],[o*.117,.339,.214],.029,.024,r),i.ell([o*.117,.347,.216],[.034,.033,.036],"#252e28"),i.ell([o*.123,.36,.232],[.01,.01,.011],"#fff0bf");for(let g=0;g<4;g++)i.limb([o*(.3-g*.014),.204,-.09+g*.061],[o*(.368-g*.009),.22,-.09+g*.065],.039,.005,"#e68b53");for(let g=0;g<4;g++){let x=.115+.073*g,m=.195+.137*Math.sqrt(Math.max(0,1-(x/.363)**2));i.ell([o*x,m,-.043+g*.016],[.016+.006*(g%2),.007,.018],g%2?s:r)}}return i.geo()}function Cl(i,e,t){return i.onBeforeCompile=n=>{n.uniforms.lifeTime=t;let s=(e==="crab"?"attribute vec2 lifePart; attribute vec2 scuttle; ":"")+"attribute float reaction;",r=e==="crab"?`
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
`+r)},i.customProgramCacheKey=()=>"cove-"+e+"-v3",i}var rs=i=>Number.isFinite(i)?i:0,ga=(i,e,t)=>Math.max(e,Math.min(t,i)),xa=[{n:8,x:5.55,z:2.1,rx:1.92,rz:1.5,w:.22,phase:.7,depth:.64,size:1.08,col:0},{n:6,x:7.46,z:-.58,rx:1.92,rz:1.14,w:-.18,phase:3,depth:.92,size:.96,col:1},{n:3,x:7.86,z:4.07,rx:1.38,rz:1.62,w:.16,phase:-.4,depth:1.33,size:1.33,col:2},{n:4,x:8.05,z:9.55,rx:1.25,rz:1.38,w:-.22,phase:1.5,depth:.79,size:.94,col:0}],Vs=[{z:2.42,dz:.66,offset:-.96,dx:.5,w:.29,phase:1.1,size:.33},{z:-2.04,dz:.72,offset:-1.32,dx:.49,w:.23,phase:3.1,size:.29},{z:.57,dz:.19,offset:.24,dx:.21,w:.35,phase:.3,size:.27},{z:10.5,dz:.45,offset:-1.15,dx:.39,w:.25,phase:2.2,size:.31}],Pl=Qp.map((i,e)=>xa.reduce((t,n)=>t+(n.col===e?n.n:0),0));function Yp(i,e,t,n){let s=Math.floor((e+1)/2),r=e===0?0:e%2?1:-1,o=i.w*t+i.phase-.19*s;n.x=i.x+(i.rx+r*.38*s)*Math.cos(o)+.21*Math.sin(o*2.6+e*.49),n.z=i.z+(i.rz+r*.29*s)*Math.sin(o)+.32*Math.sin(o*1.74+e*.44)}function Dl(i,e,t){let n=i(e,t);for(let[s,r,o,a]of uu){let c=s-e,l=r-t,u=o+.19;if(Math.abs(c)>=u||Math.abs(l)>=u)continue;let h=Math.hypot(c,l);h<u&&(n=Math.max(n,i(s,r)+a*(1-.22*os(h/o))))}return n}function Qu(i,e){let t=-14,n=14;for(let s=0;s<20;s++){let r=(t+n)/2;i(r,e)>0?t=r:n=r}return(t+n)/2}var mM=[[0,0],[.57,0],[-.63,0],[0,.27],[0,-.27],[.4,.18],[.4,-.18],[-.52,.27],[-.52,-.27]];function Zp(i,e,t,n,s,r,o,a){let c=-1/0,l=1/0;for(let[u,h]of mM){let d=t+(s*u-r*h)*o,f=n+(r*u+s*h)*o;c=Math.max(c,Dl(i,d,f)),l=Math.min(l,rs(e?.(d,f)))}a.low=c+.29*o+.055,a.top=l-.32*o-.055}var Er=1.95,gM=[[-.52,0],[-.48,.18],[-.48,-.18],[-.25,.19],[-.25,-.19],[-.08,.23],[-.08,-.23],[.12,.18],[.12,-.18],[.32,.11],[.32,-.11],[.5,0],[0,0]];function Kp(i,e){let t=i*.183+.55;e.x=.36+1.03*Math.cos(t)+.13*Math.sin(2*t+.4),e.z=.05+2.83*Math.sin(t)+.1*Math.sin(2*t-.2)}function jp(i,e,t,n){let s=-1/0,r=1/0;for(let[o,a]of gM){let c=t.x+(t.hx*o-t.hz*a)*Er,l=t.z+(t.hz*o+t.hx*a)*Er;s=Math.max(s,Dl(i,c,l)),r=Math.min(r,rs(e?.(c,l)))}n.low=s+.19*Er+.055,n.top=r-.25*Er-.05}function Jp(i,e){let t=.54*i.scale,n=.53*Er,s=i.y-e.y,r=.235*i.scale+.245*Er+.1,o=t+n+r+1e-9;if(Math.abs(s)>=r||Math.abs(i.x-e.x)>o||Math.abs(i.z-e.z)>o)return!1;let a=1/0,c=0,l=0;for(let f=-2;f<=2;f++){let g=f*.5,x=i.x+i.hx*t*g,m=i.z+i.hz*t*g,p=ga(((x-e.x)*e.hx+(m-e.z)*e.hz)/n,-1,1),M=x-(e.x+e.hx*n*p),S=m-(e.z+e.hz*n*p),y=M*M+S*S;y<a&&(a=y,c=M,l=S)}let u=Math.sqrt(a),h=Math.sqrt(Math.max(0,r*r-s*s));if(u>=h)return!1;u<1e-5?(c=-e.hz,l=e.hx):(c/=u,l/=u);let d=h-u+.015;return i.x+=d*c,i.z+=d*l,!0}function $p(i,e,t,n){let s=t*e.w+e.phase,r=Math.tanh(Math.sin(s)*2.85);n.z=e.z+r*e.dz+.1*Math.sin(t*.24+e.phase),n.x=Qu(i,n.z)+e.offset+r*e.dx}var Tr=An(0,1,0),Ju=An(1,0,0),Mo=An(0,0,1),xM=new ut,em={fish:.93,shark:1.35,crab:1.12};function ws(i,e,t){let n=os((t-i)/(e-i));return n*n*(3-2*n)}function Il(i,e,t){let n=(e-i)/em[t];return n<0||n>=1?0:ws(0,.14,n)*(1-ws(.14,.53,n))+.32*ws(.53,.67,n)*(1-ws(.67,1,n))}function $u(i){let e=new Ui(new Float32Array(i),1);return e.setUsage(an),e}function tm(i,e,t){let n=new dn;n.name="Cove \xB7 schools, shore crabs and a reef shark",i.add(n);let s=Xp(i,e,t,(N,J)=>Dl(e,N,J)),r={value:0},o=typeof document<"u"?document.baseURI:null,a={model:"procedural",schoolCount:xa.length,fishCount:xa.reduce((N,J)=>N+J.n,0),crabCount:Vs.length,sharkCount:1,sharkModel:"procedural"},c=[],l=[];for(let N=0;N<Pl.length;N++){let J=dM(N),H=Cl(new Ln({vertexColors:!0,roughness:.63,metalness:.035,side:pn}),"fish",r),ue=$u(Pl[N]);J.setAttribute("reaction",ue),l.push(ue);let ne=new ms(J,H,Pl[N]);ne.name=["Schools \xB7 silver flanks / gold tail","School \xB7 amber reef fish","School \xB7 Barramundi"][N],ne.instanceMatrix.setUsage(an),ne.frustumCulled=!1,ne.castShadow=!1,ne.receiveShadow=!0,n.add(ne),c.push(ne)}let u=fM(),h=Cl(new Ln({vertexColors:!0,roughness:.6,metalness:.015,side:pn}),"shark",r),d=$u(1);u.setAttribute("reaction",d);let f=new ms(u,h,1);f.name="Blacktip-inspired reef shark",f.instanceMatrix.setUsage(an),f.frustumCulled=!1,f.castShadow=!1,f.receiveShadow=!0,n.add(f);let g=pM(),x=Cl(new Ln({vertexColors:!0,roughness:.71,metalness:.045}),"crab",r),m=new ms(g,x,Vs.length);m.name="Shore crabs \xB7 articulated legs and chelae",m.frustumCulled=!1,m.castShadow=!0,m.receiveShadow=!0,m.instanceMatrix.setUsage(an);let p=new Ui(new Float32Array(Vs.length*2),2);p.setUsage(an),g.setAttribute("scuttle",p);let M=$u(Vs.length);g.setAttribute("reaction",M),n.add(m);let S={x:0,z:0},y={x:0,z:0},R=[],E={low:0,top:0},I=new Int16Array(Pl.length),U={x:0,y:0,z:0,hx:1,hz:0,last:-1/0},b=xa.map(()=>-1/0),v=Vs.map(()=>-1/0),D=xa.flatMap((N,J)=>Array.from({length:N.n},(H,ue)=>({s:N,k:J,j:ue,x:0,y:0,z:0,hx:0,hz:0,scale:N.size,bound:14-N.size,preferred:0,visibleScale:N.size,dirty:!1,last:-1/0,poolIndex:0})));function L(N){let{hx:J,hz:H,scale:ue,bound:ne}=N;N.x=ga(N.x,-ne,ne),N.z=ga(N.z,-ne,ne),Zp(e,t,N.x,N.z,J,H,ue,E);for(let de=0;de<6&&E.top-E.low<.015;de++)N.x=Math.min(ne,N.x+ue*.26),Zp(e,t,N.x,N.z,J,H,ue,E);let{low:ge,top:me}=E;N.y=Math.max(ge,Math.min(me,N.preferred)),N.visibleScale=ge>=me?1e-5:ue}let O=!0,X=0;if(o&&!o.startsWith("about:"))try{let N=new URL("assets/fish.glb",o).href;a.model="loading",new ma().load(N,J=>{let H=null;if(J.scene.traverse(Ce=>{!H&&Ce.isMesh&&(H=Ce)}),!H||!O){a.model="procedural";return}let ue=H.geometry.clone();ue.rotateY(-Math.PI/2),ue.computeBoundingBox();let ne=ue.boundingBox.getCenter(new F),ge=ue.boundingBox.max.x-ue.boundingBox.min.x;if(!Number.isFinite(ge)||ge<=.001){ue.dispose(),a.model="procedural";return}ue.translate(-ne.x,-ne.y,-ne.z),ue.scale(1/ge,1/ge,1/ge),ue.computeBoundingSphere();let me=H.material.clone();me.metalness=.04,me.roughness=.85,me.normalScale&&me.normalScale.setScalar(.64),me.color.multiplyScalar(1.25),Cl(me,"fish",r),ue.setAttribute("reaction",l[2]);let de=c[2],ce=de.geometry,_e=de.material;de.geometry=ue,de.material=me,ce.dispose(),_e.dispose(),J.scene.traverse(Ce=>{Ce.isMesh&&(Ce.geometry.dispose(),Ce.material.dispose())});for(let Ce of["map","normalMap","roughnessMap","metalnessMap","aoMap"])me[Ce]&&!R.includes(me[Ce])&&R.push(me[Ce]);a.model="BarramundiFish \u2022 CC0"},void 0,()=>{a.model="procedural"})}catch{a.model="procedural"}if(o&&!o.startsWith("about:"))try{a.sharkModel="loading",new ma().load(new URL("assets/shark.glb",o).href,N=>{let J=null;if(N.scene.traverse(H=>{!J&&H.isMesh&&(J=H)}),J&&O&&J.geometry.getAttribute("color")){let H=f.geometry;f.geometry=J.geometry.clone(),f.geometry.computeBoundingSphere(),H.dispose(),f.geometry.setAttribute("reaction",d),a.sharkModel="Quaternius \u2022 CC0"}else a.sharkModel="procedural";N.scene.traverse(H=>{H.isMesh&&(H.geometry.dispose(),H.material.dispose())})},void 0,()=>{a.sharkModel="procedural"})}catch{a.sharkModel="procedural"}function $(N,J){if(!O)return;X=typeof J=="number"?J:X+rs(N),r.value=X,J=X,s.update(J),Kp(J,S),Kp(J+.08,y);let H=y.x-S.x,ue=y.z-S.z,ne=Math.max(1e-4,Math.hypot(H,ue)),ge=U;ge.x=S.x,ge.z=S.z,ge.hx=H/ne,ge.hz=ue/ne,jp(e,t,ge,E);for(let ce=0;ce<7&&E.top-E.low<.025;ce++)ge.x=Math.min(14-1.4,ge.x+.25),jp(e,t,ge,E);ge.y=Math.max(E.low,Math.min(E.top,0-.87-.06*Math.sin(J*.29)));let me=E.top>E.low?Er:1e-5,de=Il(ge.last,J,"shark");d.setX(0,de),d.needsUpdate=!0,ti.position.set(ge.x,ge.y,ge.z),ti.scale.setScalar(me*(1-.11*de)),ti.rotation.set(.052*Math.sin(J*.51),-Math.atan2(ge.hz,ge.hx),.022*Math.sin(J*.61),"YXZ"),ti.updateMatrix(),f.setMatrixAt(0,ti.matrix),f.instanceMatrix.needsUpdate=!0,I.fill(0);for(let ce of D){let{s:_e,k:Ce,j:pe}=ce;Yp(_e,pe,J,S),Yp(_e,pe,J+.09,y),ce.scale=_e.size*(.88+.13*Math.sin((pe+1)*53.3+Ce*.42));let ze=y.x-S.x,A=y.z-S.z,W=Math.max(1e-5,Math.hypot(ze,A));ce.hx=ze/W,ce.hz=A/W,ce.bound=14-.83*ce.scale,ce.x=S.x,ce.z=S.z,ce.preferred=rs(t?.(S.x,S.z))-_e.depth+.1*Math.sin(.62*J+pe*.9)+.09*Math.sin(_e.w*J+pe),L(ce),Jp(ce,U)&&L(ce)}for(let ce=0;ce<5;ce++){for(let _e of D)_e.dirty=!1;for(let _e=0;_e<D.length;_e++)for(let Ce=_e+1;Ce<D.length;Ce++){let pe=D[_e],ze=D[Ce],A=ze.x-pe.x,W=ze.z-pe.z,Y=ze.y-pe.y,ye=(pe.scale+ze.scale)*.5,ae=1.3*ye;if(Math.abs(Y)>.47*ye||Math.abs(A)>ae||Math.abs(W)>ae)continue;let te=Math.hypot(A,W);if(te>ae)continue;let Me=te>1e-5?A/te:Math.cos(_e*3.21+Ce*.23),Re=te>1e-5?W/te:Math.sin(_e*3.21+Ce*.23),at=Math.hypot(.53*(pe.hx*Me+pe.hz*Re),.205*(pe.hx*Re-pe.hz*Me))*pe.scale,je=Math.hypot(.53*(ze.hx*Me+ze.hz*Re),.205*(ze.hx*Re-ze.hz*Me))*ze.scale,it=(at+je)*Math.sqrt(Math.max(0,1-(Y/(.47*ye))**2))+.035,yt=Math.min(.21*ye,Math.max(0,(it-te)*.49));yt<5e-4||(pe.x-=Me*yt,pe.z-=Re*yt,ze.x+=Me*yt,ze.z+=Re*yt,pe.dirty=ze.dirty=!0)}for(let _e of D)_e.dirty&&L(_e),Jp(_e,U)&&L(_e)}for(let ce of D){let{s:_e,k:Ce,j:pe,x:ze,y:A,z:W,hx:Y,hz:ye,visibleScale:ae}=ce,te=Il(ce.last,J,"fish"),Me=Il(b[Ce],J,"fish");ce.poolIndex=I[_e.col],l[_e.col].setX(ce.poolIndex,Math.max(te,.4*Me)),ti.position.set(ze,A,W),ti.scale.setScalar(ae*(1-.135*te)),ti.rotation.set(0,-Math.atan2(ye,Y),.072*Math.cos(J*.62+pe*.9),"YXZ"),ti.updateMatrix(),c[_e.col].setMatrixAt(I[_e.col]++,ti.matrix)}for(let ce=0;ce<c.length;ce++)c[ce].instanceMatrix.needsUpdate=!0,l[ce].needsUpdate=!0;for(let ce=0;ce<Vs.length;ce++){let _e=Vs[ce],Ce=_e.size;$p(e,_e,J,S),$p(e,_e,J+.065,y);let pe=S.x,ze=S.z,A=e(pe,ze),W=.075,Y=(e(pe+W,ze)-e(pe-W,ze))/(2*W),ye=(e(pe,ze+W)-e(pe,ze-W))/(2*W);Tr.set(-Y,1,-ye).normalize();let ae=(Qu(e,ze+W)-Qu(e,ze-W))/(2*W);Mo.set(1,0,-ae),Mo.addScaledVector(Tr,-Mo.dot(Tr)).normalize(),Ju.crossVectors(Tr,Mo).normalize(),Mo.crossVectors(Ju,Tr);let te=Math.hypot(y.x-pe,y.z-ze)/.065,Me=Il(v[ce],J,"crab");M.setX(ce,Me);let Re=Ce*(1-.13*Me);ti.position.set(pe,A-.01632*Re*Tr.y+.0016+Math.min(.0018,te*.004),ze),ti.scale.setScalar(Re),ti.quaternion.setFromRotationMatrix(xM.makeBasis(Ju,Tr,Mo)),ti.updateMatrix(),m.setMatrixAt(ce,ti.matrix),p.setXY(ce,Math.min(1,te*2.15),ce*1.83)}p.needsUpdate=!0,M.needsUpdate=!0,m.instanceMatrix.needsUpdate=!0}let k=[[.025,0,0,.405,.177,.133],[-.48,0,0,.133,.17,.08],[-.045,.145,0,.175,.12,.055],[.04,-.07,.085,.118,.075,.083],[.04,-.07,-.085,.118,.075,.083]],le=[[.045,0,0,.406,.209,.125],[-.407,.015,0,.118,.176,.081],[-.025,.139,0,.175,.103,.045]],B=[[.065,-.008,0,.39,.112,.115],[-.35,0,0,.17,.056,.051],[-.444,.021,0,.084,.158,.052],[-.055,.11,0,.125,.112,.041],[-.064,-.057,.128,.157,.042,.082],[-.064,-.057,-.128,.157,.042,.082]],Se=[[0,.195,0,.372,.15,.26],[.406,.3,.405,.128,.103,.159],[-.406,.3,.405,.128,.103,.159],[.48,.085,-.055,.177,.095,.26],[-.48,.085,-.055,.177,.095,.26]],Ee={},Ae=new ut,Ue=new ut,ke=new mi,Xe=new mi,Le=new cr,G=An(0,0,0),ie=An(0,0,0),ve=An(0,0,0),Ie=An(0,0,0),De=An(0,0,0),z=An(0,0,0),he=An(0,0,0),T=An(0,0,0),xe=An(0,0,0),we=An(0,0,0),K=new tt,q=An(0,0,0),be=new Dn(An(-14,-10,-14),An(14,10,14));function se(N,J){if(N.direction.y>=-.05)return null;let H=(0-N.origin.y)/N.direction.y;if(H<=0)return null;for(let Y=0;Y<4;Y++)N.at(H,G),H=(rs(t?.(G.x,G.z))-N.origin.y)/N.direction.y;if(H<=0||(N.at(H,G),Math.abs(G.x)>=14||Math.abs(G.z)>=14))return null;let ue=G.y-e(G.x,G.z);if(ue<.035)return null;let ne=.2;z.set(-(rs(t?.(G.x+ne,G.z))-rs(t?.(G.x-ne,G.z)))/(2*ne),1,-(rs(t?.(G.x,G.z+ne))-rs(t?.(G.x,G.z-ne)))/(2*ne)).normalize();let ge=1/1.333,me=N.direction.dot(z),de=Math.sqrt(Math.max(0,1-ge*ge*(1-me*me)));ie.copy(N.direction).multiplyScalar(ge).addScaledVector(z,-(ge*me+de)).normalize();let ce=ga(ue,.004,4.8),_e=ce/Math.max(.28,-ie.y);ve.copy(G).addScaledVector(ie,_e);let Ce=ie.x*_e-N.direction.x*ce/Math.max(.045,-N.direction.y),pe=ie.z*_e-N.direction.z*ce/Math.max(.045,-N.direction.y),ze=1;if(J?.isCamera){xe.copy(G).project(J),we.copy(ve).project(J);let Y=we.x-xe.x,ye=we.y-xe.y;ze=Math.min(1,.116/Math.max(Math.abs(Y),Math.abs(ye),1e-6));let ae=14-Math.max(Math.abs(G.x),Math.abs(G.z)),te=Math.max(1.35,3.6*Math.hypot(Ce,pe)*ze),Me=ws(.015,te,ae)*ws(.012,.23,ue)*ze;Me*=ws(.36,.56,Math.abs(N.direction.y));let Re=Y*Me,at=ye*Me,je=Math.min(1,(Re>0?.996-xe.x:.996+xe.x)/(Math.abs(Re)+1e-6),(at>0?.996-xe.y:.996+xe.y)/(Math.abs(at)+1e-6));return Me*=Math.max(0,je),K.set(xe.x+Y*Me,xe.y+ye*Me),Le.setFromCamera(K,J),Xe.copy(Le.ray),H}let A=14-Math.max(Math.abs(G.x),Math.abs(G.z)),W=ws(.015,Math.max(1.35,3.6*Math.hypot(Ce,pe)),A)*ws(.012,.23,ue);return Xe.copy(N),Xe.origin.x+=Ce*W,Xe.origin.z+=pe*W,H}function Oe(N,J,H,ue){Ue.copy(H).invert(),ke.copy(N).applyMatrix4(Ue);let ne=1/Math.max(1e-4,Math.hypot(H.elements[0],H.elements[1],H.elements[2])),ge=ue*ne,me=1/0;for(let[de,ce,_e,Ce,pe,ze]of J){let A=Ce+ge,W=pe+ge,Y=ze+ge,ye=(ke.origin.x-de)/A,ae=(ke.origin.y-ce)/W,te=(ke.origin.z-_e)/Y,Me=ke.direction.x/A,Re=ke.direction.y/W,at=ke.direction.z/Y,je=Me*Me+Re*Re+at*at,it=ye*Me+ae*Re+te*at,yt=ye*ye+ae*ae+te*te-1,Gt=it*it-je*yt;if(Gt<0)continue;let zt=Math.sqrt(Gt),Qt=(-it-zt)/je,Yt=(-it+zt)/je;Qt>=0?me=Math.min(me,Qt):Yt>=0&&(me=Math.min(me,Yt))}return Number.isFinite(me)?(ke.at(me,T).applyMatrix4(H),!0):!1}function Pe(N,J){let H=0,ue=N.intersectBox(be,Ie);if(!ue&&!be.containsPoint(N.origin))return!1;!be.containsPoint(N.origin)&&ue&&(H=Math.max(0,Ie.sub(N.origin).dot(N.direction)));for(let ne=H+.1;ne<J-.18;ne+=.19)if(N.at(ne,he),!(Math.abs(he.x)>14||Math.abs(he.z)>14)&&he.y<Dl(e,he.x,he.z)-.1)return!0;return!1}function We(N,J={}){if(!O||!N?.origin||!N?.direction)return null;let H=J.camera,ue=Math.max(1,J.viewportHeight||720),ne=H?.isOrthographicCamera?(H.top-H.bottom)/(H.zoom*ue):.035,ge=ga(ne*(J.pointerType==="touch"?8:4),.035,.17),me=se(N,H),de=null;function ce(_e,Ce,pe,ze,A){if(pe.getMatrixAt(ze,Ae),q.setFromMatrixPosition(Ae),Math.hypot(Ae.elements[0],Ae.elements[1],Ae.elements[2])<.05)return;let Y=q.y+(_e==="crab"?.19*Math.hypot(Ae.elements[0],Ae.elements[1],Ae.elements[2]):0)<rs(t?.(q.x,q.z))-.025,ye=Y&&me!=null?Xe:N;if(!Oe(ye,A,Ae,ge+(Y&&me!=null?.075:0)))return;let ae=ve.copy(T).sub(N.origin).dot(N.direction);if(ae<=0||de&&ae>=de.distance)return;let te=ve.copy(T).sub(ye.origin).dot(ye.direction);te<=0||Pe(ye,te)||Y&&me!=null&&Pe(N,me)||(de={kind:_e,index:Ce,distance:ae,owner:Ee})}D.forEach((_e,Ce)=>ce("fish",Ce,c[_e.s.col],_e.poolIndex,_e.s.col===2?le:k)),ce("shark",0,f,0,B);for(let _e=0;_e<Vs.length;_e++)ce("crab",_e,m,_e,Se);return de}function C(N){if(!O||N?.owner!==Ee)return!1;let{kind:J,index:H}=N,ue=X,ne=em[J]+.42;if(J==="fish"){let ge=D[H];if(!ge)return!1;ue-ge.last>=ne&&(ge.last=ue,b[ge.k]=ue)}else if(J==="shark"&&H===0)ue-U.last>=ne&&(U.last=ue);else if(J==="crab"&&H>=0&&H<v.length)ue-v[H]>=ne&&(v[H]=ue);else return!1;return!0}function _(N,J){return C(We(N,J))}function V(){O=!1,s.dispose(),n.removeFromParent();for(let N of[...c,f,m])N.geometry.dispose(),N.material.dispose(),N.dispose();for(let N of R)N.dispose()}return $(0,0),{update:$,dispose:V,pick:We,activate:C,touch:_,group:n,state:a,particles:s,shadowCasters:[...c,f]}}var ed=Object.freeze(["day","dusk","night"]),Gs=Object.freeze({day:Object.freeze({label:"\u65E5\u5149",icon:"sun",hemi:14677247,ground:15910810,hemiPower:1.55,sun:16772557,sunPower:2.35,direction:Object.freeze([-17,28,13]),rim:12905983,rimPower:.66,background:15198172,floor:15066843}),dusk:Object.freeze({label:"\u9EC4\u660F",icon:"dusk",hemi:14731501,ground:13277055,hemiPower:1.02,sun:16757363,sunPower:2.08,direction:Object.freeze([-23,13,-2]),rim:11779309,rimPower:.66,background:14537156,floor:13155249}),night:Object.freeze({label:"\u591C\u665A",icon:"moon",hemi:11387866,ground:6845313,hemiPower:.52,sun:14806015,sunPower:.28,direction:Object.freeze([-17,24,8]),rim:12440302,rimPower:.15,background:395534,floor:1582133})});function td(i){return ed[(ed.indexOf(i)+1)%ed.length]}function vM(i=3607209713){return()=>(i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296)}var Ll=[[0,[139,151,177]],[.19,[172,170,186]],[.49,[196,152,155]],[.73,[139,124,141]],[1,[91,86,104]]],yM=i=>i*i*(3-2*i);function _M(i){for(let e=1;e<Ll.length;e++){let[t,n]=Ll[e],[s,r]=Ll[e-1];if(i<=t){let o=yM(Math.max(0,Math.min(1,(i-s)/(t-s))));return r.map((a,c)=>a+(n[c]-a)*o)}}return Ll.at(-1)[1]}function MM(i,e){i=Math.max(1,i),e=Math.max(1,e);let t=Math.min(1,1440/Math.max(i,e));return{width:Math.max(1,Math.round(i*t)),height:Math.max(1,Math.round(e*t))}}function nm(i,e,t){let n=MM(e,t);i.width=n.width,i.height=n.height;let s=i.getContext("2d");if(!s)return!1;let r=s.createImageData(n.width,n.height),o=r.data,a=Float32Array.from({length:n.width},(c,l)=>Math.exp(-((((l+.5)/n.width-.3)/.5)**2)));for(let c=0,l=0;c<n.height;c++){let u=(c+.5)/n.height,h=_M(u),d=.57*Math.exp(-(((u-.375)/.205)**2));for(let f=0;f<n.width;f++,l+=4){let g=d*a[f],x=((Math.imul(f+1,2654435761)^Math.imul(c+1,2246822507))>>>24)/255-.5;o[l]=h[0]+(241-h[0])*g+x,o[l+1]=h[1]+(181-h[1])*g+x,o[l+2]=h[2]+(131-h[2])*g+x,o[l+3]=255}}return s.putImageData(r,0,0),!0}function bM(i,e){i=Math.max(1,i),e=Math.max(1,e);let t=Math.min(1,1440/Math.max(i,e)),n=Math.max(1,Math.round(i*t)),s=Math.max(1,Math.round(e*t)),r=Math.round(Math.max(24,Math.min(124,i*e/14500))),o=vM(),a=[];for(let c=0;c<r*12&&a.length<r;c++){let l=o(),u=.015+o()*.465,h=Math.pow(1-u/.48,1.25);if(o()>h)continue;let d=o(),f=(d>.96?1.25:.42+o()*.53)*Math.max(.68,t),g=(d>.96?.78:.28+o()*.28)*(.58+.42*h);a.push({x:l*n,y:u*s,radius:f,alpha:g,tint:o()>.82?"220,218,208":"192,210,231"})}return{width:n,height:s,stars:a}}function im(i,e,t){let n=bM(e,t);i.width=n.width,i.height=n.height;let s=i.getContext("2d");if(!s)return!1;let r=s.createLinearGradient(0,0,0,n.height);r.addColorStop(0,"#152338"),r.addColorStop(.22,"#101c2c"),r.addColorStop(.5,"#0a1019"),r.addColorStop(.78,"#06090e"),r.addColorStop(1,"#040609"),s.fillStyle=r,s.fillRect(0,0,n.width,n.height);let o=s.createRadialGradient(n.width*.29,n.height*.43,0,n.width*.29,n.height*.43,n.height*.27);o.addColorStop(0,"rgba(117,79,72,.055)"),o.addColorStop(.48,"rgba(117,79,72,.022)"),o.addColorStop(1,"rgba(117,79,72,0)"),s.fillStyle=o,s.fillRect(0,0,n.width,n.height);for(let a of n.stars)s.fillStyle="rgba("+a.tint+","+a.alpha+")",s.beginPath(),s.arc(a.x,a.y,a.radius,0,Math.PI*2),s.fill();return!0}function sm(i){i.width=i.height=128;let e=i.getContext("2d");if(!e)return!1;let t=e.createRadialGradient(64,64,8,64,64,64);for(let[n,s]of[[0,1],[.48,.84],[.75,.23],[1,0]])t.addColorStop(n,"rgba(255,255,255,"+s+")");return e.fillStyle=t,e.fillRect(0,0,128,128),!0}var rm=.52,Ar=44;function om(i,e=14){i.width=i.height=128;let t=i.getContext("2d");if(!t)return!1;let n=t.createImageData(128,128);for(let s=0;s<128;s++)for(let r=0;r<128;r++){let o=Math.max(0,Math.abs((r+.5)/128*Ar-Ar/2)-e),a=Math.max(0,Math.abs((s+.5)/128*Ar-Ar/2)-e),c=Math.hypot(o,a),l=(.3*Math.exp(-((c/.82)**2))+.13*Math.exp(-((c/2.5)**2)))*(1-Math.min(1,Math.max(0,(c-4.5)/2.5)));n.data[(s*128+r)*4+3]=Math.round(255*l)}return t.putImageData(n,0,0),!0}function am(i,e,t,n,s){let r=i.background,o=t.visible,a=n.visible;try{return i.background=e,t.visible=!0,n.visible=!1,s()}finally{i.background=r,t.visible=o,n.visible=a}}var SM={x:-4,z:-14,spanX:20,spanZ:28,w:224,h:288},Rn=SM,nd=Rn.spanX/Rn.w,id=Rn.spanZ/Rn.h,cm=1/1.333,ya=(i,e,t)=>Math.min(t,Math.max(e,i)),lm=i=>i>=1?0:i<=0?1:(1-i)*(1-i)*(1+2*i),wM=`
uniform sampler2D uFishOcclusion; uniform vec2 uFishSunSlope; uniform float uFishDirect;
float fishBedDirect(vec3 p){
  if(uFishDirect<=0.0 || p.y>=-0.025) return 1.;
  vec2 uv=(p.xz-p.y*uFishSunSlope-vec2(-4.,-14.))/vec2(20.,28.);
  if(any(lessThanEqual(uv,vec2(0.))) || any(greaterThanEqual(uv,vec2(1.))))return 1.;
  return 1.-texture2D(uFishOcclusion,uv).r*uFishDirect*smoothstep(.025,.18,-p.y);
}`;function hm(i,e,t){let n=new Uint8Array(Rn.w*Rn.h),s=new oi(n,Rn.w,Rn.h,ho,Bn);s.name="Shoal \xB7 refracted direct-light occlusion",s.internalFormat="R8",s.minFilter=s.magFilter=tn,s.generateMipmaps=!1,s.unpackAlignment=1,s.needsUpdate=!0;let r={value:new tt},o={value:0},a={value:s},c=i.onBeforeCompile,l=i.customProgramCacheKey;i.onBeforeCompile=function(g,x){c.call(this,g,x),g.uniforms.uFishOcclusion=a,g.uniforms.uFishSunSlope=r,g.uniforms.uFishDirect=o,g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
`+wM).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
reflectedLight.directDiffuse *= fishBedDirect(vShoreGround);`)},i.customProgramCacheKey=function(){return l.call(this)+"|shoal-direct-v1"},i.needsUpdate=!0;let u=null,h=0;function d(){if(!o.value)return;n.fill(0),h=0;let g=r.value.x,x=r.value.y;for(let m=0;m<e.length;m++){let p=e[m],M=p.instanceMatrix.array,S=m===e.length-1;for(let y=0;y<p.count;y++){let R=16*y,E=M[R+12],I=M[R+13]-0,U=M[R+14],b=Math.hypot(M[R],M[R+2]);if(b<.03||I>=-.025)continue;let v=M[R]/b,D=M[R+2]/b,L=Math.max(0,I-(t(E,U)-0));for(let we=0;we<2;we++)L=Math.max(0,I-(t(E-g*L,U-x*L)-0));if(L<.012)continue;let O=E-I*g,X=U-I*x,$=.032+.085*L+.028*-I,k=b*.48+$,le=b*(S?.205:.145)+$,B=.18*b+$,Se=.065*b+.72*$,Ee=-.38*b,Ae=.04*b,Ue=ya(.94-.126*L-.039*-I,.39,.9)*(S?.96:1),ke=Math.max(k+Ae,B-Ee),Xe=le,Le=Math.abs(v)*ke+Math.abs(D)*Xe,G=Math.abs(D)*ke+Math.abs(v)*Xe,ie=ya(Math.floor((O-Le-Rn.x)/nd),0,Rn.w-1),ve=ya(Math.ceil((O+Le-Rn.x)/nd),0,Rn.w-1),Ie=ya(Math.floor((X-G-Rn.z)/id),0,Rn.h-1),De=ya(Math.ceil((X+G-Rn.z)/id),0,Rn.h-1),z=1/(k*k),he=1/(le*le),T=1/(B*B),xe=1/(Se*Se);for(let we=Ie;we<=De;we++){let K=Rn.z+(we+.5)*id-X;for(let q=ie;q<=ve;q++){let be=Rn.x+(q+.5)*nd-O,se=be*v+K*D,Oe=K*v-be*D,Pe=se-Ae,We=se-Ee,C=Oe*Oe,_=Math.max(lm(Pe*Pe*z+C*he),.53*lm(We*We*T+C*xe));if(_>0){let V=we*Rn.w+q,N=Math.round(255*Ue*_);N>n[V]&&(n[V]=N)}}}h++}}s.needsUpdate=!0}function f(g){if(u===g)return;u=g;let x=Gs[g]||Gs.day,[m,p,M]=x.direction,S=Math.hypot(m,p,M),y=cm*m/S,R=cm*M/S,E=Math.sqrt(Math.max(.001,1-y*y-R*R));r.value.set(y/E,R/E),o.value=g==="night"?0:g==="dusk"?.59:.96,d()}return f("day"),{update:d,setLightMode:f,texture:s,slope:r.value,get strength(){return o.value},get activeCount(){return o.value?h:0},dispose(){i.onBeforeCompile=c,i.customProgramCacheKey=l,i.needsUpdate=!0,s.dispose()}}}var TM=`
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
`,Nl="getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] )";function um(i,e){let t={value:new vt(1,1,1,1)},n={value:0},s="day",r=[];for(let a of new Set(i)){let c=a.onBeforeCompile,l=a.customProgramCacheKey,u=wt.lights_fragment_begin;if(!u.includes(Nl))throw Error("Unexpected r180 directional shadow receiver");u=u.replace(Nl,`
#if defined(SHADOWMAP_TYPE_PCF_SOFT)
${Nl.replace("getShadow(","wetShadow(")}
#else
${Nl}
#endif
`),a.onBeforeCompile=function(h,d){c.call(this,h,d),h.uniforms.uWetShadowMetric=t,h.uniforms.uWetShadowSea=n,h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying float vWetShadowY;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
       vWetShadowY=0.;
       #ifdef USE_SHADOWMAP
         vWetShadowY=worldPosition.y;
       #endif`),h.fragmentShader=h.fragmentShader.replace("#include <shadowmap_pars_fragment>",`#include <shadowmap_pars_fragment>
`+TM).replace("#include <lights_fragment_begin>",u)},a.customProgramCacheKey=function(){return l.call(this)+"|wet-penumbra-v1"},a.needsUpdate=!0,r.push({material:a,compile:c,key:l})}function o(a,c=e){s=a,e=c||e,e&&t.value.set(e.right-e.left,e.top-e.bottom,e.far-e.near,s==="night"?0:s==="dusk"?.73:1)}return o(s,e),{setLightMode:o,dispose(){for(let{material:a,compile:c,key:l}of r)a.onBeforeCompile=c,a.customProgramCacheKey=l,a.needsUpdate=!0}}}var bo=3,Xs=22,_a=(Xs+1)*2,dm=Math.PI*2,Ma=(i,e,t)=>Math.max(e,Math.min(t,i)),Un=(i,e,t)=>i+(e-i)*t;function Ws(i,e,t){let n=Ma((t-i)/(e-i),0,1);return n*n*(3-2*n)}function _n(i){let e=Math.sin(i*127.1+311.7)*43758.5453123;return e-Math.floor(e)}var fm=Object.freeze({day:1,dusk:.82,night:.33}),EM=`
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
}`,AM=`
varying float vAcross,vAlpha;
void main(){
  float feather=1.-smoothstep(.20,.98,abs(vAcross));
  float alpha=vAlpha*feather;
  if(alpha<.002)discard;
  // Unlit pure white, but semi-transparent and deliberately un-emissive.
  gl_FragColor=vec4(1.,1.,1.,alpha);
  #include <colorspace_fragment>
}`;function pm(i,e,t){let n=new dn;n.name="A few threads of onshore breeze",n.userData.nonInteractive=!0,n.userData.excludeFromRefraction=!0;let s=new Float32Array(bo*_a*3),r=new Float32Array(s.length),o=new Float32Array(s.length),a=[];for(let K=0;K<bo;K++)for(let q=0;q<Xs;q++){let be=K*_a+q*2;a.push(be,be+1,be+2,be+1,be+3,be+2)}let c=new Dt,l=new Mt(s,3).setUsage(an),u=new Mt(r,3).setUsage(an),h=new Mt(o,3).setUsage(an);c.setAttribute("position",l),c.setAttribute("streakTangent",u),c.setAttribute("streakStyle",h),c.setIndex(a);let d={uViewport:{value:new tt(1280,720)},uLightOpacity:{value:1}},f=new ln({uniforms:d,vertexShader:EM,fragmentShader:AM,transparent:!0,depthTest:!0,depthWrite:!1,side:pn,toneMapped:!1,blending:pi}),g=new Nt(c,f);g.name="Sparse white air trails",g.renderOrder=7,g.castShadow=!1,g.receiveShadow=!1,g.frustumCulled=!1,g.visible=!1,g.raycast=()=>{},g.userData.nonInteractive=!0,g.userData.excludeFromRefraction=!0,g.onBeforeRender=K=>{let q=K.getRenderTarget?.();q?.width&&q?.height?d.uViewport.value.set(q.width,q.height):K.getDrawingBufferSize?.(d.uViewport.value)},n.add(g),i.add(n);let x=1.08,m=[{cycle:10.4,offset:0,zBias:-5.6},{cycle:12.1,offset:6.72,zBias:5.4},{cycle:20.2,offset:11.7,zBias:0}].map(K=>({...K,cycle:K.cycle/x,offset:K.offset/x})),p=(K,q)=>(K%q+q)%q,M=(K,q)=>K*472.1+q*13.17+53.7,S=(K,q)=>Un(6,7.3,_n(M(K,q)+2)),y=(K,q)=>q*m[K].cycle-m[K].offset,R=K=>Un(.26,.47,_n(K+25)),E=K=>Un(2.85,4,_n(K+26)),I=(K,q)=>p(q+[1,2,3][K],3)===0;function U(K,q){return y(K,q)+R(M(K,q))}function b(K,q){if(!I(K,q))return!1;let be=U(K,q),se=be+E(M(K,q)),Oe=(K+1)%3,Pe=(K+2)%3,We=Math.floor((be+m[Oe].offset)/m[Oe].cycle),C=Math.floor((be+m[Pe].offset)/m[Pe].cycle);for(let _=We;_<=We+1;_++)for(let V=C;V<=C+1;V++){let N=y(Oe,_),J=y(Pe,V);if(Math.max(be,N,J)<Math.min(se,N+S(Oe,_),J+S(Pe,V)))return!1}return!0}function v(K,q){if(!b(K,q))return!1;let be=U(K,q);for(let se=0;se<3;se++)if(se!==K){let Oe=Math.floor((be+m[se].offset)/m[se].cycle);for(let Pe=Oe-1;Pe<=Oe;Pe++){if(!I(se,Pe))continue;let We=U(se,Pe),C=We+E(M(se,Pe));if((We<be||We===be&&se<K)&&C>be&&b(se,Pe))return!1}}return!0}let D=m.map(()=>({cycle:NaN,seen:NaN,pairSeen:NaN})),L=new Float64Array((Xs+1)*3),O=new Uint8Array(bo),X=!0,$=NaN,k=1.1,le=.55,B=0,Se="day",Ee=0,Ae=0,Ue=0,ke=0,Xe=-1,Le=-1;function G(K){Se=Object.hasOwn(fm,K)?K:"day",d.uLightOpacity.value=fm[Se]}let ie=(K,q)=>{let be=e?.(K,q);return Number.isFinite(be)?be:0},ve=(K,q)=>{let be=t?.(K,q);return Number.isFinite(be)?be:0};function Ie(K){for(let q=K*_a;q<(K+1)*_a;q++)o[q*3+2]=0}function De(K,q){let be=m[K],se=D[K],Oe=Math.floor((q+be.offset)/be.cycle);if(se.cycle===Oe)return se;let Pe=M(K,Oe),We=v(K,Oe);return se.cycle=Oe,se.birth=y(K,Oe),se.life=S(K,Oe),se.paired=We,se.start=Un(9.25,10.8,_n(Pe+8)),se.travel=se.start-Un(-10.7,-9.4,_n(Pe+9)),se.long=Un(We?2.65:1.7,3.7,_n(Pe+10)),se.zStart=be.zBias+Un(-2.05,2.05,_n(Pe+11)),se.heading=Un(-.115,.115,_n(Pe+12)),se.phase=_n(Pe+13)*dm,se.lift=Un(.62,1.08,_n(Pe+14)),se.halfWidth=Un(.026,.059,_n(Pe+15)),se.opacity=Un(.83,1.07,_n(Pe+4)),We&&(se.delay=R(Pe),se.shortLife=E(Pe),se.pace=Un(.76,.89,_n(Pe+27)),se.shortLength=se.long*Un(.43,.58,_n(Pe+28)),se.side=_n(Pe+29)<.5?-1:1,se.sideOffset=Un(.42,.72,_n(Pe+30)),se.shortPhase=_n(Pe+31)*dm,se.shortWidth=se.halfWidth*Un(.65,.82,_n(Pe+32)),se.shortOpacity=Un(.74,.86,_n(Pe+33)),se.shortLift=Math.max(.62,se.lift+Un(-.035,.07,_n(Pe+34)))),se}function z(K,q){return Math.min(K.long*Ws(0,.17,q),K.travel*q+.002)}function he(K,q,be,se=!1){let Oe=be-q.birth-(se?q.delay:0),Pe=se?q.shortLife:q.life;if(Oe<0||Oe>=Pe||le<.055)return Ie(K),!1;let We=Oe/Pe,_=Ws(.01,.14,We)*(1-Ws(.73,1,We))*Ws(.055,.31,le)*Un(.095,.235,le)*q.opacity*(se?q.shortOpacity:1);if(_<.004)return Ie(K),!1;let V=Oe/q.life*(se?q.pace:1),N=se?Math.min(q.shortLength*Ws(0,.2,We),.66*z(q,(be-q.birth)/q.life),q.travel*V+.002):z(q,V),J=q.phase,H=se?q.shortLift:q.lift,ue=se?q.shortWidth:q.halfWidth;for(let ne=0;ne<=Xs;ne++){let ge=ne/Xs,me=q.travel*V-N*(1-ge),de=me/q.travel,ce=q.start-me,_e=q.zStart+q.heading*me+.38*Math.sin(de*4.7+J)+.15*Math.sin(de*11.4-J*.8);se&&(_e+=q.side*q.sideOffset*(.86+.14*Math.sin(de*6.2+q.shortPhase))+.07*Math.sin(de*8.3+q.shortPhase));let Ce=ie(ce,_e),pe=Math.max(0,ve(ce,_e)),ze=.42*Ws(0,1,Ma((-ce-2)/10,0,1)),A=Math.max(Math.max(0,Ce)+.36,pe+H+ze)+.09*Math.sin(de*5.5+J*.64),W=ne*3;L[W]=ce,L[W+1]=A,L[W+2]=Ma(_e,-14+.5,14-.5)}for(let ne=0;ne<=Xs;ne++){let ge=ne*3,me=Math.max(0,ne-1)*3,de=Math.min(Xs,ne+1)*3,ce=L[de]-L[me],_e=L[de+1]-L[me+1],Ce=L[de+2]-L[me+2],pe=Math.hypot(ce,_e,Ce);pe>1e-6?(ce/=pe,_e/=pe,Ce/=pe):(ce=-1,_e=Ce=0);let ze=ne/Xs,A=Math.pow(Math.max(0,Math.sin(ze*Math.PI)),.68),W=_*Ws(0,.19,ze)*(1-Ws(.8,1,ze)),Y=ue*(.24+.76*A)*(.92+.08*Math.sin(ze*5.1+(se?q.shortPhase:J)));for(let ye=0;ye<2;ye++){let ae=(K*_a+ne*2+ye)*3;s[ae]=L[ge],s[ae+1]=L[ge+1],s[ae+2]=L[ge+2],r[ae]=ce,r[ae+1]=_e,r[ae+2]=Ce,o[ae]=ye?1:-1,o[ae+1]=Y,o[ae+2]=W}}return!0}function T(K,q,be=.55,se=Se){if(!X||(G(se),!Number.isFinite(q)||q===$))return;let Oe=Number.isFinite($)?Ma(Number.isFinite(K)?K:0,0,.15):0;$=q;let Pe=Ma(Number.isFinite(be)?be:.55,0,1);le+=(Pe-le)*(1-Math.exp(-Oe/.32)),k+=Oe*(.51+.92*le),Ee=Ae=0,Xe=Le=-1,O.fill(0);for(let We=0;We<bo;We++){let C=De(We,k);he(We,C,k)&&(O[We]=1,Ee++,C.seen!==C.cycle&&(C.seen=C.cycle,Ue++))}for(let We=0;We<bo;We++){let C=D[We],_=k-C.birth-C.delay;if(!C.paired||!O[We]||_<0||_>=C.shortLife)continue;let V=O.indexOf(0);if(V<0)break;if(he(V,C,k,!0)){Ae=1,Xe=We,Le=V,C.pairSeen!==C.cycle&&(C.pairSeen=C.cycle,ke++);break}}B=Ee+Ae,l.needsUpdate=!0,u.needsUpdate=!0,h.needsUpdate=!0,g.visible=B>0}function xe(K){let q=n.visible;n.visible=!1;try{return K()}finally{n.visible=q}}function we(){X&&(X=!1,i.remove(n),c.dispose(),f.dispose())}return T(0,0,.55,"day"),{group:n,mesh:g,update:T,setLightMode:G,withRefractionProps:xe,dispose:we,get info(){let K=Xe>=0?D[Xe]:null;return{active:B,capacity:bo,triangles:a.length/3,flowTime:k,effectiveWind:le,lightMode:Se,lightOpacity:d.uLightOpacity.value,primaryActive:Ee,companionActive:Ae,appearances:{primary:Ue,companion:ke,total:Ue+ke},pair:K?{hostSlot:Xe,shortSlot:Le,cycle:K.cycle,side:K.side,pace:K.pace,delay:K.delay,sideOffset:K.sideOffset,life:K.life,shortLife:K.shortLife,hostLength:K.long,shortLength:K.shortLength}:null}}}}var mm="tidal-coast:wave-speed:v1";function Fl(i){if(typeof i!="number"&&typeof i!="string"||String(i).trim()==="")return .8;let e=Number(i);return Number.isFinite(e)?Math.round(Math.max(.5,Math.min(1.25,e))*20)/20:.8}function RM(i){return Fl(i).toFixed(2)+"\xD7"}var sd=()=>globalThis.localStorage;function rd(i=sd){try{return Fl(i()?.getItem(mm))}catch{return .8}}function CM(i,e=sd){try{let t=e();return t?.setItem?(t.setItem(mm,String(Fl(i))),!0):!1}catch{return!1}}function gm({input:i,output:e,reset:t,onChange:n,storage:s=sd,initialSpeed:r}){let o=.8;function a(c,l){o=Fl(c),i.value=String(Math.round(o*100)),e.value=RM(o),i.setAttribute("aria-valuetext",o.toFixed(2)+" \u500D"),n(o),l&&CM(o,s)}return i.oninput=()=>a(Number(i.value)/100,!0),t.onclick=()=>a(.8,!0),a(r===void 0?rd(s):r,!1),{get speed(){return o},reset:()=>a(.8,!0)}}function od(i,e,t=-4.57){i.updateWorldMatrix(!0,!1),i.target.updateWorldMatrix(!0,!1);let n=i.getWorldPosition(new F),s=i.target.getWorldPosition(new F),r=n.clone().sub(s).normalize(),o=i.shadow.camera;o.position.copy(n),o.lookAt(s),o.updateMatrixWorld(!0);let a=new F(1/0,1/0,1/0),c=new F(-1/0,-1/0,-1/0),l=new F,u=new F,h=()=>{u.copy(l).applyMatrix4(o.matrixWorldInverse),a.min(u),c.max(u)};for(let g of[e.min.x,e.max.x])for(let x of[e.min.y,e.max.y])for(let m of[e.min.z,e.max.z])l.set(g,x,m),h(),x>t&&r.y>.08&&(l.addScaledVector(r,-(x-t)/r.y),h());let d=.65,f=2;return o.left=a.x-d,o.right=c.x+d,o.bottom=a.y-d,o.top=c.y+d,o.near=Math.max(.1,-c.z-f),o.far=Math.max(o.near+1,-a.z+f),o.updateProjectionMatrix(),i.shadow.updateMatrices(i),i.shadow.needsUpdate=!0,{left:o.left,right:o.right,bottom:o.bottom,top:o.top,near:o.near,far:o.far}}function xm(i,e){let t=!0,n=0,s=0;function r(){t=!0}function o(a,c){let l=e.autoUpdate,u=!!a&&!t&&!i.needsUpdate&&!e?.needsUpdate;u&&(e.autoUpdate=!1);try{let h=c();return u?n++:s++,t=!1,h}finally{e.autoUpdate=l}}return{invalidate:r,render:o,get info(){return{reused:n,requested:s,dirty:t}}}}var ba=Math.atan(1/Math.sqrt(2)),vm=Math.PI/4,Rr=-8.5-.07;function ym(i){let e=new Dn(new F(-14,-8.5,-14),new F(14,0+.8,14));return i&&e.union(new Dn().setFromObject(i)),e.expandByScalar(.45)}function _m(i){let e=i.getCenter(new F),t=i.getSize(new F).multiplyScalar(.5),n=t.length(),s=Math.max(2.35*n,42),r=new F(Math.cos(ba)*Math.sin(vm),Math.sin(ba),Math.cos(ba)*Math.cos(vm));return{center:e,half:t,radius:n,distance:s,position:e.clone().addScaledVector(r,s)}}function Mm(i,e,t,n){let s=Math.max(1,t),r=Math.max(1,n),o=s/r,a=s<700,l=r<475?.88:a?.67:.78,u=a?.88:.85,h=Math.hypot(e.half.x,e.half.z),d=h*Math.sin(ba)+e.half.y*Math.cos(ba),f=Math.hypot(h,e.half.y),g=Math.max(d/l,f/.94,h/(u*o));return Object.assign(i,{left:-g*o,right:g*o,top:g,bottom:-g,near:.1,far:Math.max(200,e.distance+e.radius*4+2*g*Math.max(1,o))}),i.updateProjectionMatrix(),{width:2*g*o,height:2*g,aspect:o,compact:a}}function bm({windowMs:i=700,smoothingMs:e=550,maxGapMs:t=2e3}={}){let n=null,s=0,r=0,o=null;function a(){n=null,s=0,r=0,o=null}function c(l){if(!Number.isFinite(l))return a(),!0;if(n===null)return n=l,!1;let u=l-n;if(n=l,u<=0||u>t)return s=0,r=0,o=null,!0;if(s+=u,r++,s<i||r<2)return!1;let h=s/r;return o=o===null?h:o+(h-o)*(1-Math.exp(-s/e)),s=0,r=0,!0}return{sample:c,reset:a,get fps(){return o===null?null:1e3/o},get frameMs(){return o}}}function Sm(i,e=!1,t=!1){return e?"\u5DF2\u6682\u505C":t||!Number.isFinite(i)||i<=0?"\u91C7\u6837\u4E2D":i<10?i.toFixed(1):String(Math.round(i))}var Ts=(i,e)=>Number.isFinite(i)&&i>0?i:e;function wm({width:i,height:e,screenWidth:t,screenHeight:n,coarse:s=!1,hoverNone:r=!1,touchPoints:o=0}){let a=Math.min(Ts(i,1e4),Ts(e,1e4)),c=Math.min(Ts(t,1e4),Ts(n,1e4));return!!(s&&r&&(o>0||a<=1024)||o>0&&c<=850&&a<=850)}function Tm({width:i,height:e,dpr:t=1,mobile:n=!1,quality:s="auto",autoScale:r=1,maxWidth:o=1/0,maxHeight:a=1/0}){let c=Math.max(1,Math.floor(Ts(i,1))),l=Math.max(1,Math.floor(Ts(e,1))),u=["auto","clear","fluid"].includes(s)?s:"auto",h=n?{auto:[1.7,135e4],clear:[2.15,225e4],fluid:[1.25,85e4]}:{auto:[c<700?1.5:1.75,1/0],clear:[2.15,85e5],fluid:[1.25,25e5]},[d,f]=h[u],g=Math.min(Ts(t,1),d,Math.sqrt(f/(c*l)));u==="auto"&&n&&(g=Math.max(Math.min(g,1),g*Math.min(1,Math.max(.55,r))));let x=Math.min(Ts(o,1/0)/c,Ts(a,1/0)/l),m=Math.min(g,x),p=Math.max(1,Math.floor(c*m)),M=Math.max(1,Math.floor(l*m));return{mobile:n,quality:u,width:c,height:l,ratio:m,drawWidth:p,drawHeight:M,pixels:p*M,gpuLimited:x<g,budget:f===1/0?null:f}}function Em(){let i=1,e=0,t=0,n=-1/0;function s(){i=1,e=0,t=0,n=-1/0}function r(){e=0,t=0}function o(a,c,l){return!l?.mobile||l.quality!=="auto"||!Number.isFinite(a)||!Number.isFinite(c)?(r(),!1):(a>42?(e++,t=0):a<19?(t++,e=0):r(),e>=3&&c-n>=5500&&l.ratio>1.015&&i>.55?(i=Math.max(.55,i*.88),n=c,r(),!0):t>=7&&c-n>=1e4&&i<.995?(i=Math.min(1,i+.09),n=c,r(),!0):!1)}return{reset:s,clearHistory:r,observe:o,get scale(){return i}}}function Am(i,e,t=!1){let n=!!i?.mobile,s=i?.quality??"auto",r=n&&s==="auto"&&(t?e<.9:e<=.7);return{mobile:n,quality:r?"fluid":s,compact:r}}function Rm({mouseThreshold:i=5,touchThreshold:e=8,maxDurationMs:t=650}={}){let n=new Set,s=null,r=!1;function o(){n.clear(),s=null,r=!1}function a(h,d=!1){if(n.size===0&&(r=!1,s=null),n.add(h.pointerId),n.size!==1||d||h.button!==0){r=!0,s=null;return}r||(s={id:h.pointerId,x:h.clientX,y:h.clientY,time:h.timeStamp,pointerType:h.pointerType})}function c(h){if(!s||s.id!==h.pointerId)return;let d=s.pointerType==="mouse"?i:e;Math.hypot(h.clientX-s.x,h.clientY-s.y)>d&&(r=!0,s=null)}function l(h){if(!n.has(h.pointerId))return!1;c(h);let d=s?h.timeStamp-s.time:1/0,f=!r&&n.size===1&&s?.id===h.pointerId&&d>=0&&d<=t;return n.delete(h.pointerId),s=null,n.size===0&&(r=!1),!!f}function u(h){n.has(h.pointerId)&&(n.delete(h.pointerId),s=null,r=n.size!==0)}return{start:a,move:c,finish:l,cancel:u,reset:o}}function Cm(i,e=1/0){let t=i.filter(n=>n?.hit&&Number.isFinite(n.hit.distance)&&n.hit.distance>=0&&(!Number.isFinite(e)||n.hit.distance<=e+.08)).sort((n,s)=>n.hit.distance-s.hit.distance);for(let n of t)if(n.activate(n.hit)!==!1)return!0;return!1}function Pm({minIntervalMs:i=1600,minScreenTravel:e=46,minWorldTravel:t=.85,maxInWindow:n=4,windowMs:s=2e4,idleGapMs:r=520,probeIntervalMs:o=180}={}){let a=null,c=null,l=-1/0,u=-1/0,h=null,d=[];function f(){a=null,c=null}function g(m){return d=d.filter(p=>m-p<s&&m>=p),d.length}function x(m,{now:p,allowed:M,resolve:S,emit:y}){if(!M||m.pointerType!=="mouse"||m.buttons!==0||m.isPrimary===!1||![m.clientX,m.clientY,p].every(Number.isFinite))return f(),!1;let R={x:m.clientX,y:m.clientY};if(c===null||p-c>r||p<c||!a)return a=R,c=p,!1;if(c=p,Math.hypot(R.x-a.x,R.y-a.y)<e||p-l<o||p-u<i||g(p)>=n)return!1;l=p,a=R;let E;try{E=S()}catch{return!1}if(!E||!Number.isFinite(E.x)||!Number.isFinite(E.z)||h&&Math.hypot(E.x-h.x,E.z-h.z)<t)return!1;try{if(y(E)!==!0)return!1}catch{return!1}return u=p,h={x:E.x,z:E.z},d.push(p),!0}return{move:x,resetMotion:f,get recentCount(){return d.length}}}function Im(i,...e){return!i||e.some(t=>t&&Number.isFinite(t.distance)&&t.distance>=0)?null:{x:i.x,z:i.z}}function Dm({ray:i,plane:e,out:t,heightAt:n,opaqueDistance:s=1/0,seaY:r,x0:o,x1:a,z0:c,z1:l}){let u=()=>t.x<=o||t.x>=a||t.z<=c||t.z>=l;if(e.constant=-r,!i.intersectPlane(e,t))return null;for(let h=0;h<2;h++){if(u())return null;let d=n(t.x,t.z);if(!Number.isFinite(d)||Math.abs(d-r)>1.2)break;if(e.constant=-d,!i.intersectPlane(e,t))return null}return u()||i.origin.distanceTo(t)>s+.065?null:t}function Lm({paused:i,hidden:e,settingsOpen:t,autoRotate:n,cameraIdleMs:s,targetIsCanvas:r}){return!i&&!e&&!t&&!n&&Number.isFinite(s)&&s>260&&r===!0}function Nm(i,e,t){return t.some(n=>n.width>0&&n.height>0&&i>=n.left&&i<=n.right&&e>=n.top&&e<=n.bottom)}var Ct=i=>document.getElementById(i),qs=Ct("sea"),Sa=Ct("state"),PM={home:'<path d="m3 10 9-7 9 7v10H5V10"/><path d="M9 20v-7h6v7"/>',pause:'<path d="M8 5v14M16 5v14"/>',play:'<path d="m8 4 11 8-11 8z"/>',orbit:'<ellipse cx="12" cy="13" rx="9" ry="5" transform="rotate(-23 12 13)"/><path d="m17 3 2 3-4 1"/><circle cx="12" cy="13" r="1.6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M18 18l1.5 1.5M5 19l1.4-1.4M18 6l1.5-1.5"/>',dusk:'<path d="M2 17h20M5 21h14M6 16a6 6 0 1 1 12 0M12 3v3m-9 4 2 1m14 0 2-1"/>',moon:'<path d="M19.8 15.2A8.6 8.6 0 0 1 8.8 4.1a8.8 8.8 0 1 0 11 11.1Z"/><path d="M16 3v5m-2.5-2.5h5M21 8v3m-1.5-1.5h3"/>',sliders:'<path d="M3 7h6m4 0h8M3 17h11m4 0h3"/><circle cx="11" cy="7" r="2"/><circle cx="16" cy="17" r="2"/>',frame:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>'};function ad(i,e){i.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+PM[e]+"</svg>"}document.querySelectorAll("[data-icon]").forEach(i=>ad(i,i.dataset.icon));function IM(i){document.body.classList.add("failed"),Sa.hidden=!1,Sa.textContent="\u6682\u65F6\u65E0\u6CD5\u7ED8\u5236\u6D77\u5CB8\u3002\u6B64\u7F51\u9875\u9700\u8981 WebGL 2 \u56FE\u5F62\u652F\u6301\u3002\u8BF7\u4F7F\u7528\u652F\u6301 WebGL 2 \u7684\u65B0\u7248\u6D4F\u89C8\u5668\u5E76\u5F00\u542F\u56FE\u5F62\u52A0\u901F\uFF1B\u82E5\u8BBE\u5907\u4E0D\u652F\u6301\uFF0C\u4ECD\u53EF\u5728\u5176\u4ED6\u8BBE\u5907\u67E5\u770B\u3002",window.__diorama={ready:!1,error:String(i)},console.error(i)}function DM(){let i=new gl({canvas:qs,antialias:!0,alpha:!1,powerPreference:"high-performance"});i.shadowMap.enabled=!0,i.shadowMap.type=yc,i.outputColorSpace=on,i.toneMapping=Rc,i.toneMappingExposure=1.04;let e=new ir;e.background=new et(15198172);let t=new ys(-14,14,14,-14,.1,200),n=new Zo(14677247,15910810,1.55);e.add(n);let s=new Os(16772557,2.35);s.position.set(-17,28,13),s.castShadow=!0,s.shadow.mapSize.set(1536,1536),s.shadow.normalBias=.025,s.shadow.bias=-22e-5,e.add(s,s.target);let r=xm(i.shadowMap,s.shadow),o=new Os(12905983,.66);o.position.set(14,10,-18),e.add(o);let a=new Nt(new Yi(450,450),new Ln({color:15066843,roughness:1,metalness:0}));a.rotation.x=-Math.PI/2,a.position.y=Rr,a.receiveShadow=!0,e.add(a);let c=e.background,l=document.createElement("canvas"),u=document.createElement("canvas"),h=null,d="",f=sm(u)?new Us(u):null;f&&(f.colorSpace=on);let g=new Nt(new Yi(78,78),new jn({color:Gs.night.floor,map:f,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:f?.isTexture?.7:0}));g.rotation.x=-Math.PI/2,g.position.y=Rr,g.receiveShadow=!1,g.visible=!1,g.renderOrder=-1,g.userData.waterBackdrop=!0,e.add(g);let x=new Nt(g.geometry,new Ln({color:Gs.dusk.floor,roughness:1,metalness:0,map:f,transparent:!0,depthWrite:!1}));x.rotation.x=-Math.PI/2,x.position.y=Rr,x.receiveShadow=!0,x.visible=!1,x.renderOrder=-1,x.userData.waterBackdrop=!0,e.add(x);let m=document.createElement("canvas"),p=om(m,14)?new Us(m):null;p&&(p.colorSpace=on);let M=new Nt(new Yi(Ar,Ar),new jn({color:16777215,map:p,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:p?1:0}));M.rotation.x=-Math.PI/2,M.position.y=Rr+.012,M.visible=!1,M.renderOrder=0,M.userData.waterBackdrop=!0,e.add(M);function S(Te,Ve,pt){let Bt=Te+":"+Ve+"x"+pt;if(Bt!==d){if(!(Te==="night"?im:nm)(l,Ve,pt))return e.background=c,!1;h||(h=new Us(l),h.colorSpace=on,h.generateMipmaps=!1,h.minFilter=tn),h.needsUpdate=!0,d=Bt}return e.background=h,!0}function y(Te,Ve){let pt=S("dusk",Te,Ve)&&!!f;x.visible=pt,a.visible=!pt,pt||(e.background=c)}let R=document.createElement("canvas");R.width=R.height=128;let E=R.getContext("2d"),I=null;if(E){let Te=E.createRadialGradient(64,64,10,64,64,64);Te.addColorStop(0,"rgba(39,46,39,.37)"),Te.addColorStop(.55,"rgba(39,46,39,.24)"),Te.addColorStop(1,"rgba(39,46,39,0)"),E.fillStyle=Te,E.fillRect(0,0,128,128);let Ve=new Nt(new Yi(28*1.54,28*1.54),new jn({map:new Us(R),transparent:!0,depthWrite:!1}));Ve.rotation.x=-Math.PI/2,Ve.position.set(.3,Rr+.017,.25),e.add(Ve),I=Ve}let U=rd(),b=bp(e),v=Bp(e,i,kn,{initialWaveSpeedFactor:U}),D=tm(e,kn,(Te,Ve)=>v.heightAt(Te,Ve)),L=hm(b.ground.material,D.shadowCasters,kn);b.setWaveSampler?.((Te,Ve)=>v.heightAt(Te,Ve));let O=pm(e,kn,(Te,Ve)=>v.heightAt(Te,Ve));v.setSunDirection?.(s.position),v.setLightMode?.("day"),v.setPlanarReflections?.(!1);let X=ym(b.root),$=_m(X);t.position.copy($.position),t.lookAt($.center);let k=new yl(t,qs);k.target.copy($.center),k.enableDamping=!0,k.dampingFactor=.095,k.enablePan=!1,k.rotateSpeed=.62,k.zoomSpeed=.95,k.minPolarAngle=Math.PI*.12,k.maxPolarAngle=Math.PI*.48,k.minZoom=.68,k.maxZoom=3.5,k.autoRotateSpeed=.7,k.touches.ONE=Bi.ROTATE,k.touches.TWO=Bi.DOLLY_PAN,k.update(),k.saveState();let le=od(s,X,a.position.y),B=um([b.ground.material],le),Se=2,Ee,Ae,Ue=!1,ke="day",Xe=!1,Le=0,G=.55,ie=U,ve=!1,Ie=!1,De="auto",z=!1,he=bm(),T=Em(),xe=Rm(),we=Pm();function K(){let Te=Ct("fps-hud");Te.hidden=!Ie,Ie&&(Ct("fps-output").value=Sm(he.fps,Ue,document.hidden))}let q=i.getContext(),be=q.getParameter(q.MAX_VIEWPORT_DIMS),se=q.getParameter(q.MAX_RENDERBUFFER_SIZE),Oe=Math.min(i.capabilities.maxTextureSize,se,be[0]),Pe=Math.min(i.capabilities.maxTextureSize,se,be[1]),We=matchMedia("(pointer: coarse)"),C=matchMedia("(hover: none)"),_=()=>({screenWidth:window.screen?.width,screenHeight:window.screen?.height}),V=0,N=0,J="",H=!1;function ue(){if(!Ae)return;let Te=v.refractionInfo,pt=(Ae.mobile?"\u89E6\u5C4F\u8BBE\u5907":"\u7535\u8111\u6D4F\u89C8\u5668")+(Ae.gpuLimited?" \xB7 \u8BBE\u5907\u9650\u5E45":"")+(Ae.mobile&&De==="auto"&&T.scale<.995?" \xB7 \u81EA\u9002\u5E94":"")+(Te&&!Te.available?" \xB7 \u6C34\u4F53\u517C\u5BB9\u56DE\u9000":Te&&(Te.colorPrecision==="RGBA8"||!Te.depthTexture)?" \xB7 \u517C\u5BB9\u7F13\u51B2":""),Bt=Ct("render-device");Bt.textContent!==pt&&(Bt.textContent=pt)}function ne(){let Te=Ct("stage").getBoundingClientRect(),Ve=Math.max(1,Math.floor(Te.width||innerWidth)),pt=Math.max(1,Math.floor(Te.height||innerHeight)),Bt=devicePixelRatio||1,un=wm({width:Ve,height:pt,..._(),coarse:We.matches,hoverNone:C.matches,touchPoints:navigator.maxTouchPoints||0}),ni=[Ve,pt,Bt,un].join("x");ni!==J&&(J=ni,T.reset(),xe.reset(),we.resetMotion(),he.reset(),K()),(Ve!==V||pt!==N||!Ee)&&(V=Ve,N=pt,Ee=Mm(t,$,V,N),ke==="night"?S("night",V,N):ke==="dusk"&&y(V,N));let cn=Tm({width:V,height:N,dpr:Bt,mobile:un,quality:De,autoScale:T.scale,maxWidth:Oe,maxHeight:Pe}),w=!Ae||cn.ratio!==Ae.ratio||cn.width!==Ae.width||cn.height!==Ae.height;Ae=cn;let j=Am(Ae,T.scale,z);z=j.compact,v.setCausticQuality?.(j),document.body.classList.toggle("mobile-viewer",un),w&&(i.setDrawingBufferSize(V,N,Ae.ratio),Se=2),Ct("render-resolution").value=i.domElement.width+" \xD7 "+i.domElement.height,ue()}function ge(){H||(H=!0,requestAnimationFrame(()=>{H=!1,ne()}))}Ct("render-quality").value="auto",Ct("render-quality").onchange=()=>{De=Ct("render-quality").value,T.reset(),he.reset(),K(),ne()},Ct("fps-toggle").checked=!1,Ct("fps-toggle").onchange=()=>{Ie=Ct("fps-toggle").checked,K()},K(),ne(),addEventListener("resize",ge,{passive:!0}),addEventListener("orientationchange",ge,{passive:!0}),window.visualViewport?.addEventListener("resize",ge,{passive:!0}),We.addEventListener?.("change",ge),C.addEventListener?.("change",ge);let me=Ct("fullscreen-button");document.fullscreenEnabled&&document.documentElement.requestFullscreen&&(me.hidden=!1,me.onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch(Te){me.textContent="\u65E0\u6CD5\u5F00\u542F\u5168\u5C4F",console.warn(Te)}},document.addEventListener("fullscreenchange",()=>{me.textContent=document.fullscreenElement?"\u9000\u51FA\u5168\u5C4F":"\u5168\u5C4F\u89C2\u770B",ge()}));let de=(Te,Ve)=>Ct(Te).setAttribute("aria-pressed",String(Ve)),ce=()=>!Ct("panel").hidden;function _e(Te){Ct("panel").hidden=!Te,Ct("controls").setAttribute("aria-expanded",String(Te))}Ct("controls").onclick=()=>_e(!ce()),Ct("hide").onclick=()=>{Xe=!Xe,document.body.classList.toggle("clean",Xe),de("hide",Xe),Ct("hide").querySelector("span").textContent=Xe?"\u754C\u9762":"\u51C0\u89C8",Xe&&_e(!1)},Ct("reset").onclick=()=>{ve=!1,k.autoRotate=!1,de("orbit",!1),k.enableDamping=!1,k.reset(),k.target.copy($.center),t.position.copy($.position),t.zoom=1,t.updateProjectionMatrix(),k.update(),k.enableDamping=!0},Ct("pause").onclick=()=>{Ue=!Ue,r.invalidate(),he.reset(),T.clearHistory(),xe.reset(),we.resetMotion(),K(),de("pause",Ue),Ct("pause").querySelector("span").textContent=Ue?"\u7EE7\u7EED":"\u6682\u505C",ad(Ct("pause").querySelector("i"),Ue?"play":"pause")},Ct("orbit").onclick=()=>{ve=!ve,k.autoRotate=ve,de("orbit",ve)};function Ce(Te){r.invalidate(),ke=Te;let Ve=Gs[Te],pt=Te==="night";document.body.classList.toggle("night",Te==="dusk"),document.body.classList.toggle("moonlight",pt);let Bt=Ct("light"),un=Gs[td(Te)];Bt.querySelector("span").textContent=Ve.label,ad(Bt.querySelector("i"),Ve.icon),Bt.title="\u5F53\u524D"+Ve.label+"\uFF0C\u5207\u6362\u81F3"+un.label,Bt.setAttribute("aria-label",Bt.title),n.color.setHex(Ve.hemi),n.groundColor.setHex(Ve.ground),n.intensity=Ve.hemiPower,s.color.setHex(Ve.sun),s.intensity=Ve.sunPower,s.position.set(...Ve.direction),s.shadow.intensity=pt?rm:1,o.color.setHex(Ve.rim),o.intensity=Ve.rimPower,le=od(s,X,Rr),B.setLightMode(Te,le),a.visible=!pt,x.visible=!1,g.visible=pt,M.visible=pt,I&&(I.visible=!pt),c.setHex(Ve.background),a.material.color.setHex(Ve.floor),pt?S("night",V,N):Te==="dusk"?y(V,N):e.background=c,document.querySelector('meta[name="theme-color"]')?.setAttribute("content",pt?"#06090e":Te==="dusk"?"#8b97b1":"#e7e7dc"),L.setLightMode(Te),v.setLightMode?.(Te),v.setSunDirection?.(s.position),O.setLightMode(Te),Se=2}Ct("light").onclick=()=>Ce(td(ke)),Ct("wind").oninput=()=>{G=Number(Ct("wind").value)/100,Ct("windval").value=Math.round(G*100)+"%",v.setWind(G)},v.setWind(G),gm({input:Ct("wave-speed"),output:Ct("wave-speed-value"),reset:Ct("wave-speed-reset"),initialSpeed:U,onChange:Te=>{ie=Te,v.setWaveSpeedFactor(Te)}}),addEventListener("keydown",Te=>{Te.repeat||Te.ctrlKey||Te.metaKey||Te.altKey||["INPUT","TEXTAREA","SELECT","BUTTON","A","SUMMARY"].includes(Te.target.tagName)||(Te.code==="KeyH"&&Ct("hide").click(),Te.code==="KeyR"&&Ct("reset").click(),Te.code==="Space"&&(Te.preventDefault(),Ct("pause").click()),Te.code==="Escape"&&_e(!1))});let pe=new cr,ze=new Wn(new F(0,1,0),-0),A=new F,W=0,Y=0,ye=0,ae=performance.now(),te=()=>{ae=performance.now(),we.resetMotion()};for(let Te of["start","change","end"])k.addEventListener(Te,te);let Me=[...document.querySelectorAll(".hud,.quiet,#state")],Re=Te=>Nm(Te.clientX,Te.clientY,Me.map(Ve=>Ve.getBoundingClientRect()));function at(Te){let Ve=qs.getBoundingClientRect();if(Ve.width<1||Ve.height<1||Te.clientX<Ve.left||Te.clientX>Ve.right||Te.clientY<Ve.top||Te.clientY>Ve.bottom)return null;let pt=new tt((Te.clientX-Ve.left)/Ve.width*2-1,1-(Te.clientY-Ve.top)/Ve.height*2);return t.updateMatrixWorld(),pe.setFromCamera(pt,t),{camera:t,viewportHeight:Ve.height,pointerType:Te.pointerType,ndc:pt,screen:pt}}function je(Te){return Dm({ray:pe.ray,plane:ze,out:A,heightAt:v.heightAt,opaqueDistance:Te,seaY:0,x0:-14,x1:14,z0:-14,z1:14})}function it(Te){if(Re(Te))return null;let Ve=at(Te);if(!Ve)return null;let pt=b.occlusionDistance?.(pe)??1/0,Bt=je(pt);if(!Bt)return null;let un=b.pickInteraction?.(pe),ni=D.pick?.(pe.ray,Ve);return Im(Bt,un,ni)}qs.addEventListener("pointermove",Te=>{let Ve=performance.now(),pt=Lm({paused:Ue,hidden:document.hidden,settingsOpen:ce(),autoRotate:ve,cameraIdleMs:Ve-ae,targetIsCanvas:Te.target===qs});we.move(Te,{now:Ve,allowed:pt,resolve:()=>it(Te),emit:Bt=>v.hoverRipple?.(Bt.x,Bt.z)===!0})&&ye++},{passive:!0}),qs.addEventListener("pointerleave",()=>we.resetMotion(),{passive:!0}),qs.addEventListener("pointerdown",Te=>{we.resetMotion();let Ve=ce();xe.start(Te,Ve),Ve&&_e(!1)},{capture:!0}),addEventListener("pointermove",Te=>xe.move(Te),{capture:!0,passive:!0}),addEventListener("pointercancel",Te=>{xe.cancel(Te),we.resetMotion()},{capture:!0,passive:!0}),addEventListener("blur",()=>{xe.reset(),we.resetMotion()}),addEventListener("pointerup",Te=>{if(!xe.finish(Te)||Ue||document.hidden)return;let Ve=at(Te);if(!Ve)return;let pt=1/0,Bt=null,un=null;try{pt=b.occlusionDistance?.(pe)??1/0,Bt=b.pickInteraction?.(pe)??null}catch(w){console.warn("Terrain interaction unavailable:",w)}try{un=D.pick?.(pe.ray,Ve)??null}catch(w){console.warn("Life interaction unavailable:",w)}let ni=[{hit:Bt,activate:w=>b.triggerInteraction?.(w,Le)??!1},{hit:un,activate:w=>D.activate?.(w)??!1}];try{if(Cm(ni,pt)){Y++;return}}catch(w){console.warn("Interaction cancelled:",w)}let cn=je(pt);cn&&v.disturb(cn.x,cn.z)!==!1&&W++},{capture:!0,passive:!0});let yt=0,Gt=0,zt=performance.now(),Qt=0;document.addEventListener("visibilitychange",()=>{zt=performance.now(),he.reset(),T.clearHistory(),xe.reset(),we.resetMotion(),K()});let Yt={ready:!0,threeRevision:"180",camera:t,scene:e,renderer:i,terrain:b,water:v,life:D,windStreaks:O,controls:k,get state(){return{paused:Ue,evening:ke==="dusk",night:ke==="night",lightMode:ke,wind:G,waveSpeed:ie,waveSpeedInfo:v.waveSpeedInfo,windStreaks:O.info,auto:ve,t:Le,taps:W,interactionHits:Y,hoverRipples:ye,frames:yt,refractionFrames:Qt,width:V,height:N,profile:{...Ae},refraction:v.refractionInfo??null,caustics:v.causticInfo??null,causticAutoCompact:z,pixelRatio:i.getPixelRatio(),drawingBufferWidth:i.domElement.width,drawingBufferHeight:i.domElement.height,shadowProjection:{...le},shadowMapSize:s.shadow.mapSize.toArray(),pausedShadowCache:r.info,world:{x:[-14,14],z:[-14,14],baseY:-8.5,seaY:0,cell:.2,grid:qt},frame:{...Ee,center:$.center.toArray(),bounds:[X.min.toArray(),X.max.toArray()]},frameMs:he.frameMs,fps:he.fps,fpsHud:Ie,drawCalls:i.info.render.calls,triangles:i.info.render.triangles}}};window.__diorama=Yt,qs.addEventListener("webglcontextlost",Te=>{Te.preventDefault(),document.body.classList.add("failed"),Sa.hidden=!1,Sa.textContent="\u56FE\u5F62\u4E0A\u4E0B\u6587\u5DF2\u4E2D\u65AD\u3002\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\uFF1B\u82E5\u624B\u673A\u8F83\u6162\uFF0C\u53EF\u5728\u8BBE\u7F6E\u9009\u62E9\u6D41\u7545\u6863\u3002",Yt.ready=!1,he.reset(),K()});let Cn=()=>v.captureRefraction(t,Se>0,b.withNativeRefractionProps),xi=()=>b.withRefractionProps?b.withRefractionProps(Cn):Cn(),Vi=()=>O.withRefractionProps(xi),wi=()=>i.render(e,t),vi=Te=>{if(!Yt.ready)return;if(requestAnimationFrame(vi),document.hidden){zt=Te;return}Gt=Math.max(0,Te-zt),zt=Te;let Ve=Math.min(.05,Gt*.001);k.autoRotate=ve&&!Ue,k.update(Ve),Ue||(Le+=Ve,v.update?.(Ve,Le),b.update?.(Ve,Le),D.update?.(Ve,Le),L.update(),O.update(Ve,Le,G,ke)),v.captureRefraction&&(ke==="dusk"&&x.visible?am(e,c,a,x,Vi):Vi())&&(Qt++,Se=Math.max(0,Se-1)),r.render(Ue,wi),yt++,yt===1&&(Sa.hidden=!0,ue()),!Ue&&he.sample(Te)&&(T.observe(he.frameMs,Te,Ae)&&(ne(),he.reset()),K(),ue())};requestAnimationFrame(vi)}try{DM()}catch(i){IM(i)}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
