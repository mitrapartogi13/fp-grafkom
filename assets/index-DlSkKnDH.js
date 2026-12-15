(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();const Qc="180",Na={ROTATE:0,DOLLY:1,PAN:2},Ia={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},rm=0,th=1,om=2,gf=1,_f=2,oi=3,Ui=0,Ye=1,Pe=2,Pi=0,Fa=1,eh=2,nh=3,ih=4,lm=5,Qi=100,cm=101,um=102,hm=103,dm=104,fm=200,pm=201,mm=202,gm=203,Vl=204,Wl=205,_m=206,vm=207,xm=208,ym=209,bm=210,Mm=211,Sm=212,wm=213,Em=214,jl=0,Xl=1,ql=2,Ha=3,Yl=4,Kl=5,$l=6,Jl=7,wo=0,Tm=1,Am=2,Ci=0,Rm=1,Pm=2,Cm=3,km=4,Dm=5,Lm=6,Im=7,vf=300,Ga=301,Va=302,Zl=303,Ql=304,Eo=306,mi=1e3,Gn=1001,tc=1002,mn=1003,Um=1004,cr=1005,sn=1006,Ho=1007,Vn=1008,qn=1009,xf=1010,yf=1011,Bs=1012,tu=1013,aa=1014,Wn=1015,ns=1016,eu=1017,nu=1018,zs=1020,bf=35902,Mf=35899,Sf=1021,wf=1022,rn=1023,Hs=1026,Gs=1027,To=1028,iu=1029,Ef=1030,au=1031,su=1033,Jr=33776,Zr=33777,Qr=33778,to=33779,ec=35840,nc=35841,ic=35842,ac=35843,sc=36196,rc=37492,oc=37496,lc=37808,cc=37809,uc=37810,hc=37811,dc=37812,fc=37813,pc=37814,mc=37815,gc=37816,_c=37817,vc=37818,xc=37819,yc=37820,bc=37821,Mc=36492,Sc=36494,wc=36495,Ec=36283,Tc=36284,Ac=36285,Rc=36286,Nm=3200,ru=3201,Ao=0,Fm=1,ci="",ze="srgb",Wa="srgb-linear",ro="linear",be="srgb",ha=7680,ah=519,Om=512,Bm=513,zm=514,Tf=515,Hm=516,Gm=517,Vm=518,Wm=519,sh=35044,rh="300 es",jn=2e3,oo=2001;class ra{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const a=n[t];if(a!==void 0){const s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let oh=1234567;const ks=Math.PI/180,Vs=180/Math.PI;function oa(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(je[i&255]+je[i>>8&255]+je[i>>16&255]+je[i>>24&255]+"-"+je[t&255]+je[t>>8&255]+"-"+je[t>>16&15|64]+je[t>>24&255]+"-"+je[e&63|128]+je[e>>8&255]+"-"+je[e>>16&255]+je[e>>24&255]+je[n&255]+je[n>>8&255]+je[n>>16&255]+je[n>>24&255]).toLowerCase()}function Qt(i,t,e){return Math.max(t,Math.min(e,i))}function ou(i,t){return(i%t+t)%t}function jm(i,t,e,n,a){return n+(i-t)*(a-n)/(e-t)}function Xm(i,t,e){return i!==t?(e-i)/(t-i):0}function Ds(i,t,e){return(1-e)*i+e*t}function qm(i,t,e,n){return Ds(i,t,1-Math.exp(-e*n))}function Ym(i,t=1){return t-Math.abs(ou(i,t*2)-t)}function Km(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $m(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Jm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Zm(i,t){return i+Math.random()*(t-i)}function Qm(i){return i*(.5-Math.random())}function tg(i){i!==void 0&&(oh=i);let t=oh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eg(i){return i*ks}function ng(i){return i*Vs}function ig(i){return(i&i-1)===0&&i!==0}function ag(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rg(i,t,e,n,a){const s=Math.cos,r=Math.sin,o=s(e/2),l=r(e/2),c=s((t+n)/2),u=r((t+n)/2),h=s((t-n)/2),f=r((t-n)/2),d=s((n-t)/2),g=r((n-t)/2);switch(a){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*d,o*c);break;case"YXY":i.set(l*d,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*d,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function La(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const oe={DEG2RAD:ks,RAD2DEG:Vs,generateUUID:oa,clamp:Qt,euclideanModulo:ou,mapLinear:jm,inverseLerp:Xm,lerp:Ds,damp:qm,pingpong:Ym,smoothstep:Km,smootherstep:$m,randInt:Jm,randFloat:Zm,randFloatSpread:Qm,seededRandom:tg,degToRad:eg,radToDeg:ng,isPowerOfTwo:ig,ceilPowerOfTwo:ag,floorPowerOfTwo:sg,setQuaternionFromProperEuler:rg,normalize:Je,denormalize:La};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6],this.y=a[1]*e+a[4]*n+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),a=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*a+t.x,this.y=s*a+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ni{constructor(t=0,e=0,n=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=a}static slerpFlat(t,e,n,a,s,r,o){let l=n[a+0],c=n[a+1],u=n[a+2],h=n[a+3];const f=s[r+0],d=s[r+1],g=s[r+2],_=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==f||c!==d||u!==g){let p=1-o;const m=l*f+c*d+u*g+h*_,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const T=Math.sqrt(v),b=Math.atan2(T,m*y);p=Math.sin(p*b)/T,o=Math.sin(o*b)/T}const x=o*y;if(l=l*p+f*x,c=c*p+d*x,u=u*p+g*x,h=h*p+_*x,p===1-o){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,a,s,r){const o=n[a],l=n[a+1],c=n[a+2],u=n[a+3],h=s[r],f=s[r+1],d=s[r+2],g=s[r+3];return t[e]=o*g+u*h+l*d-c*f,t[e+1]=l*g+u*f+c*h-o*d,t[e+2]=c*g+u*d+o*f-l*h,t[e+3]=u*g-o*h-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,a){return this._x=t,this._y=e,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(a/2),h=o(s/2),f=l(n/2),d=l(a/2),g=l(s/2);switch(r){case"XYZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"YXZ":this._x=f*u*h+c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"ZXY":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h-f*d*g;break;case"ZYX":this._x=f*u*h-c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h+f*d*g;break;case"YZX":this._x=f*u*h+c*d*g,this._y=c*d*h+f*u*g,this._z=c*u*g-f*d*h,this._w=c*u*h-f*d*g;break;case"XZY":this._x=f*u*h-c*d*g,this._y=c*d*h-f*u*g,this._z=c*u*g+f*d*h,this._w=c*u*h+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,a=Math.sin(n);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],a=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(r-a)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-l)/d,this._x=.25*d,this._y=(a+r)/d,this._z=(s+c)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(s-c)/d,this._x=(a+r)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(r-a)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const a=Math.min(1,e/n);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,a=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+a*c-s*l,this._y=a*u+r*l+s*o-n*c,this._z=s*u+r*c+n*l-a*o,this._w=r*u-n*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,a=this._y,s=this._z,r=this._w;let o=r*t._w+n*t._x+a*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=a,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*a+e*this._y,this._z=d*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=r*h+this._w*f,this._x=n*h+this._x*f,this._y=a*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*a,this.y=s[1]*e+s[4]*n+s[7]*a,this.z=s[2]*e+s[5]*n+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,a=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*n),u=2*(o*e-s*a),h=2*(s*n-r*e);return this.x=e+l*c+r*h-o*u,this.y=n+l*u+o*c-s*h,this.z=a+l*h+s*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*a,this.y=s[1]*e+s[5]*n+s[9]*a,this.z=s[2]*e+s[6]*n+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,a=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,a=this.z-t.z;return e*e+n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const a=Math.sin(e)*t;return this.x=a*Math.sin(n),this.y=Math.cos(e)*t,this.z=a*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Go=new P,lh=new Ni;class Zt{constructor(t,e,n,a,s,r,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,r,o,l,c)}set(t,e,n,a,s,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,a=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],d=n[5],g=n[8],_=a[0],p=a[3],m=a[6],y=a[1],v=a[4],x=a[7],T=a[2],b=a[5],E=a[8];return s[0]=r*_+o*y+l*T,s[3]=r*p+o*v+l*b,s[6]=r*m+o*x+l*E,s[1]=c*_+u*y+h*T,s[4]=c*p+u*v+h*b,s[7]=c*m+u*x+h*E,s[2]=f*_+d*y+g*T,s[5]=f*p+d*v+g*b,s[8]=f*m+d*x+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*s*u+n*o*l+a*s*c-a*r*l}invert(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,f=o*l-u*s,d=c*s-r*l,g=e*h+n*f+a*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(a*c-u*n)*_,t[2]=(o*n-a*r)*_,t[3]=f*_,t[4]=(u*e-a*l)*_,t[5]=(a*s-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let a=0;a<9;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vo=new Zt;function Af(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function og(){const i=Ws("canvas");return i.style.display="block",i}const ch={};function js(i){i in ch||(ch[i]=!0,console.warn(i))}function lg(i,t,e){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const uh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hh=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cg(){const i={enabled:!0,workingColorSpace:Wa,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===be&&(a.r=fi(a.r),a.g=fi(a.g),a.b=fi(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===be&&(a.r=Oa(a.r),a.g=Oa(a.g),a.b=Oa(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ci?ro:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,s){return js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,s)},toWorkingColorSpace:function(a,s){return js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wa]:{primaries:t,whitePoint:n,transfer:ro,toXYZ:uh,fromXYZ:hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:be,toXYZ:uh,fromXYZ:hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}const he=cg();function fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let da;class ug{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{da===void 0&&(da=Ws("canvas")),da.width=t.width,da.height=t.height;const a=da.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),n=da}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ws("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const a=n.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=fi(s[r]/255)*255;return n.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(fi(e[n]/255)*255):e[n]=fi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hg=0;class lu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hg++}),this.uuid=oa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Wo(a[r].image)):s.push(Wo(a[r]))}else s=Wo(a);n.url=s}return e||(t.images[this.uuid]=n),n}}function Wo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ug.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dg=0;const jo=new P;class Ve extends ra{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=Gn,a=Gn,s=sn,r=Vn,o=rn,l=qn,c=Ve.DEFAULT_ANISOTROPY,u=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=oa(),this.name="",this.source=new lu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mi:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mi:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=vf;Ve.DEFAULT_ANISOTROPY=1;class ge{constructor(t=0,e=0,n=0,a=1){ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,a){return this.x=t,this.y=e,this.z=n,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,a,s;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(c+1)/2,x=(d+1)/2,T=(m+1)/2,b=(u+f)/4,E=(h+_)/4,C=(g+p)/4;return v>x&&v>T?v<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(v),a=b/n,s=E/n):x>T?x<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(x),n=b/a,s=C/a):T<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(T),n=E/s,a=C/s),this.set(n,a,s,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Qt(this.x,t.x,e.x),this.y=Qt(this.y,t.y,e.y),this.z=Qt(this.z,t.z,e.z),this.w=Qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Qt(this.x,t,e),this.y=Qt(this.y,t,e),this.z=Qt(this.z,t,e),this.w=Qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fg extends ra{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e);const a={width:t,height:e,depth:n.depth},s=new Ve(a);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=n,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const a=Object.assign({},t.textures[e].image);this.textures[e].source=new lu(a)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends fg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rf extends Ve{constructor(t=null,e=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=mn,this.minFilter=mn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pg extends Ve{constructor(t=null,e=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=mn,this.minFilter=mn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ln{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,En):En.fromBufferAttribute(s,r),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ur.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ur.copy(n.boundingBox)),ur.applyMatrix4(t.matrixWorld),this.union(ur)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(os),hr.subVectors(this.max,os),fa.subVectors(t.a,os),pa.subVectors(t.b,os),ma.subVectors(t.c,os),yi.subVectors(pa,fa),bi.subVectors(ma,pa),Wi.subVectors(fa,ma);let e=[0,-yi.z,yi.y,0,-bi.z,bi.y,0,-Wi.z,Wi.y,yi.z,0,-yi.x,bi.z,0,-bi.x,Wi.z,0,-Wi.x,-yi.y,yi.x,0,-bi.y,bi.x,0,-Wi.y,Wi.x,0];return!Xo(e,fa,pa,ma,hr)||(e=[1,0,0,0,1,0,0,0,1],!Xo(e,fa,pa,ma,hr))?!1:(dr.crossVectors(yi,bi),e=[dr.x,dr.y,dr.z],Xo(e,fa,pa,ma,hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Zn=[new P,new P,new P,new P,new P,new P,new P,new P],En=new P,ur=new ln,fa=new P,pa=new P,ma=new P,yi=new P,bi=new P,Wi=new P,os=new P,hr=new P,dr=new P,ji=new P;function Xo(i,t,e,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){ji.fromArray(i,s);const o=a.x*Math.abs(ji.x)+a.y*Math.abs(ji.y)+a.z*Math.abs(ji.z),l=t.dot(ji),c=e.dot(ji),u=n.dot(ji);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const mg=new ln,ls=new P,qo=new P;class _i{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):mg.setFromPoints(t).getCenter(n);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ls.subVectors(t,this.center);const e=ls.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),a=(n-this.radius)*.5;this.center.addScaledVector(ls,a/n),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ls.copy(t.center).add(qo)),this.expandByPoint(ls.copy(t.center).sub(qo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Qn=new P,Yo=new P,fr=new P,Mi=new P,Ko=new P,pr=new P,$o=new P;class Ro{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,a){Yo.copy(t).add(e).multiplyScalar(.5),fr.copy(e).sub(t).normalize(),Mi.copy(this.origin).sub(Yo);const s=t.distanceTo(e)*.5,r=-this.direction.dot(fr),o=Mi.dot(this.direction),l=-Mi.dot(fr),c=Mi.lengthSq(),u=Math.abs(1-r*r);let h,f,d,g;if(u>0)if(h=r*l-o,f=r*o-l,g=s*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,d=h*(h+r*f+2*o)+f*(r*h+f+2*l)+c}else f=s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),d=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(Yo).addScaledVector(fr,f),d}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),a=Qn.dot(Qn)-n*n,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,a,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,a=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,a=(t.min.x-f.x)*c),u>=0?(s=(t.min.y-f.y)*u,r=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,r=(t.min.y-f.y)*u),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,a,s){Ko.subVectors(e,t),pr.subVectors(n,t),$o.crossVectors(Ko,pr);let r=this.direction.dot($o),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Mi.subVectors(this.origin,t);const l=o*this.direction.dot(pr.crossVectors(Mi,pr));if(l<0)return null;const c=o*this.direction.dot(Ko.cross(Mi));if(c<0||l+c>r)return null;const u=-o*Mi.dot($o);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ce{constructor(t,e,n,a,s,r,o,l,c,u,h,f,d,g,_,p){ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,r,o,l,c,u,h,f,d,g,_,p)}set(t,e,n,a,s,r,o,l,c,u,h,f,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=a,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ce().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,a=1/ga.setFromMatrixColumn(t,0).length(),s=1/ga.setFromMatrixColumn(t,1).length(),r=1/ga.setFromMatrixColumn(t,2).length();return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,a=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=r*u,d=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=f-_*c,e[9]=-o*l,e[2]=_-f*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const f=l*u,d=l*h,g=c*u,_=c*h;e[0]=f+_*o,e[4]=g*o-d,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=d*o-g,e[6]=_+f*o,e[10]=r*l}else if(t.order==="ZXY"){const f=l*u,d=l*h,g=c*u,_=c*h;e[0]=f-_*o,e[4]=-r*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=r*u,e[9]=_-f*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const f=r*u,d=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-d,e[8]=f*c+_,e[1]=l*h,e[5]=_*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const f=r*l,d=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-f*h,e[8]=g*h+d,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=r*l,d=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+_,e[5]=r*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gg,t,_g)}lookAt(t,e,n){const a=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Si.crossVectors(n,hn),Si.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Si.crossVectors(n,hn)),Si.normalize(),mr.crossVectors(hn,Si),a[0]=Si.x,a[4]=mr.x,a[8]=hn.x,a[1]=Si.y,a[5]=mr.y,a[9]=hn.y,a[2]=Si.z,a[6]=mr.z,a[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,a=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],v=n[7],x=n[11],T=n[15],b=a[0],E=a[4],C=a[8],S=a[12],w=a[1],D=a[5],I=a[9],U=a[13],Y=a[2],G=a[6],V=a[10],Z=a[14],W=a[3],mt=a[7],Mt=a[11],Et=a[15];return s[0]=r*b+o*w+l*Y+c*W,s[4]=r*E+o*D+l*G+c*mt,s[8]=r*C+o*I+l*V+c*Mt,s[12]=r*S+o*U+l*Z+c*Et,s[1]=u*b+h*w+f*Y+d*W,s[5]=u*E+h*D+f*G+d*mt,s[9]=u*C+h*I+f*V+d*Mt,s[13]=u*S+h*U+f*Z+d*Et,s[2]=g*b+_*w+p*Y+m*W,s[6]=g*E+_*D+p*G+m*mt,s[10]=g*C+_*I+p*V+m*Mt,s[14]=g*S+_*U+p*Z+m*Et,s[3]=y*b+v*w+x*Y+T*W,s[7]=y*E+v*D+x*G+T*mt,s[11]=y*C+v*I+x*V+T*Mt,s[15]=y*S+v*U+x*Z+T*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+s*l*h-a*c*h-s*o*f+n*c*f+a*o*d-n*l*d)+_*(+e*l*d-e*c*f+s*r*f-a*r*d+a*c*u-s*l*u)+p*(+e*c*h-e*o*d-s*r*h+n*r*d+s*o*u-n*c*u)+m*(-a*o*u-e*l*h+e*o*f+a*r*h-n*r*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=h*p*c-_*f*c+_*l*d-o*p*d-h*l*m+o*f*m,v=g*f*c-u*p*c-g*l*d+r*p*d+u*l*m-r*f*m,x=u*_*c-g*h*c+g*o*d-r*_*d-u*o*m+r*h*m,T=g*h*l-u*_*l-g*o*f+r*_*f+u*o*p-r*h*p,b=e*y+n*v+a*x+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=y*E,t[1]=(_*f*s-h*p*s-_*a*d+n*p*d+h*a*m-n*f*m)*E,t[2]=(o*p*s-_*l*s+_*a*c-n*p*c-o*a*m+n*l*m)*E,t[3]=(h*l*s-o*f*s-h*a*c+n*f*c+o*a*d-n*l*d)*E,t[4]=v*E,t[5]=(u*p*s-g*f*s+g*a*d-e*p*d-u*a*m+e*f*m)*E,t[6]=(g*l*s-r*p*s-g*a*c+e*p*c+r*a*m-e*l*m)*E,t[7]=(r*f*s-u*l*s+u*a*c-e*f*c-r*a*d+e*l*d)*E,t[8]=x*E,t[9]=(g*h*s-u*_*s-g*n*d+e*_*d+u*n*m-e*h*m)*E,t[10]=(r*_*s-g*o*s+g*n*c-e*_*c-r*n*m+e*o*m)*E,t[11]=(u*o*s-r*h*s-u*n*c+e*h*c+r*n*d-e*o*d)*E,t[12]=T*E,t[13]=(u*_*a-g*h*a+g*n*f-e*_*f-u*n*p+e*h*p)*E,t[14]=(g*o*a-r*_*a-g*n*l+e*_*l+r*n*p-e*o*p)*E,t[15]=(r*h*a-u*o*a+u*n*l-e*h*l-r*n*f+e*o*f)*E,this}scale(t){const e=this.elements,n=t.x,a=t.y,s=t.z;return e[0]*=n,e[4]*=a,e[8]*=s,e[1]*=n,e[5]*=a,e[9]*=s,e[2]*=n,e[6]*=a,e[10]*=s,e[3]*=n,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,a))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),a=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,u=s*o;return this.set(c*r+n,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+n,u*l-a*r,0,c*l-a*o,u*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,a,s,r){return this.set(1,n,s,0,t,1,r,0,e,a,1,0,0,0,0,1),this}compose(t,e,n){const a=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,u=r+r,h=o+o,f=s*c,d=s*u,g=s*h,_=r*u,p=r*h,m=o*h,y=l*c,v=l*u,x=l*h,T=n.x,b=n.y,E=n.z;return a[0]=(1-(_+m))*T,a[1]=(d+x)*T,a[2]=(g-v)*T,a[3]=0,a[4]=(d-x)*b,a[5]=(1-(f+m))*b,a[6]=(p+y)*b,a[7]=0,a[8]=(g+v)*E,a[9]=(p-y)*E,a[10]=(1-(f+_))*E,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,n){const a=this.elements;let s=ga.set(a[0],a[1],a[2]).length();const r=ga.set(a[4],a[5],a[6]).length(),o=ga.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],Tn.copy(this);const c=1/s,u=1/r,h=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=u,Tn.elements[5]*=u,Tn.elements[6]*=u,Tn.elements[8]*=h,Tn.elements[9]*=h,Tn.elements[10]*=h,e.setFromRotationMatrix(Tn),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,a,s,r,o=jn,l=!1){const c=this.elements,u=2*s/(e-t),h=2*s/(n-a),f=(e+t)/(e-t),d=(n+a)/(n-a);let g,_;if(l)g=s/(r-s),_=r*s/(r-s);else if(o===jn)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===oo)g=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,a,s,r,o=jn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-a),f=-(e+t)/(e-t),d=-(n+a)/(n-a);let g,_;if(l)g=1/(r-s),_=r/(r-s);else if(o===jn)g=-2/(r-s),_=-(r+s)/(r-s);else if(o===oo)g=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let a=0;a<16;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ga=new P,Tn=new ce,gg=new P(0,0,0),_g=new P(1,1,1),Si=new P,mr=new P,hn=new P,dh=new ce,fh=new Ni;class _n{constructor(t=0,e=0,n=0,a=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,a=this._order){return this._x=t,this._y=e,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],u=a[9],h=a[2],f=a[6],d=a[10];switch(e){case"XYZ":this._y=Math.asin(Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class cu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vg=0;const ph=new P,_a=new Ni,ti=new ce,gr=new P,cs=new P,xg=new P,yg=new Ni,mh=new P(1,0,0),gh=new P(0,1,0),_h=new P(0,0,1),vh={type:"added"},bg={type:"removed"},va={type:"childadded",child:null},Jo={type:"childremoved",child:null};class we extends ra{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vg++}),this.uuid=oa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new P,e=new _n,n=new Ni,a=new P(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ce},normalMatrix:{value:new Zt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _a.setFromAxisAngle(t,e),this.quaternion.multiply(_a),this}rotateOnWorldAxis(t,e){return _a.setFromAxisAngle(t,e),this.quaternion.premultiply(_a),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(_h,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(_h,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gr.copy(t):gr.set(t,e,n);const a=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(cs,gr,this.up):ti.lookAt(gr,cs,this.up),this.quaternion.setFromRotationMatrix(ti),a&&(ti.extractRotation(a.matrixWorld),_a.setFromRotationMatrix(ti),this.quaternion.premultiply(_a.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vh),va.child=t,this.dispatchEvent(va),va.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bg),Jo.child=t,this.dispatchEvent(Jo),Jo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vh),va.child=t,this.dispatchEvent(va),va.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,a=this.children.length;n<a;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,xg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),f=r(t.skeletons),d=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=a,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const a=t.children[n];this.add(a.clone())}return this}}we.DEFAULT_UP=new P(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new P,ei=new P,Zo=new P,ni=new P,xa=new P,ya=new P,xh=new P,Qo=new P,tl=new P,el=new P,nl=new ge,il=new ge,al=new ge;class Cn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,a){a.subVectors(n,e),An.subVectors(t,e),a.cross(An);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,n,a,s){An.subVectors(a,e),ei.subVectors(n,e),Zo.subVectors(t,e);const r=An.dot(An),o=An.dot(ei),l=An.dot(Zo),c=ei.dot(ei),u=ei.dot(Zo),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,d=(c*l-o*u)*f,g=(r*u-o*l)*f;return s.set(1-d-g,g,d)}static containsPoint(t,e,n,a){return this.getBarycoord(t,e,n,a,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,a,s,r,o,l){return this.getBarycoord(t,e,n,a,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ni.x),l.addScaledVector(r,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,a,s,r){return nl.setScalar(0),il.setScalar(0),al.setScalar(0),nl.fromBufferAttribute(t,e),il.fromBufferAttribute(t,n),al.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(nl,s.x),r.addScaledVector(il,s.y),r.addScaledVector(al,s.z),r}static isFrontFacing(t,e,n,a){return An.subVectors(n,e),ei.subVectors(t,e),An.cross(ei).dot(a)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,a){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,n,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),An.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,a,s){return Cn.getInterpolation(t,this.a,this.b,this.c,e,n,a,s)}containsPoint(t){return Cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,a=this.b,s=this.c;let r,o;xa.subVectors(a,n),ya.subVectors(s,n),Qo.subVectors(t,n);const l=xa.dot(Qo),c=ya.dot(Qo);if(l<=0&&c<=0)return e.copy(n);tl.subVectors(t,a);const u=xa.dot(tl),h=ya.dot(tl);if(u>=0&&h<=u)return e.copy(a);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(xa,r);el.subVectors(t,s);const d=xa.dot(el),g=ya.dot(el);if(g>=0&&d<=g)return e.copy(s);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ya,o);const p=u*g-d*h;if(p<=0&&h-u>=0&&d-g>=0)return xh.subVectors(s,a),o=(h-u)/(h-u+(d-g)),e.copy(a).addScaledVector(xh,o);const m=1/(p+_+f);return r=_*m,o=f*m,e.copy(n).addScaledVector(xa,r).addScaledVector(ya,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},_r={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class St{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,a=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,a),this}setHSL(t,e,n,a=he.workingColorSpace){if(t=ou(t,1),e=Qt(e,0,1),n=Qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=sl(r,s,t+1/3),this.g=sl(r,s,t),this.b=sl(r,s,t-1/3)}return he.colorSpaceToWorking(this,a),this}setStyle(t,e=ze){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fi(t.r),this.g=fi(t.g),this.b=fi(t.b),this}copyLinearToSRGB(t){return this.r=Oa(t.r),this.g=Oa(t.g),this.b=Oa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return he.workingToColorSpace(Xe.copy(this),t),Math.round(Qt(Xe.r*255,0,255))*65536+Math.round(Qt(Xe.g*255,0,255))*256+Math.round(Qt(Xe.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(Xe.copy(this),e);const n=Xe.r,a=Xe.g,s=Xe.b,r=Math.max(n,a,s),o=Math.min(n,a,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-n)/h+2;break;case s:l=(n-a)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=ze){he.workingToColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,a=Xe.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(t,e,n){return this.getHSL(wi),this.setHSL(wi.h+t,wi.s+e,wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(wi),t.getHSL(_r);const n=Ds(wi.h,_r.h,e),a=Ds(wi.s,_r.s,e),s=Ds(wi.l,_r.l,e);return this.setHSL(n,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*a,this.g=s[1]*e+s[4]*n+s[7]*a,this.b=s[2]*e+s[5]*n+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new St;St.NAMES=Pf;let Mg=0;class zi extends ra{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=oa(),this.name="",this.type="Material",this.blending=Fa,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Wl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=Ha,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ha,this.stencilZFail=ha,this.stencilZPass=ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fa&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vl&&(n.blendSrc=this.blendSrc),this.blendDst!==Wl&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ha&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ha&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ha&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ha&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=a(t.textures),r=a(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const a=e.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ja extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new P,vr=new st;let Sg=0;class Ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sh,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[n+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vr.fromBufferAttribute(this,e),vr.applyMatrix3(t),this.setXY(e,vr.x,vr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=La(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=La(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=La(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=La(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=La(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,a){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),a=Je(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this}setXYZW(t,e,n,a,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),a=Je(a,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sh&&(t.usage=this.usage),t}}class Cf extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class kf extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Bt extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}let wg=0;const bn=new ce,rl=new we,ba=new P,dn=new ln,us=new ln,Be=new P;class _e extends ra{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=oa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Af(t)?kf:Cf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return rl.lookAt(t),rl.updateMatrix(),this.applyMatrix4(rl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ba).negate(),this.translate(ba.x,ba.y,ba.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Bt(n,3))}else{const n=Math.min(t.length,e.count);for(let a=0;a<n;a++){const s=t[a];e.setXYZ(a,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,a=e.length;n<a;n++){const s=e[n];dn.setFromBufferAttribute(s),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _i);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];us.setFromBufferAttribute(o),this.morphTargetsRelative?(Be.addVectors(dn.min,us.min),dn.expandByPoint(Be),Be.addVectors(dn.max,us.max),dn.expandByPoint(Be)):(dn.expandByPoint(us.min),dn.expandByPoint(us.max))}dn.getCenter(n);let a=0;for(let s=0,r=t.count;s<r;s++)Be.fromBufferAttribute(t,s),a=Math.max(a,n.distanceToSquared(Be));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Be.fromBufferAttribute(o,c),l&&(ba.fromBufferAttribute(t,c),Be.add(ba)),a=Math.max(a,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,a=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new P,l[C]=new P;const c=new P,u=new P,h=new P,f=new st,d=new st,g=new st,_=new P,p=new P;function m(C,S,w){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),g.fromBufferAttribute(s,w),u.sub(c),h.sub(c),d.sub(f),g.sub(f);const D=1/(d.x*g.y-g.x*d.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(D),p.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(D),o[C].add(_),o[S].add(_),o[w].add(_),l[C].add(p),l[S].add(p),l[w].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,S=y.length;C<S;++C){const w=y[C],D=w.start,I=w.count;for(let U=D,Y=D+I;U<Y;U+=3)m(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const v=new P,x=new P,T=new P,b=new P;function E(C){T.fromBufferAttribute(a,C),b.copy(T);const S=o[C];v.copy(S),v.sub(T.multiplyScalar(T.dot(S))).normalize(),x.crossVectors(b,S);const D=x.dot(l[C])<0?-1:1;r.setXYZW(C,v.x,v.y,v.z,D)}for(let C=0,S=y.length;C<S;++C){const w=y[C],D=w.start,I=w.count;for(let U=D,Y=D+I;U<Y;U+=3)E(t.getX(U+0)),E(t.getX(U+1)),E(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const a=new P,s=new P,r=new P,o=new P,l=new P,c=new P,u=new P,h=new P;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);a.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)a.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let d=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let m=0;m<u;m++)f[g++]=c[d++]}return new Ne(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new _e,n=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(a[l]=u,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const a=t.attributes;for(const c in a){const u=a[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yh=new ce,Xi=new Ro,xr=new _i,bh=new P,yr=new P,br=new P,Mr=new P,ol=new P,Sr=new P,Mh=new P,wr=new P;class Ht extends we{constructor(t=new _e,e=new ja){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,a=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){Sr.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(ol.fromBufferAttribute(h,t),r?Sr.addScaledVector(ol,u):Sr.addScaledVector(ol.sub(e),u))}e.add(Sr)}return e}raycast(t,e){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(s),Xi.copy(t.ray).recast(t.near),!(xr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(xr,bh)===null||Xi.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(yh.copy(s).invert(),Xi.copy(t.ray).applyMatrix4(yh),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,n){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=r[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,T=v;x<T;x+=3){const b=o.getX(x),E=o.getX(x+1),C=o.getX(x+2);a=Er(this,m,t,n,c,u,h,b,E,C),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const y=o.getX(p),v=o.getX(p+1),x=o.getX(p+2);a=Er(this,r,t,n,c,u,h,y,v,x),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=r[p.materialIndex],y=Math.max(p.start,d.start),v=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let x=y,T=v;x<T;x+=3){const b=x,E=x+1,C=x+2;a=Er(this,m,t,n,c,u,h,b,E,C),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const y=p,v=p+1,x=p+2;a=Er(this,r,t,n,c,u,h,y,v,x),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}}}function Eg(i,t,e,n,a,s,r,o){let l;if(t.side===Ye?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,t.side===Ui,o),l===null)return null;wr.copy(o),wr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(wr);return c<e.near||c>e.far?null:{distance:c,point:wr.clone(),object:i}}function Er(i,t,e,n,a,s,r,o,l,c){i.getVertexPosition(o,yr),i.getVertexPosition(l,br),i.getVertexPosition(c,Mr);const u=Eg(i,t,e,n,yr,br,Mr,Mh);if(u){const h=new P;Cn.getBarycoord(Mh,yr,br,Mr,h),a&&(u.uv=Cn.getInterpolatedAttribute(a,o,l,c,h,new st)),s&&(u.uv1=Cn.getInterpolatedAttribute(s,o,l,c,h,new st)),r&&(u.normal=Cn.getInterpolatedAttribute(r,o,l,c,h,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new P,materialIndex:0};Cn.getNormal(yr,br,Mr,f.normal),u.face=f,u.barycoord=h}return u}class Hi extends _e{constructor(t=1,e=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,a,r,2),g("x","z","y",1,-1,t,n,-e,a,r,3),g("x","y","z",1,-1,t,e,n,a,s,4),g("x","y","z",-1,-1,t,e,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(h,2));function g(_,p,m,y,v,x,T,b,E,C,S){const w=x/E,D=T/C,I=x/2,U=T/2,Y=b/2,G=E+1,V=C+1;let Z=0,W=0;const mt=new P;for(let Mt=0;Mt<V;Mt++){const Et=Mt*D-U;for(let qt=0;qt<G;qt++){const $t=qt*w-I;mt[_]=$t*y,mt[p]=Et*v,mt[m]=Y,c.push(mt.x,mt.y,mt.z),mt[_]=0,mt[p]=0,mt[m]=b>0?1:-1,u.push(mt.x,mt.y,mt.z),h.push(qt/E),h.push(1-Mt/C),Z+=1}}for(let Mt=0;Mt<C;Mt++)for(let Et=0;Et<E;Et++){const qt=f+Et+G*Mt,$t=f+Et+G*(Mt+1),de=f+(Et+1)+G*(Mt+1),ie=f+(Et+1)+G*Mt;l.push(qt,$t,ie),l.push($t,de,ie),W+=6}o.addGroup(d,W,S),d+=W,f+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xa(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const a=i[e][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=a.clone():Array.isArray(a)?t[e][n]=a.slice():t[e][n]=a}}return t}function Ze(i){const t={};for(let e=0;e<i.length;e++){const n=Xa(i[e]);for(const a in n)t[a]=n[a]}return t}function Tg(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Df(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}const uu={clone:Xa,merge:Ze};var Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gi extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xa(t.uniforms),this.uniformsGroups=Tg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?e.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[a]={type:"m4",value:r.toArray()}:e.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Lf extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ei=new P,Sh=new st,wh=new st;class Qe extends Lf{constructor(t=50,e=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,wh),e.subVectors(wh,Sh)}setViewOffset(t,e,n,a,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ks*.5*this.fov)/this.zoom,n=2*e,a=this.aspect*n,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,e-=r.offsetY*n/c,a*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ma=-90,Sa=1;class Pg extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Qe(Ma,Sa,t,e);a.layers=this.layers,this.add(a);const s=new Qe(Ma,Sa,t,e);s.layers=this.layers,this.add(s);const r=new Qe(Ma,Sa,t,e);r.layers=this.layers,this.add(r);const o=new Qe(Ma,Sa,t,e);o.layers=this.layers,this.add(o);const l=new Qe(Ma,Sa,t,e);l.layers=this.layers,this.add(l);const c=new Qe(Ma,Sa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,a,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,a),t.render(e,s),t.setRenderTarget(n,1,a),t.render(e,r),t.setRenderTarget(n,2,a),t.render(e,o),t.setRenderTarget(n,3,a),t.render(e,l),t.setRenderTarget(n,4,a),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,a),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class If extends Ve{constructor(t=[],e=Ga,n,a,s,r,o,l,c,u){super(t,e,n,a,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cg extends Fi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},a=[n,n,n,n,n,n];this.texture=new If(a),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Hi(5,5,5),s=new gi({name:"CubemapFromEquirect",uniforms:Xa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Pi});s.uniforms.tEquirect.value=e;const r=new Ht(a,s),o=e.minFilter;return e.minFilter===Vn&&(e.minFilter=sn),new Pg(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,a=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,a);t.setRenderTarget(s)}}class xt extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const kg={type:"move"};class ll{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class hu{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new St(t),this.near=e,this.far=n}clone(){return new hu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Uf extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Tr=new P,Eh=new P;class du extends we{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,a=e.length;n<a;n++){const s=e[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const a=this.levels;let s;for(s=0;s<a.length&&!(e<a[s].distance);s++);return a.splice(s,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const a=e.splice(n,1);return this.remove(a[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,a;for(n=1,a=e.length;n<a;n++){let s=e[n].distance;if(e[n].object.visible&&(s-=s*e[n].hysteresis),t<s)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Tr.setFromMatrixPosition(this.matrixWorld);const a=t.ray.origin.distanceTo(Tr);this.getObjectForDistance(a).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){Tr.setFromMatrixPosition(t.matrixWorld),Eh.setFromMatrixPosition(this.matrixWorld);const n=Tr.distanceTo(Eh)/t.zoom;e[0].object.visible=!0;let a,s;for(a=1,s=e.length;a<s;a++){let r=e[a].distance;if(e[a].object.visible&&(r-=r*e[a].hysteresis),n>=r)e[a-1].object.visible=!1,e[a].object.visible=!0;else break}for(this._currentLevel=a-1;a<s;a++)e[a].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let a=0,s=n.length;a<s;a++){const r=n[a];e.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return e}}class qa extends Ve{constructor(t=null,e=1,n=1,a,s,r,o,l,c=mn,u=mn,h,f){super(null,r,o,l,c,u,a,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Th extends Ne{constructor(t,e,n,a=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const wa=new ce,Ah=new ce,Ar=[],Rh=new ln,Dg=new ce,hs=new Ht,ds=new _i;class Kn extends Ht{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Th(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,Dg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ln),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wa),Rh.copy(t.boundingBox).applyMatrix4(wa),this.boundingBox.union(Rh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new _i),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,wa),ds.copy(t.boundingSphere).applyMatrix4(wa),this.boundingSphere.union(ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,a=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=a[r+o]}raycast(t,e){const n=this.matrixWorld,a=this.count;if(hs.geometry=this.geometry,hs.material=this.material,hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(n),t.ray.intersectsSphere(ds)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,wa),Ah.multiplyMatrices(n,wa),hs.matrixWorld=Ah,hs.raycast(t,Ar);for(let r=0,o=Ar.length;r<o;r++){const l=Ar[r];l.instanceId=s,l.object=this,e.push(l)}Ar.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Th(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new qa(new Float32Array(a*this.count),a,this.count,To,Wn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=a*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const cl=new P,Lg=new P,Ig=new Zt;class On{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,a){return this.normal.set(t,e,n),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const a=cl.subVectors(n,e).cross(Lg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(cl),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ig.getNormalMatrix(t),a=this.coplanarPoint(cl).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qi=new _i,Ug=new st(.5,.5),Rr=new P;class fu{constructor(t=new On,e=new On,n=new On,a=new On,s=new On,r=new On){this.planes=[t,e,n,a,s,r]}set(t,e,n,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn,n=!1){const a=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],g=s[8],_=s[9],p=s[10],m=s[11],y=s[12],v=s[13],x=s[14],T=s[15];if(a[0].setComponents(c-r,d-u,m-g,T-y).normalize(),a[1].setComponents(c+r,d+u,m+g,T+y).normalize(),a[2].setComponents(c+o,d+h,m+_,T+v).normalize(),a[3].setComponents(c-o,d-h,m-_,T-v).normalize(),n)a[4].setComponents(l,f,p,x).normalize(),a[5].setComponents(c-l,d-f,m-p,T-x).normalize();else if(a[4].setComponents(c-l,d-f,m-p,T-x).normalize(),e===jn)a[5].setComponents(c+l,d+f,m+p,T+x).normalize();else if(e===oo)a[5].setComponents(l,f,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);const e=Ug.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){const e=this.planes,n=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const a=e[n];if(Rr.x=a.normal.x>0?t.max.x:t.min.x,Rr.y=a.normal.y>0?t.max.y:t.min.y,Rr.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nf extends zi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const lo=new P,co=new P,Ph=new ce,fs=new Ro,Pr=new _i,ul=new P,Ch=new P;class Ng extends we{constructor(t=new _e,e=new Nf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let a=1,s=e.count;a<s;a++)lo.fromBufferAttribute(e,a-1),co.fromBufferAttribute(e,a),n[a]=n[a-1],n[a]+=lo.distanceTo(co);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(a),Pr.radius+=s,t.ray.intersectsSphere(Pr)===!1)return;Ph.copy(a).invert(),fs.copy(t.ray).applyMatrix4(Ph);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=d,p=g-1;_<p;_+=c){const m=u.getX(_),y=u.getX(_+1),v=Cr(this,t,fs,l,m,y,_);v&&e.push(v)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(d),m=Cr(this,t,fs,l,_,p,g-1);m&&e.push(m)}}else{const d=Math.max(0,r.start),g=Math.min(f.count,r.start+r.count);for(let _=d,p=g-1;_<p;_+=c){const m=Cr(this,t,fs,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=Cr(this,t,fs,l,g-1,d,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Cr(i,t,e,n,a,s,r){const o=i.geometry.attributes.position;if(lo.fromBufferAttribute(o,a),co.fromBufferAttribute(o,s),e.distanceSqToSegment(lo,co,ul,Ch)>n)return;ul.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ul);if(!(c<t.near||c>t.far))return{distance:c,point:Ch.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const kh=new P,Dh=new P;class Fg extends Ng{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let a=0,s=e.count;a<s;a+=2)kh.fromBufferAttribute(e,a),Dh.fromBufferAttribute(e,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+kh.distanceTo(Dh);t.setAttribute("lineDistance",new Bt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ff extends Ve{constructor(t,e,n,a,s,r,o,l,c){super(t,e,n,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Of extends Ve{constructor(t,e,n=aa,a,s,r,o=mn,l=mn,c,u=Hs,h=1){if(u!==Hs&&u!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:h};super(f,a,s,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lu(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Bf extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class la extends _e{constructor(t=1,e=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:a},e=Math.max(3,e);const s=[],r=[],o=[],l=[],c=new P,u=new st;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const d=n+h/e*a;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[f]/t+1)/2,u.y=(r[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new la(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Un extends _e{constructor(t=1,e=1,n=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const u=[],h=[],f=[],d=[];let g=0;const _=[],p=n/2;let m=0;y(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function y(){const x=new P,T=new P;let b=0;const E=(e-t)/n;for(let C=0;C<=s;C++){const S=[],w=C/s,D=w*(e-t)+t;for(let I=0;I<=a;I++){const U=I/a,Y=U*l+o,G=Math.sin(Y),V=Math.cos(Y);T.x=D*G,T.y=-w*n+p,T.z=D*V,h.push(T.x,T.y,T.z),x.set(G,E,V).normalize(),f.push(x.x,x.y,x.z),d.push(U,1-w),S.push(g++)}_.push(S)}for(let C=0;C<a;C++)for(let S=0;S<s;S++){const w=_[S][C],D=_[S+1][C],I=_[S+1][C+1],U=_[S][C+1];(t>0||S!==0)&&(u.push(w,D,U),b+=3),(e>0||S!==s-1)&&(u.push(D,I,U),b+=3)}c.addGroup(m,b,0),m+=b}function v(x){const T=g,b=new st,E=new P;let C=0;const S=x===!0?t:e,w=x===!0?1:-1;for(let I=1;I<=a;I++)h.push(0,p*w,0),f.push(0,w,0),d.push(.5,.5),g++;const D=g;for(let I=0;I<=a;I++){const Y=I/a*l+o,G=Math.cos(Y),V=Math.sin(Y);E.x=S*V,E.y=p*w,E.z=S*G,h.push(E.x,E.y,E.z),f.push(0,w,0),b.x=G*.5+.5,b.y=V*.5*w+.5,d.push(b.x,b.y),g++}for(let I=0;I<a;I++){const U=T+I,Y=D+I;x===!0?u.push(Y,Y+1,U):u.push(Y+1,Y,U),C+=3}c.addGroup(m,C,x===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class pu extends _e{constructor(t=[],e=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:a};const s=[],r=[];o(a),c(n),u(),this.setAttribute("position",new Bt(s,3)),this.setAttribute("normal",new Bt(s.slice(),3)),this.setAttribute("uv",new Bt(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const v=new P,x=new P,T=new P;for(let b=0;b<e.length;b+=3)d(e[b+0],v),d(e[b+1],x),d(e[b+2],T),l(v,x,T,y)}function l(y,v,x,T){const b=T+1,E=[];for(let C=0;C<=b;C++){E[C]=[];const S=y.clone().lerp(x,C/b),w=v.clone().lerp(x,C/b),D=b-C;for(let I=0;I<=D;I++)I===0&&C===b?E[C][I]=S:E[C][I]=S.clone().lerp(w,I/D)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const w=Math.floor(S/2);S%2===0?(f(E[C][w+1]),f(E[C+1][w]),f(E[C][w])):(f(E[C][w+1]),f(E[C+1][w+1]),f(E[C+1][w]))}}function c(y){const v=new P;for(let x=0;x<s.length;x+=3)v.x=s[x+0],v.y=s[x+1],v.z=s[x+2],v.normalize().multiplyScalar(y),s[x+0]=v.x,s[x+1]=v.y,s[x+2]=v.z}function u(){const y=new P;for(let v=0;v<s.length;v+=3){y.x=s[v+0],y.y=s[v+1],y.z=s[v+2];const x=p(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;r.push(x,1-T)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const v=r[y+0],x=r[y+2],T=r[y+4],b=Math.max(v,x,T),E=Math.min(v,x,T);b>.9&&E<.1&&(v<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),T<.2&&(r[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,v){const x=y*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){const y=new P,v=new P,x=new P,T=new P,b=new st,E=new st,C=new st;for(let S=0,w=0;S<s.length;S+=9,w+=6){y.set(s[S+0],s[S+1],s[S+2]),v.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),b.set(r[w+0],r[w+1]),E.set(r[w+2],r[w+3]),C.set(r[w+4],r[w+5]),T.copy(y).add(v).add(x).divideScalar(3);const D=p(T);_(b,w+0,y,D),_(E,w+2,v,D),_(C,w+4,x,D)}}function _(y,v,x,T){T<0&&y.x===1&&(r[v]=y.x-1),x.x===0&&x.z===0&&(r[v]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pu(t.vertices,t.indices,t.radius,t.details)}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,a=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(a),e.push(s),a=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let a=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),c=n[a]-r,c<0)o=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,n[a]===r)return a/(s-1);const u=n[a],f=n[a+1]-u,d=(r-u)/f;return(a+d)/(s-1)}getTangent(t,e){let a=t-1e-4,s=t+1e-4;a<0&&(a=0),s>1&&(s=1);const r=this.getPoint(a),o=this.getPoint(s),l=e||(r.isVector2?new st:new P);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new P,a=[],s=[],r=[],o=new P,l=new ce;for(let d=0;d<=t;d++){const g=d/t;a[d]=this.getTangentAt(g,new P)}s[0]=new P,r[0]=new P;let c=Number.MAX_VALUE;const u=Math.abs(a[0].x),h=Math.abs(a[0].y),f=Math.abs(a[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let d=1;d<=t;d++){if(s[d]=s[d-1].clone(),r[d]=r[d-1].clone(),o.crossVectors(a[d-1],a[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Qt(a[d-1].dot(a[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(o,g))}r[d].crossVectors(a[d],s[d])}if(e===!0){let d=Math.acos(Qt(s[0].dot(s[t]),-1,1));d/=t,a[0].dot(o.crossVectors(s[0],s[t]))>0&&(d=-d);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(a[g],d*g)),r[g].crossVectors(a[g],s[g])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class mu extends $n{constructor(t=0,e=0,n=1,a=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){const n=e,a=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Og extends mu{constructor(t,e,n,a,s,r){super(t,e,n,n,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function gu(){let i=0,t=0,e=0,n=0;function a(s,r,o,l){i=s,t=o,e=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){a(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,u,h){let f=(r-s)/c-(o-s)/(c+u)+(o-r)/u,d=(o-r)/u-(l-r)/(u+h)+(l-o)/h;f*=u,d*=u,a(r,o,f,d)},calc:function(s){const r=s*s,o=r*s;return i+t*s+e*r+n*o}}}const kr=new P,hl=new gu,dl=new gu,fl=new gu;class Ya extends $n{constructor(t=[],e=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=a}getPoint(t,e=new P){const n=e,a=this.points,s=a.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=a[(o-1)%s]:(kr.subVectors(a[0],a[1]).add(a[0]),c=kr);const h=a[o%s],f=a[(o+1)%s];if(this.closed||o+2<s?u=a[(o+2)%s]:(kr.subVectors(a[s-1],a[s-2]).add(a[s-1]),u=kr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),hl.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,g,_,p),dl.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,g,_,p),fl.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(hl.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),dl.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),fl.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(hl.calc(l),dl.calc(l),fl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const a=this.points[e];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(new P().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Lh(i,t,e,n,a){const s=(n-t)*.5,r=(a-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*o+s*i+e}function Bg(i,t){const e=1-i;return e*e*t}function zg(i,t){return 2*(1-i)*i*t}function Hg(i,t){return i*i*t}function Ls(i,t,e,n){return Bg(i,t)+zg(i,e)+Hg(i,n)}function Gg(i,t){const e=1-i;return e*e*e*t}function Vg(i,t){const e=1-i;return 3*e*e*i*t}function Wg(i,t){return 3*(1-i)*i*i*t}function jg(i,t){return i*i*i*t}function Is(i,t,e,n,a){return Gg(i,t)+Vg(i,e)+Wg(i,n)+jg(i,a)}class zf extends $n{constructor(t=new st,e=new st,n=new st,a=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new st){const n=e,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Is(t,a.x,s.x,r.x,o.x),Is(t,a.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xg extends $n{constructor(t=new P,e=new P,n=new P,a=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new P){const n=e,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(Is(t,a.x,s.x,r.x,o.x),Is(t,a.y,s.y,r.y,o.y),Is(t,a.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hf extends $n{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qg extends $n{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gf extends $n{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,a=this.v0,s=this.v1,r=this.v2;return n.set(Ls(t,a.x,s.x,r.x),Ls(t,a.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vf extends $n{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,a=this.v0,s=this.v1,r=this.v2;return n.set(Ls(t,a.x,s.x,r.x),Ls(t,a.y,s.y,r.y),Ls(t,a.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _u extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,a=this.points,s=(a.length-1)*t,r=Math.floor(s),o=s-r,l=a[r===0?r:r-1],c=a[r],u=a[r>a.length-2?a.length-1:r+1],h=a[r>a.length-3?a.length-1:r+2];return n.set(Lh(o,l.x,c.x,u.x,h.x),Lh(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const a=this.points[e];t.points.push(a.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(new st().fromArray(a))}return this}}var uo=Object.freeze({__proto__:null,ArcCurve:Og,CatmullRomCurve3:Ya,CubicBezierCurve:zf,CubicBezierCurve3:Xg,EllipseCurve:mu,LineCurve:Hf,LineCurve3:qg,QuadraticBezierCurve:Gf,QuadraticBezierCurve3:Vf,SplineCurve:_u});class Yg extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new uo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),a=this.getCurveLengths();let s=0;for(;s<a.length;){if(a[s]>=n){const r=a[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,a=this.curves.length;n<a;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let a=0,s=this.curves;a<s.length;a++){const r=s[a],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const a=t.curves[e];this.curves.push(a.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const a=this.curves[e];t.curves.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const a=t.curves[e];this.curves.push(new uo[a.type]().fromJSON(a))}return this}}class Ih extends Yg{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hf(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,a){const s=new Gf(this.currentPoint.clone(),new st(t,e),new st(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}bezierCurveTo(t,e,n,a,s,r){const o=new zf(this.currentPoint.clone(),new st(t,e),new st(n,a),new st(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new _u(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,a,s,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,a,s,r),this}absarc(t,e,n,a,s,r){return this.absellipse(t,e,n,n,a,s,r),this}ellipse(t,e,n,a,s,r,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,a,s,r,o,l),this}absellipse(t,e,n,a,s,r,o,l){const c=new mu(t,e,n,a,s,r,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wn extends Ih{constructor(t){super(t),this.uuid=oa(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,a=this.holes.length;n<a;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const a=t.holes[e];this.holes.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const a=this.holes[e];t.holes.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const a=t.holes[e];this.holes.push(new Ih().fromJSON(a))}return this}}function Kg(i,t,e=2){const n=t&&t.length,a=n?t[0]*e:i.length;let s=Wf(i,0,a,e,!0);const r=[];if(!s||s.next===s.prev)return r;let o,l,c;if(n&&(s=t_(i,t,s,e)),i.length>80*e){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<a;f+=e){const d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>u&&(u=d),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return Xs(s,r,e,o,l,c,0),r}function Wf(i,t,e,n,a){let s;if(a===h_(i,t,e,n)>0)for(let r=t;r<e;r+=n)s=Uh(r/n|0,i[r],i[r+1],s);else for(let r=e-n;r>=t;r-=n)s=Uh(r/n|0,i[r],i[r+1],s);return s&&Ka(s,s.next)&&(Ys(s),s=s.next),s}function sa(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ka(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Ys(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xs(i,t,e,n,a,s,r){if(!i)return;!r&&s&&s_(i,n,a,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Jg(i,n,a,s):$g(i)){t.push(l.i,i.i,c.i),Ys(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=Zg(sa(i),t),Xs(i,t,e,n,a,s,2)):r===2&&Qg(i,t,e,n,a,s):Xs(sa(i),t,e,n,a,s,1);break}}}function $g(i){const t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;const a=t.x,s=e.x,r=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(a,s,r),h=Math.min(o,l,c),f=Math.max(a,s,r),d=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=d&&Ts(a,o,s,l,r,c,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Jg(i,t,e,n){const a=i.prev,s=i,r=i.next;if(Ce(a,s,r)>=0)return!1;const o=a.x,l=s.x,c=r.x,u=a.y,h=s.y,f=r.y,d=Math.min(o,l,c),g=Math.min(u,h,f),_=Math.max(o,l,c),p=Math.max(u,h,f),m=Pc(d,g,t,e,n),y=Pc(_,p,t,e,n);let v=i.prevZ,x=i.nextZ;for(;v&&v.z>=m&&x&&x.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==a&&v!==r&&Ts(o,u,l,h,c,f,v.x,v.y)&&Ce(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==a&&x!==r&&Ts(o,u,l,h,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=m;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==a&&v!==r&&Ts(o,u,l,h,c,f,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=y;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=p&&x!==a&&x!==r&&Ts(o,u,l,h,c,f,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Zg(i,t){let e=i;do{const n=e.prev,a=e.next.next;!Ka(n,a)&&Xf(n,e,e.next,a)&&qs(n,a)&&qs(a,n)&&(t.push(n.i,e.i,a.i),Ys(e),Ys(e.next),e=i=a),e=e.next}while(e!==i);return sa(e)}function Qg(i,t,e,n,a,s){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&l_(r,o)){let l=qf(r,o);r=sa(r,r.next),l=sa(l,l.next),Xs(r,t,e,n,a,s,0),Xs(l,t,e,n,a,s,0);return}o=o.next}r=r.next}while(r!==i)}function t_(i,t,e,n){const a=[];for(let s=0,r=t.length;s<r;s++){const o=t[s]*n,l=s<r-1?t[s+1]*n:i.length,c=Wf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),a.push(o_(c))}a.sort(e_);for(let s=0;s<a.length;s++)e=n_(a[s],e);return e}function e_(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),a=(t.next.y-t.y)/(t.next.x-t.x);e=n-a}return e}function n_(i,t){const e=i_(i,t);if(!e)return t;const n=qf(e,i);return sa(n,n.next),sa(e,e.next)}function i_(i,t){let e=t;const n=i.x,a=i.y;let s=-1/0,r;if(Ka(i,e))return e;do{if(Ka(i,e.next))return e.next;if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let u=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&jf(a<c?n:s,a,l,c,a<c?s:n,a,e.x,e.y)){const h=Math.abs(a-e.y)/(n-e.x);qs(e,i)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&a_(r,e)))&&(r=e,u=h)}e=e.next}while(e!==o);return r}function a_(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function s_(i,t,e,n){let a=i;do a.z===0&&(a.z=Pc(a.x,a.y,t,e,n)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,r_(a)}function r_(i){let t,e=1;do{let n=i,a;i=null;let s=null;for(t=0;n;){t++;let r=n,o=0;for(let c=0;c<e&&(o++,r=r.nextZ,!!r);c++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(a=n,n=n.nextZ,o--):(a=r,r=r.nextZ,l--),s?s.nextZ=a:i=a,a.prevZ=s,s=a;n=r}s.nextZ=null,e*=2}while(t>1);return i}function Pc(i,t,e,n,a){return i=(i-e)*a|0,t=(t-n)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function o_(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function jf(i,t,e,n,a,s,r,o){return(a-r)*(t-o)>=(i-r)*(s-o)&&(i-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(s-o)>=(a-r)*(n-o)}function Ts(i,t,e,n,a,s,r,o){return!(i===r&&t===o)&&jf(i,t,e,n,a,s,r,o)}function l_(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!c_(i,t)&&(qs(i,t)&&qs(t,i)&&u_(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||Ka(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ka(i,t){return i.x===t.x&&i.y===t.y}function Xf(i,t,e,n){const a=Lr(Ce(i,t,e)),s=Lr(Ce(i,t,n)),r=Lr(Ce(e,n,i)),o=Lr(Ce(e,n,t));return!!(a!==s&&r!==o||a===0&&Dr(i,e,t)||s===0&&Dr(i,n,t)||r===0&&Dr(e,i,n)||o===0&&Dr(e,t,n))}function Dr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Lr(i){return i>0?1:i<0?-1:0}function c_(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qs(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function u_(i,t){let e=i,n=!1;const a=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&a<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qf(i,t){const e=Cc(i.i,i.x,i.y),n=Cc(t.i,t.x,t.y),a=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=a,a.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Uh(i,t,e,n){const a=Cc(i,t,e);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function Ys(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Cc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h_(i,t,e,n){let a=0;for(let s=t,r=e-n;s<e;s+=n)a+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return a}class d_{static triangulate(t,e,n=2){return Kg(t,e,n)}}class hi{static area(t){const e=t.length;let n=0;for(let a=e-1,s=0;s<e;a=s++)n+=t[a].x*t[s].y-t[s].x*t[a].y;return n*.5}static isClockWise(t){return hi.area(t)<0}static triangulateShape(t,e){const n=[],a=[],s=[];Nh(t),Fh(n,t);let r=t.length;e.forEach(Nh);for(let l=0;l<e.length;l++)a.push(r),r+=e[l].length,Fh(n,e[l]);const o=d_.triangulate(n,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Nh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Fh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class ca extends _e{constructor(t=new wn([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,a=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];r(c)}this.setAttribute("position",new Bt(a,3)),this.setAttribute("uv",new Bt(s,2)),this.computeVertexNormals();function r(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:f_;let v,x=!1,T,b,E,C;m&&(v=m.getSpacedPoints(u),x=!0,f=!1,T=m.computeFrenetFrames(u,!1),b=new P,E=new P,C=new P),f||(p=0,d=0,g=0,_=0);const S=o.extractPoints(c);let w=S.shape;const D=S.holes;if(!hi.isClockWise(w)){w=w.reverse();for(let lt=0,at=D.length;lt<at;lt++){const tt=D[lt];hi.isClockWise(tt)&&(D[lt]=tt.reverse())}}function U(lt){const tt=10000000000000001e-36;let nt=lt[0];for(let gt=1;gt<=lt.length;gt++){const ut=gt%lt.length,yt=lt[ut],jt=yt.x-nt.x,Vt=yt.y-nt.y,k=jt*jt+Vt*Vt,M=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(nt.x),Math.abs(nt.y)),H=tt*M*M;if(k<=H){lt.splice(ut,1),gt--;continue}nt=yt}}U(w),D.forEach(U);const Y=D.length,G=w;for(let lt=0;lt<Y;lt++){const at=D[lt];w=w.concat(at)}function V(lt,at,tt){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(at,tt)}const Z=w.length;function W(lt,at,tt){let nt,gt,ut;const yt=lt.x-at.x,jt=lt.y-at.y,Vt=tt.x-lt.x,k=tt.y-lt.y,M=yt*yt+jt*jt,H=yt*k-jt*Vt;if(Math.abs(H)>Number.EPSILON){const K=Math.sqrt(M),rt=Math.sqrt(Vt*Vt+k*k),$=at.x-jt/K,Dt=at.y+yt/K,F=tt.x-k/rt,j=tt.y+Vt/rt,it=((F-$)*k-(j-Dt)*Vt)/(yt*k-jt*Vt);nt=$+yt*it-lt.x,gt=Dt+jt*it-lt.y;const J=nt*nt+gt*gt;if(J<=2)return new st(nt,gt);ut=Math.sqrt(J/2)}else{let K=!1;yt>Number.EPSILON?Vt>Number.EPSILON&&(K=!0):yt<-Number.EPSILON?Vt<-Number.EPSILON&&(K=!0):Math.sign(jt)===Math.sign(k)&&(K=!0),K?(nt=-jt,gt=yt,ut=Math.sqrt(M)):(nt=yt,gt=jt,ut=Math.sqrt(M/2))}return new st(nt/ut,gt/ut)}const mt=[];for(let lt=0,at=G.length,tt=at-1,nt=lt+1;lt<at;lt++,tt++,nt++)tt===at&&(tt=0),nt===at&&(nt=0),mt[lt]=W(G[lt],G[tt],G[nt]);const Mt=[];let Et,qt=mt.concat();for(let lt=0,at=Y;lt<at;lt++){const tt=D[lt];Et=[];for(let nt=0,gt=tt.length,ut=gt-1,yt=nt+1;nt<gt;nt++,ut++,yt++)ut===gt&&(ut=0),yt===gt&&(yt=0),Et[nt]=W(tt[nt],tt[ut],tt[yt]);Mt.push(Et),qt=qt.concat(Et)}let $t;if(p===0)$t=hi.triangulateShape(G,D);else{const lt=[],at=[];for(let tt=0;tt<p;tt++){const nt=tt/p,gt=d*Math.cos(nt*Math.PI/2),ut=g*Math.sin(nt*Math.PI/2)+_;for(let yt=0,jt=G.length;yt<jt;yt++){const Vt=V(G[yt],mt[yt],ut);kt(Vt.x,Vt.y,-gt),nt===0&&lt.push(Vt)}for(let yt=0,jt=Y;yt<jt;yt++){const Vt=D[yt];Et=Mt[yt];const k=[];for(let M=0,H=Vt.length;M<H;M++){const K=V(Vt[M],Et[M],ut);kt(K.x,K.y,-gt),nt===0&&k.push(K)}nt===0&&at.push(k)}}$t=hi.triangulateShape(lt,at)}const de=$t.length,ie=g+_;for(let lt=0;lt<Z;lt++){const at=f?V(w[lt],qt[lt],ie):w[lt];x?(E.copy(T.normals[0]).multiplyScalar(at.x),b.copy(T.binormals[0]).multiplyScalar(at.y),C.copy(v[0]).add(E).add(b),kt(C.x,C.y,C.z)):kt(at.x,at.y,0)}for(let lt=1;lt<=u;lt++)for(let at=0;at<Z;at++){const tt=f?V(w[at],qt[at],ie):w[at];x?(E.copy(T.normals[lt]).multiplyScalar(tt.x),b.copy(T.binormals[lt]).multiplyScalar(tt.y),C.copy(v[lt]).add(E).add(b),kt(C.x,C.y,C.z)):kt(tt.x,tt.y,h/u*lt)}for(let lt=p-1;lt>=0;lt--){const at=lt/p,tt=d*Math.cos(at*Math.PI/2),nt=g*Math.sin(at*Math.PI/2)+_;for(let gt=0,ut=G.length;gt<ut;gt++){const yt=V(G[gt],mt[gt],nt);kt(yt.x,yt.y,h+tt)}for(let gt=0,ut=D.length;gt<ut;gt++){const yt=D[gt];Et=Mt[gt];for(let jt=0,Vt=yt.length;jt<Vt;jt++){const k=V(yt[jt],Et[jt],nt);x?kt(k.x,k.y+v[u-1].y,v[u-1].x+tt):kt(k.x,k.y,h+tt)}}}Q(),ot();function Q(){const lt=a.length/3;if(f){let at=0,tt=Z*at;for(let nt=0;nt<de;nt++){const gt=$t[nt];Tt(gt[2]+tt,gt[1]+tt,gt[0]+tt)}at=u+p*2,tt=Z*at;for(let nt=0;nt<de;nt++){const gt=$t[nt];Tt(gt[0]+tt,gt[1]+tt,gt[2]+tt)}}else{for(let at=0;at<de;at++){const tt=$t[at];Tt(tt[2],tt[1],tt[0])}for(let at=0;at<de;at++){const tt=$t[at];Tt(tt[0]+Z*u,tt[1]+Z*u,tt[2]+Z*u)}}n.addGroup(lt,a.length/3-lt,0)}function ot(){const lt=a.length/3;let at=0;At(G,at),at+=G.length;for(let tt=0,nt=D.length;tt<nt;tt++){const gt=D[tt];At(gt,at),at+=gt.length}n.addGroup(lt,a.length/3-lt,1)}function At(lt,at){let tt=lt.length;for(;--tt>=0;){const nt=tt;let gt=tt-1;gt<0&&(gt=lt.length-1);for(let ut=0,yt=u+p*2;ut<yt;ut++){const jt=Z*ut,Vt=Z*(ut+1),k=at+nt+jt,M=at+gt+jt,H=at+gt+Vt,K=at+nt+Vt;Jt(k,M,H,K)}}}function kt(lt,at,tt){l.push(lt),l.push(at),l.push(tt)}function Tt(lt,at,tt){ve(lt),ve(at),ve(tt);const nt=a.length/3,gt=y.generateTopUV(n,a,nt-3,nt-2,nt-1);L(gt[0]),L(gt[1]),L(gt[2])}function Jt(lt,at,tt,nt){ve(lt),ve(at),ve(nt),ve(at),ve(tt),ve(nt);const gt=a.length/3,ut=y.generateSideWallUV(n,a,gt-6,gt-3,gt-2,gt-1);L(ut[0]),L(ut[1]),L(ut[3]),L(ut[1]),L(ut[2]),L(ut[3])}function ve(lt){a.push(l[lt*3+0]),a.push(l[lt*3+1]),a.push(l[lt*3+2])}function L(lt){s.push(lt.x),s.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return p_(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}const a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new uo[a.type]().fromJSON(a)),new ca(n,t.options)}}const f_={generateTopUV:function(i,t,e,n,a){const s=t[e*3],r=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[a*3],u=t[a*3+1];return[new st(s,r),new st(o,l),new st(c,u)]},generateSideWallUV:function(i,t,e,n,a,s){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[a*3],d=t[a*3+1],g=t[a*3+2],_=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new st(r,1-l),new st(c,1-h),new st(f,1-g),new st(_,1-m)]:[new st(o,1-l),new st(u,1-h),new st(d,1-g),new st(p,1-m)]}};function p_(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,a=i.length;n<a;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class is extends pu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new is(t.radius,t.detail)}}class Qs extends _e{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:a},e=Math.floor(e),a=Qt(a,0,Math.PI*2);const s=[],r=[],o=[],l=[],c=[],u=1/e,h=new P,f=new st,d=new P,g=new P,_=new P;let p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let y=0;y<=e;y++){const v=n+y*u*a,x=Math.sin(v),T=Math.cos(v);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*x,h.y=t[b].y,h.z=t[b].x*T,r.push(h.x,h.y,h.z),f.x=y/e,f.y=b/(t.length-1),o.push(f.x,f.y);const E=l[3*b+0]*x,C=l[3*b+1],S=l[3*b+0]*T;c.push(E,C,S)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){const x=v+y*t.length,T=x,b=x+t.length,E=x+t.length+1,C=x+1;s.push(T,b,C),s.push(E,C,b)}this.setIndex(s),this.setAttribute("position",new Bt(r,3)),this.setAttribute("uv",new Bt(o,2)),this.setAttribute("normal",new Bt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qs(t.points,t.segments,t.phiStart,t.phiLength)}}class vn extends _e{constructor(t=1,e=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:a};const s=t/2,r=e/2,o=Math.floor(n),l=Math.floor(a),c=o+1,u=l+1,h=t/o,f=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<u;m++){const y=m*f-r;for(let v=0;v<c;v++){const x=v*h-s;g.push(x,-y,0),_.push(0,0,1),p.push(v/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const v=y+c*m,x=y+c*(m+1),T=y+1+c*(m+1),b=y+1+c*m;d.push(v,x,b),d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.width,t.height,t.widthSegments,t.heightSegments)}}class vu extends _e{constructor(t=.5,e=1,n=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:a,thetaStart:s,thetaLength:r},n=Math.max(3,n),a=Math.max(1,a);const o=[],l=[],c=[],u=[];let h=t;const f=(e-t)/a,d=new P,g=new st;for(let _=0;_<=a;_++){for(let p=0;p<=n;p++){const m=s+p/n*r;d.x=h*Math.cos(m),d.y=h*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let _=0;_<a;_++){const p=_*(n+1);for(let m=0;m<n;m++){const y=m+p,v=y,x=y+n+1,T=y+n+2,b=y+1;o.push(v,x,b),o.push(x,T,b)}}this.setIndex(o),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vu(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class xu extends _e{constructor(t=new wn([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],a=[],s=[],r=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2));function c(u){const h=a.length/3,f=u.extractPoints(e);let d=f.shape;const g=f.holes;hi.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];hi.isClockWise(y)===!0&&(g[p]=y.reverse())}const _=hi.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];d=d.concat(y)}for(let p=0,m=d.length;p<m;p++){const y=d[p];a.push(y.x,y.y,0),s.push(0,0,1),r.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){const y=_[p],v=y[0]+h,x=y[1]+h,T=y[2]+h;n.push(v,x,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return m_(e,t)}static fromJSON(t,e){const n=[];for(let a=0,s=t.shapes.length;a<s;a++){const r=e[t.shapes[a]];n.push(r)}return new xu(n,t.curveSegments)}}function m_(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const a=i[e];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t}class Po extends _e{constructor(t=1,e=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new P,f=new P,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const y=[],v=m/n;let x=0;m===0&&r===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){const b=T/e;h.x=-t*Math.cos(a+b*s)*Math.sin(r+v*o),h.y=t*Math.cos(r+v*o),h.z=t*Math.sin(a+b*s)*Math.sin(r+v*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),p.push(b+x,1-v),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const v=u[m][y+1],x=u[m][y],T=u[m+1][y],b=u[m+1][y+1];(m!==0||r>0)&&d.push(v,x,b),(m!==n-1||l<Math.PI)&&d.push(x,T,b)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Po(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Mn extends _e{constructor(t=1,e=.4,n=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:a,arc:s},n=Math.floor(n),a=Math.floor(a);const r=[],o=[],l=[],c=[],u=new P,h=new P,f=new P;for(let d=0;d<=n;d++)for(let g=0;g<=a;g++){const _=g/a*s,p=d/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(_),h.y=(t+e*Math.cos(p))*Math.sin(_),h.z=e*Math.sin(p),o.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/a),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=a;g++){const _=(a+1)*d+g-1,p=(a+1)*(d-1)+g-1,m=(a+1)*(d-1)+g,y=(a+1)*d+g;r.push(_,p,y),r.push(p,m,y)}this.setIndex(r),this.setAttribute("position",new Bt(o,3)),this.setAttribute("normal",new Bt(l,3)),this.setAttribute("uv",new Bt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Co extends _e{constructor(t=new Vf(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,n=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:a,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new P,l=new P,c=new st;let u=new P;const h=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function _(){for(let v=0;v<e;v++)p(v);p(s===!1?e:0),y(),m()}function p(v){u=t.getPointAt(v/e,u);const x=r.normals[v],T=r.binormals[v];for(let b=0;b<=a;b++){const E=b/a*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);l.x=S*x.x+C*T.x,l.y=S*x.y+C*T.y,l.z=S*x.z+C*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let v=1;v<=e;v++)for(let x=1;x<=a;x++){const T=(a+1)*(v-1)+(x-1),b=(a+1)*v+(x-1),E=(a+1)*v+x,C=(a+1)*(v-1)+x;g.push(T,b,C),g.push(b,E,C)}}function y(){for(let v=0;v<=e;v++)for(let x=0;x<=a;x++)c.x=v/e,c.y=x/a,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Co(new uo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class g_ extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class di extends zi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new St(16777215),this.specular=new St(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class De extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=wo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yu extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Yf extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const pl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class __{constructor(t,e,n){const a=this;let s=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&a.onStart!==void 0&&a.onStart(u,r,o),s=!0},this.itemEnd=function(u){r++,a.onProgress!==void 0&&a.onProgress(u,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const v_=new __;class bu{constructor(t){this.manager=t!==void 0?t:v_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(a,s){n.load(t,a,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}bu.DEFAULT_MATERIAL_NAME="__DEFAULT";const Ea=new WeakMap;class x_ extends bu{constructor(t){super(t)}load(t,e,n,a){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=pl.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let h=Ea.get(r);h===void 0&&(h=[],Ea.set(r,h)),h.push({onLoad:e,onError:a})}return r}const o=Ws("img");function l(){u(),e&&e(this);const h=Ea.get(this)||[];for(let f=0;f<h.length;f++){const d=h[f];d.onLoad&&d.onLoad(this)}Ea.delete(this),s.manager.itemEnd(t)}function c(h){u(),a&&a(h),pl.remove(`image:${t}`);const f=Ea.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(h)}Ea.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pl.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Kf extends bu{constructor(t){super(t)}load(t,e,n,a){const s=new Ve,r=new x_(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,a),s}}class Mu extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $f extends Mu{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ml=new ce,Oh=new P,Bh=new P;class Jf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fu,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Oh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Oh),Bh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bh),e.updateMatrixWorld(),ml.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ml)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zh=new ce,ps=new P,gl=new P;class y_ extends Jf{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new ge(2,1,1,1),new ge(0,1,1,1),new ge(3,1,1,1),new ge(1,1,1,1),new ge(3,0,1,1),new ge(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,a=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ps.setFromMatrixPosition(t.matrixWorld),n.position.copy(ps),gl.copy(n.position),gl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(gl),n.updateMatrixWorld(),a.makeTranslation(-ps.x,-ps.y,-ps.z),zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zh,n.coordinateSystem,n.reversedDepth)}}class tr extends Mu{constructor(t,e,n=0,a=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new y_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Zf extends Lf{constructor(t=-1,e=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-t,r=n+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class b_ extends Jf{constructor(){super(new Zf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class kc extends Mu{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new b_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class M_ extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Hh=new ce;class Su{constructor(t,e,n=0,a=1/0){this.ray=new Ro(t,e),this.near=n,this.far=a,this.camera=null,this.layers=new cu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hh),this}intersectObject(t,e=!0,n=[]){return Dc(t,this,n,e),n.sort(Gh),n}intersectObjects(t,e=!0,n=[]){for(let a=0,s=t.length;a<s;a++)Dc(t[a],this,n,e);return n.sort(Gh),n}}function Gh(i,t){return i.distance-t.distance}function Dc(i,t,e,n){let a=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(a=!1),a===!0&&n===!0){const s=i.children;for(let r=0,o=s.length;r<o;r++)Dc(s[r],t,e,!0)}}class Vh{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class S_ extends Fg{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),a=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new _e;s.setIndex(new Ne(n,1)),s.setAttribute("position",new Bt(a,3)),super(s,new Nf({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}}class Qf extends ra{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Wh(i,t,e,n){const a=w_(n);switch(e){case Sf:return i*t;case To:return i*t/a.components*a.byteLength;case iu:return i*t/a.components*a.byteLength;case Ef:return i*t*2/a.components*a.byteLength;case au:return i*t*2/a.components*a.byteLength;case wf:return i*t*3/a.components*a.byteLength;case rn:return i*t*4/a.components*a.byteLength;case su:return i*t*4/a.components*a.byteLength;case Jr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:case ac:return Math.max(i,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(i,8)*Math.max(t,8)/2;case sc:case rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mc:case Sc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ec:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ac:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w_(i){switch(i){case qn:case xf:return{byteLength:1,components:1};case Bs:case yf:case ns:return{byteLength:2,components:1};case eu:case nu:return{byteLength:2,components:4};case aa:case tu:case Wn:return{byteLength:4,components:1};case bf:case Mf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);function t0(){let i=null,t=!1,e=null,n=null;function a(s,r){e(s,r),n=i.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(a),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function E_(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<h.length;d++){const g=h[f],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var T_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A_=`#ifdef USE_ALPHAHASH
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
#endif`,R_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,D_=`#ifdef USE_AOMAP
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
#endif`,L_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I_=`#ifdef USE_BATCHING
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
#endif`,U_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B_=`#ifdef USE_IRIDESCENCE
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
#endif`,z_=`#ifdef USE_BUMPMAP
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
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,K_=`#define PI 3.141592653589793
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
} // validated`,$_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,J_=`vec3 transformedNormal = objectNormal;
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
#endif`,Z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Q_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ev=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nv="gl_FragColor = linearToOutputTexel( gl_FragColor );",iv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,av=`#ifdef USE_ENVMAP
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
#endif`,sv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rv=`#ifdef USE_ENVMAP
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
#endif`,ov=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,uv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fv=`#ifdef USE_GRADIENTMAP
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
}`,pv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_v=`uniform bool receiveShadow;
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
#endif`,vv=`#ifdef USE_ENVMAP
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
#endif`,xv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sv=`PhysicalMaterial material;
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
#endif`,wv=`struct PhysicalMaterial {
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
}`,Ev=`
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
#endif`,Tv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Av=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Dv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uv=`#if defined( USE_POINTS_UV )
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
#endif`,Nv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ov=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hv=`#ifdef USE_MORPHTARGETS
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
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yv=`#ifdef USE_NORMALMAP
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
#endif`,Kv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$v=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ex=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ix=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ax=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ox=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ux=`float getShadowMask() {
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
}`,hx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dx=`#ifdef USE_SKINNING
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
#endif`,fx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,px=`#ifdef USE_SKINNING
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
#endif`,mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xx=`#ifdef USE_TRANSMISSION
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
#endif`,yx=`#ifdef USE_TRANSMISSION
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
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ex=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tx=`uniform sampler2D t2D;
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
}`,Ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kx=`#include <common>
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
}`,Dx=`#if DEPTH_PACKING == 3200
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
}`,Lx=`#define DISTANCE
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
}`,Ix=`#define DISTANCE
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fx=`uniform float scale;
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
}`,Ox=`uniform vec3 diffuse;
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
}`,Bx=`#include <common>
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
}`,zx=`uniform vec3 diffuse;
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
}`,Hx=`#define LAMBERT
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
}`,Gx=`#define LAMBERT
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
}`,Vx=`#define MATCAP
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
}`,Wx=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Xx=`#define NORMAL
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
}`,qx=`#define PHONG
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
}`,Yx=`#define PHONG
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
}`,Kx=`#define STANDARD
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
}`,$x=`#define STANDARD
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
}`,Jx=`#define TOON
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
}`,Zx=`#define TOON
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
}`,Qx=`uniform float size;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,a1=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:T_,alphahash_pars_fragment:A_,alphamap_fragment:R_,alphamap_pars_fragment:P_,alphatest_fragment:C_,alphatest_pars_fragment:k_,aomap_fragment:D_,aomap_pars_fragment:L_,batching_pars_vertex:I_,batching_vertex:U_,begin_vertex:N_,beginnormal_vertex:F_,bsdfs:O_,iridescence_fragment:B_,bumpmap_pars_fragment:z_,clipping_planes_fragment:H_,clipping_planes_pars_fragment:G_,clipping_planes_pars_vertex:V_,clipping_planes_vertex:W_,color_fragment:j_,color_pars_fragment:X_,color_pars_vertex:q_,color_vertex:Y_,common:K_,cube_uv_reflection_fragment:$_,defaultnormal_vertex:J_,displacementmap_pars_vertex:Z_,displacementmap_vertex:Q_,emissivemap_fragment:tv,emissivemap_pars_fragment:ev,colorspace_fragment:nv,colorspace_pars_fragment:iv,envmap_fragment:av,envmap_common_pars_fragment:sv,envmap_pars_fragment:rv,envmap_pars_vertex:ov,envmap_physical_pars_fragment:vv,envmap_vertex:lv,fog_vertex:cv,fog_pars_vertex:uv,fog_fragment:hv,fog_pars_fragment:dv,gradientmap_pars_fragment:fv,lightmap_pars_fragment:pv,lights_lambert_fragment:mv,lights_lambert_pars_fragment:gv,lights_pars_begin:_v,lights_toon_fragment:xv,lights_toon_pars_fragment:yv,lights_phong_fragment:bv,lights_phong_pars_fragment:Mv,lights_physical_fragment:Sv,lights_physical_pars_fragment:wv,lights_fragment_begin:Ev,lights_fragment_maps:Tv,lights_fragment_end:Av,logdepthbuf_fragment:Rv,logdepthbuf_pars_fragment:Pv,logdepthbuf_pars_vertex:Cv,logdepthbuf_vertex:kv,map_fragment:Dv,map_pars_fragment:Lv,map_particle_fragment:Iv,map_particle_pars_fragment:Uv,metalnessmap_fragment:Nv,metalnessmap_pars_fragment:Fv,morphinstance_vertex:Ov,morphcolor_vertex:Bv,morphnormal_vertex:zv,morphtarget_pars_vertex:Hv,morphtarget_vertex:Gv,normal_fragment_begin:Vv,normal_fragment_maps:Wv,normal_pars_fragment:jv,normal_pars_vertex:Xv,normal_vertex:qv,normalmap_pars_fragment:Yv,clearcoat_normal_fragment_begin:Kv,clearcoat_normal_fragment_maps:$v,clearcoat_pars_fragment:Jv,iridescence_pars_fragment:Zv,opaque_fragment:Qv,packing:tx,premultiplied_alpha_fragment:ex,project_vertex:nx,dithering_fragment:ix,dithering_pars_fragment:ax,roughnessmap_fragment:sx,roughnessmap_pars_fragment:rx,shadowmap_pars_fragment:ox,shadowmap_pars_vertex:lx,shadowmap_vertex:cx,shadowmask_pars_fragment:ux,skinbase_vertex:hx,skinning_pars_vertex:dx,skinning_vertex:fx,skinnormal_vertex:px,specularmap_fragment:mx,specularmap_pars_fragment:gx,tonemapping_fragment:_x,tonemapping_pars_fragment:vx,transmission_fragment:xx,transmission_pars_fragment:yx,uv_pars_fragment:bx,uv_pars_vertex:Mx,uv_vertex:Sx,worldpos_vertex:wx,background_vert:Ex,background_frag:Tx,backgroundCube_vert:Ax,backgroundCube_frag:Rx,cube_vert:Px,cube_frag:Cx,depth_vert:kx,depth_frag:Dx,distanceRGBA_vert:Lx,distanceRGBA_frag:Ix,equirect_vert:Ux,equirect_frag:Nx,linedashed_vert:Fx,linedashed_frag:Ox,meshbasic_vert:Bx,meshbasic_frag:zx,meshlambert_vert:Hx,meshlambert_frag:Gx,meshmatcap_vert:Vx,meshmatcap_frag:Wx,meshnormal_vert:jx,meshnormal_frag:Xx,meshphong_vert:qx,meshphong_frag:Yx,meshphysical_vert:Kx,meshphysical_frag:$x,meshtoon_vert:Jx,meshtoon_frag:Zx,points_vert:Qx,points_frag:t1,shadow_vert:e1,shadow_frag:n1,sprite_vert:i1,sprite_frag:a1},bt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Bn={basic:{uniforms:Ze([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:Ze([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new St(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:Ze([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:Ze([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:Ze([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new St(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:Ze([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:Ze([bt.points,bt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:Ze([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:Ze([bt.common,bt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:Ze([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:Ze([bt.sprite,bt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:Ze([bt.common,bt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:Ze([bt.lights,bt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Bn.physical={uniforms:Ze([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const Ir={r:0,b:0,g:0},Yi=new _n,s1=new ce;function r1(i,t,e,n,a,s,r){const o=new St(0);let l=s===!0?0:1,c,u,h=null,f=0,d=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1;const T=g(v);T===null?m(o,l):T&&T.isColor&&(m(T,1),x=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(v,x){const T=g(x);T&&(T.isCubeTexture||T.mapping===Eo)?(u===void 0&&(u=new Ht(new Hi(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Xa(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),Yi.copy(x.backgroundRotation),Yi.x*=-1,Yi.y*=-1,Yi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Yi.y*=-1,Yi.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(s1.makeRotationFromEuler(Yi)),u.material.toneMapped=he.getTransfer(T.colorSpace)!==be,(h!==T||f!==T.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ht(new vn(2,2),new gi({name:"BackgroundMaterial",uniforms:Xa(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=he.getTransfer(T.colorSpace)!==be,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function m(v,x){v.getRGB(Ir,Df(i)),n.buffers.color.setClear(Ir.r,Ir.g,Ir.b,x,r)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,m(o,l)},render:_,addToRenderList:p,dispose:y}}function o1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=f(null);let s=a,r=!1;function o(w,D,I,U,Y){let G=!1;const V=h(U,I,D);s!==V&&(s=V,c(s.object)),G=d(w,U,I,Y),G&&g(w,U,I,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(G||r)&&(r=!1,x(w,D,I,U),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,D,I){const U=I.wireframe===!0;let Y=n[w.id];Y===void 0&&(Y={},n[w.id]=Y);let G=Y[D.id];G===void 0&&(G={},Y[D.id]=G);let V=G[U];return V===void 0&&(V=f(l()),G[U]=V),V}function f(w){const D=[],I=[],U=[];for(let Y=0;Y<e;Y++)D[Y]=0,I[Y]=0,U[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:I,attributeDivisors:U,object:w,attributes:{},index:null}}function d(w,D,I,U){const Y=s.attributes,G=D.attributes;let V=0;const Z=I.getAttributes();for(const W in Z)if(Z[W].location>=0){const Mt=Y[W];let Et=G[W];if(Et===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(Et=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(Et=w.instanceColor)),Mt===void 0||Mt.attribute!==Et||Et&&Mt.data!==Et.data)return!0;V++}return s.attributesNum!==V||s.index!==U}function g(w,D,I,U){const Y={},G=D.attributes;let V=0;const Z=I.getAttributes();for(const W in Z)if(Z[W].location>=0){let Mt=G[W];Mt===void 0&&(W==="instanceMatrix"&&w.instanceMatrix&&(Mt=w.instanceMatrix),W==="instanceColor"&&w.instanceColor&&(Mt=w.instanceColor));const Et={};Et.attribute=Mt,Mt&&Mt.data&&(Et.data=Mt.data),Y[W]=Et,V++}s.attributes=Y,s.attributesNum=V,s.index=U}function _(){const w=s.newAttributes;for(let D=0,I=w.length;D<I;D++)w[D]=0}function p(w){m(w,0)}function m(w,D){const I=s.newAttributes,U=s.enabledAttributes,Y=s.attributeDivisors;I[w]=1,U[w]===0&&(i.enableVertexAttribArray(w),U[w]=1),Y[w]!==D&&(i.vertexAttribDivisor(w,D),Y[w]=D)}function y(){const w=s.newAttributes,D=s.enabledAttributes;for(let I=0,U=D.length;I<U;I++)D[I]!==w[I]&&(i.disableVertexAttribArray(I),D[I]=0)}function v(w,D,I,U,Y,G,V){V===!0?i.vertexAttribIPointer(w,D,I,Y,G):i.vertexAttribPointer(w,D,I,U,Y,G)}function x(w,D,I,U){_();const Y=U.attributes,G=I.getAttributes(),V=D.defaultAttributeValues;for(const Z in G){const W=G[Z];if(W.location>=0){let mt=Y[Z];if(mt===void 0&&(Z==="instanceMatrix"&&w.instanceMatrix&&(mt=w.instanceMatrix),Z==="instanceColor"&&w.instanceColor&&(mt=w.instanceColor)),mt!==void 0){const Mt=mt.normalized,Et=mt.itemSize,qt=t.get(mt);if(qt===void 0)continue;const $t=qt.buffer,de=qt.type,ie=qt.bytesPerElement,Q=de===i.INT||de===i.UNSIGNED_INT||mt.gpuType===tu;if(mt.isInterleavedBufferAttribute){const ot=mt.data,At=ot.stride,kt=mt.offset;if(ot.isInstancedInterleavedBuffer){for(let Tt=0;Tt<W.locationSize;Tt++)m(W.location+Tt,ot.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Tt=0;Tt<W.locationSize;Tt++)p(W.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let Tt=0;Tt<W.locationSize;Tt++)v(W.location+Tt,Et/W.locationSize,de,Mt,At*ie,(kt+Et/W.locationSize*Tt)*ie,Q)}else{if(mt.isInstancedBufferAttribute){for(let ot=0;ot<W.locationSize;ot++)m(W.location+ot,mt.meshPerAttribute);w.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let ot=0;ot<W.locationSize;ot++)p(W.location+ot);i.bindBuffer(i.ARRAY_BUFFER,$t);for(let ot=0;ot<W.locationSize;ot++)v(W.location+ot,Et/W.locationSize,de,Mt,Et*ie,Et/W.locationSize*ot*ie,Q)}}else if(V!==void 0){const Mt=V[Z];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(W.location,Mt);break;case 3:i.vertexAttrib3fv(W.location,Mt);break;case 4:i.vertexAttrib4fv(W.location,Mt);break;default:i.vertexAttrib1fv(W.location,Mt)}}}}y()}function T(){C();for(const w in n){const D=n[w];for(const I in D){const U=D[I];for(const Y in U)u(U[Y].object),delete U[Y];delete D[I]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const I in D){const U=D[I];for(const Y in U)u(U[Y].object),delete U[Y];delete D[I]}delete n[w.id]}function E(w){for(const D in n){const I=n[D];if(I[w.id]===void 0)continue;const U=I[w.id];for(const Y in U)u(U[Y].object),delete U[Y];delete I[w.id]}}function C(){S(),r=!0,s!==a&&(s=a,c(s.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function l1(i,t,e){let n;function a(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];e.update(g,n,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function c1(i,t,e,n){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");a=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(E){return!(E!==rn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const C=E===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Wn&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:T,maxSamples:b}}function u1(i){const t=this;let e=null,n=0,a=!1,s=!1;const r=new On,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||a;return a=f,n=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!a||g===null||g.length===0||s&&!p)s?u(null):c();else{const y=s?0:n,v=y*4;let x=m.clippingState||null;l.value=x,x=u(g,f,v,d);for(let T=0;T!==v;++T)x[T]=e[T];m.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,x=d;v!==_;++v,x+=4)r.copy(h[v]).applyMatrix4(y,o),r.normal.toArray(p,x),p[x+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function h1(i){let t=new WeakMap;function e(r,o){return o===Zl?r.mapping=Ga:o===Ql&&(r.mapping=Va),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===Zl||o===Ql)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Cg(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",a),e(c.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const Ua=4,jh=[.125,.215,.35,.446,.526,.582],ta=20,_l=new Zf,Xh=new St;let vl=null,xl=0,yl=0,bl=!1;const $i=(1+Math.sqrt(5))/2,Ta=1/$i,qh=[new P(-$i,Ta,0),new P($i,Ta,0),new P(-Ta,0,$i),new P(Ta,0,$i),new P(0,$i,-Ta),new P(0,$i,Ta),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],d1=new P;class Yh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,a=100,s={}){const{size:r=256,position:o=d1}=s;vl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,a,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$h(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vl,xl,yl),this._renderer.xr.enabled=bl,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ga||t.mapping===Va?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vl=this._renderer.getRenderTarget(),xl=this._renderer.getActiveCubeFace(),yl=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:ns,format:rn,colorSpace:Wa,depthBuffer:!1},a=Kh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f1(s)),this._blurMaterial=p1(s,t,e)}return a}_compileMaterial(t){const e=new Ht(this._lodPlanes[0],t);this._renderer.compile(e,_l)}_sceneToCubeUV(t,e,n,a,s){const l=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Xh),h.toneMapping=Ci,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(a),h.clearDepth(),h.setRenderTarget(null));const _=new ja({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),p=new Ht(new Hi,_);let m=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,m=!0):(_.color.copy(Xh),m=!0);for(let v=0;v<6;v++){const x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[v],s.y,s.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[v],s.z)):(l.up.set(0,c[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[v]));const T=this._cubeSize;Ur(a,x*T,v>2?T:0,T,T),h.setRenderTarget(a),m&&h.render(p,l),h.render(t,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,a=t.mapping===Ga||t.mapping===Va;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$h());const s=a?this._cubemapMaterial:this._equirectMaterial,r=new Ht(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;Ur(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,_l)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=qh[(a-s-1)%qh.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,a,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,a,"latitudinal",s),this._halfBlur(r,t,n,n,a,"longitudinal",s)}_halfBlur(t,e,n,a,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ht(this._lodPlanes[a],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*ta-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):ta;p>ta&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ta}`);const m=[];let y=0;for(let E=0;E<ta;++E){const C=E/_,S=Math.exp(-C*C/2);m.push(S),E===0?y+=S:E<p&&(y+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/y;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;const x=this._sizeLods[a],T=3*x*(a>v-Ua?a-v+Ua:0),b=4*(this._cubeSize-x);Ur(e,T,b,3*x,2*x),l.setRenderTarget(e),l.render(h,_l)}}function f1(i){const t=[],e=[],n=[];let a=i;const s=i-Ua+1+jh.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);e.push(o);let l=1/o;r>i-Ua?l=jh[r-i+Ua-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*d),v=new Float32Array(p*g*d),x=new Float32Array(m*g*d);for(let b=0;b<d;b++){const E=b%3*2/3-1,C=b>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];y.set(S,_*g*b),v.set(f,p*g*b);const w=[b,b,b,b,b,b];x.set(w,m*g*b)}const T=new _e;T.setAttribute("position",new Ne(y,_)),T.setAttribute("uv",new Ne(v,p)),T.setAttribute("faceIndex",new Ne(x,m)),t.push(T),a>Ua&&a--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kh(i,t,e){const n=new Fi(i,t,e);return n.texture.mapping=Eo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ur(i,t,e,n,a){i.viewport.set(t,e,n,a),i.scissor.set(t,e,n,a)}function p1(i,t,e){const n=new Float32Array(ta),a=new P(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:ta,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function $h(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wu(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Jh(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function wu(){return`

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
	`}function m1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===Zl||l===Ql,u=l===Ga||l===Va;if(c||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Yh(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return c&&d&&d.height>0||u&&d&&a(d)?(e===null&&(e=new Yh(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function a(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function g1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return t[n]=a,a}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const a=e(n);return a===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function _1(i,t,e,n){const a={},s=new WeakMap;function r(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",r),delete a[f.id];const d=s.get(f);d&&(t.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return a[f.id]===!0||(f.addEventListener("dispose",r),a[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function c(h){const f=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let v=0,x=y.length;v<x;v+=3){const T=y[v+0],b=y[v+1],E=y[v+2];f.push(T,b,b,E,E,T)}}else if(g!==void 0){const y=g.array;_=g.version;for(let v=0,x=y.length/3-1;v<x;v+=3){const T=v+0,b=v+1,E=v+2;f.push(T,b,b,E,E,T)}}else return;const p=new(Af(f)?kf:Cf)(f,1);p.version=_;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){const f=s.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function v1(i,t,e){let n;function a(f){n=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function l(f,d){i.drawElements(n,d,s,f*r),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,s,f*r,g),e.update(d,n,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function h(f,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)c(f[m]/r,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=d[y]*_[y];e.update(m,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function x1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:n}}function y1(i,t,e){const n=new WeakMap,a=new ge;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),p===!0&&(x=3);let T=o.attributes.position.count*x,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*b*4*h),C=new Rf(E,T,b,h);C.type=Wn,C.needsUpdate=!0;const S=x*4;for(let D=0;D<h;D++){const I=m[D],U=y[D],Y=v[D],G=T*b*4*D;for(let V=0;V<I.count;V++){const Z=V*S;g===!0&&(a.fromBufferAttribute(I,V),E[G+Z+0]=a.x,E[G+Z+1]=a.y,E[G+Z+2]=a.z,E[G+Z+3]=0),_===!0&&(a.fromBufferAttribute(U,V),E[G+Z+4]=a.x,E[G+Z+5]=a.y,E[G+Z+6]=a.z,E[G+Z+7]=0),p===!0&&(a.fromBufferAttribute(Y,V),E[G+Z+8]=a.x,E[G+Z+9]=a.y,E[G+Z+10]=a.z,E[G+Z+11]=Y.itemSize===4?a.w:1)}}f={count:h,texture:C,size:new st(T,b)},n.set(o,f),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function b1(i,t,e,n){let a=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(a.get(h)!==c&&(t.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==c&&(f.update(),a.set(f,c))}return h}function r(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const e0=new Ve,Zh=new Of(1,1),n0=new Rf,i0=new pg,a0=new If,Qh=[],td=[],ed=new Float32Array(16),nd=new Float32Array(9),id=new Float32Array(4);function as(i,t,e){const n=i[0];if(n<=0||n>0)return i;const a=t*e;let s=Qh[a];if(s===void 0&&(s=new Float32Array(a),Qh[a]=s),t!==0){n.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(s,o)}return s}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ko(i,t){let e=td[t];e===void 0&&(e=new Int32Array(t),td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function M1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function S1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function w1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function E1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function T1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;id.set(n),i.uniformMatrix2fv(this.addr,!1,id),Oe(e,n)}}function A1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;nd.set(n),i.uniformMatrix3fv(this.addr,!1,nd),Oe(e,n)}}function R1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;ed.set(n),i.uniformMatrix4fv(this.addr,!1,ed),Oe(e,n)}}function P1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function C1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function k1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function D1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function L1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function I1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function U1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function N1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function F1(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?(Zh.compareFunction=Tf,s=Zh):s=e0,e.setTexture2D(t||s,a)}function O1(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture3D(t||i0,a)}function B1(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTextureCube(t||a0,a)}function z1(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture2DArray(t||n0,a)}function H1(i){switch(i){case 5126:return M1;case 35664:return S1;case 35665:return w1;case 35666:return E1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return P1;case 35667:case 35671:return C1;case 35668:case 35672:return k1;case 35669:case 35673:return D1;case 5125:return L1;case 36294:return I1;case 36295:return U1;case 36296:return N1;case 35678:case 36198:case 36298:case 36306:case 35682:return F1;case 35679:case 36299:case 36307:return O1;case 35680:case 36300:case 36308:case 36293:return B1;case 36289:case 36303:case 36311:case 36292:return z1}}function G1(i,t){i.uniform1fv(this.addr,t)}function V1(i,t){const e=as(t,this.size,2);i.uniform2fv(this.addr,e)}function W1(i,t){const e=as(t,this.size,3);i.uniform3fv(this.addr,e)}function j1(i,t){const e=as(t,this.size,4);i.uniform4fv(this.addr,e)}function X1(i,t){const e=as(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function q1(i,t){const e=as(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Y1(i,t){const e=as(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function K1(i,t){i.uniform1iv(this.addr,t)}function $1(i,t){i.uniform2iv(this.addr,t)}function J1(i,t){i.uniform3iv(this.addr,t)}function Z1(i,t){i.uniform4iv(this.addr,t)}function Q1(i,t){i.uniform1uiv(this.addr,t)}function ty(i,t){i.uniform2uiv(this.addr,t)}function ey(i,t){i.uniform3uiv(this.addr,t)}function ny(i,t){i.uniform4uiv(this.addr,t)}function iy(i,t,e){const n=this.cache,a=t.length,s=ko(e,a);Fe(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let r=0;r!==a;++r)e.setTexture2D(t[r]||e0,s[r])}function ay(i,t,e){const n=this.cache,a=t.length,s=ko(e,a);Fe(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let r=0;r!==a;++r)e.setTexture3D(t[r]||i0,s[r])}function sy(i,t,e){const n=this.cache,a=t.length,s=ko(e,a);Fe(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let r=0;r!==a;++r)e.setTextureCube(t[r]||a0,s[r])}function ry(i,t,e){const n=this.cache,a=t.length,s=ko(e,a);Fe(n,s)||(i.uniform1iv(this.addr,s),Oe(n,s));for(let r=0;r!==a;++r)e.setTexture2DArray(t[r]||n0,s[r])}function oy(i){switch(i){case 5126:return G1;case 35664:return V1;case 35665:return W1;case 35666:return j1;case 35674:return X1;case 35675:return q1;case 35676:return Y1;case 5124:case 35670:return K1;case 35667:case 35671:return $1;case 35668:case 35672:return J1;case 35669:case 35673:return Z1;case 5125:return Q1;case 36294:return ty;case 36295:return ey;case 36296:return ny;case 35678:case 36198:case 36298:case 36306:case 35682:return iy;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return sy;case 36289:case 36303:case 36311:case 36292:return ry}}class ly{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=H1(e.type)}}class cy{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=oy(e.type)}}class uy{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,e[o.id],n)}}}const Ml=/(\w+)(\])?(\[|\.)?/g;function ad(i,t){i.seq.push(t),i.map[t.id]=t}function hy(i,t,e){const n=i.name,a=n.length;for(Ml.lastIndex=0;;){const s=Ml.exec(n),r=Ml.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){ad(e,c===void 0?new ly(o,i,t):new cy(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new uy(o),ad(e,h)),e=h}}}class eo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const s=t.getActiveUniform(e,a),r=t.getUniformLocation(e,s.name);hy(s,r,this)}}setValue(t,e,n,a){const s=this.map[e];s!==void 0&&s.setValue(t,n,a)}setOptional(t,e,n){const a=e[n];a!==void 0&&this.setValue(t,n,a)}static upload(t,e,n,a){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){const n=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in e&&n.push(r)}return n}}function sd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const dy=37297;let fy=0;function py(i,t){const e=i.split(`
`),n=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=a;r<s;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const rd=new Zt;function my(i){he._getMatrix(rd,he.workingColorSpace,i);const t=`mat3( ${rd.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case ro:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function od(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+py(i.getShaderSource(t),o)}else return s}function gy(i,t){const e=my(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _y(i,t){let e;switch(t){case Rm:e="Linear";break;case Pm:e="Reinhard";break;case Cm:e="Cineon";break;case km:e="ACESFilmic";break;case Lm:e="AgX";break;case Im:e="Neutral";break;case Dm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nr=new P;function vy(){he.getLuminanceCoefficients(Nr);const i=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function yy(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function by(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(t,a),r=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function As(i){return i!==""}function ld(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const My=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(My,wy)}const Sy=new Map;function wy(i,t){let e=te[t];if(e===void 0){const n=Sy.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lc(e)}const Ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ud(i){return i.replace(Ey,Ty)}function Ty(i,t,e,n){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function hd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ay(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gf?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===_f?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function Ry(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ga:case Va:t="ENVMAP_TYPE_CUBE";break;case Eo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Py(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Va&&(t="ENVMAP_MODE_REFRACTION"),t}function Cy(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case wo:t="ENVMAP_BLENDING_MULTIPLY";break;case Tm:t="ENVMAP_BLENDING_MIX";break;case Am:t="ENVMAP_BLENDING_ADD";break}return t}function ky(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Dy(i,t,e,n){const a=i.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Ay(e),c=Ry(e),u=Py(e),h=Cy(e),f=ky(e),d=xy(e),g=yy(s),_=a.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),m.length>0&&(m+=`
`)):(p=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),m=[hd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ci?"#define TONE_MAPPING":"",e.toneMapping!==Ci?te.tonemapping_pars_fragment:"",e.toneMapping!==Ci?_y("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,gy("linearToOutputTexel",e.outputColorSpace),vy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),r=Lc(r),r=ld(r,e),r=cd(r,e),o=Lc(o),o=ld(o,e),o=cd(o,e),r=ud(r),o=ud(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=y+p+r,x=y+m+o,T=sd(a,a.VERTEX_SHADER,v),b=sd(a,a.FRAGMENT_SHADER,x);a.attachShader(_,T),a.attachShader(_,b),e.index0AttributeName!==void 0?a.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function E(D){if(i.debug.checkShaderErrors){const I=a.getProgramInfoLog(_)||"",U=a.getShaderInfoLog(T)||"",Y=a.getShaderInfoLog(b)||"",G=I.trim(),V=U.trim(),Z=Y.trim();let W=!0,mt=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,_,T,b);else{const Mt=od(a,T,"vertex"),Et=od(a,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+Mt+`
`+Et)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(V===""||Z==="")&&(mt=!1);mt&&(D.diagnostics={runnable:W,programLog:G,vertexShader:{log:V,prefix:p},fragmentShader:{log:Z,prefix:m}})}a.deleteShader(T),a.deleteShader(b),C=new eo(a,_),S=by(a,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(_,dy)),w},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fy++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=b,this}let Ly=0;class Iy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,a=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Uy(t),e.set(t,n)),n}}class Uy{constructor(t){this.id=Ly++,this.code=t,this.usedTimes=0}}function Ny(i,t,e,n,a,s,r){const o=new cu,l=new Iy,c=new Set,u=[],h=a.logarithmicDepthBuffer,f=a.vertexTextures;let d=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,w,D,I,U){const Y=I.fog,G=U.geometry,V=S.isMeshStandardMaterial?I.environment:null,Z=(S.isMeshStandardMaterial?e:t).get(S.envMap||V),W=Z&&Z.mapping===Eo?Z.image.height:null,mt=g[S.type];S.precision!==null&&(d=a.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));const Mt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Et=Mt!==void 0?Mt.length:0;let qt=0;G.morphAttributes.position!==void 0&&(qt=1),G.morphAttributes.normal!==void 0&&(qt=2),G.morphAttributes.color!==void 0&&(qt=3);let $t,de,ie,Q;if(mt){const pe=Bn[mt];$t=pe.vertexShader,de=pe.fragmentShader}else $t=S.vertexShader,de=S.fragmentShader,l.update(S),ie=l.getVertexShaderID(S),Q=l.getFragmentShaderID(S);const ot=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),kt=U.isInstancedMesh===!0,Tt=U.isBatchedMesh===!0,Jt=!!S.map,ve=!!S.matcap,L=!!Z,lt=!!S.aoMap,at=!!S.lightMap,tt=!!S.bumpMap,nt=!!S.normalMap,gt=!!S.displacementMap,ut=!!S.emissiveMap,yt=!!S.metalnessMap,jt=!!S.roughnessMap,Vt=S.anisotropy>0,k=S.clearcoat>0,M=S.dispersion>0,H=S.iridescence>0,K=S.sheen>0,rt=S.transmission>0,$=Vt&&!!S.anisotropyMap,Dt=k&&!!S.clearcoatMap,F=k&&!!S.clearcoatNormalMap,j=k&&!!S.clearcoatRoughnessMap,it=H&&!!S.iridescenceMap,J=H&&!!S.iridescenceThicknessMap,ht=K&&!!S.sheenColorMap,Lt=K&&!!S.sheenRoughnessMap,Rt=!!S.specularMap,_t=!!S.specularColorMap,Kt=!!S.specularIntensityMap,N=rt&&!!S.transmissionMap,ft=rt&&!!S.thicknessMap,vt=!!S.gradientMap,Pt=!!S.alphaMap,ct=S.alphaTest>0,et=!!S.alphaHash,It=!!S.extensions;let Ft=Ci;S.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ft=i.toneMapping);const fe={shaderID:mt,shaderType:S.type,shaderName:S.name,vertexShader:$t,fragmentShader:de,defines:S.defines,customVertexShaderID:ie,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:Tt,batchingColor:Tt&&U._colorsTexture!==null,instancing:kt,instancingColor:kt&&U.instanceColor!==null,instancingMorph:kt&&U.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Wa,alphaToCoverage:!!S.alphaToCoverage,map:Jt,matcap:ve,envMap:L,envMapMode:L&&Z.mapping,envMapCubeUVHeight:W,aoMap:lt,lightMap:at,bumpMap:tt,normalMap:nt,displacementMap:f&&gt,emissiveMap:ut,normalMapObjectSpace:nt&&S.normalMapType===Fm,normalMapTangentSpace:nt&&S.normalMapType===Ao,metalnessMap:yt,roughnessMap:jt,anisotropy:Vt,anisotropyMap:$,clearcoat:k,clearcoatMap:Dt,clearcoatNormalMap:F,clearcoatRoughnessMap:j,dispersion:M,iridescence:H,iridescenceMap:it,iridescenceThicknessMap:J,sheen:K,sheenColorMap:ht,sheenRoughnessMap:Lt,specularMap:Rt,specularColorMap:_t,specularIntensityMap:Kt,transmission:rt,transmissionMap:N,thicknessMap:ft,gradientMap:vt,opaque:S.transparent===!1&&S.blending===Fa&&S.alphaToCoverage===!1,alphaMap:Pt,alphaTest:ct,alphaHash:et,combine:S.combine,mapUv:Jt&&_(S.map.channel),aoMapUv:lt&&_(S.aoMap.channel),lightMapUv:at&&_(S.lightMap.channel),bumpMapUv:tt&&_(S.bumpMap.channel),normalMapUv:nt&&_(S.normalMap.channel),displacementMapUv:gt&&_(S.displacementMap.channel),emissiveMapUv:ut&&_(S.emissiveMap.channel),metalnessMapUv:yt&&_(S.metalnessMap.channel),roughnessMapUv:jt&&_(S.roughnessMap.channel),anisotropyMapUv:$&&_(S.anisotropyMap.channel),clearcoatMapUv:Dt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:F&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:J&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(S.sheenRoughnessMap.channel),specularMapUv:Rt&&_(S.specularMap.channel),specularColorMapUv:_t&&_(S.specularColorMap.channel),specularIntensityMapUv:Kt&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:ft&&_(S.thicknessMap.channel),alphaMapUv:Pt&&_(S.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(nt||Vt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Jt||Pt),fog:!!Y,useFog:S.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:At,skinning:U.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:qt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ft,decodeVideoTexture:Jt&&S.map.isVideoTexture===!0&&he.getTransfer(S.map.colorSpace)===be,decodeVideoTextureEmissive:ut&&S.emissiveMap.isVideoTexture===!0&&he.getTransfer(S.emissiveMap.colorSpace)===be,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Pe,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:It&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return fe.vertexUv1s=c.has(1),fe.vertexUv2s=c.has(2),fe.vertexUv3s=c.has(3),c.clear(),fe}function m(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)w.push(D),w.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(w,S),v(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function v(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function x(S){const w=g[S.type];let D;if(w){const I=Bn[w];D=uu.clone(I.uniforms)}else D=S.uniforms;return D}function T(S,w){let D;for(let I=0,U=u.length;I<U;I++){const Y=u[I];if(Y.cacheKey===w){D=Y,++D.usedTimes;break}}return D===void 0&&(D=new Dy(i,w,S,s),u.push(D)),D}function b(S){if(--S.usedTimes===0){const w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:C}}function Fy(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:a,dispose:s}}function Oy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fd(){const i=[];let t=0;const e=[],n=[],a=[];function s(){t=0,e.length=0,n.length=0,a.length=0}function r(h,f,d,g,_,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),t++,m}function o(h,f,d,g,_,p){const m=r(h,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?a.push(m):e.push(m)}function l(h,f,d,g,_,p){const m=r(h,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?a.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||Oy),n.length>1&&n.sort(f||dd),a.length>1&&a.sort(f||dd)}function u(){for(let h=t,f=i.length;h<f;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:a,init:s,push:o,unshift:l,finish:u,sort:c}}function By(){let i=new WeakMap;function t(n,a){const s=i.get(n);let r;return s===void 0?(r=new fd,i.set(n,[r])):a>=s.length?(r=new fd,s.push(r)):r=s[a],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function zy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new St};break;case"SpotLight":e={position:new P,direction:new P,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new P,halfWidth:new P,halfHeight:new P};break}return i[t.id]=e,e}}}function Hy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Gy=0;function Vy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Wy(i){const t=new zy,e=Hy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new P);const a=new P,s=new ce,r=new ce;function o(c){let u=0,h=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,y=0,v=0,x=0,T=0,b=0,E=0;c.sort(Vy);for(let S=0,w=c.length;S<w;S++){const D=c[S],I=D.color,U=D.intensity,Y=D.distance,G=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=I.r*U,h+=I.g*U,f+=I.b*U;else if(D.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(D.sh.coefficients[V],U);E++}else if(D.isDirectionalLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const Z=D.shadow,W=e.get(D);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.directionalShadow[d]=W,n.directionalShadowMap[d]=G,n.directionalShadowMatrix[d]=D.shadow.matrix,y++}n.directional[d]=V,d++}else if(D.isSpotLight){const V=t.get(D);V.position.setFromMatrixPosition(D.matrixWorld),V.color.copy(I).multiplyScalar(U),V.distance=Y,V.coneCos=Math.cos(D.angle),V.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),V.decay=D.decay,n.spot[_]=V;const Z=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,Z.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[_]=Z.matrix,D.castShadow){const W=e.get(D);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=G,x++}_++}else if(D.isRectAreaLight){const V=t.get(D);V.color.copy(I).multiplyScalar(U),V.halfWidth.set(D.width*.5,0,0),V.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=V,p++}else if(D.isPointLight){const V=t.get(D);if(V.color.copy(D.color).multiplyScalar(D.intensity),V.distance=D.distance,V.decay=D.decay,D.castShadow){const Z=D.shadow,W=e.get(D);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=D.shadow.matrix,v++}n.point[g]=V,g++}else if(D.isHemisphereLight){const V=t.get(D);V.skyColor.copy(D.color).multiplyScalar(U),V.groundColor.copy(D.groundColor).multiplyScalar(U),n.hemi[m]=V,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,C.directionalLength=d,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=T,C.numLightProbes=E,n.version=Gy++)}function l(c,u){let h=0,f=0,d=0,g=0,_=0;const p=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const v=c[m];if(v.isDirectionalLight){const x=n.directional[h];x.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(p),h++}else if(v.isSpotLight){const x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(v.matrixWorld),a.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(p),d++}else if(v.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),r.identity(),s.copy(v.matrixWorld),s.premultiply(p),r.extractRotation(s),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(v.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function pd(i){const t=new Wy(i),e=[],n=[];function a(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function r(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function jy(i){let t=new WeakMap;function e(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new pd(i),t.set(a,[o])):s>=r.length?(o=new pd(i),r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Xy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qy=`uniform sampler2D shadow_pass;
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
}`;function Yy(i,t,e){let n=new fu;const a=new st,s=new st,r=new ge,o=new yu({depthPacking:ru}),l=new Yf,c={},u=e.maxTextureSize,h={[Ui]:Ye,[Ye]:Ui,[Pe]:Pe},f=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Xy,fragmentShader:qy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new _e;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ht(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gf;let m=this.type;this.render=function(b,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Pi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=m!==oi&&this.type===oi,Y=m===oi&&this.type!==oi;for(let G=0,V=b.length;G<V;G++){const Z=b[G],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;a.copy(W.mapSize);const mt=W.getFrameExtents();if(a.multiply(mt),s.copy(W.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/mt.x),a.x=s.x*mt.x,W.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/mt.y),a.y=s.y*mt.y,W.mapSize.y=s.y)),W.map===null||U===!0||Y===!0){const Et=this.type!==oi?{minFilter:mn,magFilter:mn}:{};W.map!==null&&W.map.dispose(),W.map=new Fi(a.x,a.y,Et),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const Mt=W.getViewportCount();for(let Et=0;Et<Mt;Et++){const qt=W.getViewport(Et);r.set(s.x*qt.x,s.y*qt.y,s.x*qt.z,s.y*qt.w),I.viewport(r),W.updateMatrices(Z,Et),n=W.getFrustum(),x(E,C,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===oi&&y(W,C),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,w,D)};function y(b,E){const C=t.update(_);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Fi(a.x,a.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,_,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,C,d,_,null)}function v(b,E,C,S){let w=null;const D=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)w=D;else if(w=C.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const I=w.uuid,U=E.uuid;let Y=c[I];Y===void 0&&(Y={},c[I]=Y);let G=Y[U];G===void 0&&(G=w.clone(),Y[U]=G,E.addEventListener("dispose",T)),w=G}if(w.visible=E.visible,w.wireframe=E.wireframe,S===oi?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:h[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const I=i.properties.get(w);I.light=C}return w}function x(b,E,C,S,w){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===oi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const U=t.update(b),Y=b.material;if(Array.isArray(Y)){const G=U.groups;for(let V=0,Z=G.length;V<Z;V++){const W=G[V],mt=Y[W.materialIndex];if(mt&&mt.visible){const Mt=v(b,mt,S,w);b.onBeforeShadow(i,b,E,C,U,Mt,W),i.renderBufferDirect(C,null,U,Mt,b,W),b.onAfterShadow(i,b,E,C,U,Mt,W)}}}else if(Y.visible){const G=v(b,Y,S,w);b.onBeforeShadow(i,b,E,C,U,G,null),i.renderBufferDirect(C,null,U,G,b,null),b.onAfterShadow(i,b,E,C,U,G,null)}}const I=b.children;for(let U=0,Y=I.length;U<Y;U++)x(I[U],E,C,S,w)}function T(b){b.target.removeEventListener("dispose",T);for(const C in c){const S=c[C],w=b.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const Ky={[jl]:Xl,[ql]:$l,[Yl]:Jl,[Ha]:Kl,[Xl]:jl,[$l]:ql,[Jl]:Yl,[Kl]:Ha};function $y(i,t){function e(){let N=!1;const ft=new ge;let vt=null;const Pt=new ge(0,0,0,0);return{setMask:function(ct){vt!==ct&&!N&&(i.colorMask(ct,ct,ct,ct),vt=ct)},setLocked:function(ct){N=ct},setClear:function(ct,et,It,Ft,fe){fe===!0&&(ct*=Ft,et*=Ft,It*=Ft),ft.set(ct,et,It,Ft),Pt.equals(ft)===!1&&(i.clearColor(ct,et,It,Ft),Pt.copy(ft))},reset:function(){N=!1,vt=null,Pt.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,vt=null,Pt=null,ct=null;return{setReversed:function(et){if(ft!==et){const It=t.get("EXT_clip_control");et?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),ft=et;const Ft=ct;ct=null,this.setClear(Ft)}},getReversed:function(){return ft},setTest:function(et){et?ot(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(et){vt!==et&&!N&&(i.depthMask(et),vt=et)},setFunc:function(et){if(ft&&(et=Ky[et]),Pt!==et){switch(et){case jl:i.depthFunc(i.NEVER);break;case Xl:i.depthFunc(i.ALWAYS);break;case ql:i.depthFunc(i.LESS);break;case Ha:i.depthFunc(i.LEQUAL);break;case Yl:i.depthFunc(i.EQUAL);break;case Kl:i.depthFunc(i.GEQUAL);break;case $l:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Pt=et}},setLocked:function(et){N=et},setClear:function(et){ct!==et&&(ft&&(et=1-et),i.clearDepth(et),ct=et)},reset:function(){N=!1,vt=null,Pt=null,ct=null,ft=!1}}}function a(){let N=!1,ft=null,vt=null,Pt=null,ct=null,et=null,It=null,Ft=null,fe=null;return{setTest:function(pe){N||(pe?ot(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(pe){ft!==pe&&!N&&(i.stencilMask(pe),ft=pe)},setFunc:function(pe,Jn,Nn){(vt!==pe||Pt!==Jn||ct!==Nn)&&(i.stencilFunc(pe,Jn,Nn),vt=pe,Pt=Jn,ct=Nn)},setOp:function(pe,Jn,Nn){(et!==pe||It!==Jn||Ft!==Nn)&&(i.stencilOp(pe,Jn,Nn),et=pe,It=Jn,Ft=Nn)},setLocked:function(pe){N=pe},setClear:function(pe){fe!==pe&&(i.clearStencil(pe),fe=pe)},reset:function(){N=!1,ft=null,vt=null,Pt=null,ct=null,et=null,It=null,Ft=null,fe=null}}}const s=new e,r=new n,o=new a,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,y=null,v=null,x=null,T=null,b=null,E=new St(0,0,0),C=0,S=!1,w=null,D=null,I=null,U=null,Y=null;const G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),V=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),V=Z>=2);let mt=null,Mt={};const Et=i.getParameter(i.SCISSOR_BOX),qt=i.getParameter(i.VIEWPORT),$t=new ge().fromArray(Et),de=new ge().fromArray(qt);function ie(N,ft,vt,Pt){const ct=new Uint8Array(4),et=i.createTexture();i.bindTexture(N,et),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<vt;It++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,Pt,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(ft+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return et}const Q={};Q[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),r.setFunc(Ha),tt(!1),nt(th),ot(i.CULL_FACE),lt(Pi);function ot(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function At(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function kt(N,ft){return h[N]!==ft?(i.bindFramebuffer(N,ft),h[N]=ft,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ft),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Tt(N,ft){let vt=d,Pt=!1;if(N){vt=f.get(ft),vt===void 0&&(vt=[],f.set(ft,vt));const ct=N.textures;if(vt.length!==ct.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let et=0,It=ct.length;et<It;et++)vt[et]=i.COLOR_ATTACHMENT0+et;vt.length=ct.length,Pt=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Pt=!0);Pt&&i.drawBuffers(vt)}function Jt(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const ve={[Qi]:i.FUNC_ADD,[cm]:i.FUNC_SUBTRACT,[um]:i.FUNC_REVERSE_SUBTRACT};ve[hm]=i.MIN,ve[dm]=i.MAX;const L={[fm]:i.ZERO,[pm]:i.ONE,[mm]:i.SRC_COLOR,[Vl]:i.SRC_ALPHA,[bm]:i.SRC_ALPHA_SATURATE,[xm]:i.DST_COLOR,[_m]:i.DST_ALPHA,[gm]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[ym]:i.ONE_MINUS_DST_COLOR,[vm]:i.ONE_MINUS_DST_ALPHA,[Mm]:i.CONSTANT_COLOR,[Sm]:i.ONE_MINUS_CONSTANT_COLOR,[wm]:i.CONSTANT_ALPHA,[Em]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(N,ft,vt,Pt,ct,et,It,Ft,fe,pe){if(N===Pi){_===!0&&(At(i.BLEND),_=!1);return}if(_===!1&&(ot(i.BLEND),_=!0),N!==lm){if(N!==p||pe!==S){if((m!==Qi||x!==Qi)&&(i.blendEquation(i.FUNC_ADD),m=Qi,x=Qi),pe)switch(N){case Fa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eh:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Fa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,v=null,T=null,b=null,E.set(0,0,0),C=0,p=N,S=pe}return}ct=ct||ft,et=et||vt,It=It||Pt,(ft!==m||ct!==x)&&(i.blendEquationSeparate(ve[ft],ve[ct]),m=ft,x=ct),(vt!==y||Pt!==v||et!==T||It!==b)&&(i.blendFuncSeparate(L[vt],L[Pt],L[et],L[It]),y=vt,v=Pt,T=et,b=It),(Ft.equals(E)===!1||fe!==C)&&(i.blendColor(Ft.r,Ft.g,Ft.b,fe),E.copy(Ft),C=fe),p=N,S=!1}function at(N,ft){N.side===Pe?At(i.CULL_FACE):ot(i.CULL_FACE);let vt=N.side===Ye;ft&&(vt=!vt),tt(vt),N.blending===Fa&&N.transparent===!1?lt(Pi):lt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const Pt=N.stencilWrite;o.setTest(Pt),Pt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ut(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(N){w!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),w=N)}function nt(N){N!==rm?(ot(i.CULL_FACE),N!==D&&(N===th?i.cullFace(i.BACK):N===om?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),D=N}function gt(N){N!==I&&(V&&i.lineWidth(N),I=N)}function ut(N,ft,vt){N?(ot(i.POLYGON_OFFSET_FILL),(U!==ft||Y!==vt)&&(i.polygonOffset(ft,vt),U=ft,Y=vt)):At(i.POLYGON_OFFSET_FILL)}function yt(N){N?ot(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function jt(N){N===void 0&&(N=i.TEXTURE0+G-1),mt!==N&&(i.activeTexture(N),mt=N)}function Vt(N,ft,vt){vt===void 0&&(mt===null?vt=i.TEXTURE0+G-1:vt=mt);let Pt=Mt[vt];Pt===void 0&&(Pt={type:void 0,texture:void 0},Mt[vt]=Pt),(Pt.type!==N||Pt.texture!==ft)&&(mt!==vt&&(i.activeTexture(vt),mt=vt),i.bindTexture(N,ft||Q[N]),Pt.type=N,Pt.texture=ft)}function k(){const N=Mt[mt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function K(){try{i.texSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function rt(){try{i.texSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function F(){try{i.texStorage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function j(){try{i.texStorage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texImage2D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.texImage3D(...arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ht(N){$t.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$t.copy(N))}function Lt(N){de.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),de.copy(N))}function Rt(N,ft){let vt=c.get(ft);vt===void 0&&(vt=new WeakMap,c.set(ft,vt));let Pt=vt.get(N);Pt===void 0&&(Pt=i.getUniformBlockIndex(ft,N.name),vt.set(N,Pt))}function _t(N,ft){const Pt=c.get(ft).get(N);l.get(ft)!==Pt&&(i.uniformBlockBinding(ft,Pt,N.__bindingPointIndex),l.set(ft,Pt))}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},mt=null,Mt={},h={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,y=null,v=null,x=null,T=null,b=null,E=new St(0,0,0),C=0,S=!1,w=null,D=null,I=null,U=null,Y=null,$t.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:ot,disable:At,bindFramebuffer:kt,drawBuffers:Tt,useProgram:Jt,setBlending:lt,setMaterial:at,setFlipSided:tt,setCullFace:nt,setLineWidth:gt,setPolygonOffset:ut,setScissorTest:yt,activeTexture:jt,bindTexture:Vt,unbindTexture:k,compressedTexImage2D:M,compressedTexImage3D:H,texImage2D:it,texImage3D:J,updateUBOMapping:Rt,uniformBlockBinding:_t,texStorage2D:F,texStorage3D:j,texSubImage2D:K,texSubImage3D:rt,compressedTexSubImage2D:$,compressedTexSubImage3D:Dt,scissor:ht,viewport:Lt,reset:Kt}}function Jy(i,t,e,n,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(k,M){return d?new OffscreenCanvas(k,M):Ws("canvas")}function _(k,M,H){let K=1;const rt=Vt(k);if((rt.width>H||rt.height>H)&&(K=H/Math.max(rt.width,rt.height)),K<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const $=Math.floor(K*rt.width),Dt=Math.floor(K*rt.height);h===void 0&&(h=g($,Dt));const F=M?g($,Dt):h;return F.width=$,F.height=Dt,F.getContext("2d").drawImage(k,0,0,$,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+$+"x"+Dt+")."),F}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),k;return k}function p(k){return k.generateMipmaps}function m(k){i.generateMipmap(k)}function y(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(k,M,H,K,rt=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let $=M;if(M===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8)),M===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),M===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8)),M===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),M===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),M===i.RGBA){const Dt=rt?ro:he.getTransfer(K);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=Dt===be?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(k,M){let H;return k?M===null||M===aa||M===zs?H=i.DEPTH24_STENCIL8:M===Wn?H=i.DEPTH32F_STENCIL8:M===Bs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===aa||M===zs?H=i.DEPTH_COMPONENT24:M===Wn?H=i.DEPTH_COMPONENT32F:M===Bs&&(H=i.DEPTH_COMPONENT16),H}function T(k,M){return p(k)===!0||k.isFramebufferTexture&&k.minFilter!==mn&&k.minFilter!==sn?Math.log2(Math.max(M.width,M.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?M.mipmaps.length:1}function b(k){const M=k.target;M.removeEventListener("dispose",b),C(M),M.isVideoTexture&&u.delete(M)}function E(k){const M=k.target;M.removeEventListener("dispose",E),w(M)}function C(k){const M=n.get(k);if(M.__webglInit===void 0)return;const H=k.source,K=f.get(H);if(K){const rt=K[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(k),Object.keys(K).length===0&&f.delete(H)}n.remove(k)}function S(k){const M=n.get(k);i.deleteTexture(M.__webglTexture);const H=k.source,K=f.get(H);delete K[M.__cacheKey],r.memory.textures--}function w(k){const M=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let rt=0;rt<M.__webglFramebuffer[K].length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[K][rt]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=k.textures;for(let K=0,rt=H.length;K<rt;K++){const $=n.get(H[K]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(H[K])}n.remove(k)}let D=0;function I(){D=0}function U(){const k=D;return k>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+a.maxTextures),D+=1,k}function Y(k){const M=[];return M.push(k.wrapS),M.push(k.wrapT),M.push(k.wrapR||0),M.push(k.magFilter),M.push(k.minFilter),M.push(k.anisotropy),M.push(k.internalFormat),M.push(k.format),M.push(k.type),M.push(k.generateMipmaps),M.push(k.premultiplyAlpha),M.push(k.flipY),M.push(k.unpackAlignment),M.push(k.colorSpace),M.join()}function G(k,M){const H=n.get(k);if(k.isVideoTexture&&yt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&H.__version!==k.version){const K=k.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(H,k,M);return}}else k.isExternalTexture&&(H.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+M)}function V(k,M){const H=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&H.__version!==k.version){Q(H,k,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+M)}function Z(k,M){const H=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&H.__version!==k.version){Q(H,k,M);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+M)}function W(k,M){const H=n.get(k);if(k.version>0&&H.__version!==k.version){ot(H,k,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+M)}const mt={[mi]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[tc]:i.MIRRORED_REPEAT},Mt={[mn]:i.NEAREST,[Um]:i.NEAREST_MIPMAP_NEAREST,[cr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[Ho]:i.LINEAR_MIPMAP_NEAREST,[Vn]:i.LINEAR_MIPMAP_LINEAR},Et={[Om]:i.NEVER,[Wm]:i.ALWAYS,[Bm]:i.LESS,[Tf]:i.LEQUAL,[zm]:i.EQUAL,[Vm]:i.GEQUAL,[Hm]:i.GREATER,[Gm]:i.NOTEQUAL};function qt(k,M){if(M.type===Wn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===sn||M.magFilter===Ho||M.magFilter===cr||M.magFilter===Vn||M.minFilter===sn||M.minFilter===Ho||M.minFilter===cr||M.minFilter===Vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,mt[M.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,mt[M.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,mt[M.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,Mt[M.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,Mt[M.minFilter]),M.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,Et[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==cr&&M.minFilter!==Vn||M.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function $t(k,M){let H=!1;k.__webglInit===void 0&&(k.__webglInit=!0,M.addEventListener("dispose",b));const K=M.source;let rt=f.get(K);rt===void 0&&(rt={},f.set(K,rt));const $=Y(M);if($!==k.__cacheKey){rt[$]===void 0&&(rt[$]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),rt[$].usedTimes++;const Dt=rt[k.__cacheKey];Dt!==void 0&&(rt[k.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(M)),k.__cacheKey=$,k.__webglTexture=rt[$].texture}return H}function de(k,M,H){return Math.floor(Math.floor(k/H)/M)}function ie(k,M,H,K){const $=k.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,H,K,M.data);else{$.sort((J,ht)=>J.start-ht.start);let Dt=0;for(let J=1;J<$.length;J++){const ht=$[Dt],Lt=$[J],Rt=ht.start+ht.count,_t=de(Lt.start,M.width,4),Kt=de(ht.start,M.width,4);Lt.start<=Rt+1&&_t===Kt&&de(Lt.start+Lt.count-1,M.width,4)===_t?ht.count=Math.max(ht.count,Lt.start+Lt.count-ht.start):(++Dt,$[Dt]=Lt)}$.length=Dt+1;const F=i.getParameter(i.UNPACK_ROW_LENGTH),j=i.getParameter(i.UNPACK_SKIP_PIXELS),it=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let J=0,ht=$.length;J<ht;J++){const Lt=$[J],Rt=Math.floor(Lt.start/4),_t=Math.ceil(Lt.count/4),Kt=Rt%M.width,N=Math.floor(Rt/M.width),ft=_t,vt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,N),e.texSubImage2D(i.TEXTURE_2D,0,Kt,N,ft,vt,H,K,M.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,F),i.pixelStorei(i.UNPACK_SKIP_PIXELS,j),i.pixelStorei(i.UNPACK_SKIP_ROWS,it)}}function Q(k,M,H){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);const rt=$t(k,M),$=M.source;e.bindTexture(K,k.__webglTexture,i.TEXTURE0+H);const Dt=n.get($);if($.version!==Dt.__version||rt===!0){e.activeTexture(i.TEXTURE0+H);const F=he.getPrimaries(he.workingColorSpace),j=M.colorSpace===ci?null:he.getPrimaries(M.colorSpace),it=M.colorSpace===ci||F===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let J=_(M.image,!1,a.maxTextureSize);J=jt(M,J);const ht=s.convert(M.format,M.colorSpace),Lt=s.convert(M.type);let Rt=v(M.internalFormat,ht,Lt,M.colorSpace,M.isVideoTexture);qt(K,M);let _t;const Kt=M.mipmaps,N=M.isVideoTexture!==!0,ft=Dt.__version===void 0||rt===!0,vt=$.dataReady,Pt=T(M,J);if(M.isDepthTexture)Rt=x(M.format===Gs,M.type),ft&&(N?e.texStorage2D(i.TEXTURE_2D,1,Rt,J.width,J.height):e.texImage2D(i.TEXTURE_2D,0,Rt,J.width,J.height,0,ht,Lt,null));else if(M.isDataTexture)if(Kt.length>0){N&&ft&&e.texStorage2D(i.TEXTURE_2D,Pt,Rt,Kt[0].width,Kt[0].height);for(let ct=0,et=Kt.length;ct<et;ct++)_t=Kt[ct],N?vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,_t.width,_t.height,ht,Lt,_t.data):e.texImage2D(i.TEXTURE_2D,ct,Rt,_t.width,_t.height,0,ht,Lt,_t.data);M.generateMipmaps=!1}else N?(ft&&e.texStorage2D(i.TEXTURE_2D,Pt,Rt,J.width,J.height),vt&&ie(M,J,ht,Lt)):e.texImage2D(i.TEXTURE_2D,0,Rt,J.width,J.height,0,ht,Lt,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){N&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Rt,Kt[0].width,Kt[0].height,J.depth);for(let ct=0,et=Kt.length;ct<et;ct++)if(_t=Kt[ct],M.format!==rn)if(ht!==null)if(N){if(vt)if(M.layerUpdates.size>0){const It=Wh(_t.width,_t.height,M.format,M.type);for(const Ft of M.layerUpdates){const fe=_t.data.subarray(Ft*It/_t.data.BYTES_PER_ELEMENT,(Ft+1)*It/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,Ft,_t.width,_t.height,1,ht,fe)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,_t.width,_t.height,J.depth,ht,_t.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,Rt,_t.width,_t.height,J.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else N?vt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,_t.width,_t.height,J.depth,ht,Lt,_t.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,Rt,_t.width,_t.height,J.depth,0,ht,Lt,_t.data)}else{N&&ft&&e.texStorage2D(i.TEXTURE_2D,Pt,Rt,Kt[0].width,Kt[0].height);for(let ct=0,et=Kt.length;ct<et;ct++)_t=Kt[ct],M.format!==rn?ht!==null?N?vt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,_t.width,_t.height,ht,_t.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,Rt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):N?vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,_t.width,_t.height,ht,Lt,_t.data):e.texImage2D(i.TEXTURE_2D,ct,Rt,_t.width,_t.height,0,ht,Lt,_t.data)}else if(M.isDataArrayTexture)if(N){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Rt,J.width,J.height,J.depth),vt)if(M.layerUpdates.size>0){const ct=Wh(J.width,J.height,M.format,M.type);for(const et of M.layerUpdates){const It=J.data.subarray(et*ct/J.data.BYTES_PER_ELEMENT,(et+1)*ct/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,J.width,J.height,1,ht,Lt,It)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,Lt,J.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Rt,J.width,J.height,J.depth,0,ht,Lt,J.data);else if(M.isData3DTexture)N?(ft&&e.texStorage3D(i.TEXTURE_3D,Pt,Rt,J.width,J.height,J.depth),vt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,Lt,J.data)):e.texImage3D(i.TEXTURE_3D,0,Rt,J.width,J.height,J.depth,0,ht,Lt,J.data);else if(M.isFramebufferTexture){if(ft)if(N)e.texStorage2D(i.TEXTURE_2D,Pt,Rt,J.width,J.height);else{let ct=J.width,et=J.height;for(let It=0;It<Pt;It++)e.texImage2D(i.TEXTURE_2D,It,Rt,ct,et,0,ht,Lt,null),ct>>=1,et>>=1}}else if(Kt.length>0){if(N&&ft){const ct=Vt(Kt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,Rt,ct.width,ct.height)}for(let ct=0,et=Kt.length;ct<et;ct++)_t=Kt[ct],N?vt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,ht,Lt,_t):e.texImage2D(i.TEXTURE_2D,ct,Rt,ht,Lt,_t);M.generateMipmaps=!1}else if(N){if(ft){const ct=Vt(J);e.texStorage2D(i.TEXTURE_2D,Pt,Rt,ct.width,ct.height)}vt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,Lt,J)}else e.texImage2D(i.TEXTURE_2D,0,Rt,ht,Lt,J);p(M)&&m(K),Dt.__version=$.version,M.onUpdate&&M.onUpdate(M)}k.__version=M.version}function ot(k,M,H){if(M.image.length!==6)return;const K=$t(k,M),rt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+H);const $=n.get(rt);if(rt.version!==$.__version||K===!0){e.activeTexture(i.TEXTURE0+H);const Dt=he.getPrimaries(he.workingColorSpace),F=M.colorSpace===ci?null:he.getPrimaries(M.colorSpace),j=M.colorSpace===ci||Dt===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);const it=M.isCompressedTexture||M.image[0].isCompressedTexture,J=M.image[0]&&M.image[0].isDataTexture,ht=[];for(let et=0;et<6;et++)!it&&!J?ht[et]=_(M.image[et],!0,a.maxCubemapSize):ht[et]=J?M.image[et].image:M.image[et],ht[et]=jt(M,ht[et]);const Lt=ht[0],Rt=s.convert(M.format,M.colorSpace),_t=s.convert(M.type),Kt=v(M.internalFormat,Rt,_t,M.colorSpace),N=M.isVideoTexture!==!0,ft=$.__version===void 0||K===!0,vt=rt.dataReady;let Pt=T(M,Lt);qt(i.TEXTURE_CUBE_MAP,M);let ct;if(it){N&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Kt,Lt.width,Lt.height);for(let et=0;et<6;et++){ct=ht[et].mipmaps;for(let It=0;It<ct.length;It++){const Ft=ct[It];M.format!==rn?Rt!==null?N?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,0,0,Ft.width,Ft.height,Rt,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,Kt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):N?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,0,0,Ft.width,Ft.height,Rt,_t,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It,Kt,Ft.width,Ft.height,0,Rt,_t,Ft.data)}}}else{if(ct=M.mipmaps,N&&ft){ct.length>0&&Pt++;const et=Vt(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Kt,et.width,et.height)}for(let et=0;et<6;et++)if(J){N?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ht[et].width,ht[et].height,Rt,_t,ht[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,ht[et].width,ht[et].height,0,Rt,_t,ht[et].data);for(let It=0;It<ct.length;It++){const fe=ct[It].image[et].image;N?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,0,0,fe.width,fe.height,Rt,_t,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,Kt,fe.width,fe.height,0,Rt,_t,fe.data)}}else{N?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Rt,_t,ht[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Kt,Rt,_t,ht[et]);for(let It=0;It<ct.length;It++){const Ft=ct[It];N?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,0,0,Rt,_t,Ft.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,It+1,Kt,Rt,_t,Ft.image[et])}}}p(M)&&m(i.TEXTURE_CUBE_MAP),$.__version=rt.version,M.onUpdate&&M.onUpdate(M)}k.__version=M.version}function At(k,M,H,K,rt,$){const Dt=s.convert(H.format,H.colorSpace),F=s.convert(H.type),j=v(H.internalFormat,Dt,F,H.colorSpace),it=n.get(M),J=n.get(H);if(J.__renderTarget=M,!it.__hasExternalTextures){const ht=Math.max(1,M.width>>$),Lt=Math.max(1,M.height>>$);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,$,j,ht,Lt,M.depth,0,Dt,F,null):e.texImage2D(rt,$,j,ht,Lt,0,Dt,F,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),ut(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,rt,J.__webglTexture,0,gt(M)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,rt,J.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(k,M,H){if(i.bindRenderbuffer(i.RENDERBUFFER,k),M.depthBuffer){const K=M.depthTexture,rt=K&&K.isDepthTexture?K.type:null,$=x(M.stencilBuffer,rt),Dt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=gt(M);ut(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F,$,M.width,M.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,F,$,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,$,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,k)}else{const K=M.textures;for(let rt=0;rt<K.length;rt++){const $=K[rt],Dt=s.convert($.format,$.colorSpace),F=s.convert($.type),j=v($.internalFormat,Dt,F,$.colorSpace),it=gt(M);H&&ut(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,j,M.width,M.height):ut(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,j,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,j,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Tt(k,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);const rt=K.__webglTexture,$=gt(M);if(M.depthTexture.format===Hs)ut(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(M.depthTexture.format===Gs)ut(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Jt(k){const M=n.get(k),H=k.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==k.depthTexture){const K=k.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){const rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",rt)};K.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=K}if(k.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");const K=k.texture.mipmaps;K&&K.length>0?Tt(M.__webglFramebuffer[0],k):Tt(M.__webglFramebuffer,k)}else if(H){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),kt(M.__webglDepthbuffer[K],k,!1);else{const rt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,$)}}else{const K=k.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),kt(M.__webglDepthbuffer,k,!1);else{const rt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ve(k,M,H){const K=n.get(k);M!==void 0&&At(K.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Jt(k)}function L(k){const M=k.texture,H=n.get(k),K=n.get(M);k.addEventListener("dispose",E);const rt=k.textures,$=k.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,r.memory.textures++),$){H.__webglFramebuffer=[];for(let F=0;F<6;F++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[F]=[];for(let j=0;j<M.mipmaps.length;j++)H.__webglFramebuffer[F][j]=i.createFramebuffer()}else H.__webglFramebuffer[F]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let F=0;F<M.mipmaps.length;F++)H.__webglFramebuffer[F]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let F=0,j=rt.length;F<j;F++){const it=n.get(rt[F]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),r.memory.textures++)}if(k.samples>0&&ut(k)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let F=0;F<rt.length;F++){const j=rt[F];H.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[F]);const it=s.convert(j.format,j.colorSpace),J=s.convert(j.type),ht=v(j.internalFormat,it,J,j.colorSpace,k.isXRRenderTarget===!0),Lt=gt(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ht,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,H.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),kt(H.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),qt(i.TEXTURE_CUBE_MAP,M);for(let F=0;F<6;F++)if(M.mipmaps&&M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)At(H.__webglFramebuffer[F][j],k,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,j);else At(H.__webglFramebuffer[F],k,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);p(M)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let F=0,j=rt.length;F<j;F++){const it=rt[F],J=n.get(it);let ht=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(ht=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),qt(ht,it),At(H.__webglFramebuffer,k,it,i.COLOR_ATTACHMENT0+F,ht,0),p(it)&&m(ht)}e.unbindTexture()}else{let F=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(F=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(F,K.__webglTexture),qt(F,M),M.mipmaps&&M.mipmaps.length>0)for(let j=0;j<M.mipmaps.length;j++)At(H.__webglFramebuffer[j],k,M,i.COLOR_ATTACHMENT0,F,j);else At(H.__webglFramebuffer,k,M,i.COLOR_ATTACHMENT0,F,0);p(M)&&m(F),e.unbindTexture()}k.depthBuffer&&Jt(k)}function lt(k){const M=k.textures;for(let H=0,K=M.length;H<K;H++){const rt=M[H];if(p(rt)){const $=y(k),Dt=n.get(rt).__webglTexture;e.bindTexture($,Dt),m($),e.unbindTexture()}}}const at=[],tt=[];function nt(k){if(k.samples>0){if(ut(k)===!1){const M=k.textures,H=k.width,K=k.height;let rt=i.COLOR_BUFFER_BIT;const $=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(k),F=M.length>1;if(F)for(let it=0;it<M.length;it++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const j=k.texture.mipmaps;j&&j.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let it=0;it<M.length;it++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[it]);const J=n.get(M[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,J,0)}i.blitFramebuffer(0,0,H,K,0,0,H,K,rt,i.NEAREST),l===!0&&(at.length=0,tt.length=0,at.push(i.COLOR_ATTACHMENT0+it),k.depthBuffer&&k.resolveDepthBuffer===!1&&(at.push($),tt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,tt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let it=0;it<M.length;it++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[it]);const J=n.get(M[it]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,J,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){const M=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function gt(k){return Math.min(a.maxSamples,k.samples)}function ut(k){const M=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function yt(k){const M=r.render.frame;u.get(k)!==M&&(u.set(k,M),k.update())}function jt(k,M){const H=k.colorSpace,K=k.format,rt=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||H!==Wa&&H!==ci&&(he.getTransfer(H)===be?(K!==rn||rt!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function Vt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=ve,this.setupRenderTarget=L,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ut}function Zy(i,t){function e(n,a=ci){let s;const r=he.getTransfer(a);if(n===qn)return i.UNSIGNED_BYTE;if(n===eu)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nu)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xf)return i.BYTE;if(n===yf)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===tu)return i.INT;if(n===aa)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===Sf)return i.ALPHA;if(n===wf)return i.RGB;if(n===rn)return i.RGBA;if(n===Hs)return i.DEPTH_COMPONENT;if(n===Gs)return i.DEPTH_STENCIL;if(n===To)return i.RED;if(n===iu)return i.RED_INTEGER;if(n===Ef)return i.RG;if(n===au)return i.RG_INTEGER;if(n===su)return i.RGBA_INTEGER;if(n===Jr||n===Zr||n===Qr||n===to)if(r===be)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Jr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===to)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Jr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===to)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===ac)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===ec)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sc||n===rc||n===oc)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===sc||n===rc)return r===be?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===oc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===cc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c||n===vc||n===xc||n===yc||n===bc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===lc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return r===be?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mc||n===Sc||n===wc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Mc)return r===be?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ec||n===Tc||n===Ac||n===Rc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Ec)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tb=`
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

}`;class eb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Bf(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new gi({vertexShader:Qy,fragmentShader:tb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new vn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nb extends ra{constructor(t,e){super();const n=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",p=new eb,m={},y=e.getContextAttributes();let v=null,x=null;const T=[],b=[],E=new st;let C=null;const S=new Qe;S.viewport=new ge;const w=new Qe;w.viewport=new ge;const D=[S,w],I=new M_;let U=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ot=T[Q];return ot===void 0&&(ot=new ll,T[Q]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(Q){let ot=T[Q];return ot===void 0&&(ot=new ll,T[Q]=ot),ot.getGripSpace()},this.getHand=function(Q){let ot=T[Q];return ot===void 0&&(ot=new ll,T[Q]=ot),ot.getHandSpace()};function G(Q){const ot=b.indexOf(Q.inputSource);if(ot===-1)return;const At=T[ot];At!==void 0&&(At.update(Q.inputSource,Q.frame,c||r),At.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){a.removeEventListener("select",G),a.removeEventListener("selectstart",G),a.removeEventListener("selectend",G),a.removeEventListener("squeeze",G),a.removeEventListener("squeezestart",G),a.removeEventListener("squeezeend",G),a.removeEventListener("end",V),a.removeEventListener("inputsourceschange",Z);for(let Q=0;Q<T.length;Q++){const ot=b[Q];ot!==null&&(b[Q]=null,T[Q].disconnect(ot))}U=null,Y=null,p.reset();for(const Q in m)delete m[Q];t.setRenderTarget(v),d=null,f=null,h=null,a=null,x=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(a,e)),h},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(Q){if(a=Q,a!==null){if(v=t.getRenderTarget(),a.addEventListener("select",G),a.addEventListener("selectstart",G),a.addEventListener("selectend",G),a.addEventListener("squeeze",G),a.addEventListener("squeezestart",G),a.addEventListener("squeezeend",G),a.addEventListener("end",V),a.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,kt=null,Tt=null;y.depth&&(Tt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?Gs:Hs,kt=y.stencil?zs:aa);const Jt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Jt),a.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Fi(f.textureWidth,f.textureHeight,{format:rn,type:qn,depthTexture:new Of(f.textureWidth,f.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(a,e,At),a.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Fi(d.framebufferWidth,d.framebufferHeight,{format:rn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),ie.setContext(a),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(Q){for(let ot=0;ot<Q.removed.length;ot++){const At=Q.removed[ot],kt=b.indexOf(At);kt>=0&&(b[kt]=null,T[kt].disconnect(At))}for(let ot=0;ot<Q.added.length;ot++){const At=Q.added[ot];let kt=b.indexOf(At);if(kt===-1){for(let Jt=0;Jt<T.length;Jt++)if(Jt>=b.length){b.push(At),kt=Jt;break}else if(b[Jt]===null){b[Jt]=At,kt=Jt;break}if(kt===-1)break}const Tt=T[kt];Tt&&Tt.connect(At)}}const W=new P,mt=new P;function Mt(Q,ot,At){W.setFromMatrixPosition(ot.matrixWorld),mt.setFromMatrixPosition(At.matrixWorld);const kt=W.distanceTo(mt),Tt=ot.projectionMatrix.elements,Jt=At.projectionMatrix.elements,ve=Tt[14]/(Tt[10]-1),L=Tt[14]/(Tt[10]+1),lt=(Tt[9]+1)/Tt[5],at=(Tt[9]-1)/Tt[5],tt=(Tt[8]-1)/Tt[0],nt=(Jt[8]+1)/Jt[0],gt=ve*tt,ut=ve*nt,yt=kt/(-tt+nt),jt=yt*-tt;if(ot.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(jt),Q.translateZ(yt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Tt[10]===-1)Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Vt=ve+yt,k=L+yt,M=gt-jt,H=ut+(kt-jt),K=lt*L/k*Vt,rt=at*L/k*Vt;Q.projectionMatrix.makePerspective(M,H,K,rt,Vt,k),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function Et(Q,ot){ot===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ot.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(a===null)return;let ot=Q.near,At=Q.far;p.texture!==null&&(p.depthNear>0&&(ot=p.depthNear),p.depthFar>0&&(At=p.depthFar)),I.near=w.near=S.near=ot,I.far=w.far=S.far=At,(U!==I.near||Y!==I.far)&&(a.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,Y=I.far),I.layers.mask=Q.layers.mask|6,S.layers.mask=I.layers.mask&3,w.layers.mask=I.layers.mask&5;const kt=Q.parent,Tt=I.cameras;Et(I,kt);for(let Jt=0;Jt<Tt.length;Jt++)Et(Tt[Jt],kt);Tt.length===2?Mt(I,S,w):I.projectionMatrix.copy(S.projectionMatrix),qt(Q,I,kt)};function qt(Q,ot,At){At===null?Q.matrix.copy(ot.matrixWorld):(Q.matrix.copy(At.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ot.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ot.projectionMatrix),Q.projectionMatrixInverse.copy(ot.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Vs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Q){return m[Q]};let $t=null;function de(Q,ot){if(u=ot.getViewerPose(c||r),g=ot,u!==null){const At=u.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let kt=!1;At.length!==I.cameras.length&&(I.cameras.length=0,kt=!0);for(let L=0;L<At.length;L++){const lt=At[L];let at=null;if(d!==null)at=d.getViewport(lt);else{const nt=h.getViewSubImage(f,lt);at=nt.viewport,L===0&&(t.setRenderTargetTextures(x,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(x))}let tt=D[L];tt===void 0&&(tt=new Qe,tt.layers.enable(L),tt.viewport=new ge,D[L]=tt),tt.matrix.fromArray(lt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(lt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(at.x,at.y,at.width,at.height),L===0&&(I.matrix.copy(tt.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),kt===!0&&I.cameras.push(tt)}const Tt=a.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const L=h.getDepthInformation(At[0]);L&&L.isValid&&L.texture&&p.init(L,a.renderState)}if(Tt&&Tt.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let L=0;L<At.length;L++){const lt=At[L].camera;if(lt){let at=m[lt];at||(at=new Bf,m[lt]=at);const tt=h.getCameraImage(lt);at.sourceTexture=tt}}}}for(let At=0;At<T.length;At++){const kt=b[At],Tt=T[At];kt!==null&&Tt!==void 0&&Tt.update(kt,ot,c||r)}$t&&$t(Q,ot),ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ot}),g=null}const ie=new t0;ie.setAnimationLoop(de),this.setAnimationLoop=function(Q){$t=Q},this.dispose=function(){}}}const Ki=new _n,ib=new ce;function ab(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Df(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function a(p,m,y,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,x)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,v):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ye&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ye&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),v=y.envMap,x=y.envMapRotation;v&&(p.envMap.value=v,Ki.copy(x),Ki.x*=-1,Ki.y*=-1,Ki.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ki.y*=-1,Ki.z*=-1),p.envMapRotation.value.setFromMatrix4(ib.makeRotationFromEuler(Ki)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=v*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ye&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function sb(i,t,e,n){let a={},s={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,v){const x=v.program;n.uniformBlockBinding(y,x)}function c(y,v){let x=a[y.id];x===void 0&&(g(y),x=u(y),a[y.id]=x,y.addEventListener("dispose",p));const T=v.program;n.updateUBOMapping(y,T);const b=t.render.frame;s[y.id]!==b&&(f(y),s[y.id]=b)}function u(y){const v=h();y.__bindingPointIndex=v;const x=i.createBuffer(),T=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function h(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const v=a[y.id],x=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let b=0,E=x.length;b<E;b++){const C=Array.isArray(x[b])?x[b]:[x[b]];for(let S=0,w=C.length;S<w;S++){const D=C[S];if(d(D,b,S,T)===!0){const I=D.__offset,U=Array.isArray(D.value)?D.value:[D.value];let Y=0;for(let G=0;G<U.length;G++){const V=U[G],Z=_(V);typeof V=="number"||typeof V=="boolean"?(D.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,I+Y,D.__data)):V.isMatrix3?(D.__data[0]=V.elements[0],D.__data[1]=V.elements[1],D.__data[2]=V.elements[2],D.__data[3]=0,D.__data[4]=V.elements[3],D.__data[5]=V.elements[4],D.__data[6]=V.elements[5],D.__data[7]=0,D.__data[8]=V.elements[6],D.__data[9]=V.elements[7],D.__data[10]=V.elements[8],D.__data[11]=0):(V.toArray(D.__data,Y),Y+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,v,x,T){const b=y.value,E=v+"_"+x;if(T[E]===void 0)return typeof b=="number"||typeof b=="boolean"?T[E]=b:T[E]=b.clone(),!0;{const C=T[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return T[E]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(y){const v=y.uniforms;let x=0;const T=16;for(let E=0,C=v.length;E<C;E++){const S=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,D=S.length;w<D;w++){const I=S[w],U=Array.isArray(I.value)?I.value:[I.value];for(let Y=0,G=U.length;Y<G;Y++){const V=U[Y],Z=_(V),W=x%T,mt=W%Z.boundary,Mt=W+mt;x+=mt,Mt!==0&&T-Mt<Z.storage&&(x+=T-Mt),I.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=x,x+=Z.storage}}}const b=x%T;return b>0&&(x+=T-b),y.__size=x,y.__cache={},this}function _(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){const v=y.target;v.removeEventListener("dispose",p);const x=r.indexOf(v.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(a[v.id]),delete a[v.id],delete s[v.id]}function m(){for(const y in a)i.deleteBuffer(a[y]);r=[],a={},s={}}return{bind:l,update:c,dispose:m}}class rb{constructor(t={}){const{canvas:e=og(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let T=!1;this._outputColorSpace=ze;let b=0,E=0,C=null,S=-1,w=null;const D=new ge,I=new ge;let U=null;const Y=new St(0);let G=0,V=e.width,Z=e.height,W=1,mt=null,Mt=null;const Et=new ge(0,0,V,Z),qt=new ge(0,0,V,Z);let $t=!1;const de=new fu;let ie=!1,Q=!1;const ot=new ce,At=new P,kt=new ge,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jt=!1;function ve(){return C===null?W:1}let L=n;function lt(R,O){return e.getContext(R,O)}try{const R={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qc}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Pt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),L===null){const O="webgl2";if(L=lt(O,R),L===null)throw lt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let at,tt,nt,gt,ut,yt,jt,Vt,k,M,H,K,rt,$,Dt,F,j,it,J,ht,Lt,Rt,_t,Kt;function N(){at=new g1(L),at.init(),Rt=new Zy(L,at),tt=new c1(L,at,t,Rt),nt=new $y(L,at),tt.reversedDepthBuffer&&f&&nt.buffers.depth.setReversed(!0),gt=new x1(L),ut=new Fy,yt=new Jy(L,at,nt,ut,tt,Rt,gt),jt=new h1(x),Vt=new m1(x),k=new E_(L),_t=new o1(L,k),M=new _1(L,k,gt,_t),H=new b1(L,M,k,gt),J=new y1(L,tt,yt),F=new u1(ut),K=new Ny(x,jt,Vt,at,tt,_t,F),rt=new ab(x,ut),$=new By,Dt=new jy(at),it=new r1(x,jt,Vt,nt,H,d,l),j=new Yy(x,H,tt),Kt=new sb(L,gt,tt,nt),ht=new l1(L,at,gt),Lt=new v1(L,at,gt),gt.programs=K.programs,x.capabilities=tt,x.extensions=at,x.properties=ut,x.renderLists=$,x.shadowMap=j,x.state=nt,x.info=gt}N();const ft=new nb(x,L);this.xr=ft,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=at.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=at.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(V,Z,!1))},this.getSize=function(R){return R.set(V,Z)},this.setSize=function(R,O,X=!0){if(ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=R,Z=O,e.width=Math.floor(R*W),e.height=Math.floor(O*W),X===!0&&(e.style.width=R+"px",e.style.height=O+"px"),this.setViewport(0,0,R,O)},this.getDrawingBufferSize=function(R){return R.set(V*W,Z*W).floor()},this.setDrawingBufferSize=function(R,O,X){V=R,Z=O,W=X,e.width=Math.floor(R*X),e.height=Math.floor(O*X),this.setViewport(0,0,R,O)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(Et)},this.setViewport=function(R,O,X,q){R.isVector4?Et.set(R.x,R.y,R.z,R.w):Et.set(R,O,X,q),nt.viewport(D.copy(Et).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(qt)},this.setScissor=function(R,O,X,q){R.isVector4?qt.set(R.x,R.y,R.z,R.w):qt.set(R,O,X,q),nt.scissor(I.copy(qt).multiplyScalar(W).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(R){nt.setScissorTest($t=R)},this.setOpaqueSort=function(R){mt=R},this.setTransparentSort=function(R){Mt=R},this.getClearColor=function(R){return R.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(R=!0,O=!0,X=!0){let q=0;if(R){let z=!1;if(C!==null){const pt=C.texture.format;z=pt===su||pt===au||pt===iu}if(z){const pt=C.texture.type,wt=pt===qn||pt===aa||pt===Bs||pt===zs||pt===eu||pt===nu,Ut=it.getClearColor(),Ct=it.getClearAlpha(),Wt=Ut.r,Yt=Ut.g,zt=Ut.b;wt?(g[0]=Wt,g[1]=Yt,g[2]=zt,g[3]=Ct,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Wt,_[1]=Yt,_[2]=zt,_[3]=Ct,L.clearBufferiv(L.COLOR,0,_))}else q|=L.COLOR_BUFFER_BIT}O&&(q|=L.DEPTH_BUFFER_BIT),X&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Pt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),it.dispose(),$.dispose(),Dt.dispose(),ut.dispose(),jt.dispose(),Vt.dispose(),H.dispose(),_t.dispose(),Kt.dispose(),K.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Nn),ft.removeEventListener("sessionend",Yu),Gi.stop()};function vt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Pt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=gt.autoReset,O=j.enabled,X=j.autoUpdate,q=j.needsUpdate,z=j.type;N(),gt.autoReset=R,j.enabled=O,j.autoUpdate=X,j.needsUpdate=q,j.type=z}function ct(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function et(R){const O=R.target;O.removeEventListener("dispose",et),It(O)}function It(R){Ft(R),ut.remove(R)}function Ft(R){const O=ut.get(R).programs;O!==void 0&&(O.forEach(function(X){K.releaseProgram(X)}),R.isShaderMaterial&&K.releaseShaderCache(R))}this.renderBufferDirect=function(R,O,X,q,z,pt){O===null&&(O=Tt);const wt=z.isMesh&&z.matrixWorld.determinant()<0,Ut=tm(R,O,X,q,z);nt.setMaterial(q,wt);let Ct=X.index,Wt=1;if(q.wireframe===!0){if(Ct=M.getWireframeAttribute(X),Ct===void 0)return;Wt=2}const Yt=X.drawRange,zt=X.attributes.position;let ae=Yt.start*Wt,xe=(Yt.start+Yt.count)*Wt;pt!==null&&(ae=Math.max(ae,pt.start*Wt),xe=Math.min(xe,(pt.start+pt.count)*Wt)),Ct!==null?(ae=Math.max(ae,0),xe=Math.min(xe,Ct.count)):zt!=null&&(ae=Math.max(ae,0),xe=Math.min(xe,zt.count));const ke=xe-ae;if(ke<0||ke===1/0)return;_t.setup(z,q,Ut,X,Ct);let Te,Ee=ht;if(Ct!==null&&(Te=k.get(Ct),Ee=Lt,Ee.setIndex(Te)),z.isMesh)q.wireframe===!0?(nt.setLineWidth(q.wireframeLinewidth*ve()),Ee.setMode(L.LINES)):Ee.setMode(L.TRIANGLES);else if(z.isLine){let Gt=q.linewidth;Gt===void 0&&(Gt=1),nt.setLineWidth(Gt*ve()),z.isLineSegments?Ee.setMode(L.LINES):z.isLineLoop?Ee.setMode(L.LINE_LOOP):Ee.setMode(L.LINE_STRIP)}else z.isPoints?Ee.setMode(L.POINTS):z.isSprite&&Ee.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))Ee.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Gt=z._multiDrawStarts,Ae=z._multiDrawCounts,ue=z._multiDrawCount,cn=Ct?k.get(Ct).bytesPerElement:1,ua=ut.get(q).currentProgram.getUniforms();for(let un=0;un<ue;un++)ua.setValue(L,"_gl_DrawID",un),Ee.render(Gt[un]/cn,Ae[un])}else if(z.isInstancedMesh)Ee.renderInstances(ae,ke,z.count);else if(X.isInstancedBufferGeometry){const Gt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,Gt);Ee.renderInstances(ae,ke,Ae)}else Ee.render(ae,ke)};function fe(R,O,X){R.transparent===!0&&R.side===Pe&&R.forceSinglePass===!1?(R.side=Ye,R.needsUpdate=!0,lr(R,O,X),R.side=Ui,R.needsUpdate=!0,lr(R,O,X),R.side=Pe):lr(R,O,X)}this.compile=function(R,O,X=null){X===null&&(X=R),m=Dt.get(X),m.init(O),v.push(m),X.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),R!==X&&R.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const q=new Set;return R.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const pt=z.material;if(pt)if(Array.isArray(pt))for(let wt=0;wt<pt.length;wt++){const Ut=pt[wt];fe(Ut,X,z),q.add(Ut)}else fe(pt,X,z),q.add(pt)}),m=v.pop(),q},this.compileAsync=function(R,O,X=null){const q=this.compile(R,O,X);return new Promise(z=>{function pt(){if(q.forEach(function(wt){ut.get(wt).currentProgram.isReady()&&q.delete(wt)}),q.size===0){z(R);return}setTimeout(pt,10)}at.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let pe=null;function Jn(R){pe&&pe(R)}function Nn(){Gi.stop()}function Yu(){Gi.start()}const Gi=new t0;Gi.setAnimationLoop(Jn),typeof self<"u"&&Gi.setContext(self),this.setAnimationLoop=function(R){pe=R,ft.setAnimationLoop(R),R===null?Gi.stop():Gi.start()},ft.addEventListener("sessionstart",Nn),ft.addEventListener("sessionend",Yu),this.render=function(R,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(O),O=ft.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,O,C),m=Dt.get(R,v.length),m.init(O),v.push(m),ot.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),de.setFromProjectionMatrix(ot,jn,O.reversedDepth),Q=this.localClippingEnabled,ie=F.init(this.clippingPlanes,Q),p=$.get(R,y.length),p.init(),y.push(p),ft.enabled===!0&&ft.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&Bo(pt,O,-1/0,x.sortObjects)}Bo(R,O,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(mt,Mt),Jt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Jt&&it.addToRenderList(p,R),this.info.render.frame++,ie===!0&&F.beginShadows();const X=m.state.shadowsArray;j.render(X,R,O),ie===!0&&F.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,z=p.transmissive;if(m.setupLights(),O.isArrayCamera){const pt=O.cameras;if(z.length>0)for(let wt=0,Ut=pt.length;wt<Ut;wt++){const Ct=pt[wt];$u(q,z,R,Ct)}Jt&&it.render(R);for(let wt=0,Ut=pt.length;wt<Ut;wt++){const Ct=pt[wt];Ku(p,R,Ct,Ct.viewport)}}else z.length>0&&$u(q,z,R,O),Jt&&it.render(R),Ku(p,R,O);C!==null&&E===0&&(yt.updateMultisampleRenderTarget(C),yt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(x,R,O),_t.resetDefaultState(),S=-1,w=null,v.pop(),v.length>0?(m=v[v.length-1],ie===!0&&F.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Bo(R,O,X,q){if(R.visible===!1)return;if(R.layers.test(O.layers)){if(R.isGroup)X=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(O);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||de.intersectsSprite(R)){q&&kt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ot);const wt=H.update(R),Ut=R.material;Ut.visible&&p.push(R,wt,Ut,X,kt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||de.intersectsObject(R))){const wt=H.update(R),Ut=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),kt.copy(R.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),kt.copy(wt.boundingSphere.center)),kt.applyMatrix4(R.matrixWorld).applyMatrix4(ot)),Array.isArray(Ut)){const Ct=wt.groups;for(let Wt=0,Yt=Ct.length;Wt<Yt;Wt++){const zt=Ct[Wt],ae=Ut[zt.materialIndex];ae&&ae.visible&&p.push(R,wt,ae,X,kt.z,zt)}}else Ut.visible&&p.push(R,wt,Ut,X,kt.z,null)}}const pt=R.children;for(let wt=0,Ut=pt.length;wt<Ut;wt++)Bo(pt[wt],O,X,q)}function Ku(R,O,X,q){const z=R.opaque,pt=R.transmissive,wt=R.transparent;m.setupLightsView(X),ie===!0&&F.setGlobalState(x.clippingPlanes,X),q&&nt.viewport(D.copy(q)),z.length>0&&or(z,O,X),pt.length>0&&or(pt,O,X),wt.length>0&&or(wt,O,X),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function $u(R,O,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new Fi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?ns:qn,minFilter:Vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));const pt=m.state.transmissionRenderTarget[q.id],wt=q.viewport||D;pt.setSize(wt.z*x.transmissionResolutionScale,wt.w*x.transmissionResolutionScale);const Ut=x.getRenderTarget(),Ct=x.getActiveCubeFace(),Wt=x.getActiveMipmapLevel();x.setRenderTarget(pt),x.getClearColor(Y),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),Jt&&it.render(X);const Yt=x.toneMapping;x.toneMapping=Ci;const zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),ie===!0&&F.setGlobalState(x.clippingPlanes,q),or(R,X,q),yt.updateMultisampleRenderTarget(pt),yt.updateRenderTargetMipmap(pt),at.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let xe=0,ke=O.length;xe<ke;xe++){const Te=O[xe],Ee=Te.object,Gt=Te.geometry,Ae=Te.material,ue=Te.group;if(Ae.side===Pe&&Ee.layers.test(q.layers)){const cn=Ae.side;Ae.side=Ye,Ae.needsUpdate=!0,Ju(Ee,X,q,Gt,Ae,ue),Ae.side=cn,Ae.needsUpdate=!0,ae=!0}}ae===!0&&(yt.updateMultisampleRenderTarget(pt),yt.updateRenderTargetMipmap(pt))}x.setRenderTarget(Ut,Ct,Wt),x.setClearColor(Y,G),zt!==void 0&&(q.viewport=zt),x.toneMapping=Yt}function or(R,O,X){const q=O.isScene===!0?O.overrideMaterial:null;for(let z=0,pt=R.length;z<pt;z++){const wt=R[z],Ut=wt.object,Ct=wt.geometry,Wt=wt.group;let Yt=wt.material;Yt.allowOverride===!0&&q!==null&&(Yt=q),Ut.layers.test(X.layers)&&Ju(Ut,O,X,Ct,Yt,Wt)}}function Ju(R,O,X,q,z,pt){R.onBeforeRender(x,O,X,q,z,pt),R.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),z.onBeforeRender(x,O,X,q,R,pt),z.transparent===!0&&z.side===Pe&&z.forceSinglePass===!1?(z.side=Ye,z.needsUpdate=!0,x.renderBufferDirect(X,O,q,z,R,pt),z.side=Ui,z.needsUpdate=!0,x.renderBufferDirect(X,O,q,z,R,pt),z.side=Pe):x.renderBufferDirect(X,O,q,z,R,pt),R.onAfterRender(x,O,X,q,z,pt)}function lr(R,O,X){O.isScene!==!0&&(O=Tt);const q=ut.get(R),z=m.state.lights,pt=m.state.shadowsArray,wt=z.state.version,Ut=K.getParameters(R,z.state,pt,O,X),Ct=K.getProgramCacheKey(Ut);let Wt=q.programs;q.environment=R.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(R.isMeshStandardMaterial?Vt:jt).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?O.environmentRotation:R.envMapRotation,Wt===void 0&&(R.addEventListener("dispose",et),Wt=new Map,q.programs=Wt);let Yt=Wt.get(Ct);if(Yt!==void 0){if(q.currentProgram===Yt&&q.lightsStateVersion===wt)return Qu(R,Ut),Yt}else Ut.uniforms=K.getUniforms(R),R.onBeforeCompile(Ut,x),Yt=K.acquireProgram(Ut,Ct),Wt.set(Ct,Yt),q.uniforms=Ut.uniforms;const zt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(zt.clippingPlanes=F.uniform),Qu(R,Ut),q.needsLights=nm(R),q.lightsStateVersion=wt,q.needsLights&&(zt.ambientLightColor.value=z.state.ambient,zt.lightProbe.value=z.state.probe,zt.directionalLights.value=z.state.directional,zt.directionalLightShadows.value=z.state.directionalShadow,zt.spotLights.value=z.state.spot,zt.spotLightShadows.value=z.state.spotShadow,zt.rectAreaLights.value=z.state.rectArea,zt.ltc_1.value=z.state.rectAreaLTC1,zt.ltc_2.value=z.state.rectAreaLTC2,zt.pointLights.value=z.state.point,zt.pointLightShadows.value=z.state.pointShadow,zt.hemisphereLights.value=z.state.hemi,zt.directionalShadowMap.value=z.state.directionalShadowMap,zt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,zt.spotShadowMap.value=z.state.spotShadowMap,zt.spotLightMatrix.value=z.state.spotLightMatrix,zt.spotLightMap.value=z.state.spotLightMap,zt.pointShadowMap.value=z.state.pointShadowMap,zt.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Yt,q.uniformsList=null,Yt}function Zu(R){if(R.uniformsList===null){const O=R.currentProgram.getUniforms();R.uniformsList=eo.seqWithValue(O.seq,R.uniforms)}return R.uniformsList}function Qu(R,O){const X=ut.get(R);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function tm(R,O,X,q,z){O.isScene!==!0&&(O=Tt),yt.resetTextureUnits();const pt=O.fog,wt=q.isMeshStandardMaterial?O.environment:null,Ut=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Wa,Ct=(q.isMeshStandardMaterial?Vt:jt).get(q.envMap||wt),Wt=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),zt=!!X.morphAttributes.position,ae=!!X.morphAttributes.normal,xe=!!X.morphAttributes.color;let ke=Ci;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ke=x.toneMapping);const Te=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ee=Te!==void 0?Te.length:0,Gt=ut.get(q),Ae=m.state.lights;if(ie===!0&&(Q===!0||R!==w)){const $e=R===w&&q.id===S;F.setState(q,R,$e)}let ue=!1;q.version===Gt.__version?(Gt.needsLights&&Gt.lightsStateVersion!==Ae.state.version||Gt.outputColorSpace!==Ut||z.isBatchedMesh&&Gt.batching===!1||!z.isBatchedMesh&&Gt.batching===!0||z.isBatchedMesh&&Gt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Gt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Gt.instancing===!1||!z.isInstancedMesh&&Gt.instancing===!0||z.isSkinnedMesh&&Gt.skinning===!1||!z.isSkinnedMesh&&Gt.skinning===!0||z.isInstancedMesh&&Gt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Gt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Gt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Gt.instancingMorph===!1&&z.morphTexture!==null||Gt.envMap!==Ct||q.fog===!0&&Gt.fog!==pt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==F.numPlanes||Gt.numIntersection!==F.numIntersection)||Gt.vertexAlphas!==Wt||Gt.vertexTangents!==Yt||Gt.morphTargets!==zt||Gt.morphNormals!==ae||Gt.morphColors!==xe||Gt.toneMapping!==ke||Gt.morphTargetsCount!==Ee)&&(ue=!0):(ue=!0,Gt.__version=q.version);let cn=Gt.currentProgram;ue===!0&&(cn=lr(q,O,z));let ua=!1,un=!1,rs=!1;const Re=cn.getUniforms(),xn=Gt.uniforms;if(nt.useProgram(cn.program)&&(ua=!0,un=!0,rs=!0),q.id!==S&&(S=q.id,un=!0),ua||w!==R){nt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Re.setValue(L,"projectionMatrix",R.projectionMatrix),Re.setValue(L,"viewMatrix",R.matrixWorldInverse);const en=Re.map.cameraPosition;en!==void 0&&en.setValue(L,At.setFromMatrixPosition(R.matrixWorld)),tt.logarithmicDepthBuffer&&Re.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Re.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,un=!0,rs=!0)}if(z.isSkinnedMesh){Re.setOptional(L,z,"bindMatrix"),Re.setOptional(L,z,"bindMatrixInverse");const $e=z.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Re.setValue(L,"boneTexture",$e.boneTexture,yt))}z.isBatchedMesh&&(Re.setOptional(L,z,"batchingTexture"),Re.setValue(L,"batchingTexture",z._matricesTexture,yt),Re.setOptional(L,z,"batchingIdTexture"),Re.setValue(L,"batchingIdTexture",z._indirectTexture,yt),Re.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Re.setValue(L,"batchingColorTexture",z._colorsTexture,yt));const yn=X.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&J.update(z,X,cn),(un||Gt.receiveShadow!==z.receiveShadow)&&(Gt.receiveShadow=z.receiveShadow,Re.setValue(L,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(xn.envMap.value=Ct,xn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(xn.envMapIntensity.value=O.environmentIntensity),un&&(Re.setValue(L,"toneMappingExposure",x.toneMappingExposure),Gt.needsLights&&em(xn,rs),pt&&q.fog===!0&&rt.refreshFogUniforms(xn,pt),rt.refreshMaterialUniforms(xn,q,W,Z,m.state.transmissionRenderTarget[R.id]),eo.upload(L,Zu(Gt),xn,yt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(eo.upload(L,Zu(Gt),xn,yt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Re.setValue(L,"center",z.center),Re.setValue(L,"modelViewMatrix",z.modelViewMatrix),Re.setValue(L,"normalMatrix",z.normalMatrix),Re.setValue(L,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const $e=q.uniformsGroups;for(let en=0,zo=$e.length;en<zo;en++){const Vi=$e[en];Kt.update(Vi,cn),Kt.bind(Vi,cn)}}return cn}function em(R,O){R.ambientLightColor.needsUpdate=O,R.lightProbe.needsUpdate=O,R.directionalLights.needsUpdate=O,R.directionalLightShadows.needsUpdate=O,R.pointLights.needsUpdate=O,R.pointLightShadows.needsUpdate=O,R.spotLights.needsUpdate=O,R.spotLightShadows.needsUpdate=O,R.rectAreaLights.needsUpdate=O,R.hemisphereLights.needsUpdate=O}function nm(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,O,X){const q=ut.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ut.get(R.texture).__webglTexture=O,ut.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,O){const X=ut.get(R);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0};const im=L.createFramebuffer();this.setRenderTarget=function(R,O=0,X=0){C=R,b=O,E=X;let q=!0,z=null,pt=!1,wt=!1;if(R){const Ct=ut.get(R);if(Ct.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Ct.__webglFramebuffer===void 0)yt.setupRenderTarget(R);else if(Ct.__hasExternalTextures)yt.rebindTextures(R,ut.get(R.texture).__webglTexture,ut.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const zt=R.depthTexture;if(Ct.__boundDepthTexture!==zt){if(zt!==null&&ut.has(zt)&&(R.width!==zt.image.width||R.height!==zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(R)}}const Wt=R.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(wt=!0);const Yt=ut.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?z=Yt[O][X]:z=Yt[O],pt=!0):R.samples>0&&yt.useMultisampledRTT(R)===!1?z=ut.get(R).__webglMultisampledFramebuffer:Array.isArray(Yt)?z=Yt[X]:z=Yt,D.copy(R.viewport),I.copy(R.scissor),U=R.scissorTest}else D.copy(Et).multiplyScalar(W).floor(),I.copy(qt).multiplyScalar(W).floor(),U=$t;if(X!==0&&(z=im),nt.bindFramebuffer(L.FRAMEBUFFER,z)&&q&&nt.drawBuffers(R,z),nt.viewport(D),nt.scissor(I),nt.setScissorTest(U),pt){const Ct=ut.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ct.__webglTexture,X)}else if(wt){const Ct=O;for(let Wt=0;Wt<R.textures.length;Wt++){const Yt=ut.get(R.textures[Wt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Wt,Yt.__webglTexture,X,Ct)}}else if(R!==null&&X!==0){const Ct=ut.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ct.__webglTexture,X)}S=-1},this.readRenderTargetPixels=function(R,O,X,q,z,pt,wt,Ut=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct){nt.bindFramebuffer(L.FRAMEBUFFER,Ct);try{const Wt=R.textures[Ut],Yt=Wt.format,zt=Wt.type;if(!tt.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=R.width-q&&X>=0&&X<=R.height-z&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ut),L.readPixels(O,X,q,z,Rt.convert(Yt),Rt.convert(zt),pt))}finally{const Wt=C!==null?ut.get(C).__webglFramebuffer:null;nt.bindFramebuffer(L.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(R,O,X,q,z,pt,wt,Ut=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=ut.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&wt!==void 0&&(Ct=Ct[wt]),Ct)if(O>=0&&O<=R.width-q&&X>=0&&X<=R.height-z){nt.bindFramebuffer(L.FRAMEBUFFER,Ct);const Wt=R.textures[Ut],Yt=Wt.format,zt=Wt.type;if(!tt.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.bufferData(L.PIXEL_PACK_BUFFER,pt.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ut),L.readPixels(O,X,q,z,Rt.convert(Yt),Rt.convert(zt),0);const xe=C!==null?ut.get(C).__webglFramebuffer:null;nt.bindFramebuffer(L.FRAMEBUFFER,xe);const ke=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await lg(L,ke,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pt),L.deleteBuffer(ae),L.deleteSync(ke),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,O=null,X=0){const q=Math.pow(2,-X),z=Math.floor(R.image.width*q),pt=Math.floor(R.image.height*q),wt=O!==null?O.x:0,Ut=O!==null?O.y:0;yt.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,wt,Ut,z,pt),nt.unbindTexture()};const am=L.createFramebuffer(),sm=L.createFramebuffer();this.copyTextureToTexture=function(R,O,X=null,q=null,z=0,pt=null){pt===null&&(z!==0?(js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pt=z,z=0):pt=0);let wt,Ut,Ct,Wt,Yt,zt,ae,xe,ke;const Te=R.isCompressedTexture?R.mipmaps[pt]:R.image;if(X!==null)wt=X.max.x-X.min.x,Ut=X.max.y-X.min.y,Ct=X.isBox3?X.max.z-X.min.z:1,Wt=X.min.x,Yt=X.min.y,zt=X.isBox3?X.min.z:0;else{const yn=Math.pow(2,-z);wt=Math.floor(Te.width*yn),Ut=Math.floor(Te.height*yn),R.isDataArrayTexture?Ct=Te.depth:R.isData3DTexture?Ct=Math.floor(Te.depth*yn):Ct=1,Wt=0,Yt=0,zt=0}q!==null?(ae=q.x,xe=q.y,ke=q.z):(ae=0,xe=0,ke=0);const Ee=Rt.convert(O.format),Gt=Rt.convert(O.type);let Ae;O.isData3DTexture?(yt.setTexture3D(O,0),Ae=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(yt.setTexture2DArray(O,0),Ae=L.TEXTURE_2D_ARRAY):(yt.setTexture2D(O,0),Ae=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const ue=L.getParameter(L.UNPACK_ROW_LENGTH),cn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),ua=L.getParameter(L.UNPACK_SKIP_PIXELS),un=L.getParameter(L.UNPACK_SKIP_ROWS),rs=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Te.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Te.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Wt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Yt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,zt);const Re=R.isDataArrayTexture||R.isData3DTexture,xn=O.isDataArrayTexture||O.isData3DTexture;if(R.isDepthTexture){const yn=ut.get(R),$e=ut.get(O),en=ut.get(yn.__renderTarget),zo=ut.get($e.__renderTarget);nt.bindFramebuffer(L.READ_FRAMEBUFFER,en.__webglFramebuffer),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,zo.__webglFramebuffer);for(let Vi=0;Vi<Ct;Vi++)Re&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.get(R).__webglTexture,z,zt+Vi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ut.get(O).__webglTexture,pt,ke+Vi)),L.blitFramebuffer(Wt,Yt,wt,Ut,ae,xe,wt,Ut,L.DEPTH_BUFFER_BIT,L.NEAREST);nt.bindFramebuffer(L.READ_FRAMEBUFFER,null),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||R.isRenderTargetTexture||ut.has(R)){const yn=ut.get(R),$e=ut.get(O);nt.bindFramebuffer(L.READ_FRAMEBUFFER,am),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,sm);for(let en=0;en<Ct;en++)Re?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,yn.__webglTexture,z,zt+en):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,yn.__webglTexture,z),xn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,$e.__webglTexture,pt,ke+en):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,$e.__webglTexture,pt),z!==0?L.blitFramebuffer(Wt,Yt,wt,Ut,ae,xe,wt,Ut,L.COLOR_BUFFER_BIT,L.NEAREST):xn?L.copyTexSubImage3D(Ae,pt,ae,xe,ke+en,Wt,Yt,wt,Ut):L.copyTexSubImage2D(Ae,pt,ae,xe,Wt,Yt,wt,Ut);nt.bindFramebuffer(L.READ_FRAMEBUFFER,null),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else xn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Ae,pt,ae,xe,ke,wt,Ut,Ct,Ee,Gt,Te.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,pt,ae,xe,ke,wt,Ut,Ct,Ee,Te.data):L.texSubImage3D(Ae,pt,ae,xe,ke,wt,Ut,Ct,Ee,Gt,Te):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,pt,ae,xe,wt,Ut,Ee,Gt,Te.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,pt,ae,xe,Te.width,Te.height,Ee,Te.data):L.texSubImage2D(L.TEXTURE_2D,pt,ae,xe,wt,Ut,Ee,Gt,Te);L.pixelStorei(L.UNPACK_ROW_LENGTH,ue),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,cn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ua),L.pixelStorei(L.UNPACK_SKIP_ROWS,un),L.pixelStorei(L.UNPACK_SKIP_IMAGES,rs),pt===0&&O.generateMipmaps&&L.generateMipmap(Ae),nt.unbindTexture()},this.initRenderTarget=function(R){ut.get(R).__webglFramebuffer===void 0&&yt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?yt.setTextureCube(R,0):R.isData3DTexture?yt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?yt.setTexture2DArray(R,0):yt.setTexture2D(R,0),nt.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,nt.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}}var Us=function(){var i=0,t=document.createElement("div");t.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",t.addEventListener("click",function(u){u.preventDefault(),n(++i%t.children.length)},!1);function e(u){return t.appendChild(u.dom),u}function n(u){for(var h=0;h<t.children.length;h++)t.children[h].style.display=h===u?"block":"none";i=u}var a=(performance||Date).now(),s=a,r=0,o=e(new Us.Panel("FPS","#0ff","#002")),l=e(new Us.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var c=e(new Us.Panel("MB","#f08","#201"));return n(0),{REVISION:16,dom:t,addPanel:e,showPanel:n,begin:function(){a=(performance||Date).now()},end:function(){r++;var u=(performance||Date).now();if(l.update(u-a,200),u>=s+1e3&&(o.update(r*1e3/(u-s),100),s=u,r=0,c)){var h=performance.memory;c.update(h.usedJSHeapSize/1048576,h.jsHeapSizeLimit/1048576)}return u},update:function(){a=this.end()},domElement:t,setMode:n}};Us.Panel=function(i,t,e){var n=1/0,a=0,s=Math.round,r=s(window.devicePixelRatio||1),o=80*r,l=48*r,c=3*r,u=2*r,h=3*r,f=15*r,d=74*r,g=30*r,_=document.createElement("canvas");_.width=o,_.height=l,_.style.cssText="width:80px;height:48px";var p=_.getContext("2d");return p.font="bold "+9*r+"px Helvetica,Arial,sans-serif",p.textBaseline="top",p.fillStyle=e,p.fillRect(0,0,o,l),p.fillStyle=t,p.fillText(i,c,u),p.fillRect(h,f,d,g),p.fillStyle=e,p.globalAlpha=.9,p.fillRect(h,f,d,g),{dom:_,update:function(m,y){n=Math.min(n,m),a=Math.max(a,m),p.fillStyle=e,p.globalAlpha=1,p.fillRect(0,0,o,f),p.fillStyle=t,p.fillText(s(m)+" "+i+" ("+s(n)+"-"+s(a)+")",c,u),p.drawImage(_,h+r,f,d-r,g,h,f,d-r,g),p.fillRect(h+d-r,f,r,g),p.fillStyle=e,p.globalAlpha=.9,p.fillRect(h+d-r,f,r,s((1-m/y)*g))}}};function le(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function tn(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Ke(i){const t=new Ff(i);return t.wrapS=mi,t.wrapT=mi,t.colorSpace=ze,t.anisotropy=8,t}function s0(i,t,e,n,a,s){const r=1+a()*4,o=1+Math.floor(a()*3),l=a()*2,c=a()*Math.PI*2;for(const u of[-e,0,e]){i.beginPath();for(let h=0;h<=n;h+=4){let f=t+u+Math.sin(h/n*Math.PI*2*o+c)*r+Math.sin(h/n*Math.PI*2*(o+3)+c*2)*l;for(const d of s){const g=f-d.x,_=h-d.y,p=Math.exp(-(_*_)/(2*d.ry*d.ry)-g*g/(2*d.rx*d.rx*4));f+=Math.sign(g||1)*d.rx*1.6*p}h===0?i.moveTo(f,h):i.lineTo(f,h)}i.stroke()}}function r0(i,t){for(let e=1;e<=5;e++)i.strokeStyle=`rgba(55,55,55,${.5-e*.07})`,i.lineWidth=1.4,i.beginPath(),i.ellipse(t.x,t.y,t.rx*e*.28,t.ry*e*.22,0,0,Math.PI*2),i.stroke();i.fillStyle="rgba(45,45,45,0.55)",i.beginPath(),i.ellipse(t.x,t.y,t.rx*.22,t.ry*.16,0,0,Math.PI*2),i.fill()}function ob(){const[e,n]=tn(256,512),a=le(11);n.fillStyle="#f2f2f2",n.fillRect(0,0,256,512);for(let r=0;r<9;r++){const o=a()*256,l=8+a()*30,c=a()<.6,u=.05+a()*.1;for(const h of[-256,0,256]){const f=n.createLinearGradient(o+h-l,0,o+h+l,0),d=c?`rgba(60,60,60,${u})`:`rgba(255,255,255,${u*1.5})`;f.addColorStop(0,"rgba(128,128,128,0)"),f.addColorStop(.5,d),f.addColorStop(1,"rgba(128,128,128,0)"),n.fillStyle=f,n.fillRect(o+h-l,0,2*l,512)}}const s=[];for(let r=0;r<2;r++)s.push({x:40+a()*176,y:60+a()*392,rx:6+a()*6,ry:14+a()*10});for(let r=0;r<95;r++){const o=55+Math.floor(a()*70);n.strokeStyle=`rgba(${o},${o},${o},${.14+a()*.3})`,n.lineWidth=.6+a()*2.4,s0(n,a()*256,256,512,a,s)}for(const r of s)r0(n,r);for(let r=0;r<3500;r++){const o=a()<.35?255:70;n.fillStyle=`rgba(${o},${o},${o},${o>128?.08:.12})`,n.fillRect(a()*256,a()*512,.7+a()*1.3,2+a()*7)}return Ke(e)}const ho={width:.2,count:12},lb={u:ho.width*ho.count,v:3.2},md=["lurus","spiral","mengunci","lurus","mengunci","spiral","lurus","spiral","mengunci","lurus","spiral","mengunci"];function o0(i,t,e,n,a,s,r,o,l=22){for(let c=0;c<l;c++)i.strokeStyle=r(.25+s()*.45),i.lineWidth=.6+s()*2,s0(i,t+s()*e,n,a,s,o)}function cb(i,t,e,n,a,s,r){const o=[],l=s()<.4?2:1;for(let u=0;u<l;u++){const h=e*(.28+s()*.14),f=3+s()*3,d=a*((u+.25+s()*.5)/l),g=h*f;o.push({x:t+e*(.35+s()*.3),y:oe.clamp(d,g+10,a-g-10),R:h,stretch:f,turns:5+Math.floor(s()*3),dir:s()<.5?1:-1})}const c=o.map(u=>({x:u.x,y:u.y,rx:u.R*.9,ry:u.R*u.stretch*.9}));o0(i,t,e,n,a,s,r,c,18);for(const u of o){for(const[h,f,d]of[[.5,1.3,0],[.25,.8,Math.PI]]){i.strokeStyle=r(h),i.lineWidth=f,i.beginPath();const g=u.turns*Math.PI*2;for(let _=0;_<=g;_+=.12){const p=u.R*_/g,m=1+.1*Math.sin(3*_+d),y=u.x+p*Math.cos(u.dir*_+d)*m,v=u.y+p*Math.sin(u.dir*_+d)*u.stretch;_===0?i.moveTo(y,v):i.lineTo(y,v)}i.stroke()}i.fillStyle=r(.55),i.beginPath(),i.ellipse(u.x,u.y,u.R*.12,u.R*.12*u.stretch,0,0,Math.PI*2),i.fill()}}function ub(i,t,e,n,a,s,r){const o=3+Math.floor(a()*2),l=e/o,c=n/(3+Math.floor(a()*3)),u=h=>1-4*Math.abs((h%1+1)%1-.5);for(let h=0;h<o;h++){const f=t+h*l;i.save(),i.beginPath(),i.rect(f,0,l,n),i.clip(),i.fillStyle=h%2?r(.14):"rgba(255,225,190,0.07)",i.fillRect(f,0,l,n);const d=h%2?.5:0,g=l*(.5+a()*.4);for(let _=0;_<9;_++){const p=f+a()*l;i.strokeStyle=s(.25+a()*.4),i.lineWidth=.6+a()*1.6;for(const m of[-l,0,l]){i.beginPath();for(let y=0;y<=n;y+=4){const v=p+m+g*u(y/c+d)+Math.sin(y*.05+_)*.6;y===0?i.moveTo(v,y):i.lineTo(v,y)}i.stroke()}}i.restore()}}function hb(){const t=64*ho.count,e=1024,[n,a]=tn(t,e),s=le(31),r=[149,105,69],o=[93,60,36],l="rgb(39,25,16)";for(let c=0;c<ho.count;c++){const u=c*64,h=.75+s()*.45,f=(m,y=1)=>m.map(v=>Math.min(255,Math.round(v*h*y))).join(","),d=m=>`rgba(${f(o,.8)},${m})`,g=m=>`rgba(${f(o,.6)},${m})`;a.save(),a.beginPath(),a.rect(u,0,64,e),a.clip(),a.fillStyle=`rgb(${f(r)})`,a.fillRect(u,0,64,e);for(let m=0;m<4;m++){const y=u+s()*64,v=4+s()*12,x=a.createLinearGradient(y-v,0,y+v,0);x.addColorStop(0,`rgba(${f(o)},0)`),x.addColorStop(.5,`rgba(${f(o)},${.2+s()*.25})`),x.addColorStop(1,`rgba(${f(o)},0)`),a.fillStyle=x,a.fillRect(y-v,0,2*v,e)}const _=md[c%md.length];if(_==="spiral")cb(a,u,64,t,e,s,d);else if(_==="mengunci")ub(a,u,64,e,s,d,g);else{const m=s()<.5?[{x:u+64*(.3+s()*.4),y:80+s()*(e-160),rx:4+s()*4,ry:10+s()*8}]:[];o0(a,u,64,t,e,s,d,m);for(const y of m)r0(a,y)}for(let m=0;m<500;m++)a.fillStyle=s()<.4?"rgba(255,225,190,0.07)":g(.14),a.fillRect(u+s()*64,s()*e,.7+s()*1.3,3+s()*9);const p=a.createLinearGradient(u,0,u+64,0);p.addColorStop(0,"rgba(20,10,5,0.35)"),p.addColorStop(.08,"rgba(20,10,5,0)"),p.addColorStop(.92,"rgba(20,10,5,0)"),p.addColorStop(1,"rgba(20,10,5,0.35)"),a.fillStyle=p,a.fillRect(u,0,64,e),a.restore(),a.fillStyle=l,a.fillRect(u,0,2,e),a.fillStyle="rgba(255,220,180,0.12)",a.fillRect(u+2,0,1,e)}return Ke(n)}function db(){const[n,a]=tn(256,256),s=le(5);a.fillStyle="#3b160d",a.fillRect(0,0,256,256);for(let r=0;r<4;r++)for(let o=0;o<4;o++){const l=o*64,c=r*64,u=.85+s()*.25;a.fillStyle=`rgb(${Math.round(168*u)},${Math.round(74*u)},${Math.round(50*u)})`,a.fillRect(l+1,c,62,61),a.fillStyle="rgba(255,215,180,0.16)",a.fillRect(l+64*.22,c,64*.26,61),a.fillStyle="rgba(60,20,10,0.22)",a.fillRect(l+64*.68,c,64*.22,61),a.fillStyle="rgba(35,10,5,0.6)",a.fillRect(l,c+64-9,64,9),a.fillStyle="rgba(255,210,170,0.18)",a.fillRect(l+1,c+64-12,62,3)}for(let r=0;r<1800;r++)a.fillStyle=s()<.5?"rgba(255,230,200,0.07)":"rgba(30,10,5,0.1)",a.fillRect(s()*256,s()*256,1+s()*3,1+s()*3);return Ke(n)}function l0(i=!1){const[e,n]=tn(256,256),a=le(i?41:17);if(n.fillStyle=i?"#8e7863":"#6d5540",n.fillRect(0,0,256,256),n.lineCap="round",i)for(let s=9;s<256;s+=23){const r=3+a()*5;n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(256*.25,s+r,256*.75,s-r,256,s),n.lineWidth=1.5+a()*2,n.strokeStyle="rgba(53,38,26,0.55)",n.stroke()}else for(let s=0;s<150;s++){const r=a()*256,o=a()*256-25,l=17+a()*112;n.lineWidth=.8+a()*4,n.strokeStyle=s%3?"rgba(42,26,17,0.34)":"rgba(180,144,105,0.31)",n.beginPath(),n.moveTo(r,o),n.bezierCurveTo(r+a()*9,o+l*.3,r-a()*8,o+l*.7,r+3,o+l),n.stroke()}for(let s=0;s<2e3;s++)n.fillStyle=s%2?"rgba(44,29,20,0.17)":"rgba(214,174,126,0.16)",n.fillRect(a()*256,a()*256,1+a()*2,1+a()*(i?3:7));return Ke(e)}function fb(i,t,e,n,a,s,r,o,l){i.save(),i.translate(t,e),i.rotate(n);const c=i.createLinearGradient(-s/2,0,s/2,0);c.addColorStop(0,`hsl(${r}, 40%, ${o-7}%)`),c.addColorStop(.54,`hsl(${r}, 49%, ${o+6}%)`),c.addColorStop(1,`hsl(${r}, 40%, ${o}%)`),i.fillStyle=c,i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(-s*.72,-a*.36,-s*.44,-a*.82,0,-a),i.bezierCurveTo(s*.54,-a*.73,s*.65,-a*.25,0,0),i.fill(),l||(i.beginPath(),i.moveTo(0,-1),i.lineTo(0,-a*.84),i.lineWidth=.9,i.strokeStyle="rgba(185,197,116,0.52)",i.stroke()),i.restore()}function pb(i=!1){const[t,e]=tn(256,256),n=le(i?57:28),a=[[129,227,126,33],[129,195,46,148],[129,174,212,116],[128,139,62,79],[127,114,188,56],[126,83,90,45]];e.lineCap="round";for(const[r,o,l,c]of a){const u=Math.atan2(l-r,o-c);e.strokeStyle=i?"#665337":"#58663a",e.lineWidth=i?2.1:2.8,e.beginPath(),e.moveTo(r,o),e.lineTo(l,c),e.stroke();const h=i?15:5;for(let f=1;f<=h;f++)for(const d of[-1,1]){const g=(f-n()*.55)/(h+.3),_=oe.lerp(r,l,g),p=oe.lerp(o,c,g),m=u+d*(.52+n()*.63),y=(i?22:27)+n()*18,v=y*(i?.16:.55+n()*.13),x=(i?100:82)+n()*24;fb(e,_,p,m,y,v,x,28+n()*21,i)}}const s=Ke(t);return s.wrapS=s.wrapT=Gn,s}function mb(){const[t,e]=tn(256,256),n=le(63);for(let s=0;s<15;s++){const r=(s-7)/7,o=128+r*84+(n()-.5)*11,l=oe.clamp(o+r*28+(n()-.5)*74,6,250),c=256,u=c-(110+104*n()+28*(1-Math.abs(r))),h=oe.lerp(o,l,.24),f=oe.lerp(c,u,.48),d=6+n()*8,g=Math.round(196+n()*59);e.fillStyle=`rgb(${g}, ${g}, ${g})`,e.beginPath(),e.moveTo(o-d/2,c),e.quadraticCurveTo(h-d*.62,f,l,u),e.quadraticCurveTo(h+d*.24,f,o+d/2,c),e.fill(),e.beginPath(),e.moveTo(o-.4,c),e.quadraticCurveTo(h-d*.2,f,l,u+5),e.lineWidth=.95,e.strokeStyle="rgba(255,255,255,0.26)",e.stroke()}const a=Ke(t);return a.wrapS=a.wrapT=Gn,a}function gb(){const[t,e]=tn(128,128),n=le(64);e.fillStyle="#ededed",e.fillRect(0,0,128,128);for(let s=0;s<2200;s++)e.fillStyle=s%3?"rgba(90,90,90,0.09)":"rgba(255,255,255,0.22)",e.fillRect(n()*128,n()*128,1+n()*3,1+n()*5);const a=Ke(t);return a.anisotropy=2,a}const Sl=["x","y","z"];function _b(i,t){i.computeBoundingBox();const e=new P;i.boundingBox.getSize(e);const n=Sl.reduce((u,h)=>e[h]>e[u]?h:u),a=i.attributes.position,s=i.attributes.normal,r=i.attributes.uv,o=Math.random()*10,l=new P,c=new P;for(let u=0;u<a.count;u++){l.fromBufferAttribute(a,u),c.fromBufferAttribute(s,u);const h=Sl.reduce((_,p)=>Math.abs(c[p])>Math.abs(c[_])?p:_),f=Sl.filter(_=>_!==h);let d,g;f.includes(n)?(g=n,d=f.find(_=>_!==n)):[d,g]=f,r.setXY(u,l[d]*t+o,l[g]*t+o)}r.needsUpdate=!0}const Ic={u:.9,v:.5};function vb(){const[n,a]=tn(256,256),s=le(23);a.fillStyle="#8e6a55",a.fillRect(0,0,256,256);for(let r=0;r<8;r++){const o=r%2?32:0;for(let l=-1;l<4;l++){const c=l*64+o,u=r*32,h=.82+s()*.3,f=s()*18;a.fillStyle=`rgb(${Math.round(182*h+f)},${Math.round(92*h)},${Math.round(60*h)})`,a.fillRect(c+2,u+2,60,28),a.fillStyle="rgba(255,200,160,0.14)",a.fillRect(c+2,u+2,60,3),a.fillStyle="rgba(50,20,10,0.18)",a.fillRect(c+2,u+32-5,60,3)}}for(let r=0;r<2600;r++)a.fillStyle=s()<.5?"rgba(255,220,190,0.08)":"rgba(40,15,5,0.12)",a.fillRect(s()*256,s()*256,1+s()*2,1+s()*2);return Ke(n)}function c0(i,t,e,n,a,s,r,o=.1,l=.14){for(let c=0;c<3;c++){const u=t+s()*n,h=e+s()*a,f=Math.max(n,a)*(.2+s()*.4),d=i.createRadialGradient(u,h,0,u,h,f),g=s()<.5?"255,255,255":"0,0,0";d.addColorStop(0,`rgba(${g},${.05+s()*.07})`),d.addColorStop(1,`rgba(${g},0)`),i.fillStyle=d,i.fillRect(t,e,n,a)}for(let c=0;c<r;c++){i.fillStyle=s()<.5?`rgba(255,255,255,${o})`:`rgba(0,0,0,${l})`;const u=.8+s()*1.8;i.fillRect(t+s()*n,e+s()*a,u,u)}}function u0({W:i,H:t,rows:e,tileU:n,len:a,base:s,joint:r,seed:o}){const[l,c]=tn(i,t),u=le(o),h=i/n,f=t/e;c.fillStyle=r,c.fillRect(0,0,i,t);for(let d=0;d<e;d++){const g=d*f,_=[];let p=0;for(;p<i;){const v=(a[0]+u()*(a[1]-a[0]))*h;_.push(v),p+=v}const m=i/p;let y=d%2?-_[0]*m*.5:0;for(const v of _){const x=v*m,T=.82+u()*.34,b=(u()-.5)*10,E=s.map((C,S)=>Math.round(C*T+(S===2?-b:b)));for(const C of[0,i]){const S=y+C;S>i||S+x<0||(c.save(),c.beginPath(),c.rect(S+2,g+2,x-4,f-4),c.clip(),c.fillStyle=`rgb(${E.join(",")})`,c.fillRect(S,g,x,f),c0(c,S,g,x,f,u,x*f/18),c.fillStyle="rgba(255,255,255,0.12)",c.fillRect(S,g+2,x,3),c.fillStyle="rgba(0,0,0,0.18)",c.fillRect(S,g+f-6,x,4),c.restore())}y+=x}}return Ke(l)}const h0={u:2.4,v:.5};function xb(){return u0({W:1024,H:256,rows:2,tileU:h0.u,len:[.45,.85],base:[112,109,103],joint:"#4b4843",seed:71})}const d0={u:1.2,v:1.2};function yb(){return u0({W:512,H:512,rows:4,tileU:d0.u,len:[.5,1],base:[150,146,137],joint:"#5f5b55",seed:73})}const f0={u:1.2,v:1.2};function bb(){const[n,a]=tn(512,512),s=le(83);a.fillStyle="#5c3b2b",a.fillRect(0,0,512,512);for(let r=0;r<4;r++)for(let o=0;o<4;o++){const l=o*128,c=r*128,u=.85+s()*.25;a.save(),a.beginPath(),a.rect(l+2,c+2,124,124),a.clip(),a.fillStyle=`rgb(${Math.round(186*u)},${Math.round(104*u)},${Math.round(72*u)})`,a.fillRect(l,c,128,128),c0(a,l,c,128,128,s,700,.07,.1);const h=a.createRadialGradient(l+128/2,c+128/2,0,l+128/2,c+128/2,128*.7);h.addColorStop(0,"rgba(255,220,190,0.08)"),h.addColorStop(1,"rgba(60,25,10,0.12)"),a.fillStyle=h,a.fillRect(l,c,128,128),a.restore()}return Ke(n)}function Eu(i,t,e=0,n=0,a=0){const s=i.attributes.position,r=i.attributes.normal,o=i.attributes.uv,l=1/t.u,c=1/t.v;for(let u=0;u<s.count;u++){const h=s.getX(u)+e,f=s.getY(u)+n,d=s.getZ(u)+a,g=Math.abs(r.getX(u)),_=Math.abs(r.getY(u)),p=Math.abs(r.getZ(u));_>g&&_>p?o.setXY(u,h*l,d*l):g>p?o.setXY(u,d*l,f*c):o.setXY(u,h*l,f*c)}o.needsUpdate=!0}function Mb(i,t,e,n,a){const s=i.attributes.uv,r=Math.PI*(t+e)*a,o=Math.random()*10;for(let l=0;l<s.count;l++)s.setXY(l,s.getX(l)*r+o,s.getY(l)*n*a+o);s.needsUpdate=!0}const se=(i,t={})=>new De({color:i,...t}),ms=(i,t)=>{const e=se(16777215,{map:i});return e.userData.planarUV=t,e},Sb=ob(),wb=1/1.5,Fr=i=>{const t=se(i,{map:Sb});return t.userData.woodUV=wb,t},A={wood:Fr(10118456),woodDark:Fr(6964261),woodLight:Fr(12157001),gebyok:Fr(9065773),umpak:se(7828847),plinth:se(9407618),floor:se(11823434),andesite:ms(xb(),h0),andesiteSlab:ms(yb(),d0),tegel:ms(bb(),f0),wall:ms(hb(),lb),roof:se(16777215,{map:db(),side:Pe}),roofDark:se(7220255),cloth:se(11743274),white:se(15854816),mat:se(14073722),brass:se(13213756),black:se(2762274),skin:se(13212262),bulb:new ja({color:16770979}),bulbOff:se(5919302),flame:new ja({color:16754240}),puppet:se(3810324,{side:Pe}),grass:se(6653769,{map:gb()}),yard:se(13482125),banana:se(10203994),stone:se(10328720),stoneDark:se(7697259),brick:se(10769722),brickWall:ms(vb(),Ic),sandstone:se(14271126),terracotta:se(10242606),trunk:se(6111271),palm:se(9073752),leaf:se(4161584,{flatShading:!0}),leafDark:se(3040548,{flatShading:!0}),leafLight:se(5937720,{flatShading:!0}),water:se(5214133),lotus:se(15044528),instanceFlat:se(16777215,{flatShading:!0}),velvet:se(6951968),velvetGreen:se(2050610),gold:new di({color:14200133,specular:9071136,shininess:60}),silver:new di({color:12170926,specular:7829367,shininess:70}),ebony:se(2824720),ivory:se(15391928),milkGlass:se(15986402,{transparent:!0,opacity:.92,side:Pe}),glass:new di({color:14675688,specular:16777215,shininess:90,transparent:!0,opacity:.28,depthWrite:!1,side:Pe}),mirror:new di({color:10465462,specular:16777215,shininess:120})};function Tu(i,t,e,n,a,s){return i.position.set(e,n,a),i.castShadow=s.cast??!0,i.receiveShadow=!0,s.solid&&(i.userData.solid=!0),t.add(i),i}function Xt(i,t){return i.userData.info=t,i}function dt(i,t,e=0,n=0,a=0,s=0){return t.position.set(e,n,a),t.rotation.y=s,i.add(t),t}function B(i,t,e,n,a,s=0,r=0,o=0,l={}){const c=new Hi(t,e,n);return a.userData?.woodUV&&_b(c,a.userData.woodUV),a.userData?.planarUV&&Eu(c,a.userData.planarUV,s,r,o),Tu(new Ht(c,a),i,s,r,o,l)}function Nt(i,t,e,n,a,s=0,r=0,o=0,l=12,c={}){const u=new Un(t,e,n,l);return a.userData?.woodUV&&Mb(u,t,e,n,a.userData.woodUV),Tu(new Ht(u,a),i,s,r,o,c)}function Se(i,t,e,n=0,a=0,s=0,r={}){const o=new is(t,r.detail??0);return Tu(new Ht(o,e),i,n,a,s,r)}const Eb=new P(0,0,1);function no(i,t,e,n,a,s={}){const r=new P().subVectors(e,t),o=B(i,n,n,r.length(),a,(t.x+e.x)/2,(t.y+e.y)/2,(t.z+e.z)/2,s);return o.quaternion.setFromUnitVectors(Eb,r.normalize()),o}function er(i,t,e,n,a,s,r,o={}){B(i,2*t+n,a,n,r,0,s,e,o),B(i,2*t+n,a,n,r,0,s,-e,o),B(i,n,a,2*e-n,r,t,s,0,o),B(i,n,a,2*e-n,r,-t,s,0,o)}const on=200;let Ot=on*4;const gs=on/256,gd=1.625,_d=3,p0=11.2,m0=.04,Tb=.3;function Uc(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d",{willReadFrequently:!0});return n.fillStyle="#000",n.fillRect(0,0,i,t),n}const fn=i=>{const t=Math.round(oe.clamp(i,0,1)*255);return`rgb(${t},${t},${t})`};function vd(i,t=14){const e=[],n=a=>i[Math.max(0,Math.min(i.length-1,a))];for(let a=0;a<i.length-1;a++){const[s,r,o,l]=[n(a-1),n(a),n(a+1),n(a+2)];for(let c=0;c<t;c++){const u=c/t,h=u*u,f=h*u,d=(g,_,p,m)=>.5*(2*_+(-g+p)*u+(2*g-5*_+4*p-m)*h+(-g+3*_-3*p+m)*f);e.push([d(s[0],r[0],o[0],l[0]),d(s[1],r[1],o[1],l[1])])}}return e.push(i[i.length-1].slice()),e}function xd(i,t,e=1,n=1,a=40){const s=i.length,[r,o]=i[s-2],[l,c]=i[s-1];let u=Math.atan2(c-o,l-r);const h=i.slice();let[f,d]=[l,c];const g=e*Math.PI*2;for(let _=1;_<=a;_++){const p=_/a,m=t*(1-.75*p),y=g/a*n;u+=y,f+=Math.cos(u)*m*Math.abs(y),d+=Math.sin(u)*m*Math.abs(y),h.push([f,d])}return h}function fo(i,t,e,n,a,s=1,r=70){const o=[];for(let l=0;l<=r;l++){const c=l/r,u=a+s*c*n*Math.PI*2,h=e*(1-.78*Math.pow(c,.9));o.push([i+Math.cos(u)*h,t+Math.sin(u)*h])}return o}function wl(i){const t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t}function yd(i,t){const e=i[Math.max(0,t-1)],n=i[Math.min(i.length-1,t+1)],a=n[0]-e[0],s=n[1]-e[1],r=Math.hypot(a,s)||1;return[-s/r,a/r]}const g0=[{R:7*gs},{R:9*gs},{R:9*gs},{R:7*gs},{R:6*gs}];class Ab{constructor(t){this.H=t,this.layers=g0.map(()=>Uc(Ot,t)),this.groove=Uc(Ot,t)}paint(t){const e=[...this.layers,this.groove],n=Ot/on;for(let a=0;a<n;a++)for(const s of n>1?[-Ot,0,Ot]:[0]){for(const r of e)r.setTransform(on,0,0,on,s+a*on,0),r.lineCap="round",r.lineJoin="round";t(this)}for(const a of e)a.setTransform(1,0,0,1,0,0)}region(t,e,n){const a=[...this.layers,this.groove];for(const s of a)s.save(),s.translate(0,t),e&&s.scale(1,-1);n(this);for(const s of a)s.restore()}band(t,e,n,a,s){const r=this.layers[t];r.strokeStyle=fn(s);const o=e.length-1;for(let l=0;l<o;l++)r.lineWidth=oe.lerp(n,a,l/o),r.beginPath(),r.moveTo(...e[l]),r.lineTo(...e[l+1]),r.stroke()}line(t,e,n=.5){const a=this.groove;a.strokeStyle=fn(n),a.lineWidth=e,a.beginPath(),t.forEach((s,r)=>r?a.lineTo(...s):a.moveTo(...s)),a.stroke()}disc(t,e,n,a,s){const r=this.layers[t];r.fillStyle=fn(s),r.beginPath(),r.arc(e,n,a,0,Math.PI*2),r.fill()}stem(t,e,{w1:n=e,level:a=.55,curl:s=0,curlDir:r=1,knob:o=!0}={}){let l=vd(t);if(s&&(l=xd(l,s,.9,r)),this.band(0,l,e,n,a),s&&o){const[f,d]=l[l.length-1];this.disc(0,f,d,n*.85,a+.1)}const c=wl(l),u=c[c.length-1],h=l.filter((f,d)=>c[d]>u*.06&&c[d]<u*.94);return h.length>2&&this.line(h,e*.12,.45),l}leaf(t,e,{lobes:n=5,level:a=.75,curl:s=0,curlDir:r=1,layer:o=1,flip:l=!1}={}){let c=vd(t,12);s&&(c=xd(c,s,.8,r,30));const u=wl(c),h=u[u.length-1],f=this.layers[o],d=(_,p)=>{const m=u[_]/h,y=Math.pow(Math.sin(Math.PI*Math.min(1,m*1.02)),.7),v=m*n%1,x=m>.08?.5+.5*Math.pow(Math.sin(Math.PI*Math.pow(v,.65)),.55):1,T=p*(l?-1:1)>0?1:.72,b=e*.5*y*x*T,[E,C]=yd(c,_);return[c[_][0]+E*b*p,c[_][1]+C*b*p]};for(let _=0;_<c.length-1;_++){const p=u[_]/h;f.fillStyle=fn(a*(.72+.28*Math.sin(Math.PI*p))+.1*p);const m=[d(_,1),d(_+1,1),d(_+1,-1),d(_,-1)];f.beginPath(),f.moveTo(...m[0]);for(const y of m.slice(1))f.lineTo(...y);f.closePath(),f.fill(),f.strokeStyle=f.fillStyle,f.lineWidth=.004,f.stroke()}const g=c.filter((_,p)=>u[p]>h*.04&&u[p]<h*.9);this.line(g,e*.07,.55);for(const _ of[-.42,-.22,.22,.42]){const p=[];for(let m=0;m<c.length;m++){const y=u[m]/h;if(y<.1||y>.85)continue;const v=Math.pow(Math.sin(Math.PI*y),.7),[x,T]=yd(c,m),b=e*.5*v*_*(_*(l?-1:1)>0?1:.72);p.push([c[m][0]+x*b,c[m][1]+T*b])}p.length>2&&this.line(p,e*.022,.32)}for(let _=1;_<n;_++){const p=_/n,m=u.findIndex(v=>v>=p*h);if(m<1)continue;const y=Math.min(c.length-1,m+3);for(const v of[1,-1]){const x=d(m,v),T=c[Math.max(0,m-4)],b=c[y];this.line([T,[b[0]*.4+x[0]*.6,b[1]*.4+x[1]*.6],x],e*.035,.4)}}return c}flower(t,e,n,{n:a=5,rot:s=0,level:r=.85}={}){const o=this.layers[2];for(let l=0;l<a;l++){const c=s+l/a*Math.PI*2,u=o.createRadialGradient(t,e,n*.15,t,e,n);u.addColorStop(0,fn(r*.7)),u.addColorStop(.75,fn(r)),u.addColorStop(1,fn(r*.92)),o.fillStyle=u,o.save(),o.translate(t,e),o.rotate(c),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(n*.55,-n*.55,n*1.05,-n*.42,n*.98,-n*.08),o.quadraticCurveTo(n*.9,0,n*.98,n*.08),o.bezierCurveTo(n*1.05,n*.42,n*.55,n*.55,0,0),o.fill(),o.restore();const h=c+Math.PI/a;this.line([[t+Math.cos(h)*n*.25,e+Math.sin(h)*n*.25],[t+Math.cos(h)*n*.95,e+Math.sin(h)*n*.95]],n*.07,.75);for(const f of[-.22,0,.22]){const d=c+f;this.line([[t+Math.cos(d)*n*.38,e+Math.sin(d)*n*.38],[t+Math.cos(d)*n*.82,e+Math.sin(d)*n*.82]],n*.03,.3)}}this.disc(3,t,e,n*.3,r+.08),this.disc(4,t,e,n*.16,r+.15);for(let l=0;l<8;l++){const c=l/8*Math.PI*2;this.line([[t+Math.cos(c)*n*.2,e+Math.sin(c)*n*.2],[t+Math.cos(c)*n*.27,e+Math.sin(c)*n*.27]],n*.045,.5)}}lotus(t,e,n){const a=(r,o,l,c,u,h,f)=>{const d=this.layers[r];for(let g=0;g<o;g++){const _=f+g/o*Math.PI*2,p=d.createRadialGradient(t,e,l,t,e,c);p.addColorStop(0,fn(h*.75)),p.addColorStop(.8,fn(h)),p.addColorStop(1,fn(h*.95)),d.fillStyle=p,d.save(),d.translate(t,e),d.rotate(_),d.beginPath(),d.moveTo(l,-u*.35),d.bezierCurveTo(l+(c-l)*.5,-u,c,-u*.75,c,0),d.bezierCurveTo(c,u*.75,l+(c-l)*.5,u,l,u*.35),d.closePath(),d.fill(),d.restore();const m=_+Math.PI/o;this.line([[t+Math.cos(m)*l,e+Math.sin(m)*l],[t+Math.cos(m)*c*.97,e+Math.sin(m)*c*.97]],n*.03,.8);for(const y of[-.3,.3]){const v=_+y*u/((l+c)*.5);this.line([[t+Math.cos(v)*(l+(c-l)*.25),e+Math.sin(v)*(l+(c-l)*.25)],[t+Math.cos(v)*(c-(c-l)*.15),e+Math.sin(v)*(c-(c-l)*.15)]],n*.018,.35)}}};a(1,12,n*.3,n,n*.27,.7,0),a(2,9,n*.22,n*.7,n*.25,.86,Math.PI/9),this.disc(3,t,e,n*.34,.95),this.disc(4,t,e,n*.22,1);for(let r=-3;r<=3;r++){const o=r*n*.07;this.line([[t-n*.2+o,e-n*.25],[t+n*.2+o,e+n*.25]],n*.018,.4),this.line([[t+n*.2+o,e-n*.25],[t-n*.2+o,e+n*.25]],n*.018,.4)}const s=this.groove;s.strokeStyle=fn(.7),s.lineWidth=n*.035,s.beginPath(),s.arc(t,e,n*.345,0,Math.PI*2),s.stroke()}bud(t,e,n,a){const s=this.layers[2];s.save(),s.translate(t,e),s.rotate(n);const r=s.createLinearGradient(0,0,a,0);r.addColorStop(0,fn(.65)),r.addColorStop(1,fn(.85)),s.fillStyle=r,s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(a*.3,-a*.5,a*.9,-a*.35,a,0),s.bezierCurveTo(a*.9,a*.35,a*.3,a*.5,0,0),s.fill();for(const l of[-1,1])s.beginPath(),s.moveTo(a*.05,0),s.bezierCurveTo(a*.2,l*a*.55,a*.65,l*a*.55,a*.75,l*a*.42),s.bezierCurveTo(a*.5,l*a*.3,a*.3,l*a*.15,a*.05,0),s.fill();s.restore();const o=(l,c)=>[t+Math.cos(n)*l-Math.sin(n)*c,e+Math.sin(n)*l+Math.cos(n)*c];this.line([o(a*.15,0),o(a*.92,0)],a*.05,.4);for(const l of[-1,1])this.line([o(a*.15,l*a*.12),o(a*.7,l*a*.3)],a*.05,.6)}beads(t,e,n,a,s=.05,r=.7){const o=wl(t),l=o[o.length-1];for(let c=0;c<a;c++){const u=s+(r-s)*c/(a-1),h=o.findIndex(f=>f>=u*l);h<0||this.disc(3,t[h][0],t[h][1],oe.lerp(e,n,c/(a-1)),.8)}}}function bd(i){i.stem([[.5,.66],[.38,.8],[.44,.95],[.6,1.02],[.8,1.06]],.065,{w1:.05}),i.stem([[.55,.62],[.62,.76],[.52,.9],[.36,.98],[.3,1.12]],.055,{w1:.04,level:.5});const t=fo(.6,1.24,.2,1.15,-.35,1);i.band(0,t,.08,.045,.62),i.disc(0,t[t.length-1][0],t[t.length-1][1],.04,.7);const e=fo(.6,1.24,.135,.8,-.2,1,50);i.beads(e,.024,.015,9,.05,.9),i.line(t.slice(4,-8),.008,.45),i.leaf([[.46,.74],[.27,.6],[.14,.38],[.18,.18],[.3,.1]],.3,{lobes:6,curl:.05,curlDir:1}),i.leaf([[.56,.6],[.76,.48],[.88,.28],[.84,.12]],.24,{lobes:5,curl:.04,curlDir:-1,flip:!0}),i.leaf([[.44,1.02],[.24,1.12],[.12,1.32],[.2,1.5]],.27,{lobes:5,curl:.05,curlDir:-1}),i.leaf([[.62,1.44],[.78,1.52],[.92,1.48]],.14,{lobes:3,curl:.025,curlDir:-1,flip:!0}),i.leaf([[.36,.62],[.22,.72],[.12,.88]],.12,{lobes:3,curl:.02,curlDir:1,layer:1}),i.leaf([[.74,1.08],[.88,.92],[.9,.74],[.8,.64]],.18,{lobes:4,curl:.03,curlDir:-1,flip:!0}),i.leaf([[.5,1.44],[.34,1.52],[.2,1.56]],.13,{lobes:3,curl:.02,curlDir:1}),i.leaf([[.3,.8],[.18,1],[.1,1.12]],.11,{lobes:3,curl:.02,curlDir:-1}),i.flower(.54,.3,.16,{rot:-.3}),i.flower(.38,.52,.125,{rot:.4}),i.flower(.7,.5,.135,{rot:.1}),i.stem([[.78,1.07],[.92,.98],[1,.95],[1.1,.97],[1.22,1.04],[1.3,1.12]],.035,{w1:.03,level:.5}),i.leaf([[1.1,.97],[1.14,.86],[1.1,.78]],.06,{lobes:2,curl:.015,curlDir:-1,layer:1,level:.6}),i.stem([[.9,.24],[.97,.16],[1.03,.16],[1.1,.22]],.025,{level:.5,curl:.03,curlDir:1})}function Rb(i){const t=n=>{n(1),n(-1)},e=(n,a)=>.5+n*(a-.5);i.stem([[.5,1.2],[.42,.95],[.56,.72],[.5,.5]],.065,{w1:.045}),i.stem([[.5,1.8],[.58,2.05],[.44,2.3],[.5,2.55]],.065,{w1:.045}),i.bud(.5,.52,-Math.PI/2,.18),i.bud(.5,2.5,Math.PI/2,.18),t(n=>{i.leaf([[e(n,.5),1.22],[e(n,.32),1.08],[e(n,.2),.86],[e(n,.26),.66]],.26,{lobes:5,curl:.045,curlDir:n>0?1:-1,flip:n<0}),i.leaf([[e(n,.5),1.78],[e(n,.3),1.94],[e(n,.18),2.16],[e(n,.26),2.36]],.26,{lobes:5,curl:.045,curlDir:n>0?-1:1,flip:n>0}),i.leaf([[e(n,.5),.46],[e(n,.34),.34],[e(n,.2),.2],[e(n,.28),.1]],.2,{lobes:4,curl:.035,curlDir:n>0?1:-1}),i.leaf([[e(n,.5),2.58],[e(n,.34),2.7],[e(n,.22),2.84],[e(n,.3),2.92]],.19,{lobes:4,curl:.03,curlDir:n>0?-1:1}),i.leaf([[e(n,.47),.82],[e(n,.36),.74],[e(n,.34),.62]],.11,{lobes:2,level:.6,curl:.015,curlDir:n>0?1:-1}),i.leaf([[e(n,.53),2.18],[e(n,.64),2.26],[e(n,.66),2.38]],.11,{lobes:2,level:.6,curl:.015,curlDir:n>0?1:-1})}),t(n=>{i.leaf([[e(n,.42),1.02],[e(n,.28),1.22],[e(n,.14),1.3],[e(n,.08),1.18]],.16,{lobes:3,curl:.025,curlDir:n>0?1:-1,level:.62}),i.leaf([[e(n,.42),1.98],[e(n,.28),1.78],[e(n,.14),1.7],[e(n,.08),1.82]],.16,{lobes:3,curl:.025,curlDir:n>0?-1:1,level:.62}),i.bud(e(n,.36),.58,n>0?-2.2:-.94,.1),i.bud(e(n,.36),2.42,n>0?2.2:.94,.1)});for(const[n,a]of[[.78,-.08],[1.5,-.1],[2.24,.08]])i.stem([[.82,n+.04],[.92,n+a*.6],[1,n+a],[1.08,n+a*.6],[1.18,n+.04]],.05,{w1:.05,level:.5}),i.disc(3,1,n+a,.025,.7);i.lotus(.5,1.5,.42)}function Md(i,t,e){const n=(o,l)=>.5+o*(l-.5),a=Math.max(2,Math.round((e-t)/.62)),s=(e-t)/a,r=[[.5,t-.3]];for(let o=0;o<=a;o++)r.push([.5+(o%2?.09:-.09),t+o*s]);r.push([.5,e+.3]),i.stem(r,.06,{w1:.06});for(let o=0;o<a;o++){const l=o%2?-1:1,c=t+(o+.5)*s;i.leaf([[.5,c-s*.35],[n(l,.3),c-s*.32],[n(l,.14),c-s*.05],[n(l,.18),c+s*.25]],.3,{lobes:5,curl:.04,curlDir:l>0?-1:1,flip:l<0}),i.leaf([[.5,c+s*.05],[n(-l,.36),c+s*.15],[n(-l,.2),c+s*.42]],.2,{lobes:3,curl:.022,curlDir:l>0?-1:1,level:.62}),o%2===0&&i.flower(n(-l,.25),c-s*.2,.12,{rot:o});const u=c+s*.42;i.stem([[.84,u+.03],[.93,u-.04],[1,u-.06],[1.07,u-.04],[1.16,u+.03]],.045,{level:.5}),i.disc(3,1,u-.06,.022,.65)}}function Pb(i){const t=p0,e=t/2-_d/2;i.region(0,!1,bd),Md(i,gd-.05,e+.12),i.region(e,!1,Rb),Md(i,e+_d-.12,t-gd+.05),i.region(t,!0,bd)}const Cb=.52;function kb(i){const t=(e,n)=>.5+e*(n-.5);for(const e of[1,-1]){const n=e>0?1:-1;i.stem([[t(e,.56),.36],[t(e,.68),.41],[t(e,.8),.35],[t(e,.9),.27],[t(e,1),.25]],.04,{w1:.035}),i.leaf([[t(e,.6),.31],[t(e,.65),.18],[t(e,.76),.11],[t(e,.85),.16]],.12,{lobes:4,curl:.028,curlDir:n,flip:e<0}),i.leaf([[t(e,.7),.4],[t(e,.8),.46],[t(e,.9),.42]],.09,{lobes:3,curl:.02,curlDir:-n}),i.leaf([[t(e,.86),.3],[t(e,.92),.38],[t(e,.98),.4]],.06,{lobes:2,curl:.012,curlDir:-n,level:.6}),i.flower(t(e,.88),.16,.055,{rot:e}),i.leaf([[t(e,.54),.12],[t(e,.6),.08],[t(e,.68),.09]],.05,{lobes:2,level:.6})}i.lotus(.5,.27,.16)}function Db(i,t,e){const n=new Float32Array(Ot*t);for(let r=0;r<n.length;r++)n[r]=i[r]?e:0;const a=Math.SQRT2,s=(r,o)=>n[o*Ot+(r+Ot)%Ot];for(let r=0;r<2;r++){for(let o=0;o<t;o++)for(let l=0;l<Ot;l++){const c=o*Ot+l;if(!n[c])continue;let u=n[c];u=Math.min(u,s(l-1,o)+1),o>0?u=Math.min(u,s(l,o-1)+1,s(l-1,o-1)+a,s(l+1,o-1)+a):u=Math.min(u,1),n[c]=u}for(let o=t-1;o>=0;o--)for(let l=Ot-1;l>=0;l--){const c=o*Ot+l;if(!n[c])continue;let u=n[c];u=Math.min(u,s(l+1,o)+1),o<t-1?u=Math.min(u,s(l,o+1)+1,s(l+1,o+1)+a,s(l-1,o+1)+a):u=Math.min(u,1),n[c]=u}}return n}function Ba(i,t,e){const n=new Float32Array(i.length),a=new Float32Array(i.length),s=2*e+1;for(let r=0;r<t;r++){let o=0;for(let l=-e;l<=e;l++)o+=i[r*Ot+(l+Ot)%Ot];for(let l=0;l<Ot;l++)n[r*Ot+l]=o/s,o+=i[r*Ot+(l+e+1)%Ot]-i[r*Ot+(l-e+Ot)%Ot]}for(let r=0;r<Ot;r++)for(let o=0;o<t;o++){let l=0;for(let c=-e;c<=e;c++)l+=n[Math.min(t-1,Math.max(0,o+c))*Ot+r];a[o*Ot+r]=l/s}return a}function Sd(i,t){const e=i.getImageData(0,0,Ot,t).data,n=new Float32Array(Ot*t);for(let a=0;a<n.length;a++)n[a]=e[a*4]/255;return n}function Lb(i,t){const e=Math.round(on*t),n=new Ab(e);n.paint(i);const a=new Float32Array(Ot*e),s=new Float32Array(Ot*e);n.layers.forEach((l,c)=>{const u=Sd(l,e),h=u.map(g=>g>.03?1:0),f=g0[c].R,d=Db(h,e,f);for(let g=0;g<a.length;g++){if(!h[g])continue;const _=Math.min(d[g]/f,1),p=Math.sqrt(1-(1-_)*(1-_));a[g]=Math.max(a[g],u[g]*p),s[g]=1}});const r=Ba(Sd(n.groove,e),e,1);for(let l=0;l<a.length;l++)s[l]&&(a[l]=Math.max(.04,a[l]-r[l]*.26));const o=Math.round(on*.06);for(let l=0;l<e;l++){const c=Math.min(1,Math.min(l,e-1-l)/o);if(!(c>=1))for(let u=0;u<Ot;u++)a[l*Ot+u]*=c}return{H:e,h:Ba(Ba(a,e,1),e,1),cover:s,groove:r}}function wd(i,t,e){const n=new qa(i,Ot,t,rn);return n.wrapS=mi,n.wrapT=Gn,n.magFilter=sn,n.minFilter=Vn,n.generateMipmaps=!0,n.anisotropy=8,n.colorSpace=e?ze:ci,n.needsUpdate=!0,n}function Au(i,t,e,{depthRatio:n=m0,tile:a=Tb/on/1.5,aoK:s=1.8,aoMin:r=.6,bg:o=.8,grooveDark:l=.3}={}){const c=e,{H:u,h,cover:f,groove:d}=Lb(i,t),g=n*on,_=new Uint8Array(Ot*u*4),p=new Uint8Array(Ot*u*4),m=Ba(h,u,6),y=Ba(f,u,2);for(let v=0;v<u;v++)for(let x=0;x<Ot;x++){const T=v*Ot+x,b=h[v*Ot+(x+1)%Ot]-h[v*Ot+(x-1+Ot)%Ot],E=h[Math.min(u-1,v+1)*Ot+x]-h[Math.max(0,v-1)*Ot+x];let C=-b*.5*g,S=-E*.5*g;const w=Math.hypot(C,S,1);_[T*4]=(C/w*.5+.5)*255,_[T*4+1]=(S/w*.5+.5)*255,_[T*4+2]=(1/w*.5+.5)*255,_[T*4+3]=255;const D=a,I=Math.floor(x*D*c.width)%c.width,Y=(Math.floor(v*D*c.height)%c.height*c.width+I)*4,G=oe.clamp(1-Math.max(0,m[T]-h[T])*s,r,1),V=oe.smoothstep(y[T],.15,.85),Z=(o+(1-o)*V)*G*(1-l*Math.min(1,d[T]*1.5)*f[T]);for(let W=0;W<3;W++)p[T*4+W]=oe.clamp(c.data[Y+W]*Z,0,255);p[T*4+3]=255}return{H:u,height:Ba(h,u,3),normalMap:wd(_,u,!1),map:wd(p,u,!0)}}let El=null;const Ib=.35;function _0(i){const t=Uc(i.width,i.height);t.drawImage(i,0,0);const e=t.getImageData(0,0,i.width,i.height),n=e.data,a=[0,0,0];for(let r=0;r<n.length;r+=4)for(let o=0;o<3;o++)a[o]+=n[r+o];const s=n.length/4;for(let r=0;r<n.length;r+=4)for(let o=0;o<3;o++){const l=a[o]/s;n[r+o]=l+(n[r+o]-l)*Ib}return e}function v0(i){return El||(El={pillar:Au(Pb,p0,_0(i))}),El}function x0(i,t,e){const{height:n,H:a}=i,s=(t%1+1)%1*Ot,r=oe.clamp(e*(a-1),0,a-1),o=Math.floor(s),l=Math.floor(r),c=s-o,u=r-l,h=Math.min(a-1,l+1),f=n[l*Ot+o%Ot],d=n[l*Ot+(o+1)%Ot],g=n[h*Ot+o%Ot],_=n[h*Ot+(o+1)%Ot];return(f*(1-c)+d*c)*(1-u)+(g*(1-c)+_*c)*u}const Ub=[[[0,0,1],[1,0,0]],[[1,0,0],[0,0,-1]],[[0,0,-1],[-1,0,0]],[[-1,0,0],[0,0,1]]];function Ed(i,t,e,n){const a=2*i-2*t,s=Math.PI*t/2,r=a+s,o=[];return Ub.forEach(([l,c],u)=>{const h=d=>{let g=1,_=0,p=d,m,y;if(Math.abs(d)<=a/2)m=l[0]*i+c[0]*d,y=l[2]*i+c[2]*d;else{const v=Math.sign(d),x=(Math.abs(d)-a/2)/t;g=Math.cos(x),_=Math.sin(x)*v,p=v*a/2,m=l[0]*(i-t)+c[0]*p+t*(l[0]*g+c[0]*_),y=l[2]*(i-t)+c[2]*p+t*(l[2]*g+c[2]*_)}return[m,y,l[0]*g+c[0]*_,l[2]*g+c[2]*_,(u+(d+r/2)/r)/4]},f=[];for(let d=0;d<n;d++)f.push(-r/2+s/2*(d/n));for(let d=0;d<e;d++)f.push(-a/2+a*(d/e));for(let d=0;d<n;d++)f.push(a/2+s/2*(d/n));for(const d of f)o.push(h(d))}),o.push([...o[0].slice(0,4),1]),o}function Nc(i,t,e,n,{straightSeg:a,arcSeg:s,rows:r,half:o,radius:l}){o??=()=>i/2+.002;const c=l??Math.min(.012,i*.04),h=Ed(o(0),c,a,s).length,f=new Float32Array(h*(r+1)*3),d=new Float32Array(h*(r+1)*3),g=new Float32Array(h*(r+1)*2);let _=0;for(let y=0;y<=r;y++){const v=y/r,x=t/2-v*t,T=.001,b=(o(Math.min(1,v+T))-o(Math.max(0,v-T)))/(2*T)/t,E=Math.hypot(1,b);for(const[C,S,w,D,I]of Ed(o(v),c,a,s)){const U=n>0?x0(e,I,v)*n:0;f.set([C+w*U,x,S+D*U],_*3),d.set([w/E,b/E,D/E],_*3),g.set([I,v],_*2),_++}}const p=[];for(let y=0;y<r;y++)for(let v=0;v<h-1;v++){const x=y*h+v,T=x+h;p.push(x,T,x+1,x+1,T,T+1)}const m=new _e;return m.setAttribute("position",new Ne(f,3)),m.setAttribute("normal",new Ne(d,3)),m.setAttribute("uv",new Ne(g,2)),m.setIndex(p),m.computeBoundingSphere(),{geo:m}}const Tl=new Map,Al=new Map;function Nb(i){if(!Al.has(i.uuid)){const t=v0(i.map.image).pillar;Al.set(i.uuid,new De({color:i.color,map:t.map,normalMap:t.normalMap}))}return Al.get(i.uuid)}function Fc(){const t=new ImageData(128,128),e=(a,s)=>{const r=Math.sin((a+128)%128*12.9898+(s+128)%128*78.233)*43758.5453;return r-Math.floor(r)},n=(a,s,r)=>{const o=a/r|0,l=s/r|0,c=a%r/r,u=s%r/r,h=128/r,f=(d,g)=>e((o+d)%h*7,(l+g)%h*7);return oe.lerp(oe.lerp(f(0,0),f(1,0),c),oe.lerp(f(0,1),f(1,1),c),u)};for(let a=0;a<128;a++)for(let s=0;s<128;s++){const r=.55*n(s,a,32)+.3*n(s,a,8)+.15*e(s,a),o=e(s+5,a+9)>.97?-40:0,l=190+r*55+o,c=(a*128+s)*4;t.data[c]=l,t.data[c+1]=l+2,t.data[c+2]=l-4,t.data[c+3]=255}return t}let Or=null;function Fb(){if(Or)return Or;const i=.015,t=.215,e=l=>.19+.036*Math.sin(l*Math.PI/2),n=2*e(.5),a=Au(kb,Cb,Fc(),{depthRatio:i/n,tile:n/on/.16,aoK:2.6,aoMin:.42,bg:.82,grooveDark:.4}),s=11447196,r=Fc(),o=new qa(new Uint8Array(r.data.buffer),r.width,r.height);return o.wrapS=o.wrapT=mi,o.magFilter=sn,o.minFilter=Vn,o.generateMipmaps=!0,o.colorSpace=ze,o.repeat.set(3,3),o.needsUpdate=!0,Or={H:t,body:Nc(n,t,a,i,{straightSeg:50,arcSeg:2,rows:32,half:e,radius:.01}).geo,bodyMat:new De({color:s,map:a.map,normalMap:a.normalMap}),slabMat:new De({color:new St(s).multiplyScalar(.82),map:o})},Or}function Ob(){const{H:i,body:t,bodyMat:e,slabMat:n}=Fb(),a=new xt,s=(o,l,c)=>{const u=new Ht(new Hi(2*o,c-l,2*o),n);return u.position.y=(l+c)/2,u.castShadow=!0,u.receiveShadow=!0,a.add(u),u};s(.265,0,.035).userData.solid=!0,s(.245,.035,.055);const r=new Ht(t,e);return r.position.y=.055+i/2,r.castShadow=!0,r.receiveShadow=!0,r.userData.solid=!0,a.add(r),s(.205,.27,.3),s(.19,.3,.35),a}function Bb(i,t,e){const n=Nb(e),a=v0(e.map.image).pillar,s=`${i}:${t.toFixed(3)}`;if(!Tl.has(s)){const h=Math.round(t/i*40);Tl.set(s,{hi:Nc(i,t,a,i*m0,{straightSeg:40,arcSeg:2,rows:h}).geo,lo:Nc(i,t,a,0,{straightSeg:1,arcSeg:2,rows:1}).geo})}const{hi:r,lo:o}=Tl.get(s),l=new du,c=()=>{};for(const[u,h]of[[r,0],[o,12]]){const f=new Ht(u,n);f.receiveShadow=!0,f.castShadow=!1,f.raycast=c,l.addLevel(f,h)}return l}function zb(i){const t=Ot;Ot=on;try{return i()}finally{Ot=t}}function y0(i,t){i.band(0,[[.07,.07],[1-.07,.07],[1-.07,t-.07],[.07,t-.07],[.07,.07]],.05,.05,.5)}function Hb(i,t,e){const n=Math.max(2,Math.round((e-t)/.85)),a=(e-t)/n,s=[[.5,t-.05]];for(let r=0;r<=n;r++)s.push([.5+(r%2?.13:-.13),t+r*a]);s.push([.5,e+.05]),i.stem(s,.07,{w1:.06});for(let r=0;r<n;r++){const o=r%2?-1:1,l=t+(r+.5)*a,c=.5+o*.17,u=fo(c,l,.15,1.1,o>0?Math.PI:0,o);i.band(0,u,.065,.03,.62);const h=u[u.length-1];i.disc(0,h[0],h[1],.035,.72),i.beads(fo(c,l,.1,.75,o>0?Math.PI:0,o,50),.022,.014,7,.08,.9),i.line(u.slice(4,-8),.008,.45),i.leaf([[.5,l-a*.32],[.5-o*.2,l-a*.26],[.5-o*.33,l-a*.02],[.5-o*.27,l+a*.26]],.24,{lobes:5,curl:.04,curlDir:o>0?-1:1,flip:o>0}),i.leaf([[.5,l+a*.3],[.5+o*.16,l+a*.42],[.5+o*.3,l+a*.44]],.12,{lobes:3,curl:.02,curlDir:o>0?1:-1,level:.62}),r%2===0&&i.flower(.5-o*.24,l+a*.36,.08,{rot:r})}}function Oc(i,t,e,n){for(let a=0;a<4;a++){const s=Math.PI/4+a*Math.PI/2,r=Math.cos(s),o=Math.sin(s),l=(u,h)=>[t+r*u-o*h,e+o*u+r*h];i.leaf([l(n*.5,0),l(n*.85,n*.12),l(n*1.15,n*.05),l(n*1.28,-n*.12)],n*.5,{lobes:4,curl:n*.12,curlDir:1});const c=s+Math.PI/4;i.bud(t+Math.cos(c)*n*.62,e+Math.sin(c)*n*.62,c,n*.45)}i.flower(t,e,n*.62,{n:8,rot:Math.PI/8})}function Td(i){return t=>{y0(t,i);for(const e of[1,i-1])t.band(0,[[.07,e],[.93,e]],.045,.045,.5);Oc(t,.5,.53,.32),Oc(t,.5,i-.53,.32),Hb(t,1.12,i-1.12)}}function Gb(i){y0(i,1),Oc(i,.5,.5,.33)}const Vb={pilaster:{aspect:3.4,stone:!0,design:Td(3.4)},rosette:{aspect:1,stone:!0,design:Gb},frieze:{aspect:7.2,stone:!1,design:Td(7.2)}},Rl=new Map;function Wb(i,t,e){const n=`${i}:${t}`;return Rl.has(n)||Rl.set(n,zb(()=>jb(i,t,e))),Rl.get(n)}function jb(i,t,e){const{aspect:n,stone:a,design:s}=Vb[i],r=t*.05,o=a?Fc():_0(e.map.image),l=Au(s,n,o,a?{depthRatio:.05,tile:t/on/.3,aoK:2.4,aoMin:.45,bg:.8,grooveDark:.4}:{depthRatio:.05,tile:t/on/1.5}),c=t*n,u=(h,f,d)=>{const g=new vn(t,c,h,f),_=g.attributes.position,p=g.attributes.uv;for(let m=0;m<_.count;m++){const y=p.getX(m),v=1-p.getY(m);_.setZ(m,d?x0(l,y,v)*d:0),p.setXY(m,y,v)}return g.computeBoundingSphere(),g};return{hi:u(64,Math.round(64*n),r),lo:u(1,1,0),mat:new De({color:a?Xb:e.color,map:l.map,normalMap:l.normalMap})}}const Xb=15913100;function io(i,t,e=null){const{hi:n,lo:a,mat:s}=Wb(i,t,e),r=new du,o=()=>{};for(const[l,c]of[[n,0],[a,18]]){const u=new Ht(l,s);u.receiveShadow=!0,u.castShadow=!1,u.raycast=o,r.addLevel(u,c)}return r}const qb="/fp-grafkom/assets/arjuna-O9htF_lr.png",Yb="/fp-grafkom/assets/arjuna2-BWDKp_jy.png",Kb="/fp-grafkom/assets/bima-C_EkEiM_.png",$b="/fp-grafkom/assets/rahwana-BYi0G_us.png",Jb="/fp-grafkom/assets/raksasa-Bncm7oxV.png",Zb="/fp-grafkom/assets/semar-F_W1JsvL.png",Qb="/fp-grafkom/assets/gunungan-DBia1vZV.png";function b0(i=1.6,t=.9,e=.75){const n=new xt;B(n,i,.06,t,A.wood,0,e-.03,0);for(const a of[-1,1])for(const s of[-1,1])B(n,.07,e-.06,.07,A.woodDark,a*(i/2-.08),(e-.06)/2,s*(t/2-.08));return n}function Bc(){const i=new xt;B(i,.46,.05,.46,A.wood,0,.45,0);for(const t of[-1,1])for(const e of[-1,1])B(i,.05,.43,.05,A.woodDark,t*.19,.215,e*.19);return B(i,.46,.5,.05,A.wood,0,.73,-.2),i}function M0(){const i=new xt;i.add(b0());for(const t of[-.4,.4])dt(i,Bc(),t,0,.75,Math.PI),dt(i,Bc(),t,0,-.75);return i}function po(i=1.9,t=1.3,e=!1){const n=new xt;if(B(n,i,.4,t,A.wood,0,.2,0),B(n,i-.1,.14,t-.1,A.white,0,.47,0),B(n,.35,.1,t*.6,A.white,-i/2+.3,.59,0),!e)return n;const a=2.1;for(const s of[-1,1])for(const r of[-1,1])B(n,.07,a,.07,A.woodDark,s*(i/2-.03),a/2,r*(t/2-.03));er(n,i/2-.03,t/2-.03,.08,.12,a,A.woodDark),B(n,i-.1,a-.5,.02,A.cloth,0,a/2+.2,-t/2+.04),B(n,i,.3,.03,A.cloth,0,a-.2,t/2),B(n,i+.02,.03,.035,A.gold,0,a-.34,t/2,{cast:!1});for(const s of[-1,1])B(n,.03,a-.3,.3,A.cloth,s*(i/2-.03),a/2+.1,t/2-.2);B(n,i-.18,.1,t-.18,A.velvet,0,.59,0),B(n,i-.26,.08,t-.26,A.white,0,.68,0);for(let s=0;s<3;s++){const r=.765+s*.09;B(n,.34-s*.03,.085,.7-s*.06,s%2?A.velvetGreen:A.velvet,-i/2+.33,r,0);for(const o of[-1,1])B(n,.35-s*.03,.09,.02,A.gold,-i/2+.33,r,o*(.35-s*.03),{cast:!1})}for(const s of[-1,1]){const r=Nt(n,.065,.065,.8,A.velvetGreen,.25,.785,s*.32,12);r.rotation.z=Math.PI/2;for(const o of[-1,1]){const l=Nt(n,.068,.068,.02,A.gold,.25+o*.4,.785,s*.32,12,{cast:!1});l.rotation.z=Math.PI/2}}return n}function zc(){const i=new xt,t=1.2,e=.55,n=e/2;B(i,t,1.85,e,A.woodDark,0,.1+.925,0,{solid:!0});for(const r of[-1,1])for(const o of[-1,1])B(i,.1,.1,.1,A.wood,r*(t/2-.06),.05,o*(e/2-.06));B(i,t+.1,.08,e+.08,A.wood,0,1.99,0),B(i,t+.04,.06,e+.04,A.wood,0,.13,0);const a=new wn;a.moveTo(-.45,0),a.lineTo(.45,0),a.quadraticCurveTo(.3,.06,.18,.1),a.quadraticCurveTo(.06,.24,0,.26),a.quadraticCurveTo(-.06,.24,-.18,.1),a.quadraticCurveTo(-.3,.06,-.45,0);const s=new Ht(new ca(a,{depth:.04,bevelEnabled:!1}),A.woodDark);s.position.set(0,2.03,n-.02),s.castShadow=!0,i.add(s),Se(i,.035,A.gold,0,2.2,n+.03,{detail:1,cast:!1});for(const r of[-1,1]){const o=r*.29;B(i,.54,1.72,.02,A.wood,o,1.04,n+.01,{cast:!1}),B(i,.4,.86,.012,A.milkGlass,o,1.38,n+.024,{cast:!1});for(const l of[-1,0,1])B(i,.4,.015,.016,A.woodDark,o,1.38+l*.22,n+.028,{cast:!1});B(i,.015,.86,.016,A.woodDark,o,1.38,n+.028,{cast:!1}),B(i,.4,.5,.03,A.woodDark,o,.56,n+.025,{cast:!1}),B(i,.3,.38,.02,A.wood,o,.56,n+.045,{cast:!1}),B(i,.03,.12,.03,A.brass,-r*.06,1,n+.04,{cast:!1})}return B(i,.02,1.72,.02,A.black,0,1.04,n+.022,{cast:!1}),i}function tM(i=1.8){const t=new xt;B(t,i,.06,.55,A.woodLight,0,.45,0);for(const e of[-1,1])for(const n of[-1,1])B(t,.06,.42,.06,A.woodDark,e*(i/2-.1),.21,n*.2);return t}function S0(){const i=new xt;B(i,2.8,.02,3.2,A.mat,0,.01,0,{cast:!1}),B(i,1.2,.05,.8,A.wood,0,.38,0);for(const t of[-1,1])for(const e of[-1,1])B(i,.06,.36,.06,A.woodDark,t*.5,.18,e*.3);for(const[t,e]of[[0,.85],[0,-.85],[.95,0],[-.95,0]])B(i,.5,.08,.5,A.cloth,t,.06,e);Nt(i,.07,.09,.16,A.white,-.2,.49,0,10);for(const t of[.1,.3])Nt(i,.04,.035,.07,A.white,t,.445,.1,8);return Xt(i,"lesehan")}const w0=[-1,0,1,2,3,4,5];function E0(){const i=new xt;B(i,.5,.1,2.3,A.woodDark,-1.1,.05,0);for(const a of[-1,1])B(i,.12,1.9,.12,A.cloth,-1.1,.95,a*1.05);B(i,.16,.16,2.3,A.cloth,-1.1,1.9,0);const t=[];for(const a of[-1,1]){const s=a>0?.38:.46,r=dt(i,new xt,-1.1,1.9,a*.5),o=Nt(r,s,s,.1,A.brass,0,-.72,0,20);o.rotation.z=Math.PI/2,Se(o,.09,A.brass,0,-.08,0,{detail:1}),Nt(r,.01,.01,.3,A.black,0,-.15,0,4,{cast:!1}),r.userData.kind=a>0?"kempul":"gong",t.push(Xt(r,"gong"))}const e=[];for(const a of[-.2,.55])for(const s of[-.65,.65]){B(i,.42,.28,1,A.cloth,a,.14,s);const r=[];for(let o=0;o<7;o++){const l=B(i,.3,.03,.09,A.brass,a,.3,s-.4+o*.133,{cast:!1});l.userData.step=w0[o],l.userData.restY=l.position.y,r.push(Xt(l,"saron"))}e.push(r)}B(i,.3,.15,.5,A.woodDark,1.15,.075,0);const n=Nt(i,.17,.22,.65,A.woodLight,1.15,.36,0,12);return n.rotation.x=Math.PI/2,Xt(n,"kendang"),i.userData.gongs=t,i.userData.bars=e,i.userData.kendang=n,Xt(i,"gamelan")}function Hc(i=A.cloth,t=!1){const e=new xt;B(e,.42,.08,.38,A.woodDark,0,.04,0),B(e,.44,.02,.4,A.gold,0,.085,0,{cast:!1}),B(e,.32,.12,.28,i,0,.15,.02);const n=Nt(e,.14,.16,.1,i,0,.25,-.02,12);n.scale.z=.8;const a=Nt(e,.085,.11,.22,t?i:A.skin,0,.41,-.02,12);a.scale.z=.75,Nt(e,.11,.115,.04,A.gold,0,.31,-.02,12,{cast:!1}),t&&Nt(e,.087,.09,.06,A.skin,0,.51,-.02,12);const s=new Ht(new Mn(.07,.01,6,16),A.gold);s.position.set(0,.5,-.005),s.rotation.x=Math.PI/2-.35,e.add(s);for(const o of[-1,1]){const l=Nt(e,.025,.022,.16,A.skin,o*.11,.44,0,8);l.rotation.z=o*.15;const c=Nt(e,.022,.02,.15,A.skin,o*.08,.33,.08,8);c.rotation.x=1.2,Nt(e,.026,.026,.02,A.gold,o*.105,.37,.03,8,{cast:!1})}if(Nt(e,.03,.035,.05,A.skin,0,.555,-.02,8),Se(e,.075,A.skin,0,.63,-.01,{detail:1}).scale.set(.9,1.08,.95),t){Se(e,.075,A.black,0,.66,-.03,{detail:1}).scale.set(.95,.85,.95),Se(e,.055,A.black,0,.64,-.1,{detail:1});for(let o=-2;o<=2;o++)Se(e,.012,A.gold,o*.025,.72+(2-Math.abs(o))*.012,-.02,{cast:!1})}else Nt(e,.072,.078,.12,A.black,0,.71,-.015,12),Nt(e,.079,.079,.02,A.gold,0,.66,-.015,12,{cast:!1}),Se(e,.014,A.gold,0,.7,.06,{cast:!1});return Xt(e,"loro-blonyo")}const T0={arjuna:[qb,700/566],arjuna2:[Yb,482/504],bima:[Kb,652/720],rahwana:[$b,510/720],raksasa:[Jb,611/566],semar:[Zb,556/565],gunungan:[Qb,363/720]},eM=new Kf,Pl=new Map;function nM(i){if(!Pl.has(i)){const t=eM.load(T0[i][0]);t.colorSpace=ze,t.anisotropy=8,Pl.set(i,{mat:new De({map:t,alphaTest:.5,side:Pe}),distance:new Yf({map:t,alphaTest:.5,side:Pe}),depth:new yu({map:t,alphaTest:.5,depthPacking:ru,side:Pe})})}return Pl.get(i)}function Br(i,t,e=!1){const n=new xt,{mat:a,distance:s,depth:r}=nM(i),o=new Ht(new vn(t*T0[i][1],t),a);return o.position.y=t/2,e&&(o.scale.x=-1),o.castShadow=!0,o.customDistanceMaterial=s,o.customDepthMaterial=r,n.add(o),n}const Ru=new De({color:15128244});Ru.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
	objectNormal = -objectNormal;`)};Ru.customProgramCacheKey=()=>"kelir-back";function A0(){const i=new xt,t=2.4,e=1.95,n=.45,a=(e+n)/2;for(const[f,d,g]of[[A.white,.002,0],[Ru,-.002,Math.PI]]){const _=new Ht(new vn(t,e-n),f);_.position.set(0,a,d),_.rotation.y=g,_.receiveShadow=!0,i.add(_)}B(i,t,.13,.026,A.black,0,e-.065,0,{cast:!1});for(const f of[-1,1])B(i,.04,e-n,.026,A.cloth,f*(t/2-.02),a,0,{cast:!1});B(i,t+.26,.09,.09,A.woodDark,0,e+.06,0);for(const f of[-1,1])B(i,.09,e+.1,.09,A.woodDark,f*(t/2+.1),(e+.1)/2,0),Se(i,.05,A.gold,f*(t/2+.1),e+.15,0,{detail:1});for(const[f,d]of[[.33,.08],[.15,.2]]){const g=Nt(i,.12,.12,t+.1,A.banana,0,f,d,12);g.rotation.z=Math.PI/2}const s=[["bima",.98,.84,.095,!1],["arjuna2",.74,.6,.105,!1],["semar",.5,.36,.115,!1],["rahwana",.98,-.86,.095,!0],["raksasa",.66,-.6,.105,!0]];for(const[f,d,g,_,p]of s)dt(i,Br(f,d,p),g,.4,_);const r=[dt(i,Br("raksasa",.74,!0),-.42,.4,.2),dt(i,Br("arjuna",.8,!1),.48,.4,.21),dt(i,Br("gunungan",1,!1),0,.4,.16)];for(const f of r)f.userData.rest=f.position.clone();const o=dt(i,new xt,-.95,0,.85);B(o,.95,.42,.5,A.woodDark,0,.21,0),B(o,.97,.05,.52,A.wood,0,.445,0),B(o,.95,.02,.012,A.gold,0,.36,.256,{cast:!1});for(let f=0;f<3;f++)B(o,.12,.16,.006,A.brass,.47,.25,-.12+f*.12,{cast:!1});const l=Nt(o,.025,.03,.14,A.woodDark,-.2,.495,.05,8);l.rotation.z=Math.PI/2,B(i,.04,.04,.8,A.woodDark,0,2,.4,{cast:!1}),Nt(i,.006,.006,.5,A.black,0,1.75,.8,4,{cast:!1});const c=Nt(i,.08,.05,.1,A.brass,0,1.45,.8,8,{cast:!1});B(c,.03,.03,.1,A.brass,0,.03,.06,{cast:!1});const u=Nt(i,0,.022,.06,A.flame,0,1.53,.86,6,{cast:!1});u.visible=!1;const h=new tr(16757596,0,6,2);return h.position.set(0,1.55,.86),h.shadow.mapSize.set(1024,1024),h.shadow.camera.near=.05,h.shadow.camera.far=4,h.shadow.bias=-.002,i.add(h),Xt(c,"blencong"),i.userData.puppets=r,i.userData.blencong=h,i.userData.flame=u,Xt(i,"wayang")}const iM="/fp-grafkom/assets/suriosubroto-pemandangan-3iaPKvWm.jpg",aM="/fp-grafkom/assets/raden-saleh-merapi-C9kYzknj.jpg",sM="/fp-grafkom/assets/wayang-beber-remeng-D3hdunNM.jpg",rM="/fp-grafkom/assets/pakubuwana-x-B1reiJM8.jpg",oM="/fp-grafkom/assets/ratu-pakubuwana-BaHEzd-C.jpg",lM="/fp-grafkom/assets/keluarga-pakubuwana-x-DQarvN8I.jpg",zn=(i,t)=>new st(i,t),cM=new P(0,1,0);function We(i,t,e,n,a,s,r=!0){const o=new Ht(t,e);return o.position.set(n,a,s),o.castShadow=r,o.receiveShadow=!0,i.add(o),o}function Ge(i,t,e,n=0,a=0,s=0,r=18,o=!0){return We(i,new Qs(t.map(([l,c])=>zn(l,c)),r),e,n,a,s,o)}function Ln(i,t,e,n,a=0,s=0,r=0,o=!0){const l=new ca(t,{depth:e,bevelEnabled:!1,curveSegments:10});return We(i,l,n,a,s,r,o)}function Ad(i,t,e,n,a,s=8,r=!0){const o=new P().subVectors(e,t),l=Nt(i,n,n,o.length(),a,(t.x+e.x)/2,(t.y+e.y)/2,(t.z+e.z)/2,s,{cast:r});return l.quaternion.setFromUnitVectors(cM,o.normalize()),l}const uM=i=>new wn(i.map(([t,e])=>zn(t,e)));function ss(i,t){const e=new wn;return e.moveTo(-i/2,0),e.lineTo(i/2,0),e.quadraticCurveTo(i*.42,t*.35,i*.22,t*.45),e.quadraticCurveTo(i*.12,t*.95,0,t),e.quadraticCurveTo(-i*.12,t*.95,-i*.22,t*.45),e.quadraticCurveTo(-i*.42,t*.35,-i/2,0),e}const Cl=new Map,$a=(i,t)=>(Cl.has(i)||Cl.set(i,t()),Cl.get(i));function hM(i,t,e,n,a,s){const r=le(n);for(let o=0;o<a;o++){const l=r()<.5?255:0;i.fillStyle=`rgba(${l},${l},${l},${s})`,i.fillRect(r()*t,r()*e,1+r()*2,1+r()*2)}}function R0(i){const[e,n]=tn(256,256);if(n.fillStyle="#ead8b0",n.fillRect(0,0,256,256),i==="kawung"){n.fillStyle="#4a2a14",n.fillRect(0,0,256,256);for(let o=0;o<=4;o++)for(let l=0;l<=4;l++){const c=o*64,u=l*64;n.fillStyle="#d9b77e";for(let h=0;h<4;h++)n.beginPath(),n.ellipse(c+Math.cos(h*Math.PI/2)*64*.26,u+Math.sin(h*Math.PI/2)*64*.26,64*.22,64*.12,h*Math.PI/2,0,Math.PI*2),n.fill();n.fillStyle="#8a4a1e",n.beginPath(),n.arc(c,u,64*.06,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(c+64/2,u+64/2,64*.05,0,Math.PI*2),n.fill()}return Ke(e)}const a=256/2;n.save();for(let s=-2*256;s<2*256;s+=a){n.fillStyle="#5c3418",n.beginPath(),n.moveTo(s,0),n.lineTo(s+a*.55,0),n.lineTo(s+a*.55+256,256),n.lineTo(s+256,256),n.fill(),n.strokeStyle="#ead8b0",n.lineWidth=5;for(let r=-2;r<6;r++){const o=s+a*.27+r*64,l=r*(256/4);n.beginPath(),n.moveTo(o-14,l-14),n.bezierCurveTo(o+18,l-18,o-18,l+18,o+14,l+14),n.stroke()}n.fillStyle="#8a4a1e";for(let r=-2;r<6;r++){const o=s+a*.78+r*64,l=r*(256/4)+256/8;n.beginPath(),n.moveTo(o,l-7),n.lineTo(o+7,l),n.lineTo(o,l+7),n.lineTo(o-7,l),n.fill()}}return n.restore(),Ke(e)}function P0(){const[n,a]=tn(256,256),s=le(23);for(let r=0;r<16;r++)for(let o=0;o<16;o++){const l=(r+o)%2===0,c=.9+s()*.15,u=l?[214,190,128]:[186,158,98];a.fillStyle=`rgb(${u.map(h=>Math.round(h*c)).join(",")})`,a.fillRect(r*16,o*16,16,16),a.fillStyle="rgba(80,55,20,0.25)",l?a.fillRect(r*16,o*16,16,1.5):a.fillRect(r*16,o*16,1.5,16)}a.fillStyle="rgba(150,40,30,0.35)";for(let r=0;r<16;r+=6)a.fillRect(0,r*16,256,16);return Ke(n)}function dM(){const[e,n]=tn(512,256);n.fillStyle="#f4f2ea",n.fillRect(0,0,512,256);const a="#24448f";n.fillStyle=a;for(const[s,r]of[[8,10],[26,4],[234,10],[222,3]])n.fillRect(0,s,512,r);for(let s=0;s<512;s+=32)n.beginPath(),n.moveTo(s,222),n.lineTo(s+16,192),n.lineTo(s+32,222),n.fill();n.strokeStyle=a,n.lineWidth=3,n.beginPath();for(let s=0;s<=512;s+=8)n.lineTo(s,120+Math.sin(s/512*Math.PI*6)*30);n.stroke();for(let s=0;s<6;s++){const r=(s+.5)*85.33333333333333,o=120+Math.sin((s+.5)/6*Math.PI*6)*30;for(let l=0;l<6;l++){const c=l/6*Math.PI*2;n.beginPath(),n.ellipse(r+Math.cos(c)*12,o+Math.sin(c)*12,10,6,c,0,Math.PI*2),n.fill()}n.fillStyle="#f4f2ea",n.beginPath(),n.arc(r,o,5,0,Math.PI*2),n.fill(),n.fillStyle=a}return Ke(e)}function fM(){const[t,e]=tn(256,256);e.fillStyle="#efe6cf",e.fillRect(0,0,256,256),e.translate(256/2,256/2),e.fillStyle="#2a2018",e.font="bold 26px serif",e.textAlign="center",e.textBaseline="middle",["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((s,r)=>{const o=r/12*Math.PI*2;e.save(),e.translate(Math.sin(o)*96,-Math.cos(o)*96),e.rotate(o),e.fillText(s,0,0),e.restore()});for(let s=0;s<60;s++){const r=s/60*Math.PI*2,o=s%5?118:112;e.lineWidth=s%5?1:3,e.strokeStyle="#2a2018",e.beginPath(),e.moveTo(Math.sin(r)*o,-Math.cos(r)*o),e.lineTo(Math.sin(r)*124,-Math.cos(r)*124),e.stroke()}const a=(s,r,o)=>{e.lineWidth=o,e.beginPath(),e.moveTo(0,0),e.lineTo(Math.sin(s)*r,-Math.cos(s)*r),e.stroke()};return a(10.17/12*Math.PI*2,55,6),a(10/60*Math.PI*2,85,4),e.beginPath(),e.arc(0,0,7,0,Math.PI*2),e.fill(),Ke(t)}const pM=new Kf,Do=i=>$a(`img:${i}`,()=>{const t=pM.load(i);return t.colorSpace=ze,t.anisotropy=8,new De({map:t,color:16777215})}),C0=(i,t,e={})=>$a(`mat:${i}`,()=>new De({map:$a(i,t),...e}));function mo(i,t,e,n,a={}){const s=$a(i,t).clone();return s.repeat.set(e,n),s.needsUpdate=!0,new De({map:s,...a})}function Lo(i,t,e,{frame:n=.07,crown:a=!1}={}){const s=new xt,r=.045,o=n;for(const l of[-1,1])B(s,i+2*o,o,r,A.woodDark,0,l*(t/2+o/2),r/2),B(s,o,t,r,A.woodDark,l*(i/2+o/2),0,r/2),B(s,i+.02,.012,.012,A.gold,0,l*(t/2+.002),r-.006,{cast:!1}),B(s,.012,t,.012,A.gold,l*(i/2+.002),0,r-.006,{cast:!1}),B(s,i+2*o+.02,.018,r+.012,A.wood,0,l*(t/2+o),r/2,{cast:!1});return We(s,new vn(i,t),e,0,0,r-.015,!1),B(s,i,t,.01,A.woodDark,0,0,.005,{cast:!1}),a&&(Ln(s,ss(i*.55,.16),.03,A.woodDark,0,t/2+o,.008),Se(s,.025,A.gold,0,t/2+o+.1,.045,{detail:1,cast:!1})),s}function k0(){return Xt(Lo(1.4,.962,Do(iM),{frame:.09,crown:!0}),"lukisan-pemandangan")}function D0(){return Xt(Lo(.72,.489,Do(aM),{frame:.07}),"lukisan-raden-saleh")}function L0(){return Xt(Lo(.8,.721,Do(sM),{frame:.08,crown:!0}),"lukisan-wayang")}const mM={pria:{url:rM,size:[.42,.52]},wanita:{url:oM,size:[.42,.52]},keluarga:{url:lM,size:[.44,.64]}};function za(i="pria"){const{url:t,size:e}=mM[i];return Xt(Lo(...e,Do(t),{frame:.06,crown:!0}),"foto-sepia")}function gM(){const[e,n]=tn(128,512),a=le(13);n.fillStyle="#4a4c52",n.fillRect(0,0,128,512);for(let s=0;s<26;s++){const r=a()*128,o=3+a()*9,l=2+Math.floor(a()*5),c=a()*Math.PI*2,u=150+Math.floor(a()*90);n.strokeStyle=`rgba(${u},${u},${u+8},${.35+a()*.45})`,n.lineWidth=.8+a()*2.2;for(const h of[-128,0,128]){n.beginPath();for(let f=0;f<=512;f+=4){const d=r+h+Math.sin(f/512*Math.PI*2*l+c)*o+Math.sin(f/512*Math.PI*2*(l*3)+c)*o*.25;f===0?n.moveTo(d,f):n.lineTo(d,f)}n.stroke()}}return hM(n,128,512,4,3e3,.08),Ke(e)}const Gc=(i,t,e)=>$a(`pamor:${i}`,()=>{const n=$a("pamor",gM).clone();return n.repeat.set(t,e),n.offset.set(.5,0),n.needsUpdate=!0,new di({map:n,specular:10132122,shininess:70})});function I0(i,t,e,n){const s=[],r=[];for(let u=0;u<=80;u++){const h=u/80,f=h*i,g=n*Math.min(1,h*6)*(1-h*.6)*Math.sin(e*Math.PI*Math.min(h/.92,1)),_=t/2*Math.pow(1-h,.7)*(1+.25*Math.exp(-h*18)),p=h<.12?t*.18*(1-h/.12):0,m=h<.1?Math.abs(Math.sin(h*90))*t*.12:0;s.push(zn(g-_-m,f)),r.push(zn(g+_+p,f))}const o=new wn([...s,...r.reverse()]),l=.0035,c=new ca(o,{depth:l,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0012,bevelSegments:1,curveSegments:4});return c.translate(0,0,-l/2),c}function U0(i=13){const t=Xt(new xt,"keris"),e=.34,n=.04,a=Ge(t,[[0,0],[.016,.004],[.02,.03],[.017,.06],[.021,.08],[.014,.095],[0,.098]],A.ebony,0,0,0,10);a.scale.z=.75,a.rotation.z=.12,Nt(t,.021,.02,.014,A.gold,.006,.104,0,10,{cast:!1});for(let l=0;l<8;l++){const c=l/8*Math.PI*2;Se(t,.004,A.cloth,.006+Math.cos(c)*.02,.104,Math.sin(c)*.02,{cast:!1})}const s=new wn([zn(-.022,0),zn(.03,0),zn(.034,.006),zn(.026,.011),zn(-.024,.011),zn(-.03,.004)]),r=new ca(s,{depth:.008,bevelEnabled:!1});r.translate(0,0,-.004),We(t,r,Gc("ganja",20,6),.006,.111,0);const o=We(t,I0(e,n,i,.009),Gc("bilah",20,2.6),.006,.122,0);return o.castShadow=!0,t}function Vc(i=A.gold){const t=new xt,e=Nt(t,.013,.017,.085,A.ebony,.01,-.045,0,8);e.rotation.z=-.28,Nt(t,.02,.02,.014,A.gold,0,-.092,0,10);const n=new wn;n.moveTo(-.11,0),n.quadraticCurveTo(-.09,.035,-.03,.03),n.quadraticCurveTo(.01,.048,.05,.034),n.quadraticCurveTo(.1,.028,.12,.046),n.quadraticCurveTo(.11,-.012,.05,-.03),n.lineTo(-.04,-.03),n.quadraticCurveTo(-.1,-.026,-.11,0),Ln(t,n,.034,A.woodLight,-.005,-.13,-.017),B(t,.032,.34,.022,A.woodLight,0,-.33,0),B(t,.038,.28,.028,i,0,-.33,0);for(let a=0;a<4;a++)B(t,.04,.006,.03,A.woodDark,0,-.22-a*.07,0,{cast:!1});return Nt(t,.019,.004,.05,i,0,-.5,0,8),t}function N0(){const i=Xt(new xt,"keris"),t=.9,e=new wn;e.moveTo(-t/2,0),e.lineTo(t/2,0),e.lineTo(t/2,.3),e.quadraticCurveTo(t*.48,.5,t*.3,.5),e.quadraticCurveTo(t*.2,.52,t*.15,.62),e.quadraticCurveTo(t*.08,.8,0,.82),e.quadraticCurveTo(-t*.08,.8,-t*.15,.62),e.quadraticCurveTo(-t*.2,.52,-t*.3,.5),e.quadraticCurveTo(-t*.48,.5,-t/2,.3),e.closePath(),Ln(i,e,.035,A.woodDark,0,0,0);const n=(a,s=.035)=>Ln(i,a,.008,A.gold,0,0,s,!1);n(ss(.18,.24)).position.y=.55;for(const a of[-1,1]){const s=uM([[0,0],[a*.2,.08],[a*.3,.02],[a*.22,-.01],[a*.12,.02]]);n(s).position.y=.58}return Se(i,.03,A.gold,0,.6,.05,{detail:1,cast:!1}),B(i,.84,.05,.14,A.wood,0,.04,.07),B(i,.84,.02,.012,A.gold,0,.06,.142,{cast:!1}),B(i,.7,.03,.06,A.wood,0,.4,.05),dt(i,Vc(A.gold),-.25,.62,.1),dt(i,Vc(A.silver),.25,.62,.1),B(i,.08,.05,.06,A.wood,0,.09,.1),dt(i,U0(13),0,.115,.1),i}function F0(){const i=Xt(new xt,"tombak");B(i,.92,.1,.36,A.woodDark,0,.05,0,{solid:!0});for(const t of[-1,1])B(i,.07,1.32,.07,A.woodDark,t*.42,.71,0);B(i,.98,.09,.13,A.wood,0,1.36,0),B(i,.9,.06,.1,A.wood,0,.72,0);for(const t of[-1,1])Se(i,.045,A.gold,t*.46,1.44,0,{detail:1});Ln(i,ss(.5,.22),.03,A.woodDark,0,1.4,-.015),Se(i,.03,A.gold,0,1.52,.03,{detail:1,cast:!1});for(let t=0;t<5;t++){const e=-.3+t*.15,n=2.35+t%2*.08;Nt(i,.014,.016,n-.1,t===2?A.cloth:A.wood,e,.1+(n-.1)/2,0,6),Nt(i,.024,.02,.05,A.gold,e,n,0,8),t===2?We(i,I0(.28,.045,7,.006),Gc("tombak",18,3),e,n+.02,0):(Ge(i,[[.02,0],[.034,.06],[.028,.16],[.012,.24],[0,.27]],A.ebony,e,n+.025,0,10),Nt(i,0,.03,.07,A.cloth,e,n-.06,0,8,{cast:!1}))}return i}function O0(){const i=Xt(new xt,"jam-bandul"),t=.42,e=.16;B(i,t,1.05,.02,A.ebony,0,.525,.01);for(const l of[-1,1])B(i,.035,1.05,e,A.woodDark,l*(t/2-.0175),.525,e/2);B(i,t,.44,e,A.woodDark,0,.83,e/2),B(i,t,.08,e,A.woodDark,0,.04,e/2),B(i,t+.06,.04,e+.04,A.wood,0,1.07,e/2),B(i,t+.06,.04,e+.04,A.wood,0,0,e/2),Ln(i,ss(.4,.22),.05,A.woodDark,0,1.09,e/2-.025);for(const l of[-1,0,1])Se(i,l?.022:.03,A.gold,l*.2,l?1.12:1.33,e/2,{detail:1});We(i,new la(.145,32),C0("clock",fM),0,.84,e+.002,!1),We(i,new Mn(.152,.012,6,32),A.gold,0,.84,e+.004,!1),B(i,.3,.025,.02,A.wood,0,.6,e+.005,{cast:!1}),B(i,.3,.025,.02,A.wood,0,.09,e+.005,{cast:!1}),We(i,new vn(.33,.5),A.glass,0,.345,e+.003,!1);const n=.38,a=dt(i,new xt,0,.6,e/2);B(a,.012,n,.006,A.gold,0,-n/2,0,{cast:!1});const s=Nt(a,.055,.055,.012,A.gold,0,-n,0,20,{cast:!1});s.rotation.x=Math.PI/2;const r=Math.sqrt(9.81/n);let o=0;return i.userData.tick=l=>{o+=l,a.rotation.z=.12*Math.sin(r*o)},i}function B0(){const i=Xt(new xt,"pangilon"),t=(e,n)=>{const a=new wn;return a.moveTo(-e/2,0),a.lineTo(e/2,0),a.lineTo(e/2,n-e/2),a.absarc(0,n-e/2,e/2,0,Math.PI,!1),a.closePath(),a};Ln(i,t(.56,.86),.035,A.woodDark,0,0,0),Ln(i,t(.48,.79),.006,A.gold,0,.035,.035,!1),We(i,new xu(t(.44,.75),16),A.mirror,0,.055,.043,!1),Ln(i,ss(.42,.2),.03,A.woodDark,0,.8,.005),Se(i,.028,A.gold,0,.93,.04,{detail:1,cast:!1});for(const e of[-1,1])Se(i,.022,A.gold,e*.28,.02,.03,{detail:1,cast:!1});return i}function z0(){const i=Xt(new xt,"kinangan");Ge(i,[[0,0],[.07,0],[.08,.01],[.13,.04],[.15,.06],[.14,.065],[0,.03]],A.gold,0,0,0,24);const t=le(31);for(let e=0;e<4;e++){const n=e/4*Math.PI*2+.4,a=Math.cos(n)*.07,s=Math.sin(n)*.07;Ge(i,[[0,0],[.025,0],[.03,.02],[.026,.045],[0,.045]],A.gold,a,.03,s,12),Ge(i,[[.028,0],[.024,.012],[.008,.02],[.006,.032],[0,.034]],A.gold,a,.075,s,12)}for(let e=0;e<5;e++){const n=Se(i,.04,A.leafDark,-.02+t()*.04,.05+e*.006,-.01+t()*.02,{cast:!1});n.scale.set(1,.12,.6),n.rotation.y=t()*Math.PI}return i}function _M(){const i=Xt(new xt,"kinangan");return Ge(i,[[0,0],[.06,0],[.055,.02],[.03,.08],[.045,.12],[.1,.17],[.095,.175],[.03,.13],[0,.13]],A.gold,0,0,0,20),i}function H0(i=2.4,t=1.2){const e=Xt(new xt,"klasa");return B(e,i,.012,t,mo("klasa",P0,i/.6,t/.6),0,.006,0,{cast:!1}),e}function G0(i=1.9,t=.95){const e=Xt(new xt,"amben"),n=.45;B(e,i,.06,t,A.wood,0,n-.03,0);for(const s of[-1,1])B(e,i,.1,.05,A.woodDark,0,n-.1,s*(t/2-.025)),B(e,.05,.1,t,A.woodDark,s*(i/2-.025),n-.1,0);for(const s of[-1,0,1])for(const r of[-1,1])B(e,.08,n-.06,.08,A.woodDark,s*(i/2-.06),(n-.06)/2,r*(t/2-.06));B(e,i-.08,.012,t-.08,mo("klasa",P0,i/.6,t/.6),0,n+.006,0,{cast:!1});const a=B(e,.55,.1,.32,mo("kawung",()=>R0("kawung"),1,.6),-i/2+.35,n+.06,-.15);return a.rotation.y=.08,dt(e,z0(),i/2-.35,n+.012,.05),dt(e,_M(),i/2-.25,0,t/2+.25),e}function V0(){const i=Xt(new xt,"gawangan"),t=1.3,e=1.5;for(const l of[-1,1])B(i,.08,.06,.46,A.woodDark,l*t/2,.03,0),B(i,.055,e,.055,A.wood,l*t/2,e/2,0),Ln(i,ss(.16,.18),.03,A.woodDark,l*t/2,e-.02,-.015),Se(i,.02,A.gold,l*t/2,e+.1,.02,{detail:1,cast:!1});const n=Nt(i,.022,.022,t,A.woodDark,0,e-.08,0,10);n.rotation.z=Math.PI/2;const a=Nt(i,.018,.018,t,A.woodDark,0,.32,0,8);a.rotation.z=Math.PI/2;const s=1.1,r=mo("parang",()=>R0("parang"),2.2,2,{side:Pe});for(const[l,c]of[[1,.95],[-1,1.05]]){const u=We(i,new vn(s,c),r,0,e-.08-c/2,l*.03);u.rotation.x=l*.07}const o=We(i,new Un(.03,.03,s,10,1,!0,0,Math.PI),r,0,e-.08,0,!1);return o.rotation.z=Math.PI/2,i}function ao(i=.45){const t=Xt(new xt,"guci"),e=i/.45;return Ge(t,[[0,0],[.08,0],[.09,.02],[.15,.12],[.17,.2],[.15,.3],[.08,.37],[.06,.4],[.075,.44],[.07,.45],[.05,.43]].map(([a,s])=>[a*e,s*e]),C0("porselen",dM),0,0,0,28),Nt(t,.05*e,.05*e,.005,A.ebony,0,.425*e,0,16,{cast:!1}),t}function W0(){const i=new xt,t=1.1,e=.38,n=.8;B(i,t+.06,.04,e+.04,A.wood,0,n-.02,0),B(i,t-.04,.12,.025,A.woodDark,0,n-.1,e/2-.02);for(let r=-2;r<=2;r++)Se(i,.015,A.gold,r*.2,n-.1,e/2-.005,{detail:0,cast:!1});for(const r of[-1,1])for(const o of[-1,1]){const l=Nt(i,.028,.02,n-.04,A.woodDark,r*(t/2-.05),(n-.04)/2,o*(e/2-.05),8);l.rotation.z=r*.03}B(i,t-.1,.03,e-.08,A.wood,0,.16,0),dt(i,ao(.45),-.32,n,0),dt(i,ao(.28),.34,n,.02),dt(i,ao(.36),.25,.175,0);const a=dt(i,new xt,0,n,.05);Ge(a,[[0,0],[.05,0],[.045,.03],[.1,.06],[.11,.08],[0,.07]],A.gold,0,0,0,20);const s=le(5);for(let r=0;r<18;r++){const o=s()*Math.PI*2,l=s()*.08;Se(a,.012+s()*.008,r%4?A.white:A.cloth,Math.cos(o)*l,.08+s()*.02,Math.sin(o)*l,{cast:!1})}return i}function j0(){const i=Xt(new xt,"peti"),t=.95,e=.55;B(i,t,.42,e,A.woodDark,0,.27,0,{solid:!0}),B(i,t+.04,.06,e+.04,A.wood,0,.03,0),B(i,t+.04,.1,e+.04,A.wood,0,.53,0),B(i,t-.04,.05,e-.04,A.woodDark,0,.6,0);for(const n of[-.3,.3])B(i,.05,.56,e+.05,A.gold,n,.3,0,{cast:!1});B(i,.1,.14,.012,A.gold,0,.42,e/2+.02,{cast:!1}),B(i,.02,.05,.016,A.black,0,.4,e/2+.024,{cast:!1});for(const n of[-1,1])We(i,new Mn(.045,.008,6,12,Math.PI),A.gold,n*(t/2+.02),.36,0,!1).rotation.set(Math.PI,n*Math.PI/2,0);return i}function X0(){const i=Xt(new xt,"sesaji");B(i,.56,.035,.34,A.wood,0,.3,0);for(const a of[-1,1])for(const s of[-1,1])B(i,.04,.28,.04,A.woodDark,a*.24,.14,s*.13);const t=dt(i,new xt,-.12,.318,0);Ge(t,[[0,0],[.04,0],[.035,.025],[.09,.05],[.095,.065],[0,.055]],A.gold,0,0,0,20);const e=le(77);for(let a=0;a<16;a++){const s=e()*Math.PI*2,r=e()*.07;Se(t,.011+e()*.006,a%3?A.white:A.cloth,Math.cos(s)*r,.065+e()*.015,Math.sin(s)*r,{cast:!1})}const n=dt(i,new xt,.14,.318,0);Ge(n,[[0,.03],[.05,.03],[.06,.06],[.055,.09],[.04,.1],[0,.1]],A.gold,0,0,0,16);for(let a=0;a<3;a++){const s=a/3*Math.PI*2;Nt(n,.006,.008,.03,A.gold,Math.cos(s)*.04,.015,Math.sin(s)*.04,6,{cast:!1})}Ge(n,[[.045,0],[.04,.03],[.015,.06],[.008,.08],[0,.085]],A.gold,0,.1,0,12);for(let a=0;a<3;a++)Nt(n,.002,.002,.12,A.cloth,-.02+a*.02,.24,.03,4,{cast:!1});return i}function q0(i=1.5,t=.46){const e=Xt(new xt,"tebeng");B(e,i,t,.025,A.ebony,0,t/2,.0125);for(const r of[-1,1])B(e,i,.03,.035,A.gold,0,r>0?t-.015:.015,.02,{cast:!1}),B(e,.03,t,.035,A.gold,r*(i/2-.015),t/2,.02,{cast:!1});const n=(r,o,l,c,u,h)=>{const f=[];for(let d=0;d<=40;d++){const g=d/40,_=h+c*g*u*Math.PI*2,p=l*(1-.75*g);f.push(new P(r+Math.cos(_)*p,o+Math.sin(_)*p,.03))}return f},a=(r,o)=>We(e,new Co(new Ya(r),48,o,5),A.gold,0,0,0,!1);for(const r of[-1,1])for(const[o,l,c]of[[.25,.12,1.1],[.52,.09,1]]){const u=t/2,h=n(r*o,u,l,r,c,r>0?Math.PI:0);a(h,.01),a([new P(0,.08,.03),new P(r*o*.5,u-.12,.03),h[0]],.009);const f=Se(e,.03,A.gold,r*(o+l*.8),u+.1,.03,{cast:!1});f.scale.set(1.4,.5,.4),f.rotation.z=r*.6}const s=new wn;return s.moveTo(0,.04),s.quadraticCurveTo(.09,.14,0,.36),s.quadraticCurveTo(-.09,.14,0,.04),Ln(e,s,.02,A.gold,0,0,.025,!1),Se(e,.035,A.cloth,0,.17,.05,{detail:1,cast:!1}),e}const Rd=new ja({color:16773320,side:Pe});function Pd(i){return i.material=Rd,i.userData.onMat=Rd,i.userData.offMat=A.milkGlass,i}function Y0(i=1.3){const t=Xt(new xt,"robyong");Nt(t,.012,.012,i,A.black,0,-i/2,0,4,{cast:!1});const e=-i;Ge(t,[[0,.1],[.08,.1],[.06,.06],[.035,0],[.06,-.08],[.11,-.16],[.06,-.2],[.03,-.3],[0,-.32]],A.gold,0,e,0,16);const n=[],a=Ge(t,[[.04,0],[.12,-.04],[.2,-.14],[.22,-.2],[0,-.17]],A.milkGlass,0,e-.22,0,20,!1);n.push(Pd(a));const s=.42,r=e-.12,o=We(t,new Mn(s,.012,6,36),A.gold,0,r,0,!1);o.rotation.x=Math.PI/2;for(let l=0;l<6;l++){const c=l/6*Math.PI*2,u=Math.cos(c)*s,h=Math.sin(c)*s;Ad(t,new P(0,e-.1,0),new P(u,r+.02,h),.01,A.gold,6,!1),Ad(t,new P(0,e+.08,0),new P(u,r,h),.004,A.gold,4,!1),Ge(t,[[0,0],[.025,0],[.04,.03],[0,.03]],A.gold,u,r,h,10,!1),n.push(Pd(Ge(t,[[.02,0],[.05,.04],[.07,.1],[.075,.13]],A.milkGlass,u,r+.03,h,12,!1))),Se(t,.012,A.gold,u,r-.03,h,{cast:!1})}return t.userData.bulb=n,t.userData.light=dt(t,new tr(16763255,0,16,2),0,e-.15),t.userData.off=!1,t}function K0(){const i=Xt(new xt,"teplok"),t=Nt(i,.085,.085,.008,A.silver,0,.12,.006,20,{cast:!1});t.rotation.x=Math.PI/2,We(i,new Mn(.085,.006,6,20),A.gold,0,.12,.01,!1),B(i,.04,.05,.01,A.gold,0,-.02,.005,{cast:!1}),B(i,.015,.015,.11,A.gold,0,-.02,.06,{cast:!1});const e=We(i,new Mn(.05,.005,6,16),A.gold,0,-.015,.12,!1);e.rotation.x=Math.PI/2,Ge(i,[[0,0],[.03,0],[.05,.02],[.052,.045],[.03,.06],[.015,.07],[0,.07]],A.gold,0,-.05,.12,14),Ge(i,[[.022,0],[.04,.04],[.042,.07],[.02,.13],[.018,.19]],A.glass,0,.02,.12,14,!1);const n=Nt(i,0,.011,.04,A.bulb,0,.055,.12,6,{cast:!1});return i.userData.bulb=[n],i.userData.light=dt(i,new tr(16757596,0,6,2),0,.08,.16),i.userData.power=.3,i.userData.off=!1,i}function vM(i,{F:t,partitionZ:e,frontZ:n,sideX:a,guruTop:s}){const r=e+.1,o=n-.1,l=a-.07;dt(i,q0(),0,t+2.4,r+.01),dt(i,za("pria"),-1.35,t+1.9,r),dt(i,za("wanita"),1.35,t+1.9,r),dt(i,N0(),-3,t+1.1,r),dt(i,L0(),3,t+1.7,r),dt(i,H0(3,1.1),0,t,e+.85),dt(i,X0(),0,t+.012,e+.95),dt(i,k0(),-l,t+1.85,3.4,Math.PI/2),dt(i,F0(),-a+.45,t,-1.25,Math.PI/2),dt(i,G0(),a-.62,t,1,-Math.PI/2),dt(i,B0(),l,t+1.15,1.35,-Math.PI/2);const c=dt(i,O0(),l,t+1.15,3.1,-Math.PI/2);dt(i,W0(),-5.5,t,o-.23,Math.PI),dt(i,za("keluarga"),-5.5,t+1.85,o,Math.PI),dt(i,V0(),5.45,t,o-.55),dt(i,D0(),2.65,t+1.75,o,Math.PI);const u=dt(i,Y0(1.35),0,s+.85);for(const h of[-1,1])dt(i,K0(),h*2,t+1.95,-1.8);return{robyong:u,update(h){c.userData.tick(h)}}}const _s=[[0,.0155],[.0169,.0034],[.0275,0],[.1844,0],[.2064,.0066],[.232,.0235],[.2517,.0294],[.2747,.0294],[.2943,.0233],[.315,.009]],Cd=.315,ui=.33,zr=.01,xM=.91,yM=.8,kd=.02,bM=.012,Wc=.36,MM=.3,SM=[.12,.105],Dd=.012,wM=[[.3,.075,.032],[.4,.115,.05]],EM=new De({color:16777215,side:Pe}),TM=()=>{},Ld=new P,Id=new P;function kl(i,t,e,n,a,s){Ld.subVectors(e,t),Id.subVectors(a,t);const r=Ld.cross(Id).dot(s)>=0?[t,e,n,t,n,a]:[t,a,n,t,n,e];for(const o of r)i.push(o.x,o.y,o.z)}function AM(){const i=[],t=(s,r,o)=>new P(s,r,o),e=t(0,0,1),n=t(0,-1,0);for(let s=0;s+1<_s.length;s++){const[r,o]=_s[s],[l,c]=_s[s+1];kl(i,t(r,0,o),t(l,0,c),t(l,ui,c),t(r,ui,o),e),kl(i,t(r,0,o-zr),t(l,0,c-zr),t(l,0,c),t(r,0,o),n)}for(const[s,r,o]of[[..._s[0],-1],[..._s.at(-1),1]])kl(i,t(s,0,r-zr),t(s,0,r),t(s,ui,r),t(s,ui,r-zr),t(o,0,0));const a=new _e;return a.setAttribute("position",new Bt(i,3)),a.computeVertexNormals(),a}function RM(){const[i,t]=SM,e=new Un(t+Dd,i+Dd,Wc,10,1,!0,-Math.PI/2,Math.PI);return e.translate(0,Wc/2,0),e}const PM=AM(),CM=RM();function kM({bx:i,bz:t,by:e,tx:n,tz:a,ty:s}){const r=[[-i,e,t],[i,e,t],[i,e,-t],[-i,e,-t]].map(c=>new P(...c)),o=[[-n,s,a],[n,s,a],[n,s,-a],[-n,s,-a]].map(c=>new P(...c)),l=[];for(let c=0;c<4;c++){const u=(c+1)%4;let[h,f]=[r[c],r[u]];const d=new P().subVectors(f,h).cross(new P().subVectors(o[u],h)).normalize();d.y<0&&d.negate();let g=new P().subVectors(f,h).normalize(),_=new P().crossVectors(d,g);_.y<0&&([h,f]=[f,h],g.negate(),_=new P().crossVectors(d,g));const p=x=>new P().subVectors(x,h).dot(g),m=x=>new P().subVectors(x,h).dot(_),[y,v]=[o[c],o[u]].sort((x,T)=>p(x)-p(T));l.push({B0:h,B1:f,T0:y,T1:v,e:g,s:_,n:d,Lb:p(f),a:p(y),b:p(v),H:m(y)})}return l}function DM(i){const t=Cd*xM,e=ui*yM,n=Math.asin(Math.min(.5,kd/ui)),[a,s]=[Math.cos(n),Math.sin(n)],r=[];for(const o of i){const{e:l,s:c,n:u,H:h}=o,f=c.clone().multiplyScalar(a).addScaledVector(u,-s),d=u.clone().multiplyScalar(a).addScaledVector(c,s),g=new ce().makeBasis(l,f,d),_=[];let p=-.04;for(;p+ui<h;p+=e)_.push(p);_.push(Math.max(h-ui,-.04));for(const m of _){const y=Math.min(m+ui/2,h),v=o.a*y/h,x=o.Lb+(o.b-o.Lb)*y/h,T=Math.max(1,Math.ceil((x-v)/t)),b=(v+x)/2-(T-1)*t/2;for(let E=0;E<T;E++){const C=o.B0.clone().addScaledVector(l,b+E*t-Cd/2).addScaledVector(c,m).addScaledVector(u,bM+kd);r.push(g.clone().setPosition(C))}}}return r}function LM(i){const t=(a,s)=>[a,s].map(r=>r.toArray().map(o=>o.toFixed(3)).join()).sort().join("|"),e=new Map;for(const a of i)for(const[s,r]of[[a.B0,a.T0],[a.B1,a.T1]]){const o=t(s,r);e.has(o)||e.set(o,{b:s,t:r,n:[]}),e.get(o).n.push(a.n)}const n=[];for(const{b:a,t:s,n:r}of e.values()){const o=new P().subVectors(s,a),l=o.length();o.normalize();const c=r.reduce((f,d)=>f.add(d),new P).normalize();c.addScaledVector(o,-c.dot(o)).normalize();const u=new P().crossVectors(o,c),h=new ce().makeBasis(u,o,c);for(let f=0;f+Wc*.5<l;f+=MM){const d=a.clone().addScaledVector(o,f).addScaledVector(c,-.03);n.push(h.clone().setPosition(d))}}return n}function Ud(i,t,e,n=1){const a=new Kn(i,EM,t.length),s=new St;return t.forEach((r,o)=>{a.setMatrixAt(o,r);const l=e(),[c,u]=wM;s.setRGB(oe.lerp(c[0],u[0],l)*n,oe.lerp(c[1],u[1],l)*n,oe.lerp(c[2],u[2],l)*n),a.setColorAt(o,s)}),a.computeBoundingSphere(),a.castShadow=!1,a.receiveShadow=!0,a.raycast=TM,a}function IM(i,t,e=1){const n=kM(t),a=le(e),s=Ud(PM,DM(n),a),r=Ud(CM,LM(n),a,.9);return s.name="genteng",r.name="wuwung",i.add(s,r),{tiles:s,ridges:r}}const Ja=.6,UM=8,NM=-6,Pu={hx:5.5,hz:5.5},Yn={hx:6.5,hz:5},$0=4.3,Ks=2.7,go=2.2,Cu=2.5,jc=2.6,Pn=(i,t,e)=>new P(i,t,e),Hr=oe.lerp;function J0({bx:i,bz:t,by:e,tx:n,tz:a,ty:s}){const r=[[-i,e,t],[i,e,t],[i,e,-t],[-i,e,-t]],o=[[-n,s,a],[n,s,a],[n,s,-a],[-n,s,-a]],l=[],c=[],u=1/1.2;for(let f=0;f<4;f++){const d=(f+1)%4,g=[r[f],r[d],o[d],r[f],o[d],o[f]].map(v=>Pn(...v)),_=g[0],p=g[1].clone().sub(_).normalize(),y=g[1].clone().sub(_).cross(g[2].clone().sub(_)).normalize().clone().cross(p);y.y<0&&y.negate();for(const v of g){l.push(v.x,v.y,v.z);const x=v.clone().sub(_);c.push(x.dot(p)*u,x.dot(y)*u)}}const h=new _e;return h.setAttribute("position",new Bt(l,3)),h.setAttribute("uv",new Bt(c,2)),h.computeVertexNormals(),h}function Nd(i,t){const e=new Ht(J0(t),A.roof);e.castShadow=!0,e.receiveShadow=!0,i.add(e),IM(i,t,Math.round(t.bx*100+t.ty*10)),er(i,t.bx,t.bz,.1,.22,t.by-.06,A.woodDark,{cast:!1});const n=(s,r)=>no(i,s,r,.07,A.woodDark,{cast:!1}),a=.09;for(const s of[1,-1]){const r=Math.round(2*t.bx/.6);for(let l=0;l<=r;l++){const c=l/r;n(Pn(Hr(-t.tx,t.tx,c),t.ty-a,s*t.tz),Pn(Hr(-t.bx,t.bx,c),t.by-a,s*t.bz))}const o=Math.round(2*t.bz/.6);for(let l=1;l<o;l++){const c=l/o;n(Pn(s*t.tx,t.ty-a,Hr(-t.tz,t.tz,c)),Pn(s*t.bx,t.by-a,Hr(-t.bz,t.bz,c)))}}}function Z0({hx:i,hz:t,gx:e=2,gz:n=2,ov:a=1.5}){return{bx:i+a,bz:t+a,by:0,tx:e+1.2,tz:n+1.2,ty:4.8-Ks}}function Xc(i=Pu){const{gx:t=2,gz:e=2}=i,n=new xt,a={bx:t+1.6,bz:e+1.6,by:4.45-Ks,tx:t-.6,tz:.02,ty:8.2-Ks};Xt(n,"atap-joglo"),Nd(n,Z0(i)),Nd(n,a),B(n,2*a.tx+.5,.18,.26,A.roofDark,0,a.ty+.06,0);for(const s of[-1,1])Nt(n,0,.16,.6,A.roofDark,s*(a.tx+.25),a.ty+.45,0,6);return n}function ku(i=$0,t=.34,e=A.wood,n="soko-guru"){const a=Xt(new xt,n);a.add(Xt(Ob(),"umpak"));const s=i-.35;B(a,t,s,t,e,0,.35+s/2,0,{solid:!0});const r=Bb(t,s,e);return r.position.y=.35+s/2,a.add(r),a}function Q0(i=2,t=2){const e=Xt(new xt,"tumpang-sari");for(let n=0;n<5;n++)er(e,i+n*.18,t+n*.18,.22,.16,.08+n*.16,n%2?A.woodDark:A.wood);return B(e,2*i+.8,.24,.22,A.woodDark,0,.95,0),e}function nr(i){const{hx:t,hz:e}=i,n=Z0(i),a=(s,r,o)=>Ks+(r-s)/(r-o)*n.ty;return Math.min(a(t,n.bx,n.tx),a(e,n.bz,n.tz))-.25}function tp(i=Pu){return ku(nr(i),.26,A.woodLight,"soko-pengarak")}function Fd(i,t){const{hx:e,hz:n,gx:a=2,gz:s=2}=t,r=Ja,o=r+nr(t),l=r+$0;for(const h of[-1,1])for(const f of[-1,1])dt(i,ku(),h*a,r,f*s);const c=[];for(const h of[-e,-a,a,e])c.push([h,-n],[h,n]);for(const h of[-s,s])c.push([-e,h],[e,h]);for(const[h,f]of c)dt(i,tp(t),h,r,f);er(i,e,n,.24,.24,o+.12,A.woodDark),dt(i,Q0(a,s),0,l);const u=o+.12;for(const h of[-1,1])for(const f of[-1,1])no(i,Pn(h*a,u,f*s),Pn(h*e,u,f*s),.16,A.woodDark),no(i,Pn(h*a,u,f*s),Pn(h*a,u,f*n),.16,A.woodDark),no(i,Pn(h*a,l,f*s),Pn(h*e,u,f*n),.16,A.woodDark);return dt(i,Xc(t),0,r+Ks),{guruTop:l,pengarakTop:o}}function FM(i,t,e,n,a){const s=Math.max(1,Math.round((e-t)/.7));for(const r of[-1,1]){const o=r*(a/2+.015);for(let l=0;l<=s;l++)B(i,.06,n,.03,A.woodDark,t+(e-t)*l/s,n/2,o,{cast:!1});for(const l of[.9,n-.45])B(i,e-t,.06,.03,A.woodDark,(t+e)/2,l,o,{cast:!1})}}function ep(i=go,t=Cu,e=!1){const n=new xt,a=i/2;for(const s of[-1,1]){const r=new xt;r.position.x=s*a,r.userData.openAngle=-s*1.6,r.rotation.y=e?r.userData.openAngle:0,n.add(r);const o=-s*a/2;B(r,a-.03,t-.04,.06,A.gebyok,o,t/2,0);for(const l of[.3,.7])B(r,a-.3,t*.28,.09,A.woodDark,o,t*l,0,{cast:!1});B(r,.05,.12,.12,A.brass,-s*(a-.12),t*.5,0,{cast:!1})}return Xt(n,"pintu"),n.userData.open=e,n.traverse(s=>{s.isMesh&&(s.userData.door=n)}),n}function $s({L:i,H:t,T:e=.14,mat:n,openings:a=[],panels:s=!1}){const r=new xt,o={solid:!0},l=(u,h)=>{h-u<.01||(B(r,h-u,t,e,n,(u+h)/2,t/2,0,o),s&&FM(r,u,h,t,e))};let c=-i/2;for(const u of[...a].sort((h,f)=>h.x0-f.x0)){l(c,u.x0);const h=u.x1-u.x0,f=(u.x0+u.x1)/2;u.y0>0&&B(r,h,u.y0,e,n,f,u.y0/2,0,o),u.y1<t&&B(r,h,t-u.y1,e,n,f,(u.y1+t)/2,0,o);const d=e+.06;B(r,h+.16,.08,d,A.woodDark,f,u.y1+.04,0),B(r,.08,u.y1-u.y0,d,A.woodDark,u.x0-.04,(u.y0+u.y1)/2,0),B(r,.08,u.y1-u.y0,d,A.woodDark,u.x1+.04,(u.y0+u.y1)/2,0),u.y0>0&&B(r,h+.16,.06,d+.04,A.woodDark,f,u.y0-.03,0);for(let g=1;g<=(u.bars||0);g++)B(r,.04,u.y1-u.y0,.04,A.woodDark,u.x0+h*g/(u.bars+1),(u.y0+u.y1)/2,0,{cast:!1});c=u.x1}return l(c,i/2),r}function np(){return Xt($s({L:2*Yn.hx,H:nr(Yn),mat:A.gebyok,panels:!0,openings:[{x0:-go/2,x1:go/2,y0:0,y1:Cu},{x0:-4.6,x1:-3.2,y0:1,y1:2.1,bars:5},{x0:3.2,x1:4.6,y0:1,y1:2.1,bars:5}]}),"gebyok")}function ip(i=nr(Yn)){return $s({L:2*Yn.hx,H:i,mat:A.wall})}function ap(i=nr(Yn)){return $s({L:2*Yn.hz,H:i,mat:A.wall,openings:[{x0:-.7,x1:.7,y0:1,y1:2.1,bars:4}]})}function sp(){const i=Xt(new xt,"senthong"),t={H:2.9,T:.12,mat:A.gebyok};i.add($s({...t,L:2*Yn.hx,panels:!0,openings:[{x0:-4.85,x1:-3.85,y0:0,y1:2.2},{x0:-.75,x1:.75,y0:0,y1:2.3},{x0:3.85,x1:4.85,y0:0,y1:2.2}]}));for(const e of[-1,1])dt(i,$s({...t,L:jc}),e*2.2,0,-jc/2,Math.PI/2);return i}function rp(){const i=Xt(new xt,"langse"),t=2.2,e=1.05,n=.08,a=Nt(i,.018,.018,1.8,A.gold,0,t+.12,n,8,{cast:!1});a.rotation.z=Math.PI/2;for(const r of[-1,1])Se(i,.035,A.gold,r*.92,t+.12,n,{detail:1,cast:!1});B(i,1.76,.22,.03,A.velvet,0,t+.03,n+.03),B(i,1.76,.025,.035,A.gold,0,t+.13,n+.03,{cast:!1});for(let r=0;r<7;r++){const o=-.75+r*.25,l=Nt(i,.125,.125,.03,A.velvet,o,t-.08,n+.03,14,{cast:!1});l.rotation.x=Math.PI/2,Se(i,.018,A.gold,o,t-.21,n+.04,{cast:!1})}const s=(r,o)=>{const l=new P().subVectors(o,r),c=Nt(i,.04,.04,l.length(),A.velvet,(r.x+o.x)/2,(r.y+o.y)/2,(r.z+o.z)/2,8,{cast:!1});c.scale.z=.55,c.quaternion.setFromUnitVectors(new P(0,1,0),l.normalize())};for(const r of[-1,1]){for(let l=0;l<5;l++){const c=new P(r*(.42+l*.09),t,n),u=new P(r*(.8+l*.015),e,n+.02),h=new P(r*(.7+l*.06),.02,n+l%2*.03);s(c,u),s(u,h)}const o=Nt(i,.075,.075,.04,A.gold,r*.83,e,n+.02,12,{cast:!1});o.scale.z=.6,Se(i,.03,A.gold,r*.78,e-.03,n+.07,{detail:1,cast:!1}),Nt(i,.012,.035,.14,A.gold,r*.78,e-.13,n+.07,8,{cast:!1})}return i}function op(){const i=new xt;return B(i,14.4,.06,1,A.roofDark),i}function so(i=1.2){const t=Xt(new xt,"lampu");Nt(t,.015,.015,i,A.black,0,-i/2,0,4,{cast:!1});const e=-i;return Nt(t,.1,.22,.12,A.brass,0,e-.06,0,8),t.userData.bulb=Nt(t,.16,.16,.32,A.bulb,0,e-.28,0,8,{cast:!1}),Nt(t,.2,.08,.08,A.brass,0,e-.48,0,8),t.userData.light=dt(t,new tr(16763255,0,16,2),0,e-.3),t.userData.off=!1,t}const Dl=.1,Rs=.04,OM=[A.andesiteSlab,A.andesiteSlab,A.tegel,A.andesiteSlab,A.andesiteSlab,A.andesiteSlab];function Od(i,t,e,n,a,s={}){const r={x0:Rs,x1:Rs,z0:Rs,z1:Rs,...s},o=Ja-Dl;B(i,e-t,o,a-n,A.andesite,(t+e)/2,o/2,(n+a)/2,{solid:!0});const[l,c,u,h]=[t-r.x0,e+r.x1,n-r.z0,a+r.z1],f=new Hi(c-l,Dl,h-u),d=[(l+c)/2,Ja-Dl/2,(u+h)/2];Eu(f,f0,...d);const g=new Ht(f,OM);g.position.set(...d),g.receiveShadow=!0,g.castShadow=!0,g.userData.solid=!0,i.add(g)}function Bd(i,t,e,n,a,s){const r=t.map(([g,_])=>a(g,_,e)),o=t.map(([g,_])=>a(g,_,n)),l=[...r,...o].reduce((g,_)=>g.add(_),new P).divideScalar(r.length*2),c=[],u=new P,h=g=>{const _=g.reduce((m,y)=>m.clone().add(y),new P).divideScalar(g.length);u.subVectors(g[1],g[0]).cross(new P().subVectors(g[2],g[0]));const p=u.dot(_.sub(l))>=0?g:[...g].reverse();for(let m=1;m+1<p.length;m++)for(const y of[p[0],p[m],p[m+1]])c.push(y.x,y.y,y.z)};h(r),h(o);for(let g=0;g<r.length;g++){const _=(g+1)%r.length;h([r[g],r[_],o[_],o[g]])}const f=new _e;f.setAttribute("position",new Bt(c,3)),f.computeVertexNormals(),f.setAttribute("uv",new Bt(new Float32Array(c.length/3*2),2)),Eu(f,s.userData.planarUV);const d=new Ht(f,s);return d.castShadow=!0,d.receiveShadow=!0,d.userData.solid=!0,i.add(d),d}const Gr=.36,vs=.22;function zd(i,t,e,n,a,s){for(let u=1;u<=2;u++){const h=Ja-.2*u,f=Gr*(u-.5);n==="z"?B(i,s,h,Gr,A.andesiteSlab,t,h/2,e+a*f,{solid:!0}):B(i,Gr,h,s,A.andesiteSlab,t+a*f,h/2,e,{solid:!0})}const r=2*Gr+.14,o=u=>(h,f,d)=>n==="z"?new P(u+d,f,e+a*h):new P(t+a*h,f,u+d),[l,c]=[Ja+.12,.28];for(const u of[-1,1]){const h=(n==="z"?t:e)+u*(s/2+vs/2);Bd(i,[[0,0],[r,0],[r,c],[0,l]],-vs/2,vs/2,o(h),A.andesite);const f=.06;Bd(i,[[0,l-.01],[r+.03,c-.01],[r+.03,c+f],[0,l+f]],-vs/2-.02,vs/2+.02,o(h),A.andesiteSlab)}}function lp(){const i=Xt(new xt,"bebatur");return Od(i,-6.6,6.6,1.4,14.6,{z0:-Rs}),Od(i,-7.4,7.4,-11.9,1.4),zd(i,0,14.6,"z",1,4),zd(i,7.4,.2,"x",1,2),i}const BM=["lampu","robyong","teplok"];function zM(){const i=new xt;i.name="joglo",i.add(lp());const t=Ja,e=dt(i,new xt,0,0,UM);e.name="pendopo",Xt(e,"pendopo");const n=Fd(e,Pu),a=dt(e,E0(),-3.5,t);dt(e,S0(),3.4,t),dt(e,so(),0,n.guruTop+.85);const s=dt(i,new xt,0,0,NM);s.name="dalem",Xt(s,"dalem");const{hx:r,hz:o}=Yn,l=Fd(s,Yn),c=l.pengarakTop-t,u=dt(s,np(),0,t,o),h=ep(go,Cu,!0);u.add(h),dt(s,ip(c),0,t,-o);for(const y of[-1,1])dt(s,ap(c),y*r,t,0,Math.PI/2);dt(s,M0(),0,t,.6),Xt(dt(s,zc(),-5.9,t,1.2,Math.PI/2),"lemari");const f=-o+jc;dt(s,sp(),0,t,f),dt(s,rp(),0,t,f+.1),B(s,2*r,.12,.12,A.woodDark,0,t+2.96,-3.7),Xt(dt(s,po(1.8,1.3,!0),0,t,-4.15),"krobongan"),dt(s,po(),-4.35,t,-4.2),Xt(dt(s,zc(),4,t,-4.65),"lemari"),dt(s,j0(),5.6,t,-4.4),dt(s,Hc(A.cloth,!1),-.95,t+.012,f+.5),dt(s,Hc(A.velvetGreen,!0),.95,t+.012,f+.5);const d=vM(s,{F:t,partitionZ:f,frontZ:o,sideX:r,guruTop:l.guruTop});dt(s,so(.35),0,t+2.9,-3.7),dt(i,op(),0,t+2.62,.75);const g=dt(i,A0(),-6,t,.42,Math.PI/2);dt(i,so(.3),-3,t+2.59,.75);const _=[];i.traverse(y=>{BM.includes(y.userData.info)&&_.push(y)});const p=_.map(y=>y.userData.light),m=[h];return{group:i,lights:p,lamps:_,doors:m,gamelan:a,kelir:g,toggleDoor(y){return y.userData.open=!y.userData.open,y.userData.open},toggleDoors(){const y=!m.some(v=>v.userData.open);for(const v of m)v.userData.open=y;return y},update(y){d.update(y);const v=Math.min(1,y*3);for(const x of m)for(const T of x.children){const b=x.userData.open?T.userData.openAngle:0;T.rotation.y+=(b-T.rotation.y)*v}}}}function vi(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),s={},r={},o=i[0].morphTargetsRelative,l=new _e;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let f=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in h.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(h.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in h.morphAttributes){if(!a.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[d]===void 0&&(r[d]=[]),r[d].push(h.morphAttributes[d])}if(t){let d;if(e)d=h.index.count;else if(h.attributes.position!==void 0)d=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(e){let u=0;const h=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)h.push(d.getX(g)+u);u+=i[f].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Hd(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<h;++f){const d=[];for(let _=0;_<r[u].length;++_)d.push(r[u][_][f]);const g=Hd(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Hd(i){let t,e,n,a=-1,s=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=u.gpuType),a!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const r=new t(s),o=new Ne(r,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const _=u.getComponent(f,g);o.setComponent(f+h,g,_)}}else r.set(u.array,l);l+=u.count*e}return a!==void 0&&(o.gpuType=a),o}function HM(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),a=i.getAttribute("position"),s=n?n.count:a.count;let r=0;const o=Object.keys(i.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],f=["setX","setY","setZ","setW"];for(let y=0,v=o.length;y<v;y++){const x=o[y],T=i.attributes[x];l[x]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const b=i.morphAttributes[x];b&&(c[x]||(c[x]=[]),b.forEach((E,C)=>{const S=new E.array.constructor(E.count*E.itemSize);c[x][C]=new E.constructor(S,E.itemSize,E.normalized)}))}const d=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),p=d*_;for(let y=0;y<s;y++){const v=n?n.getX(y):y;let x="";for(let T=0,b=o.length;T<b;T++){const E=o[T],C=i.getAttribute(E),S=C.itemSize;for(let w=0;w<S;w++)x+=`${~~(C[h[w]](v)*_+p)},`}if(x in e)u.push(e[x]);else{for(let T=0,b=o.length;T<b;T++){const E=o[T],C=i.getAttribute(E),S=i.morphAttributes[E],w=C.itemSize,D=l[E],I=c[E];for(let U=0;U<w;U++){const Y=h[U],G=f[U];if(D[G](r,C[Y](v)),S)for(let V=0,Z=S.length;V<Z;V++)I[V][G](r,S[V][Y](v))}}e[x]=r,u.push(r),r++}}const m=i.clone();for(const y in i.attributes){const v=l[y];if(m.setAttribute(y,new v.constructor(v.array.slice(0,r*v.itemSize),v.itemSize,v.normalized)),y in c)for(let x=0;x<c[y].length;x++){const T=c[y][x];m.morphAttributes[y][x]=new T.constructor(T.array.slice(0,r*T.itemSize),T.itemSize,T.normalized)}}return m.setIndex(u),m}const GM=5,Vr=8,VM=24,cp={value:0},xs=(i,t,e)=>oe.lerp(t,e,i());function WM(){const t=le(781),e=Uint8Array.from({length:1024},()=>Math.floor(t()*256)),n=new qa(e,32,32,To);return n.wrapS=n.wrapT=mi,n.minFilter=n.magFilter=sn,n.needsUpdate=!0,n}const jM={value:WM()},XM={value:new St(4940588)},qM={value:new St(6589756)},YM={value:new St(9677669)},Du=new De({map:mb(),side:Pe,alphaTest:.36,alphaToCoverage:!0});Du.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGrassTime:cp,uGrassNoise:jM,uRootColor:XM,uGreenTip:qM,uWarmTip:YM}),i.vertexShader=`
    uniform float uGrassTime;
    uniform sampler2D uGrassNoise;
    varying float vGrassHeight;
    varying float vGrassPatch;
  `+i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    vec2 grassOrigin = (modelMatrix * instanceMatrix[3]).xz;
    vGrassHeight = uv.y;
    vGrassPatch = texture2D(uGrassNoise, grassOrigin * 0.019).r;
    vec2 windUv = grassOrigin * 0.031 + uGrassTime * vec2(-0.025, 0.017);
    float gust = texture2D(uGrassNoise, windUv).r;
    float phase = dot(grassOrigin, vec2(0.78, 0.53)) - uGrassTime * 1.9 + 2.5 * gust;
    float sway = (0.022 + 0.036 * sin(phase)) * mix(0.55, 1.25, gust);
    mat3 tuftToWorld = mat3(modelMatrix * instanceMatrix);
    vec3 wind = vec3(sway, 0.0, sway * 0.45) * length(tuftToWorld[1]);
    transformed += (inverse(tuftToWorld) * wind) * (vGrassHeight * vGrassHeight);
  `),i.fragmentShader=`
    uniform vec3 uRootColor;
    uniform vec3 uGreenTip;
    uniform vec3 uWarmTip;
    varying float vGrassHeight;
    varying float vGrassPatch;
  `+i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 grassTip = mix(uGreenTip, uWarmTip, smoothstep(0.15, 0.85, vGrassPatch));
      diffuseColor.rgb *= mix(uRootColor, grassTip, smoothstep(0.03, 0.84, vGrassHeight));
    `).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal *= faceDirection;`)};function KM(i){cp.value=i}function up(i,t){const e=[],n=[],a=[],s=[];for(const o of i){const l=Math.cos(o),c=Math.sin(o);for(let u=0;u<=t;u++){const h=u/t,f=.44-.08*h,d=.16*h*(.26+.74*h),g=e.length/3;for(const _ of[0,1]){const p=(_-.5)*f;e.push(p*l-d*c,.33*h,p*c+d*l),n.push(-.13*c,1,.13*l),a.push(_,h)}u<t&&s.push(g,g+1,g+2,g+1,g+3,g+2)}}const r=new _e;return r.setAttribute("position",new Bt(e,3)),r.setAttribute("normal",new Bt(n,3)),r.setAttribute("uv",new Bt(a,2)),r.setIndex(s),r}const $M=up([0,Math.PI/3,Math.PI*2/3],2),JM=up([0,Math.PI/2],1);function hp(i,t,e){const n=[];for(;n.length<i;){const[a,s]=e();for(let r=0;r<GM&&n.length<i;r++)n.push({x:a+xs(t,-.32,.32),z:s+xs(t,-.32,.32),yaw:t()*Math.PI*2,width:xs(t,.75,1.25),height:xs(t,.6,1.36),shade:xs(t,.78,1.18)})}return n}function dp(i){return i.receiveShadow=!0,i.computeBoundingBox(),i.boundingBox.expandByScalar(.13),i.boundingSphere=i.boundingBox.getBoundingSphere(new _i),i}function fp(i,t=0,e=0){const n=new Kn($M,Du,i.length),a=new we,s=new St;return i.forEach((r,o)=>{a.position.set(r.x-t,0,r.z-e),a.rotation.y=r.yaw,a.scale.set(r.width,r.height,r.width),a.updateMatrix(),n.setMatrixAt(o,a.matrix),n.setColorAt(o,s.setRGB(r.shade,r.shade,r.shade))}),dp(n)}function ZM(i=12,t=le(2026),e=()=>[0,0]){return fp(hp(i,t,e))}function QM(i,t,e){const n=new xt;n.name="rumput-halaman";const a=new Map;for(const s of hp(i,t,e)){const r=Math.floor(s.x/Vr),o=Math.floor(s.z/Vr),l=`${r},${o}`;a.has(l)||a.set(l,{col:r,row:o,tufts:[]}),a.get(l).tufts.push(s)}for(const{col:s,row:r,tufts:o}of a.values()){const l=new du,c=(s+.5)*Vr,u=(r+.5)*Vr;l.position.set(c,0,u);const h=fp(o,c,u),f=new Kn(JM,Du,0);f.count=h.count,f.instanceMatrix=h.instanceMatrix,f.instanceColor=h.instanceColor,f.visible=!1,l.addLevel(h,0),l.addLevel(dp(f),VM,.12),n.add(l)}return n}const Oi=Math.PI*2,Js=Math.PI*(3-Math.sqrt(5)),me=(i,t,e)=>new P(i,t,e),Xn=(i,t,e=0)=>me(Math.sin(i)*t,e,Math.cos(i)*t),qc=[2904366,7509840],Ll=[2704945,6324292],_o=new De({vertexColors:!0,side:Pe});function pp(i,t){i.deleteAttribute("uv");const e=i.getAttribute("position").count,n=new Float32Array(e*3),a=new St(t);for(let s=0;s<e;s++)a.toArray(n,s*3);return i.setAttribute("color",new Ne(n,3)),i}function Za(i,t,e,n,a){const s=new Ya(t),r=t.length>2?6:2,o=5,l=new Co(s,r,1,o,!1),c=l.getAttribute("position"),u=new P;for(let h=0;h<=r;h++){const f=h/r,d=s.getPointAt(f),g=oe.lerp(e,n,f);for(let _=0;_<=o;_++){const p=h*(o+1)+_;u.fromBufferAttribute(c,p).sub(d).multiplyScalar(g).add(d),c.setXYZ(p,u.x,u.y,u.z)}}return l.computeVertexNormals(),i.push(pp(l,a)),s}function tS({length:i,width:t,lift:e=0,cup:n=0,curl:a=0,sweep:s=0,round:r=!1,teeth:o=!1,vein:l=!1},c){const u=[],h=[],f=[],d=o?8:r?6:5,g=o?3:5,[_,p]=c.map(v=>new St(v)),m=new St;for(let v=0;v<=d;v++){const x=v/d,T=Math.sin(Math.PI*x*(r?.8:1)),b=t*(.07+.93*T**.8)/2,E=o&&v%2?.84:1,C=e*Math.sin(Math.PI*x/2)-a*x**6,S=n*Math.sin(Math.PI*x*(r?.96:.78));for(let w=0;w<g;w++){const D=2*w/(g-1)-1,I=D*D;if(u.push(D*b*E+s*x*x,C+S*(I-.18),i*(x-(r?.14*I*x**4:0))),m.lerpColors(_,p,Math.min(1,x*1.35)).multiplyScalar(1-.1*I),l&&D===0&&m.multiplyScalar(1.24-x*.13),h.push(m.r,m.g,m.b),v<d&&w<g-1){const U=v*g+w;f.push(U,U+g,U+1,U+1,U+g,U+g+1)}}}const y=new _e;return y.setAttribute("position",new Bt(u,3)),y.setAttribute("color",new Bt(h,3)),y.setIndex(f),y.computeVertexNormals(),y}function kn(i,t,e,n,a){i.push(tS(n,a).rotateY(e).translate(...t))}function ki(i,t,e,n,a=9,s=5){const r=new Po(1,a,s).scale(...e).translate(...t);i.push(pp(r,n))}function Lu(i,t,e,n,a){i.push(vi(t).rotateX(n).rotateZ(a).translate(...e))}function eS(){const i=[],t=me(.062,.49,.034),e=Za(i,[me(0,0,0),me(-.025,.18,-.018),me(.008,.36,.014),t],.012,.006,5471288);for(let s=0;s<6;s++){const r=.42+Js*s,o=e.getPointAt(.12+.104*s),l=o.clone().add(Xn(r,.032,.014));Za(i,[o,l],.004,.002,6127678),kn(i,l,r,{length:.14-.011*s,width:.044-.003*s,lift:.042,cup:.013,curl:.018,round:s<3,vein:!0},qc)}const n=[];ki(n,me(0,-.005,0),me(.033,.015,.033),5274414);const a=le(303);for(let s=0;s<16;s++){const r=Oi*s/16+(a()-.5)*.084;kn(n,Xn(r,.022,.003),r,{length:.079+a()*.017,width:.026+a()*.007,lift:.012,cup:.007,curl:.023,round:!0},[14670770,16710126])}ki(n,me(0,.01,0),me(.037,.019,.037),15183145,14);for(let s=0;s<30;s++){const r=Math.sqrt((s+.5)/30),o=Xn(s*Js,.034*r,.011+.018*Math.sqrt(1-r*r));ki(n,o,me(.004,.0048,.004),s%3?16042054:14389789,4,3)}return Lu(i,n,t,.33,-.18),vi(i)}function nS(){const i=[],t=me(.041,.51,.034),e=Za(i,[me(0,0,0),me(-.032,.19,.018),me(.015,.37,.026),t],.013,.008,6443826);for(let r=0;r<4;r++){const o=.72+Js*r,l=e.getPointAt(.19+r*.17),c=l.clone().add(Xn(o,.128-r*.01,.05)),u=l.clone().lerp(c,.54).add(me(0,.014,0)),h=Za(i,[l,u,c],.006,.0028,6124606);for(const f of[.39,.68]){const d=h.getPointAt(f);for(const g of[-1,1])kn(i,d,o+g*.86,{length:.072-r*.006,width:.041-r*.003,lift:.029,cup:.013,curl:.009,teeth:!0,vein:!0},Ll)}kn(i,c,o,{length:.085,width:.042,lift:.026,cup:.012,teeth:!0,vein:!0},Ll)}const n=[];ki(n,me(0,0,0),me(.032,.023,.032),4809783);for(let r=0;r<5;r++){const o=Oi*r/5+.4;kn(n,Xn(o,.015,-.012),o,{length:.067,width:.026,lift:.023,cup:.009},Ll)}const a=[{count:8,radius:.032,length:.099,width:.087,lift:.063,cup:.017,curl:.038,colors:[8131626,13381961]},{count:7,radius:.024,length:.077,width:.075,lift:.088,cup:.027,curl:.024,colors:[7082029,13713235]},{count:6,radius:.014,length:.057,width:.063,lift:.103,cup:.024,curl:.014,colors:[7409711,14897510]},{count:5,radius:.006,length:.034,width:.048,lift:.112,cup:.014,curl:.005,colors:[8066873,12134217]}],s=le(304);return a.forEach(({count:r,radius:o,colors:l,...c},u)=>{for(let h=0;h<r;h++){const f=Oi*h/r+u*.49+(s()-.5)*.15;kn(n,Xn(f,o,.006),f,{...c,round:!0,length:c.length*(.92+s()*.16),lift:c.lift*(.91+s()*.18),sweep:c.width*.22},l)}}),Lu(i,n,t,.24,-.17),vi(i)}function iS(){const i=[],t=Za(i,[me(0,0,0),me(-.024,.15,.02),me(.01,.3,-.016),me(.02,.45,.023)],.0085,.004,5536064),e=[[-.18,.325,.075],[.151,.38,.081],[-.09,.429,-.12],[.096,.475,-.068],[.02,.45,.023],[-.08,.458,.143],[.007,.519,-.071]],n=le(305);e.forEach(([a,s,r],o)=>{const l=me(a,s,r),c=t.getPointAt(.43+o*.067),u=c.clone().lerp(l,.56).add(me(0,-.031,0));Za(i,[c,u,l],.005,.0028,6194248),kn(i,c,Math.atan2(a,r)+.59,{length:.096,width:.032,lift:.039,cup:.009,vein:!0},qc);const h=[],f=.84+n()*.33;ki(h,me(0,-.004,0),me(.014,.008,.014),7178570,6,3);const d=[o%3===0?7892921:5798587,o%3===0?10202618:7846640];for(let g=0;g<5;g++){const _=Oi*g/5+o*.53;kn(h,Xn(_,.004,0),_,{length:.044*f,width:.034*f,lift:.008*f,cup:.006,round:!0},d)}ki(h,me(0,.006,0),me(.01,.0046,.01),16766547,8,4),Lu(i,h,l,.27+n()*.27,(n()-.5)*.62)});for(let a=0;a<5;a++){const s=t.getPointAt(.1+a*.068);kn(i,s,Js*a,{length:.144-.008*a,width:.039,lift:.052,cup:.013,vein:!0},qc)}return vi(i)}const Ps=[{id:"daisy",label:"Daisy",geometry:eS()},{id:"rose",label:"Mawar (Rose)",geometry:nS()},{id:"forget-me-not",label:"Forget-me-not",geometry:iS()}],aS=Ps.map(({id:i,label:t,geometry:e})=>({id:i,label:t,create(){const n=new Ht(e,_o);return n.receiveShadow=!0,n}}));function sS(i=[[0,0]],t=le(2026)){const e=new xt;e.name="bunga-halaman";const n=new Map(Ps.map(({id:s})=>[s,[]]));for(const[s,r,o]of i){const l=.8+t()*.5,c=t(),u=Ps[Math.floor(c*Ps.length)].id;(n.get(o)??n.get(u)).push({x:s,z:r,scale:l,yaw:Oi*c})}const a=new we;for(const{id:s,geometry:r}of Ps){const o=n.get(s);if(!o.length)continue;const l=new Kn(r,_o,o.length);l.name=s,l.receiveShadow=!0,o.forEach(({x:c,z:u,scale:h,yaw:f},d)=>{a.position.set(c,0,u),a.rotation.y=f,a.scale.setScalar(h),a.updateMatrix(),l.setMatrixAt(d,a.matrix)}),e.add(l)}return e}function rS(i=.34){const a=new St(5081654),s=new St(3104294),r=new St(8015660),o=new St,l=[0,.004,0],c=[...a.toArray()],u=[];for(let d=1;d<=6;d++){const g=d/6;for(let _=0;_<=40;_++){const p=.08+(Oi-.16)*_/40,m=i*g*(1-.03*Math.sin(p*7)*g),y=.004+.014*g**5+.003*Math.sin(p*5)*g**3;l.push(Math.sin(p)*m,y,Math.cos(p)*m);const v=Math.max(0,Math.cos(p*22))**10*.18*(1-g*.6);o.lerpColors(a,s,g*.8).multiplyScalar(1+v),d===6&&o.lerp(r,.45),c.push(o.r,o.g,o.b)}}const h=41;for(let d=0;d<40;d++)u.push(0,1+d,2+d);for(let d=1;d<6;d++){const g=1+(d-1)*h,_=g+h;for(let p=0;p<40;p++)u.push(g+p,_+p,g+p+1,g+p+1,_+p,_+p+1)}const f=new _e;return f.setAttribute("position",new Bt(l,3)),f.setAttribute("color",new Bt(c,3)),f.setIndex(u),f.computeVertexNormals(),f}function oS(){const i=[],t=le(306);for(let n=0;n<4;n++){const a=Oi*n/4+.3;kn(i,Xn(a,.012,0),a,{length:.1,width:.04,lift:.012,cup:.006},[5205556,9067082])}[{count:9,radius:.016,length:.115,width:.042,lift:.03,cup:.012,curl:-.004,colors:[16049386,15235485]},{count:9,radius:.013,length:.1,width:.038,lift:.055,cup:.014,curl:.002,colors:[16314096,15500968]},{count:7,radius:.009,length:.078,width:.032,lift:.07,cup:.012,curl:.006,colors:[16511986,15768245]}].forEach(({count:n,radius:a,colors:s,...r},o)=>{for(let l=0;l<n;l++){const c=Oi*l/n+o*.35+(t()-.5)*.12;kn(i,Xn(c,a,.004+o*.004),c,{...r,length:r.length*(.92+t()*.16),lift:r.lift*(.9+t()*.2)},s)}}),ki(i,me(0,.016,0),me(.017,.009,.017),14268730,12,5);for(let n=0;n<22;n++){const a=n*Js,s=.016+.006*(n%3/2);ki(i,Xn(a,s,.026+.004*(n%2)),me(.0035,.009,.0035),n%2?15909436:15182122,4,3)}return vi(i)}const lS=rS(),cS=oS();function uS(i=!0){const t=new xt,e=new Ht(lS,_o);if(e.receiveShadow=!0,t.add(e),i){const n=new Ht(cS,_o);n.position.set(.06,.008,-.05),n.castShadow=!0,n.receiveShadow=!0,t.add(n)}return t}const Aa=.82,ea=.9,Gd=[1,.95],li=.74,Hn=.16,na=new P(-.08,1.74,0),Zs=.08,hS=new P(na.x+Zs,na.y,0),Yc=new P(-.72,1.3,0),Ji={rBot:.115,rTop:.14,h:.25,staves:14},Vd=.235,Wd=.152,ii=new P(0,ea,.86),ys=new P(0,1.13,0),jd=Hn+.04,Xd=Hn-.13,bs=1.3,vo=new P(0,0,1.3),Wr=[[.1,.2],[.22,.27],[.36,.26],[.48,.2],[.54,.16]],dS=.1,fS=.52,Il={lift:1.1,down:1.8,dip:1.7,up:2.6,set:1.2,pour:2.6},pS={lift:"down",down:"dip",dip:"up",up:"set",set:"pour",pour:"idle"},xo=new di({color:3881270,specular:5921370,shininess:30}),mS=new di({color:1388590,specular:8363684,shininess:70}),Iu=new di({color:4023920,specular:14216946,shininess:90,transparent:!0,opacity:.82}),gS=new di({color:10273996,specular:16777215,shininess:90,transparent:!0,opacity:.6,depthWrite:!1}),_S=new ja({color:14216431,transparent:!0,opacity:0,depthWrite:!1}),vS=new De({color:6969938,map:A.brickWall.map,side:Ye}),xS=new De({color:4016682,side:Ye}),Io=()=>{},Ra=i=>i<.5?2*i*i:1-(-2*i+2)**2/2,ai=oe.smoothstep,Rn=oe.lerp;function qd(i,t,e,n){const a=new Un(i,t,e,40,1,!0),s=a.attributes.uv,r=Math.round(Math.PI*(i+t)/Ic.u);for(let o=0;o<s.count;o++)s.setXY(o,s.getX(o)*r,s.getY(o)*e/Ic.v);return new Ht(a,n)}function Di(i,t=!0){return i.castShadow=t,i.receiveShadow=!0,i}function yS(i){const t=Di(qd(Gd[1],Gd[0],Aa,A.brickWall));t.position.y=Aa/2,t.userData.solid=!0,i.add(t);const e=Di(qd(li,li,Aa,vS),!1);e.position.y=Aa/2,i.add(e);const n=new Ht(new Un(li-.003,li-.003,.14,40,1,!0),xS);n.position.y=Hn+.05,i.add(n);const a=[[.99,Aa-.02],[1,ea-.03],[.97,ea],[li,ea],[li-.02,ea-.03],[li-.01,Aa-.02]],s=Di(new Ht(new Qs(a.map(([o,l])=>new st(o,l)),48),A.sandstone));i.add(s);const r=new Ht(new la(li,48),mS);r.rotation.x=-Math.PI/2,r.position.y=Hn,r.receiveShadow=!0,i.add(r)}function bS(i){for(const a of[-1,1])B(i,.12,1.3,.12,A.woodDark,a*.85,ea+.65,0);B(i,1.9,.1,.1,A.wood,0,1.95,0),B(i,1.9,.08,.08,A.wood,0,2.22,0);for(const a of[-1,1]){const s=B(i,2.2,.05,.95,A.roofDark,0,2.33,a*.35);s.rotation.x=a*.55}for(const a of[-1,1])B(i,.05,.22,.012,xo,na.x,1.81,a*.028,{cast:!1});const t=dt(i,new xt,na.x,na.y,0),e=new Mn(Zs-.008,.012,6,24);t.add(Di(new Ht(e,A.woodDark)));for(let a=0;a<3;a++){const s=B(t,.012,2*Zs-.02,.016,A.woodDark,0,0,0,{cast:!1});s.rotation.z=a*Math.PI/3}t.add(new Ht(new Un(.018,.018,.07,8).rotateX(Math.PI/2),xo)),B(i,.1,.03,.03,A.woodDark,-.75,Yc.y,0,{cast:!1});const n=new Ht(new Mn(.06,.011,5,16),A.mat);return n.position.set(-.77,Yc.y-.08,.04),n.rotation.y=Math.PI/2,i.add(n),t}function MS(){const i=new xt,{rBot:t,rTop:e,h:n,staves:a}=Ji,s=(t+e)/2,r=Math.atan2(e-t,n),o=2*Math.PI*s/a*.97;for(let d=0;d<a;d++){const g=d/a*Math.PI*2,_=d%3===0?A.wood:A.woodLight;B(i,o,n/Math.cos(r),.014,_,Math.sin(g)*s,n/2,Math.cos(g)*s).rotation.set(r,g,0,"YXZ")}const l=new Ht(new Un(t-.004,t-.004,.02,16),A.woodDark);l.position.y=.02,i.add(Di(l));for(const d of[.05,.2]){const g=Rn(t,e,d/n)+.008,_=new Ht(new Mn(g,.007,6,32),xo);_.rotation.x=Math.PI/2,_.position.y=d,i.add(Di(_))}for(const d of[-1,1])B(i,.026,.05,.03,A.woodDark,d*(e+.008),Vd-.01,0);const c=dt(i,new xt,0,Vd,0);c.add(Di(new Ht(new Mn(Wd,.006,6,20,Math.PI),xo)));const u=dt(c,new we,0,Wd,0),h=new Ht(new la(1,24),Iu);h.rotation.x=-Math.PI/2,h.visible=!1,i.add(h);const f=dt(i,new we,0,n,e);return{bucket:i,bail:c,knot:u,water:h,lip:f}}function SS(i){const t=[[0,0],[.17,0],[.24,.08],[.29,.22],[.28,.36],[.22,.48],[.18,.53],[.2,.56],[.2,.58],[.17,.585]],e=[[.16,.55],[.2,.48],[.26,.36],[.27,.22],[.22,.1],[0,.08]],n=[...t,...e].map(([r,o])=>new st(r,o)),a=Di(new Ht(new Qs(n,28),A.terracotta));a.position.copy(vo),a.userData.solid=!0,i.add(a);const s=new Ht(new la(1,28),Iu);return s.rotation.x=-Math.PI/2,s.position.copy(vo),i.add(s),s}function wS(i){for(let t=1;t<Wr.length;t++){const[e,n]=Wr[t-1],[a,s]=Wr[t];if(i<=a)return Rn(n,s,oe.clamp((i-e)/(a-e),0,1))}return Wr.at(-1)[1]}function Yd(i){const t=new Ht(new Un(.008,.008,1,5),A.mat);t.raycast=Io,i.add(t);const e=new P,n=new P(0,1,0);return(a,s)=>{e.subVectors(s,a);const r=e.length();return t.position.addVectors(a,s).multiplyScalar(.5),t.quaternion.setFromUnitVectors(n,e.divideScalar(r||1)),t.scale.set(1,r,1),r}}function ES(i,t=10){const e=new vu(.86,1,40).rotateX(-Math.PI/2),n=Array.from({length:t},()=>{const a=new Ht(e,_S.clone());return a.visible=!1,a.raycast=Io,i.add(a),{mesh:a,age:0,life:1,r0:0,r1:0,alpha:0}});return{add(a,s,r,o=.6,l=.55,c=1.6,u=.04){const h=n.find(f=>!f.mesh.visible)??n.reduce((f,d)=>f.age/f.life>d.age/d.life?f:d);Object.assign(h,{age:0,life:c,r0:u,r1:o,alpha:l}),h.mesh.position.set(a,s+.003,r),h.mesh.visible=!0},update(a){for(const s of n){if(!s.mesh.visible)continue;s.age+=a;const r=s.age/s.life;if(r>=1){s.mesh.visible=!1;continue}const o=Rn(s.r0,s.r1,1-(1-r)**2);s.mesh.scale.set(o,1,o),s.mesh.material.opacity=s.alpha*(1-r)}}}}function TS(i,t,e,n=120){const a=new Kn(new is(1,0),Iu,n);a.count=0,a.frustumCulled=!1,a.raycast=Io,i.add(a);const s=[],r=new ce,o=new Ni,l=new P,c=new P;return{add(u,h,f=.008){s.length>=n&&s.shift(),s.push({p:u.clone(),v:h.clone(),size:f,floor:t(u.x,u.z)})},update(u){for(let h=s.length-1;h>=0;h--){const f=s[h];f.v.y-=9.8*u,f.p.addScaledVector(f.v,u),f.p.y<=f.floor.y&&(e(f),s.splice(h,1))}s.forEach((h,f)=>{const d=1+Math.min(2.5,Math.abs(h.v.y)*.35);r.compose(l.copy(h.p),o,c.set(h.size,h.size*d,h.size)),a.setMatrixAt(f,r)}),a.count=s.length,a.instanceMatrix.needsUpdate=!0}}}function mp(){const i=Xt(new xt,"sumur");yS(i);const t=bS(i),e=SS(i),{bucket:n,bail:a,knot:s,water:r,lip:o}=MS(),l=dt(i,new xt,ii.x,ii.y,ii.z),c=dt(l,new xt,0,0,Ji.rBot);dt(c,n,0,0,-.115),a.rotation.x=bs;const u=Yd(i);Yd(i)(new P(na.x-Zs,na.y,0),Yc);const f=new Ht(new Un(.022,.013,1,8,1,!0).translate(0,-.5,0),gS);f.visible=!1,f.raycast=Io,i.add(f);const d={phase:"idle",t:0,fill:0,jar:.2,dripClock:0,rippleClock:0,soundClock:0,poured:!1,out:!1};let g=()=>{};const _=ES(i),p=()=>Rn(dS,fS,d.jar),y=TS(i,(D,I)=>{const U=Math.hypot(D,I);return U<li?{y:Hn,kind:"well"}:Math.hypot(D-vo.x,I-vo.z)<.17?{y:p(),kind:"jar"}:U<1?{y:ea,kind:"rim"}:{y:0,kind:"ground"}},D=>{(D.floor.kind==="well"||D.floor.kind==="jar")&&(_.add(D.p.x,D.floor.y,D.p.z,D.floor.kind==="jar"?.12:.18,.35,.9,.01),d.soundClock<=0&&(g("drip"),d.soundClock=.12+Math.random()*.2))}),v=new P,x=new P,T=new P;function b(D,I=.2){for(let U=0;U<D;U++){const Y=Math.random()*Math.PI*2;v.set(Math.cos(Y)*Ji.rBot*.95,.005,Math.sin(Y)*Ji.rBot*.95),l.localToWorld(v),i.worldToLocal(v),x.set((Math.random()-.5)*I,-Math.random()*I,(Math.random()-.5)*I),y.add(v,x,.006+Math.random()*.005)}}function E(D,I,U,Y,G){for(let V=0;V<Y;V++){const Z=Math.random()*Math.PI*2,W=.1+Math.random()*.06;v.set(D+Math.cos(Z)*W,I+.01,U+Math.sin(Z)*W),x.set(Math.cos(Z)*G*.4*Math.random(),G*(.5+Math.random()*.7),Math.sin(Z)*G*.4*Math.random()),y.add(v,x,.007+Math.random()*.008)}}function C(D){const{phase:I}=d,U=Math.min(1,d.t/(Il[I]??1));let Y=0,G=0,V=0;const Z=Math.sin(d.t*4.2);if(l.rotation.set(0,0,0),I==="idle")l.position.copy(ii),V=bs;else if(I==="lift")l.position.set(0,Rn(ii.y,ys.y,Ra(Math.min(1,U*1.6)))+Math.sin(Math.PI*U)*.05,Rn(ii.z,0,Ra(U))),V=bs*(1-ai(U,0,.35)),l.rotation.x=-.22*Math.sin(Math.PI*U);else if(I==="down")l.position.set(0,Rn(ys.y,jd,Ra(U)),0),l.rotation.z=.06*Z*(1-U),l.rotation.x=.05*Math.sin(d.t*3.7+1)*(1-U);else if(I==="dip")l.position.set(0,Rn(jd,Xd,ai(U,0,.4)),0),Y=1.35*(ai(U,.05,.35)-ai(U,.65,1)),d.fill=ai(U,.2,.7);else if(I==="up")l.position.set(0,Rn(Xd,ys.y,Ra(U)),0),l.rotation.z=.07*Z*Math.sin(Math.PI*U),l.rotation.x=.04*Math.sin(d.t*3.3)*Math.sin(Math.PI*U);else if(I==="set"){const $t=Ra(Math.min(1,U*1.4));l.position.set(0,ys.y-(ys.y-ii.y)*Ra(Math.max(0,(U-.55)/.45)),Rn(0,ii.z,$t)),l.rotation.x=.18*Math.sin(Math.PI*$t),V=bs*ai(U,.75,1)}else if(I==="pour"){l.position.copy(ii),V=bs,G=1.75*(ai(U,0,.3)-ai(U,.8,1));const $t=d.fill;d.fill=1-ai(U,.28,.78),d.jar=Math.min(1,d.jar+($t-d.fill)*.25)}l.rotation.z+=Y,c.rotation.x=G,a.rotation.x=V;const W=.03+d.fill*.18;r.visible=d.fill>.02&&G<.9&&Y<.5;const mt=Rn(Ji.rBot,Ji.rTop,W/Ji.h)-.006;r.position.y=W,r.scale.set(mt,mt,1),r.rotation.set(-Math.PI/2-l.rotation.x*.5,0,-l.rotation.z*.5),e.position.y=p();const Mt=wS(p())-.005;e.scale.set(Mt,Mt,1),i.updateMatrixWorld(!0),s.getWorldPosition(T),i.worldToLocal(T);const Et=u(hS,T);t.rotation.z=-Et/Zs;const qt=I==="pour"&&G>1.2&&d.fill>.03;if(f.visible=qt,qt){o.getWorldPosition(v),i.worldToLocal(v);const $t=Math.max(.02,v.y-p());f.position.copy(v),f.scale.set(.8+Math.random()*.3,$t,.8+Math.random()*.3),d.rippleClock-=D,d.rippleClock<=0&&(_.add(v.x,p(),v.z,.14,.5,.6,.02),E(v.x,p(),v.z,2,.6),d.rippleClock=.12),d.poured||(g("pour"),d.poured=!0)}}function S(D){const{phase:I,t:U}=d;if(I==="dip")d.out||(g("splash"),_.add(0,Hn,0,.7,.6,1.8),E(0,Hn,0,26,1.6),d.out=!0,d.rippleClock=.25),d.rippleClock-=D,d.rippleClock<=0&&U<1.3&&(_.add((Math.random()-.5)*.3,Hn,(Math.random()-.5)*.3,.45,.4,1.3),d.rippleClock=.3);else if(I==="up"||I==="set"){d.out&&l.position.y>Hn+.01&&(_.add(0,Hn,0,.55,.5,1.6),d.out=!1,b(14,.35));const Y=I==="up"?U:Il.up+U,G=30*Math.exp(-Y*1.3)+1.5;d.dripClock-=D,!d.out&&d.dripClock<=0&&(b(1),d.dripClock=1/G)}}const w={get busy(){return d.phase!=="idle"},label(){return d.phase==="idle"?"Timba air":"Sedang menimba…"},set sound(D){g=D},start(){d.phase==="idle"&&Object.assign(d,{phase:"lift",t:0,poured:!1,out:!1})},update(D){d.soundClock-=D,d.phase!=="idle"&&(d.t+=D,S(D),d.t>=Il[d.phase]&&(d.phase=pS[d.phase],d.t=0,d.phase==="pour"&&(d.poured=!1))),C(D),_.update(D),y.update(D)}};return i.userData.well=w,w.update(0),i}class Uo extends Ht{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Qe;const n=this,a=e.color!==void 0?new St(e.color):new St(8355711),s=e.textureWidth||512,r=e.textureHeight||512,o=e.clipBias||0,l=e.shader||Uo.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new On,h=new P,f=new P,d=new P,g=new ce,_=new P(0,0,-1),p=new ge,m=new P,y=new P,v=new ge,x=new ce,T=this.camera,b=new Fi(s,r,{samples:c,type:ns}),E=new gi({name:l.name!==void 0?l.name:"unspecified",uniforms:uu.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=b.texture,E.uniforms.color.value=a,E.uniforms.textureMatrix.value=x,this.material=E,this.onBeforeRender=function(C,S,w){if(f.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(f,d),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(f),g.extractRotation(w.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(d),y.subVectors(f,_),y.reflect(h).negate(),y.add(f),T.position.copy(m),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(h),T.lookAt(y),T.far=w.far,T.updateMatrixWorld(),T.projectionMatrix.copy(w.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(T.projectionMatrix),x.multiply(T.matrixWorldInverse),x.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,f),u.applyMatrix4(T.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const I=T.projectionMatrix;v.x=(Math.sign(p.x)+I.elements[8])/I.elements[0],v.y=(Math.sign(p.y)+I.elements[9])/I.elements[5],v.z=-1,v.w=(1+I.elements[10])/I.elements[14],p.multiplyScalar(2/p.dot(v)),I.elements[2]=p.x,I.elements[6]=p.y,I.elements[10]=p.z+1-o,I.elements[14]=p.w,n.visible=!1;const U=C.getRenderTarget(),Y=C.xr.enabled,G=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(b),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,T),C.xr.enabled=Y,C.shadowMap.autoUpdate=G,C.setRenderTarget(U);const V=w.viewport;V!==void 0&&C.state.viewport(V),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}Uo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const gp=[{dir:[1,.3],k:2.1,amp:.004,speed:.6},{dir:[-.6,1],k:3.7,amp:.0025,speed:.9},{dir:[.2,-1],k:6.3,amp:.0012,speed:1.3},{dir:[-1,-.45],k:9.1,amp:7e-4,speed:1.7}].map(i=>{const t=Math.hypot(...i.dir);return{...i,dir:[i.dir[0]/t,i.dir[1]/t]}}),Ms=i=>i.toFixed(5),AS=gp.map(({dir:[i,t],k:e,amp:n,speed:a})=>{const s=`vec2(${Ms(i)}, ${Ms(t)})`;return`g += ${s} * ${Ms(e*n)} * cos(dot(${s}, p) * ${Ms(e)} + t * ${Ms(a)});`}).join(`
      `);function RS(i,t,e,n){n.h=0,n.gx=0,n.gz=0;for(const{dir:[a,s],k:r,amp:o,speed:l}of gp){const c=(a*i+s*t)*r+e*l;n.h+=o*Math.sin(c);const u=o*r*Math.cos(c);n.gx+=a*u,n.gz+=s*u}return n}const PS=i=>Math.sin(i*(Math.PI/2)),CS=i=>i*(2-i);class kS{constructor(t=128){this.size=t,this.radius=t*.08,this.maxAge=64,this.points=[],this.last=null,this.forceScale=.5;const e=document.createElement("canvas");e.width=e.height=t,this.ctx=e.getContext("2d"),this.texture=new Ff(e),this.clear()}clear(){this.ctx.fillStyle="black",this.ctx.fillRect(0,0,this.size,this.size)}addPoint(t,e,n=null,a=0,s=0){if(n===null){if(n=0,this.last){const r=t-this.last.x,o=e-this.last.y,l=r*r+o*o,c=Math.sqrt(l)||1;a=r/c,s=o/c,n=Math.min(l*1e4,1)*this.forceScale}this.last={x:t,y:e}}this.points.push({x:t,y:e,age:0,force:n,vx:a,vy:s})}update(t){this.clear();const e=1/this.maxAge;for(const n of this.points){const a=1-n.age/this.maxAge,s=n.force*e*a*t;n.x+=n.vx*s,n.y+=n.vy*s,n.age+=t}this.points=this.points.filter(n=>n.age<=this.maxAge);for(const n of this.points)this.drawPoint(n);this.texture.needsUpdate=!0}drawPoint(t){const e=this.ctx,n=this.maxAge*.3;let a=t.age<n?PS(t.age/n):CS(1-(t.age-n)/(this.maxAge*.7));a*=t.force;const s=(t.vx+1)/2*255,r=(t.vy+1)/2*255,o=a*255,l=this.size*5;e.shadowOffsetX=l,e.shadowOffsetY=l,e.shadowBlur=this.radius,e.shadowColor=`rgba(${s},${r},${o},${.2*a})`,e.beginPath(),e.fillStyle="rgba(255,0,0,1)",e.arc(t.x*this.size-l,t.y*this.size-l,this.radius,0,Math.PI*2),e.fill()}}const DS={name:"PondWaterShader",uniforms:uu.merge([bt.fog,{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tRipple:{value:null},uTime:{value:0},uLight:{value:1},uDeep:{value:new St(866880)},uShallow:{value:new St(4160106)},uSunDir:{value:new P(.5,.8,.4)},uSunColor:{value:new St(16777215)}}]),vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vRefl;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    #include <common>
    #include <fog_pars_vertex>
    #include <logdepthbuf_pars_vertex>
    void main() {
      vUv = uv;
      vRefl = textureMatrix * vec4(position, 1.0);
      vec4 worldPos = modelMatrix * vec4(position, 1.0);
      vWorldPos = worldPos.xyz;
      vec4 mvPosition = viewMatrix * worldPos;
      gl_Position = projectionMatrix * mvPosition;
      #include <logdepthbuf_vertex>
      #include <fog_vertex>
    }`,fragmentShader:`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform sampler2D tRipple;
    uniform float uTime;
    uniform float uLight;
    uniform vec3 uDeep;
    uniform vec3 uShallow;
    uniform vec3 uSunDir;
    uniform vec3 uSunColor;
    varying vec4 vRefl;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    #include <common>
    #include <fog_pars_fragment>
    #include <logdepthbuf_pars_fragment>

    vec2 waveGrad(vec2 p, float t) {
      vec2 g = vec2(0.0);
      ${AS}
      return g;
    }

    void main() {
      #include <logdepthbuf_fragment>

      vec4 rip = texture2D(tRipple, vUv);
      vec2 ripDir = -(rip.rg * 2.0 - 1.0);
      float ripI = rip.b;
      vec2 ripWorld = vec2(ripDir.x, ripDir.y) * ripI;

      vec2 g = waveGrad(vWorldPos.xz, uTime);
      vec3 n = normalize(vec3(-g.x + ripWorld.x * 0.8, 1.0, -g.y + ripWorld.y * 0.8));

      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      float ndv = max(dot(n, viewDir), 0.0);
      float fresnel = mix(0.25, 1.0, pow(1.0 - ndv, 3.0));

      vec4 rc = vRefl;
      vec2 distort = n.xz * 0.35 + vec2(ripDir.x, -ripDir.y) * ripI * 0.1;
      rc.xy += distort * rc.w * 0.15;
      vec3 refl = texture2DProj(tDiffuse, rc).rgb;

      float edge = smoothstep(0.55, 1.0, length(vUv - 0.5) * 2.0);
      vec3 body = mix(uDeep, uShallow, edge) * color * uLight;

      vec3 col = mix(body, refl, fresnel);

      vec3 h = normalize(normalize(uSunDir) + viewDir);
      float spec = pow(max(dot(n, h), 0.0), 220.0);
      col += uSunColor * spec * 1.5;
      col += vec3(0.03) * ripI * uLight;

      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #include <fog_fragment>
    }`},Kd=new WeakMap;function LS(i){let t=Kd.get(i);return t||(t={ndc:new st,inside:!1},i.addEventListener("pointermove",e=>{const n=i.getBoundingClientRect();t.ndc.set((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1),t.inside=!0}),i.addEventListener("pointerleave",()=>t.inside=!1),Kd.set(i,t),t)}const Ul=new WeakMap;function IS(i){if(!Ul.has(i)){let t=null;i.traverse(e=>{e.isDirectionalLight&&(!t||e.intensity>t.intensity)&&(t=e)}),Ul.set(i,t)}return Ul.get(i)}const $d=new Su,Jd=new On,Pa=new P,Zd=new P,Qd=new P,US=new P,NS=new St,FS=new st(0,0),jr={h:0,gx:0,gz:0},Nl=new P;function OS(i,t=[]){const e=new la(i,64),n=new Uo(e,{shader:DS,textureWidth:512,textureHeight:512,clipBias:.003,color:16777215});n.material.fog=!0,n.rotation.x=-Math.PI/2;const a=new kS(128),s=n.material.uniforms;s.tRipple.value=a.texture;let r=performance.now(),o=0,l=0;const c=n.onBeforeRender;n.onBeforeRender=function(h,f,d,...g){const _=performance.now(),p=Math.min((_-r)/1e3,.1);if(r=_,p>0){l+=p;const m=h.domElement,y=LS(m),v=document.pointerLockElement===m;let x=!1;if((y.inside||v)&&($d.setFromCamera(v?FS:y.ndc,d),Zd.set(0,1,0),Jd.setFromNormalAndCoplanarPoint(Zd,n.getWorldPosition(Qd)),$d.ray.intersectPlane(Jd,Pa)&&(n.worldToLocal(Pa),Math.hypot(Pa.x,Pa.y)<i&&(x=!0,a.addPoint(Pa.x/(2*i)+.5,1-(Pa.y/(2*i)+.5))))),x||(a.last=null),l>o){o=l+2+Math.random()*3;const b=Math.random()*Math.PI*2,E=Math.sqrt(Math.random())*.42,C=Math.random()*Math.PI*2;a.addPoint(.5+Math.cos(b)*E,.5+Math.sin(b)*E,.1+Math.random()*.12,Math.cos(C),Math.sin(C))}for(const b of t){const E=b.userData.float??={y:b.position.y,yaw:b.rotation.y,seed:Math.random()*10};b.getWorldPosition(Nl),RS(Nl.x,Nl.z,l,jr),b.position.y=E.y+jr.h*2,b.rotation.set(jr.gz*2,E.yaw+Math.sin(l*.15+E.seed)*.04,-jr.gx*2)}if(a.update(p*60),s.uTime.value=l,f.background?.isColor){const b=NS.copy(f.background);s.uLight.value=oe.clamp((.2126*b.r+.7152*b.g+.0722*b.b)*1.8,.06,1)}const T=IS(f);T&&(s.uSunDir.value.subVectors(T.getWorldPosition(Qd),T.target.getWorldPosition(US)).normalize(),s.uSunColor.value.copy(T.color).multiplyScalar(T.intensity/2.6))}c.call(this,h,f,d,...g)};const u=new xt;return u.add(n),u}const BS=i=>i-Math.floor(i),Xr=(i,t,e)=>i+(t-i)*e,qr=(i,t,e)=>BS(Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453);function zS(i,t,e){const n=Math.floor(i),a=Math.floor(t),s=Math.floor(e),r=i-n,o=t-a,l=e-s,c=r*r*(3-2*r),u=o*o*(3-2*o),h=l*l*(3-2*l),f=d=>Xr(Xr(qr(n,a,d),qr(n+1,a,d),c),Xr(qr(n,a+1,d),qr(n+1,a+1,d),c),u);return Xr(f(s),f(s+1),h)}function tf(i,t,e,n){let a=0,s=.5,r=1;for(let o=0;o<n;o++)a+=(zS(i*r,t*r,e*r)-.5)*s,r*=2.03,s*=.5;return a}const HS=(i,t,e)=>{const n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function GS(i){const t=le(900+i),e=i*17.3,n=[],a=5+Math.floor(t()*4);for(let l=0;l<a;l++){const c=new P(t()*2-1,t()*1.6-.6,t()*2-1).normalize();n.push({n:c,d:.55+t()*.25})}n.push({n:new P(0,-1,0),d:.45});let s=new is(1,5);s.deleteAttribute("normal"),s.deleteAttribute("uv"),s=HM(s);const r=s.getAttribute("position"),o=new P;for(let l=0;l<r.count;l++){o.fromBufferAttribute(r,l).normalize();let c=1+tf(o.x*1.3+e,o.y*1.3,o.z*1.3,3)*.55;for(const{n:u,d:h}of n){const f=u.dot(o);f>.05&&(c=HS(c,h/f,.07))}c+=tf(o.x*6+e,o.y*6,o.z*6,3)*.06,r.setXYZ(l,o.x*c,o.y*c,o.z*c)}return s.computeVertexNormals(),s.computeBoundingSphere(),s}const ef=[0,1,2,3,4,5].map(GS),VS=`
  varying vec3 vStonePos;
  varying vec3 vStoneNormal;
  float sHash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float sNoise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(sHash(i + vec3(0, 0, 0)), sHash(i + vec3(1, 0, 0)), f.x),
                   mix(sHash(i + vec3(0, 1, 0)), sHash(i + vec3(1, 1, 0)), f.x), f.y),
               mix(mix(sHash(i + vec3(0, 0, 1)), sHash(i + vec3(1, 0, 1)), f.x),
                   mix(sHash(i + vec3(0, 1, 1)), sHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
  }
  float sFbm(vec3 p) {
    float s = 0.0, a = 0.5;
    for (int i = 0; i < 5; i++) { s += sNoise(p) * a; p = p * 2.07 + 1.7; a *= 0.5; }
    return s;
  }
  float sCrack(vec3 p) {
    float n = sNoise(p) * 0.7 + sNoise(p * 2.3) * 0.3;
    float line = 1.0 - smoothstep(0.0, 0.018, abs(n - 0.5));
    return line * smoothstep(0.55, 0.7, sNoise(p * 0.6 + 11.0));
  }
  float sHeight(vec3 p) {
    return sFbm(p * 9.0) * 0.6 + sNoise(p * 60.0) * 0.25 - sCrack(p * 1.6) * 0.5;
  }
`,No=new g_({color:9407104,roughness:.88,metalness:0});No.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vStonePos;
varying vec3 vStoneNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vStonePos = position;
      vStoneNormal = normal;
      #ifdef USE_INSTANCING
        vStonePos += instanceMatrix[3].xyz * 0.731;
      #endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${VS}`).replace("#include <color_fragment>",`#include <color_fragment>
      vec3 sp = vStonePos;
      float mottle = sFbm(sp * 2.2);
      float grain = sNoise(sp * 45.0);
      float crack = sCrack(sp * 1.6);
      vec3 stoneCol = mix(vec3(0.55, 0.53, 0.5), vec3(1.18, 1.13, 1.05), smoothstep(0.3, 0.75, mottle));
      stoneCol *= 0.85 + 0.3 * grain;
      float speck = sNoise(sp * 80.0);
      stoneCol = mix(stoneCol, vec3(1.35), smoothstep(0.86, 0.95, speck) * 0.5);
      stoneCol = mix(stoneCol, vec3(0.3), smoothstep(0.1, 0.03, speck) * 0.5);
      stoneCol *= 1.0 - crack * 0.55;
      float up = normalize(vStoneNormal).y;
      float moss = smoothstep(0.35, 0.85, up) * smoothstep(0.5, 0.7, sFbm(sp * 3.5 + 7.0));
      stoneCol = mix(stoneCol, vec3(0.55, 0.68, 0.32) * (0.7 + 0.5 * grain), moss * 0.75);
      stoneCol *= mix(0.6, 1.0, smoothstep(-0.8, 0.1, up));
      diffuseColor.rgb *= stoneCol;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor - grain * 0.15 + moss * 0.1, 0.0, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      {
        float h = sHeight(vStonePos);
        vec2 dHdxy = vec2(dFdx(h), dFdy(h)) * 0.9;
        vec3 surfPos = -vViewPosition;
        vec3 vSigmaX = normalize(dFdx(surfPos));
        vec3 vSigmaY = normalize(dFdy(surfPos));
        vec3 vN = normal;
        vec3 R1 = cross(vSigmaY, vN);
        vec3 R2 = cross(vN, vSigmaX);
        float fDet = dot(vSigmaX, R1) * faceDirection;
        vec3 vGrad = sign(fDet) * (dHdxy.x * R1 + dHdxy.y * R2);
        normal = normalize(abs(fDet) * vN - vGrad);
      }`)};const nf=4,WS=512,af=Math.PI*.25;class Fo{constructor(t){const e=Array.from({length:256},(a,s)=>s);let n=t>>>0;for(let a=255;a>0;a--){n=Math.imul(n,1664525)+1013904223>>>0;const s=n%(a+1);[e[a],e[s]]=[e[s],e[a]]}this.perm=[...e,...e]}fade(t){return t*t*t*(t*(t*6-15)+10)}grad(t,e,n){const a=t&7,s=a<4?e:n,r=a<4?n:e;return(a&1?-s:s)+(a&2?-2*r:2*r)*.5}noise(t,e,n=256){const a=Math.floor(t),s=Math.floor(e),r=t-a,o=e-s,l=(a%n+n)%n,c=(s%n+n)%n,u=(l+1)%n,h=(c+1)%n,f=this.perm,d=(x,T)=>f[f[x&255]+(T&255)],g=this.fade(r),_=this.fade(o),p=this.grad(d(l,c),r,o),m=this.grad(d(u,c),r-1,o),y=this.grad(d(l,h),r,o-1),v=this.grad(d(u,h),r-1,o-1);return p+(m-p)*g+(y+(v-y)*g-(p+(m-p)*g))*_}fbm(t,e,n,a=4){let s=0,r=.5,o=1;for(let l=0;l<a;l++)s+=this.noise(t*o,e*o,n*o)*r,o*=2,r*=.5;return s}}const _p=new Fo(400),vp=new Fo(500),Kc=new Fo(200),jS=new Fo(300);function XS(i,t){const e=_p.fbm(i*3,t*3,3,3)*2.2,n=i*14+t*6+e,a=n-Math.floor(n),s=Math.pow(a,1.6)-.4,r=.55+.45*Kc.fbm(i*2,t*2,2,2),o=vp.noise(i*128,t*128,128)*.25,l=Kc.fbm(i*8,t*8,8,3)*.6;return{h:s*.9*r+o+l,ripple:s*r}}function qS(){const i=WS,t=new Float32Array(i*i),e=new Float32Array(i*i);for(let u=0;u<i;u++)for(let h=0;h<i;h++){const{h:f,ripple:d}=XS(h/i,u/i);t[u*i+h]=f,e[u*i+h]=d}const n=new Uint8Array(i*i*4),a=new Uint8Array(i*i*4),s=6;let r=12345;const o=()=>(r=Math.imul(r,1103515245)+12345>>>0)/4294967296;for(let u=0;u<i;u++)for(let h=0;h<i;h++){const f=(x,T)=>t[(T+i)%i*i+(x+i)%i],d=(f(h+1,u)-f(h-1,u))*s,g=(f(h,u+1)-f(h,u-1))*s,_=Math.hypot(d,g,1),p=(u*i+h)*4;n[p]=(-d/_*.5+.5)*255,n[p+1]=(-g/_*.5+.5)*255,n[p+2]=(1/_*.5+.5)*255,n[p+3]=255;let m=.92+e[u*i+h]*.12+vp.noise(h/i*256,u/i*256,256)*.06;const y=o();y<.04?m*=.72:y>.97&&(m*=1.12),y>.9993&&(m*=.55);const v=Math.max(0,Math.min(255,m*235));a[p]=v,a[p+1]=v*.985,a[p+2]=v*.96,a[p+3]=255}const l=u=>(u.wrapS=u.wrapT=mi,u.generateMipmaps=!0,u.minFilter=Vn,u.magFilter=sn,u.anisotropy=8,u.needsUpdate=!0,u),c=l(new qa(a,i,i,rn));return c.colorSpace=ze,{map:c,normalMap:l(new qa(n,i,i,rn))}}const Ca=[new St(13482125),new St(12297594),new St(14337952),new St(10718824),new St(14996656)];let Fl=null;function YS(i=27,t=37){Fl??=qS();const e=1,n=i+2*e,a=t+2*e,s=new vn(n,a,Math.round(n*4),Math.round(a*4));s.rotateX(-Math.PI/2);const r=s.getAttribute("position"),o=new Float32Array(r.count*3),l=new Float32Array(r.count),c=new St,u=Math.cos(af),h=Math.sin(af);for(let p=0;p<r.count;p++){const m=r.getX(p),y=r.getZ(p);c.copy(Ca[0]);const v=jS.fbm(m*.12,y*.12,256,4);v>0?c.lerp(Ca[2],Math.min(1,v*1.6)):c.lerp(Ca[1],Math.min(1,-v*1.6));const x=m*u+y*h,T=-m*h+y*u,b=_p.noise(x*.25,T*1.2);b>.25?c.lerp(Ca[4],(b-.25)*.5):b<-.25&&c.lerp(Ca[3],(-b-.25)*.4);const E=Math.min(i/2-Math.abs(m),t/2-Math.abs(y)),C=.55+Kc.fbm(m*.6,y*.6,256,3)*1.1;c.lerp(Ca[3],Math.max(0,1-E/1.2)*.5),l[p]=E+.55-C,c.toArray(o,p*3)}s.setAttribute("color",new Ne(o,3)),s.setAttribute("sandEdge",new Ne(l,1));const f=s.getAttribute("uv");for(let p=0;p<f.count;p++)f.setXY(p,f.getX(p)*n/nf,f.getY(p)*a/nf);const d=new De({vertexColors:!0,map:Fl.map,normalMap:Fl.normalMap,normalScale:new st(.9,.9)});d.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute float sandEdge;
varying float vSandEdge;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSandEdge = sandEdge;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vSandEdge;`).replace("void main() {",`void main() {
if (vSandEdge < 0.0) discard;`)};const g=new Ht(s,d);g.receiveShadow=!0;const _=new xt;return _.add(g),_}const Qa=Math.PI*2,Oo=Math.PI*(3-Math.sqrt(5)),ee=(i,t,e)=>new P(i,t,e),ne=(i,t,e)=>oe.lerp(t,e,i()),$c=new St(16777215),xp=new De({map:l0()}),KS=new De({map:l0(!0)}),$S=new De({color:7831880}),JS=new De({vertexColors:!0,side:Pe}),ZS=new De({color:7430203}),QS=new Po(.15,10,7),t2=new vn(1,1);function sf(i){i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    mat3 cardToView = mat3(modelViewMatrix * instanceMatrix);
    vec2 sizeInView = vec2(length(cardToView[0]), length(cardToView[1]));
    vec3 facingOffset = inverse(cardToView) * vec3(position.xy * sizeInView, 0.0);
    transformed = mix(transformed, facingOffset, 0.73);
  `)}function yp(i){const e={map:pb(i),alphaTest:.42,side:Pe},n=new De(e),a=new yu({...e,depthPacking:ru});return n.onBeforeCompile=sf,a.onBeforeCompile=sf,{surface:n,depth:a}}const bp=yp(!1),e2=yp(!0);class n2 extends Kn{copy(t,e){return super.copy(t,e),this.customDepthMaterial=t.customDepthMaterial,this}}function Ai(i,t,e,n=8,a=0){const s=new Ya(i),r=s.getLength(),o=Math.max(4,Math.ceil(r*5)),{normals:l,binormals:c}=s.computeFrenetFrames(o,!1),u=n+1,h=[],f=[],d=[],g=new P;for(let y=0;y<=o;y++){const v=y/o,x=s.getPointAt(v),T=oe.lerp(t,e,v)*(1+a*(1-v)**7);for(let b=0;b<=n;b++){const E=Qa*b/n,C=1+Math.cos(E*4+v*2)*.07+Math.sin(E*3-v*4)*.045;if(g.copy(x).addScaledVector(l[y],T*C*Math.cos(E)).addScaledVector(c[y],T*C*Math.sin(E)),h.push(...g),f.push(b/n,v*r/1.9),y<o&&b<n){const S=y*u+b;d.push(S,S+1,S+u,S+1,S+u+1,S+u)}}}const _=h.length/3,p=o*u;h.push(...i[0],...i.at(-1)),f.push(.5,0,.5,r/1.9);for(let y=0;y<n;y++)d.push(_,y+1,y,_+1,p+y,p+y+1);const m=new _e;return m.setAttribute("position",new Bt(h,3)),m.setAttribute("uv",new Bt(f,2)),m.setIndex(d),m.computeVertexNormals(),m}function Ns(i,t,e){const n=new Ht(t,e);n.castShadow=!0,n.receiveShadow=!0,i.add(n)}function Uu(i,{top:t,base:e,height:n,x:a=0,y:s=n/2,tilt:r=0,sides:o=7}){const l=Nt(i,t,e,n,A.trunk,a,s,0,o,{solid:!0,cast:!1});l.rotation.z=r,l.visible=!1}function Li(i,t,e,n,a,s){for(let r=0;r<a;r++){const o=ne(t,-1,1),l=t()*Qa,c=Math.cbrt(t()),u=Math.sqrt(1-o*o),h=e.clone().add(ee(Math.cos(l)*n.x*c*u,o*n.y*c,Math.sin(l)*n.z*c*u)),f=s*ne(t,.67,1.32);i.push({position:h,width:f,height:f*ne(t,.76,1.12),tilt:ne(t,-.82,.86),yaw:t()*Qa,roll:ne(t,-1.4,1.4),shade:ne(t,.74,1.12)})}}function Nu(i,t,{surface:e,depth:n},a=$c){const s=new n2(t2,e,t.length),r=new we,o=new St,l=new ln,c=new P;t.forEach(({position:u,width:h,height:f,tilt:d,yaw:g,roll:_,shade:p},m)=>{r.position.copy(u),r.rotation.set(d,g,_),r.scale.set(h,f,1),r.updateMatrix(),s.setMatrixAt(m,r.matrix),s.setColorAt(m,o.copy(a).multiplyScalar(p));const y=Math.hypot(h,f)/2;l.expandByPoint(c.copy(u).addScalar(-y)),l.expandByPoint(c.copy(u).addScalar(y))}),s.boundingBox=l,s.boundingSphere=l.getBoundingSphere(new _i),s.customDepthMaterial=n,s.castShadow=!0,s.receiveShadow=!0,i.add(s)}function Mp(i=1,t=A.leaf,e=2201){const n=new xt,a=le(e),s=[];for(let l=0;l<7;l++){const c=l*Oo+ne(a,-.23,.23),u=ne(a,.23,.4),h=ee(Math.cos(c)*u,ne(a,.3,.5),Math.sin(c)*u).multiplyScalar(i),f=ee(h.x*.72,.15*i,h.z*.72);Li(s,a,h,ee(.14,.095,.14).multiplyScalar(i),6,.31*i),Li(s,a,f,ee(.12,.055,.12).multiplyScalar(i),3,.3*i)}const r=ee(0,.49*i,0);Li(s,a,r,ee(.24,.105,.23).multiplyScalar(i),13,.32*i);const o=$c.clone().lerp(t.color??$c,.35);return Nu(n,s,bp,o),n}function Sp(i=1201){const t=new xt,e=le(i),n=[],a=ee(-.18,4.1,.08),s=[Ai([ee(0,0,0),ee(.11,1.16,-.04),ee(.03,2.6,.06),a],.23,.03,12,.44)];for(let r=0;r<5;r++){const o=Qa*r/5+ne(e,-.24,.24),l=ne(e,.37,.55),c=ee(Math.cos(o)*l,.015,Math.sin(o)*l);s.push(Ai([ee(0,.24,0),c.clone().multiplyScalar(.62).setY(.085),c],.082,.012,6))}for(let r=0;r<7;r++){const o=r*Oo+ne(e,-.32,.32),l=ee(.06,1.58+r*.22,.02),c=ne(e,.95,1.4)*(1-.04*r),u=ee(Math.cos(o)*c,l.y+ne(e,.8,1.13),Math.sin(o)*c),h=l.clone().lerp(u,.5).add(ee(0,-.16,0));s.push(Ai([l,h,u],ne(e,.066,.104),.018)),Li(n,e,u,ee(.45,.43,.43),31,.95);for(const f of[-1,1]){const d=h.clone().lerp(u,.26),g=f*ne(e,.34,.59),_=u.clone().add(ee(-Math.sin(o)*g,ne(e,-.24,.25),Math.cos(o)*g));s.push(Ai([d,d.clone().lerp(_,.55).add(ee(0,-.09,0)),_],.038,.009,6)),Li(n,e,_,ee(.3,.29,.3),14,.74)}}return Li(n,e,a,ee(.5,.54,.49),42,.85),Ns(t,vi(s),xp),Nu(t,n,bp),Uu(t,{top:.18,base:.28,height:2.6}),t}function wp(i=1202){const t=new xt,e=le(i),n=[],a=ee(-.06,4.68,.08),s=[Ai([ee(0,0,0),ee(.04,1.6,-.02),ee(.01,3.15,.035),a],.17,.018,10,.3)];for(let r=0;r<7;r++){const o=.95+r*.5,l=r<4?7:5,c=1.42-r*.173;for(let u=0;u<l;u++){const h=Qa*u/l+r*Oo+ne(e,-.21,.21),f=c*ne(e,.78,1.14),d=ee(.02,o+ne(e,-.11,.12),0),g=ee(Math.cos(h)*f,d.y+ne(e,.17,.39),Math.sin(h)*f),_=d.clone().lerp(g,.58).add(ee(0,-.13,0));s.push(Ai([d,_,g],.047-r*.004,.006,6));for(const p of[.26,.55,.81,1]){const m=d.clone().lerp(g,p);m.y-=Math.sin(Math.PI*p)*.11,Li(n,e,m,ee(.14,.13,.14),4,.62-r*.041)}}}return Li(n,e,ee(-.055,4.44,.075),ee(.15,.29,.15),21,.43),Ns(t,vi(s),xp),Nu(t,n,e2),Uu(t,{top:.14,base:.2,height:1.6,sides:6}),t}function i2(i,t,e,n,a,s){const r=e.clone().lerp(n,.48),o=ee(e.z-n.z,0,n.x-e.x).normalize().multiplyScalar(a/2),l=r.clone().add(o),c=r.clone().sub(o),u=r.clone().add(ee(0,a*.22,0));[[e,l,u],[l,n,u],[n,c,u],[c,e,u]].forEach((f,d)=>{const g=d<2?.85:1;for(const _ of f)i.push(..._),t.push(s.r*g,s.g*g,s.b*g)})}function a2(i,t,e){const n=new Kn(QS,ZS,5),a=new we;for(let s=0;s<n.count;s++){const r=s*Qa/n.count;a.position.copy(t).add(ee(Math.cos(r)*.2,ne(e,-.38,-.19),Math.sin(r)*.2)),a.rotation.set(ne(e,-.45,.45),r,ne(e,-.4,.4)),a.scale.set(ne(e,.81,1.08),ne(e,1.08,1.39),ne(e,.8,1.02)),a.updateMatrix(),n.setMatrixAt(s,a.matrix)}n.castShadow=!0,n.receiveShadow=!0,i.add(n)}function Ep(i=.085,t=1203){const e=new xt,n=le(t),a=ee(i*14,6.3,0),s=[0,.22,.5,.76,1].map(u=>ee(a.x*u*u,a.y*u,0));Ns(e,Ai(s,.165,.104,12,.34),KS),Uu(e,{top:.13,base:.16,height:.95,x:i*.25,y:.45,tilt:-Math.atan2(i*.5,.9)});const r=[],o=[],l=[];for(let u=0;u<12;u++){const h=u>=8,f=u*Oo+ne(n,-.16,.16),d=ee(Math.cos(f),0,Math.sin(f)),g=ee(-d.z,0,d.x),_=h?ne(n,1.54,2.04):ne(n,2.28,2.72),p=ne(n,.53,.8),m=h?ne(n,-1.38,-.83):ne(n,.38,1.03),y=v=>a.clone().addScaledVector(d,v*_).add(ee(0,Math.sin(Math.PI*v)*p-v*v*m,0));r.push(Ai([0,.23,.48,.72,1].map(y),.037,.004,6));for(let v=0;v<15;v++)for(const x of[-1,1]){const T=.12+(v+n()*.6)*.054,b=y(T),E=Math.sin(Math.PI*T)**.76,C=(h?.49:.68)*E*ne(n,.79,1.11),S=b.clone().addScaledVector(g,x*C).addScaledVector(d,C*(.42+T*.58)).add(ee(0,-C*ne(n,.36,.78),0)),w=new St(h?8951866:5732147).multiplyScalar(ne(n,.78,1.18));i2(o,l,b,S,ne(n,.087,.132)*E,w)}}Ns(e,vi(r),$S);const c=new _e;return c.setAttribute("position",new Bt(o,3)),c.setAttribute("color",new Bt(l,3)),c.computeVertexNormals(),Ns(e,c,JS),a2(e,a,n),e}const Fu=3.2,s2=[16777215,15000284,16052196,13817040],He=(i,t,e)=>t+(e-t)*i(),Ou=(i,t)=>t[Math.floor(i()*t.length)];function r2(i,t){const e=new xt,n=new Ht(i,t);return n.rotation.x=-Math.PI/2,n.receiveShadow=!0,e.add(n),e}function Tp(i=10,t=10){const e=new vn(i,t),n=e.getAttribute("uv");for(let a=0;a<n.count;a++)n.setXY(a,n.getX(a)*i/3.5,n.getY(a)*t/3.5);return r2(e,A.grass)}function Ap(){return YS(27,37)}function o2(i){const t=le(500+i),e=14,n=[],a=t()*6;for(let c=0;c<e;c++){const u=c/e*Math.PI*2,h=1+.12*Math.sin(2*u+a)+.08*Math.sin(3*u+a*2)+(t()-.5)*.12;n.push([Math.cos(u)*h,Math.sin(u)*h])}const s=[[.55,1],[.88,.86],[1,.45],[1.03,-.6]],r=[0,1.04,0];for(const[c,u]of s)for(const[h,f]of n)r.push(h*c,u*(.94+t()*.1),f*c);const o=[];for(let c=0;c<e;c++)o.push(0,1+(c+1)%e,1+c);for(let c=0;c+1<s.length;c++)for(let u=0;u<e;u++){const h=1+c*e+u,f=1+c*e+(u+1)%e;o.push(h,f,f+e,h,f+e,h+e)}const l=new _e;return l.setAttribute("position",new Bt(r,3)),l.setIndex(o),l.computeVertexNormals(),l.computeBoundingSphere(),l}const rf=[0,1,2,3].map(o2),l2=new is(1,0),Rp=[16777215,15262938,15920352,14210768,13223096];function Pp(i,t,e){const n=rf.map(()=>[]);t.forEach((r,o)=>n[o%n.length].push(r));const a=new we,s=new St;n.forEach((r,o)=>{if(!r.length)return;const l=new Kn(rf[o],No,r.length);r.forEach(({x:c,z:u,r:h,rot:f},d)=>{a.position.set(c,0,u),a.rotation.set((e()-.5)*.05,f,(e()-.5)*.05),a.scale.set(h*He(e,.9,1.1),He(e,.035,.05),h*He(e,.75,.95)),a.updateMatrix(),l.setMatrixAt(d,a.matrix),l.setColorAt(d,s.setHex(Ou(e,Rp)))}),l.castShadow=!1,l.receiveShadow=!0,i.add(l)})}function c2(i=le(7)){const t=new xt;return Pp(t,[{x:0,z:0,r:.3,rot:0}],i),t}function Cp(i=le(2026),t=20.1){const e=new xt,n=[];let a=-t/2+.3,s=1;for(;a<t/2-.2;){const u=He(i,.24,.32),h=s*He(i,.06,.18);if(n.push({x:h,z:a,r:u,rot:i()*Math.PI*2}),i()<.3){const f=He(i,.1,.15);n.push({x:h-s*(u+f+.05),z:a+He(i,-.1,.1),r:f,rot:i()*6})}s=-s,a+=u*1.6+He(i,.12,.22)}Pp(e,n,i);const r=Math.round(t*9),o=new Kn(l2,No,r),l=new we,c=new St;for(let u=0;u<r;u++){const h=He(i,.018,.04);l.position.set(He(i,-.65,.65),h*.2,He(i,-t/2,t/2)),l.rotation.set(i()*6,i()*6,i()*6),l.scale.set(h*He(i,1,1.6),h*.6,h),l.updateMatrix(),o.setMatrixAt(u,l.matrix),o.setColorAt(u,c.setHex(Ou(i,Rp)))}return o.receiveShadow=!0,e.add(o),e}function kp(i=Fu,t=[]){return OS(i,t)}function Dp(i=!0){return uS(i)}function Lp(i=le(2026),t=Fu){const e=new xt,n=[];dt(e,kp(t,n),0,.03);for(let a=0;a<6;a++){const s=He(i,0,Math.PI*2),r=He(i,.4,t-.6),o=Dp(a%2===0);o.scale.setScalar(He(i,.85,1.15)),n.push(dt(e,o,Math.cos(s)*r,.034,Math.sin(s)*r,i()*Math.PI*2))}return e}function Ip(i=[{x:0,z:0,s:1,flatness:.6}],t=le(2026)){const e=new xt,n=ef.map(()=>[]);i.forEach((r,o)=>n[o%n.length].push(r));const a=new we,s=new St;return n.forEach((r,o)=>{if(!r.length)return;const l=new Kn(ef[o],No,r.length);r.forEach(({x:c,z:u,s:h,flatness:f},d)=>{a.position.set(c,h*f*.3,u),a.rotation.set((t()-.5)*.6,t()*6,(t()-.5)*.6),a.scale.set(h*He(t,.9,1.35),h*f,h*He(t,.9,1.25)),a.updateMatrix(),l.setMatrixAt(d,a.matrix),l.setColorAt(d,s.setHex(Ou(t,s2)))}),l.castShadow=!0,l.receiveShadow=!0,e.add(l)}),e}const Fn=22,Ss=-22,si=36,yo=3.2,nn={x:-13,z:29,r:Fu},Yr={x:17,z:-8},Ti=1.75,u2=3.6;let ws=null;function h2(){if(ws)return ws;const i=[[-.42,0],[-.5,.12],[-.44,.25],[-.31,.24],[-.35,.38],[-.29,.51],[-.17,.52],[-.2,.67],[-.12,.82],[-.05,.95],[0,1.06]].map(([a,s])=>new st(a,s)),t=new _u(i).getPoints(60),e=t.slice(0,-1).reverse().map(a=>new st(-a.x,a.y)),n=new wn([...t,...e]);return ws=new ca(n,{depth:.08,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:4}),ws.translate(0,0,-.04),ws}function Ol(i,t,e,n,a,s=0){const r=dt(i,new xt,e,n,a,s);r.scale.setScalar(t);const o=new Ht(h2(),A.terracotta);o.castShadow=!0,o.receiveShadow=!0,r.add(o);const l=Nt(r,.09,.09,.16,A.brass,0,.42,0,10);return l.rotation.x=Math.PI/2,r}function d2(i,t,e){B(i,.72+.14,.32,.72+.14,A.stoneDark,t,.16,0,{solid:!0}),B(i,.72,Ti+.15-.32,.72,A.brickWall,t,(Ti+.15+.32)/2,0,{solid:!0});let a=Ti+.15;for(const[r,o,l]of[[.72+.12,.08,A.sandstone],[.72+.2,.1,A.brickWall],[.72+.06,.14,A.brickWall],[.72-.12,.1,A.sandstone]])B(i,r,o,r,l,t,a+o/2,0),a+=o;if(Nt(i,.02,.2,.32,A.terracotta,t,a+.16,0,4).rotation.y=Math.PI/4,!e)return;const s=.46;for(const r of[-1,1]){B(i,s+.1,.05,.04,A.sandstone,t,1.05+s/2+.025,r*(.72/2+.02)),B(i,s+.1,.05,.04,A.sandstone,t,1.05-s/2-.025,r*(.72/2+.02));for(const o of[-1,1])B(i,.05,s,.04,A.sandstone,t+o*(s/2+.025),1.05,r*(.72/2+.02));dt(i,io("rosette",s),t,1.05,r*(.72/2+.004),r>0?0:Math.PI)}}function Up(i,t=!0){const e=new Map;for(const n of i.children.filter(a=>a.isMesh&&(t||!a.userData.solid))){const a=`${n.material.uuid}:${!!n.userData.solid}`;e.has(a)||e.set(a,[]),n.updateMatrix(),e.get(a).push(n),i.remove(n)}for(const n of e.values()){const a=vi(n.map(r=>r.geometry.applyMatrix4(r.matrix))),s=new Ht(a,n[0].material);s.castShadow=!0,s.receiveShadow=!0,n[0].userData.solid&&(s.userData.solid=!0),i.add(s)}return i}function Np(i=Fn-yo,{ornate:t=!1}={}){const e=new xt;B(e,i,.32,.62,A.stoneDark,0,.16,0,{solid:!0}),B(e,i,Ti-.32,.44,A.brickWall,0,(Ti+.32)/2,0,{solid:!0}),B(e,i,.07,.56,A.sandstone,0,Ti+.035,0),B(e,i,.08,.5,A.brickWall,0,Ti+.11,0),B(e,i,.06,.38,A.sandstone,0,Ti+.18,0);const n=Math.max(1,Math.round(i/u2));for(let a=0;a<=n;a++)d2(e,i*(a/n-.5),t&&a>0&&a<n);return Up(e)}function f2(i=.4){const t=Xt(new xt,"lampu");Nt(t,.012,.012,i,A.black,0,-i/2,0,4,{cast:!1});let e=-i;Se(t,.035,A.brass,0,e-.02,0,{detail:1}),Nt(t,.03,.2,.16,A.black,0,e-.11,0,6),Nt(t,.2,.2,.03,A.brass,0,e-.2,0,6);const n=e-.215,a=.34;t.userData.bulb=Nt(t,.14,.11,a,A.bulb,0,n-a/2,0,6,{cast:!1});for(let s=0;s<6;s++){const r=s/6*Math.PI*2,o=B(t,.022,a,.022,A.black,Math.cos(r)*.13,n-a/2,Math.sin(r)*.13);o.rotation.y=-r}return e=n-a,Nt(t,.13,.13,.03,A.black,0,e-.015,0,6),Nt(t,.12,.04,.1,A.black,0,e-.08,0,6),Nt(t,.025,0,.08,A.brass,0,e-.17,0,6),t.userData.light=dt(t,new tr(16763255,0,12,2),0,n-a/2),t.userData.off=!1,t}const p2={w:1.3,d:1.4,x:yo-.65,top:2.95};function Fp(){const i=Xt(new xt,"gapura"),{w:t,d:e,x:n,top:a}=p2,s=n-t/2;for(const _ of[-1,1]){const p=_*n;B(i,t+.24,.18,e+.24,A.stoneDark,p,.09,0,{solid:!0}),B(i,t+.12,.2,e+.12,A.stone,p,.28,0,{solid:!0}),B(i,t,a-.38,e,A.brickWall,p,(a+.38)/2,0,{solid:!0}),B(i,t+.06,.08,e+.06,A.sandstone,p,.62,0);const m=.56,y=m*3.4,v=.75+y/2+.08;for(const b of[-1,1]){const E=b*(e/2);B(i,m+.16,.08,.06,A.sandstone,p,v+y/2+.04,E+b*.03),B(i,m+.16,.08,.06,A.sandstone,p,v-y/2-.04,E+b*.03);for(const C of[-1,1])B(i,.08,y,.06,A.sandstone,p+C*(m/2+.04),v,E+b*.03);dt(i,io("pilaster",m),p,v,E+b*.006,b>0?0:Math.PI)}const x=.5;for(const b of[-1,1]){const E=p-_*(t/2+.03);B(i,.06,.06,x+.12,A.sandstone,E,1.6+b*(x/2+.03),0),B(i,.06,x,.06,A.sandstone,E,1.6,b*(x/2+.03))}dt(i,io("rosette",x),p-_*(t/2+.006),1.6,0,-_*Math.PI/2);let T=a;for(const[b,E,C]of[[.08,.08,A.sandstone],[.18,.1,A.brickWall],[.26,.08,A.sandstone]])B(i,t+b,E,e+b,C,p,T+E/2,0),T+=E}const r=a+.26;B(i,2*(n+t/2)+.3,.22,.5,A.woodDark,0,r+.11,0);const o=.5,l=2*s,c=new xt;B(c,l,o,.06,A.gebyok,0,0,0);for(const _ of[-1,1]){const p=dt(c,io("frieze",o,A.gebyok),0,0,_*.032,_>0?0:Math.PI);p.rotateZ(Math.PI/2),p.scale.y=l/(o*7.2)}B(c,l,.06,.12,A.woodDark,0,-o/2-.03,0),Nt(c,.07,0,.26,A.woodDark,0,-o/2-.19,0,8),dt(i,c,0,r-o/2);const u=r+.22,h=dt(i,new xt,0,u),f=n+t/2,d={bx:f+.75,bz:e/2+.85,by:0,tx:f+.15,tz:e/2+.25,ty:.4},g={bx:f+.3,bz:e/2+.4,by:.36,tx:f-.85,tz:.02,ty:1.45};for(const _ of[d,g]){const p=new Ht(J0(_),A.roof);p.castShadow=!0,p.receiveShadow=!0,h.add(p)}er(h,d.bx,d.bz,.1,.2,-.06,A.woodDark,{cast:!1}),B(h,2*d.bx,.12,2*d.bz,A.woodDark,0,-.1,0,{cast:!1}),B(h,2*g.tx+.35,.16,.22,A.terracotta,0,g.ty+.05,0),Ol(h,.95,0,g.ty+.12,0);for(const _ of[-1,1]){Ol(h,.42,_*(g.tx+.2),g.ty+.1,0);for(const p of[-1,1])Ol(h,.3,_*d.bx,.02,p*d.bz,Math.atan2(_,p))}i.userData.lamps=[];for(const _ of[-1,1]){const p=dt(i,f2(.42),_*(s-.35),u-.12,d.bz-.35);i.userData.lamps.push(p)}return Up(i,!1)}function m2(i){const t=new xt;t.name="lingkungan";const e=(b,E)=>b+(E-b)*i(),n=b=>b[Math.floor(i()*b.length)],a=(b,E,C=0)=>Math.abs(b)<Fn+C&&E>Ss-C&&E<si+C,s=(b,E)=>a(b,E,1)&&!a(b,E,-1),r=(b,E,C=0)=>Math.abs(b)<13.5+C&&E>-15.5-C&&E<21.5+C||Math.abs(b)<2+C&&E>20||Math.hypot(b-nn.x,E-nn.z)<nn.r+.6+C||Math.hypot(b-Yr.x,E-Yr.z)<1.9+C||s(b,E);t.add(Tp(600,600)),dt(t,Ap(),0,.015,3);const o=15.7,l=35.8;dt(t,Cp(i,l-o),0,0,(o+l)/2);const c=(b,E,C,S,w=!1)=>{const D=Math.hypot(C-b,S-E),I=-Math.atan2(S-E,C-b);dt(t,Np(D,{ornate:w}),(b+C)/2,0,(E+S)/2,I)};c(-Fn,Ss,Fn,Ss),c(-Fn,Ss,-Fn,si),c(Fn,Ss,Fn,si),c(-Fn,si,-yo,si,!0),c(yo,si,Fn,si,!0);const u=[],h=dt(t,Fp(),0,0,si);u.push(h);const f={round:Sp,pine:wp,coco:b=>Ep(e(.05,.12),b)};[[-18,-18,"round",1.2],[-9,-19,"pine",1],[0,-19.5,"round",1.1],[9,-19,"pine",1.1],[18,-17.5,"round",1.2],[-18.5,-4,"coco",1],[-18,6,"round",1],[18.5,4,"coco",1.05],[18,13,"round",1.1],[-17.5,14.5,"coco",.95],[-7.5,31.5,"round",.9],[9,30,"coco",1],[17,22,"round",1],[19,32,"pine",.9],[-19,33,"pine",1],[-19.5,23,"round",.8]].forEach(([b,E,C,S],w)=>{const D=C==="pine"?0:i()*Math.PI*2,I=f[C](1201+w);I.scale.setScalar(S),dt(t,I,b,0,E,D),C==="coco"&&u.push(Xt(I,"kelapa"))});let d=2201;const g=(b,E,C)=>{const S=Mp(C,n([A.leaf,A.leafDark,A.leafLight]),d++);dt(t,S,b,0,E,i()*3)},_=(b,E)=>b>0&&Math.abs(E-.2)<1.8;for(let b=-10;b<=14;b+=2.4)for(const E of[-1,1])_(E,b)||g(E*e(8.6,9.4),b+e(-.4,.4),e(.8,1.2));for(let b=-20;b<=20;b+=2.5)Math.abs(b)>4&&g(b+e(-.3,.3),si-1.3,e(.7,1.1));for(let b=0;b<30;){const E=e(-21,21),C=e(-21,35);r(E,C,.8)||(g(E,C,e(.6,1.3)),b++)}const p=[],m=22,y=.45;for(let b=m;b<34.5;b+=y)for(const E of[-1,1])p.push([E*e(2.3,3.4),b+e(-.15,.15),"daisy"]);for(let b=0;b<40;b++){const E=e(0,Math.PI*2),C=e(nn.r+.9,nn.r+1.8);p.push([nn.x+Math.cos(E)*C,nn.z+Math.sin(E)*C,"forget-me-not"])}for(let b=0;b<30;b++){const E=m+(b-.5)*y;for(const C of[-1,1]){const S=e(-.065,.065);p.push([C*(e(2.3,3.4)+S),E+e(-.06,.06)-S,"rose"])}}t.add(sS(p,i)),u.push(Xt(dt(t,Lp(i,nn.r),nn.x,0,nn.z),"kolam"));const v=dt(t,mp(),Yr.x,0,Yr.z);u.push(v);const x=[],T=(b,E,C,S=.6)=>x.push({x:b,z:E,s:C,flatness:S});for(let b=21;b<35.5;b+=.9)for(const E of[-1,1])T(E*e(1.4,1.7),b+e(-.2,.2),e(.15,.28));for(let b=0;b<24;b++){const E=b/24*Math.PI*2;T(nn.x+Math.cos(E)*(nn.r+.25),nn.z+Math.sin(E)*(nn.r+.25),e(.3,.5),.7)}for(let b=-11;b<=14;b+=1.3)for(const E of[-1,1])i()<.6&&!_(E,b)&&T(E*e(7.7,8.2),b,e(.15,.3));[[-18,19,1.2],[18,26,1],[-19,-13,1.4],[15,33,.9],[19.5,-20,1.1],[-4,-20,.9],[11,34,.7]].forEach(([b,E,C])=>T(b,E,C,.75));for(let b=0;b<110;){const E=e(-21,21),C=e(-21,35);r(E,C,.5)||(T(E,C,e(.12,.7)),b++)}return t.add(Ip(x,i)),t.add(QM(14e3,i,()=>{let b,E;do b=e(-21.5,21.5),E=e(-21.5,35.5);while(r(b,E,.55));return[b,E]})),{group:t,interactables:u,well:v,lamps:h.userData.lamps}}const of={type:"change"},Bu={type:"start"},Op={type:"end"},Kr=new Ro,lf=new On,g2=Math.cos(70*oe.DEG2RAD),Ue=new P,an=2*Math.PI,Me={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Bl=1e-6;class Bp extends Qf{constructor(t,e=null){super(t,e),this.state=Me.NONE,this.target=new P,this.cursor=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Na.ROTATE,MIDDLE:Na.DOLLY,RIGHT:Na.PAN},this.touches={ONE:Ia.ROTATE,TWO:Ia.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new P,this._lastQuaternion=new Ni,this._lastTargetPosition=new P,this._quat=new Ni().setFromUnitVectors(t.up,new P(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Vh,this._sphericalDelta=new Vh,this._scale=1,this._panOffset=new P,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new P,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=v2.bind(this),this._onPointerDown=_2.bind(this),this._onPointerUp=x2.bind(this),this._onContextMenu=T2.bind(this),this._onMouseWheel=M2.bind(this),this._onKeyDown=S2.bind(this),this._onTouchStart=w2.bind(this),this._onTouchMove=E2.bind(this),this._onMouseDown=y2.bind(this),this._onMouseMove=b2.bind(this),this._interceptControlDown=A2.bind(this),this._interceptControlUp=R2.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(of),this.update(),this.state=Me.NONE}update(t=null){const e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===Me.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(n)&&isFinite(a)&&(n<-Math.PI?n+=an:n>Math.PI&&(n-=an),a<-Math.PI?a+=an:a>Math.PI&&(a-=an),n<=a?this._spherical.theta=Math.max(n,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+a)/2?Math.max(n,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Ue.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new P(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new P(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Kr.origin.copy(this.object.position),Kr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kr.direction))<g2?this.object.lookAt(this.target):(lf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kr.intersectPlane(lf,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Bl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Bl||this._lastTargetPosition.distanceToSquared(this.target)>Bl?(this.dispatchEvent(of),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?an/60*this.autoRotateSpeed*t:an/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;Ue.copy(a).sub(this.target);let s=Ue.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),a=t-n.left,s=e-n.top,r=n.width,o=n.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-an*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._rotateStart.set(n,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panStart.set(n,a)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,s=Math.sqrt(n*n+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(an*this._rotateDelta.x/e.clientHeight),this._rotateUp(an*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panEnd.set(n,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,s=Math.sqrt(n*n+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new st,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function _2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function v2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function x2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Op),this.state=Me.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function y2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Na.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Me.DOLLY;break;case Na.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}break;case Na.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Me.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Me.PAN}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Bu)}function b2(i){switch(this.state){case Me.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Me.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Me.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function M2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Me.NONE||(i.preventDefault(),this.dispatchEvent(Bu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Op))}function S2(i){this.enabled!==!1&&this._handleKeyDown(i)}function w2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ia.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Me.TOUCH_ROTATE;break;case Ia.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Me.TOUCH_PAN;break;default:this.state=Me.NONE}break;case 2:switch(this.touches.TWO){case Ia.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Me.TOUCH_DOLLY_PAN;break;case Ia.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Me.TOUCH_DOLLY_ROTATE;break;default:this.state=Me.NONE}break;default:this.state=Me.NONE}this.state!==Me.NONE&&this.dispatchEvent(Bu)}function E2(i){switch(this._trackPointer(i),this.state){case Me.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Me.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Me.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Me.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Me.NONE}}function T2(i){this.enabled!==!1&&i.preventDefault()}function A2(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function R2(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ka=new _n(0,0,0,"YXZ"),Da=new P,P2={type:"change"},C2={type:"lock"},k2={type:"unlock"},cf=.002,uf=Math.PI/2;class D2 extends Qf{constructor(t,e=null){super(t,e),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=L2.bind(this),this._onPointerlockChange=I2.bind(this),this._onPointerlockError=U2.bind(this),this.domElement!==null&&this.connect(this.domElement)}connect(t){super.connect(t),this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getDirection(t){return t.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(t){if(this.enabled===!1)return;const e=this.object;Da.setFromMatrixColumn(e.matrix,0),Da.crossVectors(e.up,Da),e.position.addScaledVector(Da,t)}moveRight(t){if(this.enabled===!1)return;const e=this.object;Da.setFromMatrixColumn(e.matrix,0),e.position.addScaledVector(Da,t)}lock(t=!1){this.domElement.requestPointerLock({unadjustedMovement:t})}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function L2(i){if(this.enabled===!1||this.isLocked===!1)return;const t=this.object;ka.setFromQuaternion(t.quaternion),ka.y-=i.movementX*cf*this.pointerSpeed,ka.x-=i.movementY*cf*this.pointerSpeed,ka.x=Math.max(uf-this.maxPolarAngle,Math.min(uf-this.minPolarAngle,ka.x)),t.quaternion.setFromEuler(ka),this.dispatchEvent(P2)}function I2(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(C2),this.isLocked=!0):(this.dispatchEvent(k2),this.isLocked=!1)}function U2(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}const Es=1.6,N2=1,F2=24,O2=7,$r=.28,hf=.45,B2=1.6,ri=i=>new P(...i),pi=[{key:"eksterior",label:"Eksterior",pos:[30,16,44],look:[0,3,2]},{key:"gerbang",label:"Gerbang",pos:[0,1.7,41],look:[0,3,10]},{key:"pendopo",label:"Pendopo",pos:[4.2,2.3,13],look:[-1,3.2,6],inside:!0},{key:"pringgitan",label:"Pringgitan",pos:[5.6,2.1,.4],look:[-6,1.5,.2],inside:!0},{key:"dalem",label:"Dalem",pos:[.6,2.2,-1.5],look:[-.4,1.4,-9],inside:!0},{key:"senthong",label:"Senthong",pos:[0,2,-5.6],look:[0,1.2,-10.5],inside:!0},{key:"atas",label:"Atas",pos:[.01,60,8],look:[0,0,6]}],zp=[{key:"halaman",pos:[-16,5,32],look:[0,1,18]},{key:"soko-guru",pos:[4.6,1.9,13.2],look:[0,2.8,8],inside:!0},{key:"soko-pengarak",pos:[10,2.4,18],look:[3,2.2,10]},{key:"umpak",pos:[3.3,1.35,11.4],look:[2,.75,10],inside:!0},{key:"tumpang-sari",pos:[.6,1.9,11],look:[0,5.6,8],inside:!0},{key:"atap-joglo",pos:[22,13,27],look:[0,5,2]},{key:"gebyok",pos:[2.2,1.8,5],look:[0,1.8,-1],inside:!0},{key:"pintu",pos:[.8,1.7,2.6],look:[0,1.6,-1],inside:!0},{key:"bebatur",pos:[12,1.5,20],look:[5,.4,13]}],zl=[[[34,18,48],[0,3,4]],[[12,6,44],[0,3,8]],[[0,1.8,42],[0,3,10]],[[0,1.8,30],[0,3,8]],[[0,1.9,19],[0,3.5,8]],[[0,2.3,13],[0,4.5,7]],[[0,2.4,9],[0,6,6.5]],[[0,2.3,4.5],[-3.5,1.2,8]],[[0,2.2,1],[0,2,-3]],[[0,2.2,-1.8],[0,2.4,-6]],[[-1,2.2,-4.8],[-5,1.5,-5.5]],[[0,2,-7],[0,1.3,-10]],[[1,2.2,-5],[5,1.5,-4]],[[0,2.3,-1.5],[0,2.5,3]],[[0,2.3,5],[0,2.5,14]],[[0,2.2,16],[-4,1.5,26]],[[-7,3.5,24],[-13,0,29]],[[26,14,36],[0,3,2]]],z2=65;class H2{constructor(t,e,n,a=()=>{}){this.camera=t,this.colliders=n,this.onChange=a,this.mode="orbit",this.near=null,this.tween=null,this.tour=null,this.feetY=0,this.vy=0,this.eye=Es,this.keys={},this.orbit=new Bp(t,e),this.orbit.enableDamping=!0,this.orbit.dampingFactor=.08,this.orbit.minDistance=.5,this.orbit.maxDistance=80,this.walk=new D2(t,e),this.walk.addEventListener("lock",()=>this.onChange()),this.walk.addEventListener("unlock",()=>this.onChange()),e.addEventListener("click",()=>{this.mode==="walk"&&!this.walk.isLocked&&this.walk.lock()}),e.addEventListener("wheel",s=>this.onWheel(s),{passive:!1}),addEventListener("keydown",s=>{s.target.closest?.("input, select, textarea, [contenteditable]")||(this.keys[s.code]=!0),this.mode==="walk"&&this.walk.isLocked&&(s.code==="Space"||s.ctrlKey)&&s.preventDefault()}),addEventListener("keyup",s=>this.keys[s.code]=!1),addEventListener("blur",()=>this.keys={}),this.tourPos=new Ya(zl.map(([s])=>ri(s))),this.tourLook=new Ya(zl.map(([,s])=>ri(s))),this.goTo("eksterior",!0)}get locked(){return this.walk.isLocked}blocked(t,e,n){for(const a of this.colliders)if(!(a.max.y<=n+hf||a.min.y>=n+this.eye+.15)&&t+$r>a.min.x&&t-$r<a.max.x&&e+$r>a.min.z&&e-$r<a.max.z)return!0;return!1}groundAt(t,e,n){let a=0;for(const s of this.colliders)t<s.min.x||t>s.max.x||e<s.min.z||e>s.max.z||s.max.y<=n+hf&&s.max.y>a&&(a=s.max.y);return a}placeWalker(t,e){this.feetY=this.groundAt(t.x,t.z,t.y-Es+.3),this.vy=0,this.eye=Es,this.camera.position.set(t.x,this.feetY+Es,t.z),this.camera.lookAt(e)}goTo(t,e=!1){const n=pi.find(o=>o.key===t)??zp.find(o=>o.key===t);if(!n)return;this.stopTour(!1);const a=ri(n.pos),s=ri(n.look);if(this.mode==="walk"){const o=pi[1];a.y>4.5?this.placeWalker(ri(o.pos),ri(o.look)):this.placeWalker(a,s);return}const r=n.inside?a.clone().add(s.clone().sub(a).normalize()):s;e?(this.camera.position.copy(a),this.orbit.target.copy(r),this.orbit.update()):this.tween={p0:this.camera.position.clone(),p1:a,t0:this.orbit.target.clone(),t1:r,start:performance.now()}}setMode(t){if(t===this.mode)return;this.stopTour(!1),this.tween=null,this.mode=t;const e=this.camera.getWorldDirection(new P);if(t==="walk"){this.orbit.enabled=!1;const n=this.camera.position.clone(),a=pi[1];n.y>4.5?this.placeWalker(ri(a.pos),ri(a.look)):this.placeWalker(n,n.clone().add(e)),this.walk.lock()}else this.walk.unlock(),this.orbit.enabled=!0,this.orbit.target.copy(this.camera.position).add(e),this.near=null;this.onChange()}startTour(){this.tween=null,this.mode==="walk"&&(this.mode="orbit",this.walk.unlock()),this.orbit.enabled=!1,this.tour={k:0},this.onChange()}stopTour(t=!0,e=null){if(!this.tour)return;this.tour=null,this.orbit.enabled=this.mode==="orbit";const n=this.camera.getWorldDirection(new P);this.orbit.target.copy(e??this.camera.position.clone().add(n)),this.near=null,t&&this.onChange()}onWheel(t){if(this.mode!=="orbit"||!this.near||this.tour)return;t.preventDefault();const e=this.camera.getWorldDirection(new P),n=-Math.sign(t.deltaY)*.7;this.camera.position.addScaledVector(e,n),this.orbit.target.addScaledVector(e,n)}input(){const t=this.keys,e=(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?1:0),n=(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),a=!!(t.ControlLeft||t.ControlRight),s=(t.ShiftLeft||t.ShiftRight)&&!a,r=!!t.Space;return{f:e,r:n,run:s,crouch:a,jump:r}}moveVector(t,e){const{f:n,r:a,run:s}=this.input(),r=this.camera.getWorldDirection(new P);r.y=0,r.normalize();const o=new P().crossVectors(r,this.camera.up).normalize(),l=new P().addScaledVector(r,n).addScaledVector(o,a);return l.lengthSq()>0&&l.normalize().multiplyScalar(t*(s?2.2:1)*e),l}update(t){if(this.tour)return this.updateTour(t);if(this.mode==="walk")return this.updateWalk(t);this.updateOrbit(t)}updateTour(t){if(this.tour.k+=t/z2,this.tour.k>=1){this.stopTour(!0,ri(zl.at(-1)[1]));return}this.camera.position.copy(this.tourPos.getPoint(this.tour.k)),this.camera.lookAt(this.tourLook.getPoint(this.tour.k))}updateWalk(t){if(!this.walk.isLocked)return;const e=this.camera.position,{crouch:n,jump:a}=this.input();this.eye+=((n?N2:Es)-this.eye)*Math.min(1,t*12);const s=this.moveVector(n?1.3:3,t),r=this.blocked(e.x,e.z,this.feetY);(r||!this.blocked(e.x+s.x,e.z,this.feetY))&&(e.x+=s.x),(r||!this.blocked(e.x,e.z+s.z,this.feetY))&&(e.z+=s.z),e.x=oe.clamp(e.x,-60,60),e.z=oe.clamp(e.z,-60,80);const o=this.groundAt(e.x,e.z,this.feetY);this.vy<=0&&this.feetY<=o+.02&&a&&(this.vy=O2),this.vy>0||this.feetY>o+.02?(this.vy-=F2*t,this.feetY+=this.vy*t,this.feetY<=o&&(this.feetY=o,this.vy=0)):(this.vy=0,this.feetY+=(o-this.feetY)*Math.min(1,t*14)),e.y=this.feetY+this.eye}updateOrbit(t){const e=this.orbit;if(this.tween){const a=this.tween;a.k=Math.min(1,(performance.now()-a.start)/1600);const s=a.k<.5?2*a.k*a.k:1-(-2*a.k+2)**2/2;this.camera.position.lerpVectors(a.p0,a.p1,s),e.target.lerpVectors(a.t0,a.t1,s),a.k>=1&&(this.tween=null)}else{const a=this.moveVector(this.near?3:8,t);this.camera.position.add(a),e.target.add(a)}const n=this.camera.position.distanceTo(e.target)<B2;if(n!==this.near){if(this.near=n,e.rotateSpeed=n?-.35:.7,e.maxPolarAngle=n?Math.PI-.05:Math.PI*.49,e.minPolarAngle=n?.05:0,e.enableZoom=!n,n&&!this.tween){const a=this.camera.getWorldDirection(new P);e.target.copy(this.camera.position).add(a)}this.onChange()}e.update(),this.camera.position.y<.3&&(this.camera.position.y=.3)}}const Hp=[{label:"Bangunan",items:[{id:"bebatur",label:"Bebatur dan anak tangga",create:lp},{id:"atap-pendopo",label:"Atap pendopo",create:Xc},{id:"atap-dalem",label:"Atap dalem",create:()=>Xc(Yn)},{id:"soko-guru",label:"Soko guru",create:ku},{id:"soko-pengarak",label:"Soko pengarak",create:tp},{id:"tumpang-sari",label:"Tumpang sari",create:Q0},{id:"dinding-gebyok",label:"Dinding gebyok",create:np},{id:"pintu-gebyok",label:"Pintu gebyok",create:ep},{id:"dinding-samping",label:"Dinding samping dalem",create:ap},{id:"dinding-belakang",label:"Dinding belakang dalem",create:ip},{id:"sekat-senthong",label:"Sekat senthong",create:sp},{id:"tirai-senthong",label:"Tirai senthong",create:rp},{id:"talang-atap",label:"Talang penghubung atap",create:op}]},{label:"Perabot",items:[{id:"meja",label:"Meja",create:b0},{id:"kursi",label:"Kursi",create:Bc},{id:"meja-makan",label:"Set meja makan",create:M0},{id:"dipan",label:"Dipan",create:po},{id:"dipan-berkelambu",label:"Dipan berkelambu",create:()=>po(1.8,1.3,!0)},{id:"lemari",label:"Lemari",create:zc},{id:"bangku",label:"Bangku",create:tM},{id:"lesehan",label:"Set lesehan",create:S0},{id:"gamelan",label:"Gamelan",create:E0},{id:"loro-blonyo",label:"Patung Loro Blonyo",create:Hc},{id:"kelir",label:"Kelir wayang",create:A0},{id:"lampu",label:"Lampu gantung",create:so}]},{label:"Pusaka & Hiasan",items:[{id:"keris",label:"Keris tersarung",create:Vc},{id:"keris-luk",label:"Keris luk 13 (dihunus)",create:U0},{id:"blawong",label:"Blawong dengan keris",create:N0},{id:"ploncon",label:"Ploncon tombak",create:F0},{id:"lukisan-pemandangan",label:"Lukisan Abdullah Suriosubroto",create:k0},{id:"lukisan-raden-saleh",label:"Lukisan Raden Saleh",create:D0},{id:"lukisan-wayang",label:"Lukisan wayang beber",create:L0},{id:"foto-pria",label:"Foto leluhur (pria)",create:()=>za("pria")},{id:"foto-wanita",label:"Foto leluhur (wanita)",create:()=>za("wanita")},{id:"foto-keluarga",label:"Foto keluarga",create:()=>za("keluarga")},{id:"jam-bandul",label:"Jam dinding bandul",create:O0},{id:"pangilon",label:"Pangilon (cermin)",create:B0},{id:"amben",label:"Amben dan kinangan",create:G0},{id:"kinangan",label:"Kinangan",create:z0},{id:"gawangan",label:"Gawangan batik",create:V0},{id:"guci",label:"Guci biru-putih",create:ao},{id:"konsol",label:"Meja konsol",create:W0},{id:"klasa",label:"Klasa (tikar pandan)",create:H0},{id:"peti",label:"Peti kayu",create:j0},{id:"sesaji",label:"Bokor dan pedupaan",create:X0},{id:"tebeng",label:"Tebeng lung-lungan",create:q0},{id:"robyong",label:"Lampu robyong",create:Y0},{id:"teplok",label:"Lampu teplok",create:K0}]},{label:"Halaman",items:[{id:"rumput",label:"Rumput",create:ZM},{id:"air",label:"Air kolam",create:kp},{id:"pohon",label:"Pohon berkanopi bulat",create:Sp},{id:"cemara",label:"Pohon cemara",create:wp},{id:"kelapa",label:"Pohon kelapa",create:Ep},{id:"batu",label:"Batu alam",create:Ip},{id:"batu-pijakan",label:"Batu pijakan",create:c2},{id:"jalan-setapak",label:"Jalan setapak",create:Cp},{id:"semak",label:"Semak",create:Mp},...aS,{id:"teratai",label:"Teratai",create:Dp},{id:"kolam",label:"Kolam teratai",create:Lp},{id:"tanah",label:"Tanah dasar",create:Tp},{id:"halaman",label:"Permukaan halaman",create:Ap},{id:"pagar",label:"Segmen pagar bata",create:Np},{id:"gapura",label:"Gapura paduraksa",create:Fp},{id:"sumur",label:"Sumur",create:mp}]}],G2=Hp.flatMap(({items:i})=>i);class V2{constructor(t){this.viewport=t.querySelector("#component-viewport"),this.title=t.querySelector("#component-title"),this.instanceSelect=t.querySelector("#component-instance"),this.visibility=t.querySelector("#component-visible"),this.fields=t.querySelectorAll("[data-transform]"),this.models=new Map,this.model=null,this.scene=new Uf,this.scene.background=new St(2368802),this.scene.add(new $f(16772570,9870766,1.55));const e=new kc(16770758,2.1);e.position.set(5,7,6);const n=new kc(13294079,1.3);n.position.set(-4,2,-5),this.scene.add(e,n),this.camera=new Qe(42,1,.01,200),this.camera.position.set(1,.65,1.6),this.controls=new Bp(this.camera,this.viewport),this.controls.enableDamping=!0,this.instanceSelect.addEventListener("change",()=>{this.model.selectedIndex=this.instanceSelect.selectedIndex,this.syncFields()}),this.visibility.addEventListener("change",()=>{this.selected.visible=this.visibility.checked});for(const a of this.fields)a.addEventListener("input",()=>this.updateTransform(a)),a.addEventListener("change",()=>this.syncFields());t.querySelector("#duplicate-component").addEventListener("click",()=>this.duplicate()),t.querySelector("#frame-components").addEventListener("click",()=>this.frame())}get selected(){return this.model.group.children[this.model.selectedIndex]}show(t){let e=this.models.get(t.id);if(!e){const n=new xt;n.add(t.create()),e={group:n,selectedIndex:0},this.models.set(t.id,e)}this.model!==e&&(this.model?.group.removeFromParent(),this.model=e,this.scene.add(e.group),this.title.textContent=t.label,this.syncInstances()),this.frame()}syncInstances(){const t=this.model.group.children.map((e,n)=>new Option(n===0?"Asli":`Salinan ${n}`,String(n)));this.instanceSelect.replaceChildren(...t),this.instanceSelect.selectedIndex=this.model.selectedIndex,this.syncFields()}syncFields(){this.visibility.checked=this.selected.visible;for(const t of this.fields){const{transform:e,axis:n}=t.dataset;let a=this.selected[e][n];e==="rotation"&&(a=oe.radToDeg(a)),t.value=Number(a.toFixed(3))}}updateTransform(t){const e=t.valueAsNumber;if(!Number.isFinite(e)||!t.validity.valid)return;const{transform:n,axis:a}=t.dataset;n==="scale"?this.selected.scale.setScalar(e):n==="rotation"?this.selected.rotation[a]=oe.degToRad(e):this.selected.position[a]=e}duplicate(){const{group:t}=this.model,e=this.selected,n=e.clone(),a=new ln().setFromObject(t,!0),s=new ln().setFromObject(e,!0),r=s.getSize(new P).length()*.12;n.position.x+=a.max.x-s.min.x+r,t.add(n),this.model.selectedIndex=t.children.length-1,this.syncInstances(),this.frame()}frame(){const t=new ln;for(const l of this.model.group.children)l.visible&&t.expandByObject(l,!0);t.isEmpty()&&t.setFromObject(this.selected,!0);const{center:e,radius:n}=t.getBoundingSphere(new _i),a=oe.degToRad(this.camera.fov/2),s=Math.atan(Math.tan(a)*this.camera.aspect),r=n*1.13/Math.sin(Math.min(a,s)),o=this.camera.position.clone().sub(this.controls.target).normalize();this.camera.near=Math.max(.001,n/150),this.camera.far=Math.max(100,r*8+n),this.camera.updateProjectionMatrix(),this.controls.minDistance=Math.max(this.camera.near*2,n*.08),this.controls.maxDistance=r*8,this.controls.target.copy(e),this.camera.position.copy(e).addScaledVector(o,r),this.controls.update()}}const W2=240,j2=520,X2={"-1":"6 (rendah)",0:"1",1:"2",2:"3",3:"5",4:"6",5:"1 (tinggi)"},q2=i=>X2[i]??String(i),Cs=(i,t=0)=>j2*2**(i*W2/1200+t),Y2={1:0,2:1,3:2,5:3,6:4},K2=[0,200,400,500,700,900,1100],$2=392,Zi=[{id:"lancaran",title:"Lancaran (balungan slendro)",laras:"slendro",beat:.55,notes:"5 3 5 2 5 3 5 2 6 5 3 2 3 5 6 5"},{id:"gundul-pacul",title:"Gundul-Gundul Pacul",laras:"diatonis",beat:.42,notes:`1 3 1 3 4 5 5 .  7 1' 7 1' 7 5 . .
            1 3 1 3 4 5 5 .  7 1' 7 1' 7 5 . .
            1 3 5 4 4 5 4 3 1 4 3 1 . . . .
            1 3 5 4 4 5 4 3 1 4 3 1 . . . .`},{id:"gambang-suling",title:"Gambang Suling (Ki Nartosabdho)",laras:"diatonis",beat:.4,notes:`7 1' 7 3' . . . .  7 1' 7 6 5 4 . .
            3' 5' 3' 4' 7 1' 7 5 4 3 . . . . . .
            3' 5' 4' 5' 3' 1' 7 6 6 7 1' 7 5 5 7 5 4 6 . . . . . .
            6 7 1' 7 3' 1' 7 5 4 3 . . . . . .`}];function J2(i){const t=i.notes.trim().split(/\s+/).map(e=>{if(e===".")return null;const n=Number(e[0]),a=(e.match(/'/g)||[]).length;if(i.laras==="slendro"){const r=Y2[n]+a*5;return{step:r,freq:Cs(r),bar:Z2(r)}}return{freq:$2*2**(K2[n-1]/1200+a),bar:Math.min(6,n-1+a*7)}});for(;t.length%16;)t.push(null);return t}const Z2=i=>Math.max(0,Math.min(6,i+1));class Q2{constructor(){this.ctx=null,this.muted=!1,this.playing=!1,this.setSong(Zi[0].id),this.events=[],this.timer=null}ensure(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;const n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination),this.reverb=e.createConvolver(),this.reverb.buffer=this.impulse(2.4,3);const a=e.createGain();a.gain.value=.28,this.reverb.connect(a).connect(this.master),this.noise=this.noiseBuffer(),this.newBus()}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}newBus(){this.bus=this.ctx.createGain(),this.bus.connect(this.master),this.bus.connect(this.reverb)}impulse(t,e){const{sampleRate:n}=this.ctx,a=Math.floor(t*n),s=this.ctx.createBuffer(2,a,n);for(let r=0;r<2;r++){const o=s.getChannelData(r);for(let l=0;l<a;l++)o[l]=(Math.random()*2-1)*(1-l/a)**e}return s}noiseBuffer(){const t=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return t}tone(t,e,n,a,s=.003){const r=this.ctx.createOscillator(),o=this.ctx.createGain();return r.frequency.value=t,o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(n,e+s),o.gain.exponentialRampToValueAtTime(1e-4,e+a),r.connect(o).connect(this.bus),r.start(e),r.stop(e+a+.05),r}burst(t,{type:e="bandpass",freq:n=1e3,q:a=1,gain:s=.3,decay:r=.08,sweepTo:o}){const l=this.ctx.createBufferSource();l.buffer=this.noise,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type=e,c.frequency.setValueAtTime(n,t),o&&c.frequency.exponentialRampToValueAtTime(o,t+r),c.Q.value=a;const u=this.ctx.createGain();u.gain.setValueAtTime(s,t),u.gain.exponentialRampToValueAtTime(1e-4,t+r),l.connect(c).connect(u).connect(this.bus),l.start(t,Math.random()*.5),l.stop(t+r+.05)}metal(t,e,{partials:n,gain:a,decay:s,ombak:r=0,attack:o}){for(const[l,c,u]of n)this.tone(t*l,e,a*c,s*u,o),r&&this.tone(t*l+r,e,a*c*.8,s*u,o)}saron(t,e,n=Cs(t)){this.metal(n,e,{partials:[[1,1,1],[2.76,.22,.35],[5.4,.08,.15]],gain:.22,decay:1.6,ombak:1.5}),this.burst(e,{freq:3e3,q:1.5,gain:.05,decay:.03})}peking(t,e){this.metal(t*2,e,{partials:[[1,1,1],[2.76,.18,.3]],gain:.09,decay:.7,ombak:2})}gong(t){this.metal(62,t,{partials:[[1,1,1],[2,.55,.8],[3,.3,.55],[4.2,.12,.3]],gain:.32,decay:7,ombak:.9,attack:.02}),this.burst(t,{type:"lowpass",freq:300,gain:.15,decay:.25})}kempul(t,e,n=Cs(t,-2)){this.metal(n,e,{partials:[[1,1,1],[2,.4,.6],[3.02,.15,.35]],gain:.26,decay:3.5,ombak:2.2,attack:.01})}kenong(t,e,n=Cs(t,-1)){this.metal(n,e,{partials:[[1,1,1],[2.01,.3,.5],[3.1,.1,.3]],gain:.2,decay:2.4,ombak:3})}kethuk(t){this.metal(Cs(1,-1),t,{partials:[[1,1,1],[2.3,.3,.6]],gain:.14,decay:.18}),this.burst(t,{type:"lowpass",freq:900,gain:.08,decay:.05})}kendang(t,e){if(t==="tak"){this.burst(e,{freq:2400,q:2,gain:.35,decay:.07}),this.tone(420,e,.12,.06);return}const n=this.ctx.createOscillator(),a=this.ctx.createGain();n.frequency.setValueAtTime(150,e),n.frequency.exponentialRampToValueAtTime(78,e+.25),a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.5,e+.005),a.gain.exponentialRampToValueAtTime(1e-4,e+.6),n.connect(a).connect(this.bus),n.start(e),n.stop(e+.65),this.burst(e,{type:"lowpass",freq:600,gain:.12,decay:.05})}cempala(t){this.burst(t,{freq:1700,q:9,gain:.6,decay:.06}),this.tone(1150,t,.1,.07,.001)}splash(t){this.burst(t,{type:"lowpass",freq:4e3,sweepTo:400,q:.7,gain:.45,decay:.7}),this.burst(t+.05,{freq:1200,q:.8,gain:.15,decay:.4})}drip(t){const e=this.ctx.createOscillator(),n=this.ctx.createGain(),a=900+Math.random()*700;e.frequency.setValueAtTime(a,t),e.frequency.exponentialRampToValueAtTime(a*2.2,t+.06),n.gain.setValueAtTime(1e-4,t),n.gain.linearRampToValueAtTime(.08,t+.004),n.gain.exponentialRampToValueAtTime(1e-4,t+.09),e.connect(n).connect(this.bus),e.start(t),e.stop(t+.12)}pour(t,e=1.4){const n=this.ctx.createBufferSource();n.buffer=this.noise,n.loop=!0;const a=this.ctx.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(700,t),a.frequency.linearRampToValueAtTime(1100,t+e),a.Q.value=.8;const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.22,t+.15),s.gain.setValueAtTime(.22,t+e-.3),s.gain.exponentialRampToValueAtTime(1e-4,t+e),n.connect(a).connect(s).connect(this.bus),n.start(t,Math.random()*.5),n.stop(t+e+.05)}get songTitle(){return this.song.title}strike(t,{step:e=0,row:n,stroke:a,delay:s=0,when:r,freq:o,bar:l}={}){if(!this.ensure())return;const c=r??this.ctx.currentTime+.01+s;switch(t){case"saron":this.saron(e,c,o);break;case"peking":this.peking(o,c);break;case"gong":this.gong(c);break;case"kempul":this.kempul(e,c,o);break;case"kenong":this.kenong(e,c,o);break;case"kethuk":this.kethuk(c);break;case"kendang":this.kendang(a,c);break;case"cempala":this.cempala(c);break;case"splash":this.splash(c);break;case"drip":this.drip(c);break;case"pour":this.pour(c);break;default:return}this.events.push({time:c,kind:t,step:e,row:n,stroke:a,bar:l})}setSong(t){return this.song=Zi.find(e=>e.id===t)??Zi[0],this.beats=J2(this.song),this.playing&&(this.beat=0,this.nextTime=this.ctx.currentTime+.15),this.song}nextSong(){const t=Zi.indexOf(this.song);return this.setSong(Zi[(t+1)%Zi.length].id)}startGendhing(){!this.ensure()||this.playing||(this.playing=!0,this.beat=0,this.nextTime=this.ctx.currentTime+.15,this.timer=setInterval(()=>this.schedule(),25),this.schedule())}stopGendhing(){this.playing&&(this.playing=!1,clearInterval(this.timer),this.timer=null)}toggleGendhing(){return this.playing?this.stopGendhing():this.startGendhing(),this.playing}schedule(){for(;this.nextTime<this.ctx.currentTime+.12;)this.playBeat(this.beat%this.beats.length,this.nextTime),this.beat++,this.nextTime+=this.song.beat}playBeat(t,e){const n=t%16+1,a=this.song.beat;let s=t;for(;s>0&&!this.beats[s];)s--;const r=this.beats[t],o=this.beats[s]??this.beats.find(Boolean),l=o.step??3,c=h=>o.step===void 0?o.freq/2**h:void 0;r&&(this.strike("saron",{step:r.step??0,freq:r.freq,bar:r.bar,when:e}),this.song.laras!=="slendro"&&this.strike("peking",{freq:r.freq,when:e+a/2})),n%2===1&&this.strike("kethuk",{when:e}),n%4===0&&this.strike("kenong",{step:l,freq:c(1),when:e}),(n===6||n===10||n===14)&&this.strike("kempul",{step:l,freq:c(2),when:e}),n===16&&t===this.beats.length-1?this.strike("gong",{when:e}):n===16&&this.strike("kempul",{step:0,freq:c(2),when:e});const u=n%4;u===1||u===0?this.strike("kendang",{stroke:"dhung",when:e}):u===3&&(this.strike("kendang",{stroke:"tak",when:e}),this.strike("kendang",{stroke:"tak",when:e+a/2}))}drainEvents(){if(!this.ctx||!this.events.length)return[];const t=this.ctx.currentTime,e=this.events.filter(n=>n.time<=t);return e.length&&(this.events=this.events.filter(n=>n.time>t)),e}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.03)}stopAll(){if(this.stopGendhing(),!this.ctx)return;const t=this.bus;t.gain.setTargetAtTime(0,this.ctx.currentTime,.05),setTimeout(()=>t.disconnect(),400),this.newBus(),this.events=[]}}const tw=["Ruang","Struktur","Seni & Perabot","Pusaka & Hiasan","Halaman"],qe={halaman:{kategori:"Ruang",title:"Halaman",jawa:"plataran",ringkas:"Ruang terbuka di sekeliling rumah, dibatasi pagar dan gapura.",body:"Halaman luas di depan pendopo dibiarkan terbuka. Tempat ini dipakai untuk kegiatan bersama, menjemur hasil panen, atau menggelar hajatan. Rumah Jawa tradisional biasanya dikelilingi pagar dengan satu pintu masuk utama.",fakta:"Urutan regol (gerbang) → halaman → pendopo → pringgitan → dalem → senthong bergerak dari ruang yang paling umum menuju ruang yang paling pribadi.",petunjuk:"Berjalanlah di dalam pagar, di luar bangunan."},pendopo:{kategori:"Ruang",title:"Pendopo",jawa:"pendhapa",ringkas:"Bangunan terbuka tanpa dinding untuk menerima tamu dan pertunjukan.",body:"Pendopo adalah bangunan paling depan rumah Joglo, tanpa dinding sehingga angin bebas mengalir. Di sinilah tuan rumah menerima tamu, bermusyawarah, dan menggelar pertunjukan tari atau gamelan. Keterbukaannya melambangkan keramahan kepada siapa pun yang datang.",fakta:"Banyak rumah Joglo dibangun menghadap ke selatan. Replika ini juga: pendopo berada di sisi selatan rumah (tekan G untuk melihat arah kompas).",petunjuk:"Bangunan terbuka paling depan."},pringgitan:{kategori:"Ruang",title:"Pringgitan",jawa:"pringgitan",ringkas:"Ruang peralihan tempat pertunjukan wayang kulit digelar.",body:"Pringgitan menghubungkan pendopo dengan dalem. Namanya berasal dari kata ringgit, yang berarti wayang, karena di sinilah kelir wayang kulit dipasang saat ada pertunjukan. Ruang ini menjadi batas antara area tamu dan area keluarga.",fakta:"Pertunjukan wayang bisa ditonton dari dua sisi kelir: sisi dalang yang memperlihatkan wayang berwarna, dan sisi seberang yang hanya memperlihatkan bayangannya.",petunjuk:"Ruang di antara pendopo dan dinding gebyok dalem."},dalem:{kategori:"Ruang",title:"Dalem",jawa:"dalem / omah njero",ringkas:"Rumah inti yang pribadi, khusus untuk keluarga.",body:"Dalem adalah rumah inti tempat keluarga tinggal. Berbeda dengan pendopo, dalem tertutup dinding dan hanya dimasuki keluarga atau orang yang sangat dekat. Atapnya juga berbentuk Joglo dengan empat soko guru di tengah.",fakta:"Pintu dan jendela dalem di replika ini menghadap pendopo, sehingga dari dalam keluarga tetap bisa melihat tamu yang datang.",petunjuk:"Masuki rumah berdinding di belakang pendopo."},senthong:{kategori:"Ruang",title:"Senthong",jawa:"senthong kiwa, tengah, tengen",ringkas:"Tiga bilik di bagian belakang dalem.",body:"Senthong adalah tiga bilik berderet di belakang dalem: senthong kiwa (kiri), senthong tengah, dan senthong tengen (kanan). Senthong kiwa dan tengen dipakai untuk tidur atau menyimpan barang dan hasil panen, sedangkan senthong tengah dianggap paling sakral.",fakta:"Kata kiwa berarti kiri dan tengen berarti kanan dalam bahasa Jawa.",petunjuk:"Bagian paling belakang dalem."},"soko-guru":{kategori:"Struktur",title:"Soko Guru",jawa:"saka guru",body:"Empat tiang utama di tengah bangunan yang menopang atap tertinggi (brunjung). Soko guru biasanya dibuat dari kayu jati pilihan. Keempatnya sering dimaknai sebagai empat arah mata angin dengan pusat di tengah, konsep yang disebut keblat papat lima pancer.",fakta:'Istilah soko guru kini dipakai dalam bahasa Indonesia untuk arti "pilar utama", misalnya "koperasi sebagai soko guru perekonomian".',petunjuk:"Empat tiang paling tinggi di tengah pendopo atau dalem."},"soko-pengarak":{kategori:"Struktur",title:"Soko Pengarak",jawa:"saka pengarak / saka emper",body:"Tiang-tiang yang mengelilingi soko guru. Tiang ini lebih kecil dan lebih pendek, menopang atap bagian bawah yang lebih landai. Bersama balok blandar di atasnya, tiang-tiang ini membentuk batas luar bangunan.",fakta:"Pendopo di replika ini memiliki 4 soko guru dan 12 soko pengarak.",petunjuk:"Tiang-tiang di tepi luar pendopo."},umpak:{kategori:"Struktur",title:"Umpak",jawa:"umpak",body:"Batu alas tiang. Tiang kayu Joglo tidak ditanam ke tanah, melainkan diletakkan di atas umpak. Dengan begitu kayu terlindung dari kelembapan tanah dan rayap.",fakta:"Karena tiang hanya bertumpu dan sambungan kayu memakai pasak (bukan paku), rangka Joglo bisa sedikit bergeser saat gempa. Itulah sebabnya Joglo dikenal lentur dan relatif tahan gempa.",petunjuk:"Lihat bagian paling bawah sebuah tiang."},"tumpang-sari":{kategori:"Struktur",title:"Tumpang Sari",jawa:"tumpangsari",body:'Susunan balok bertingkat di atas soko guru yang makin ke atas makin melebar, seperti piramida terbalik. Tumpang sari menahan beban atap brunjung dan sering diukir indah. Balok besar yang melintang di tengahnya disebut dhadha peksi ("dada burung").',fakta:"Tumpang sari di replika ini tersusun dari 5 lapis balok yang warnanya berselang-seling.",petunjuk:"Lihat ke atas, tepat di atas soko guru."},"atap-joglo":{kategori:"Struktur",title:"Atap Joglo",jawa:"brunjung, penanggap",body:"Rumah tradisional Jawa dibedakan dari bentuk atapnya: panggang-pe, kampung, limasan, tajug, dan joglo. Atap Joglo paling rumit: bagian tengahnya tinggi dan curam (brunjung), dikelilingi atap yang lebih landai. Dahulu rumah Joglo identik dengan kaum bangsawan dan priyayi.",fakta:"Atap tajug yang berbentuk piramida dipakai untuk bangunan ibadah. Masjid Agung Demak, misalnya, beratap tajug bersusun tiga.",petunjuk:"Arahkan pandangan ke atap pendopo atau dalem."},gebyok:{kategori:"Struktur",title:"Gebyok",jawa:"gebyok",body:"Dinding sekat dari panel kayu jati yang dipasang di depan dalem, sering dihiasi ukiran. Gebyok dari daerah Kudus dan Jepara terkenal karena ukirannya yang halus.",fakta:"Karena tersusun dari panel-panel kayu, gebyok bisa dibongkar lalu dipasang kembali di tempat lain.",petunjuk:"Dinding kayu di depan dalem."},pintu:{kategori:"Struktur",title:"Pintu Kupu Tarung",jawa:"kupu tarung",body:"Pintu dua daun yang membuka ke arah berlawanan, seperti dua sayap kupu-kupu. Pintu ini menjadi jalan utama dari pringgitan menuju dalem.",fakta:"Di replika ini setiap daun pintu berputar pada engselnya sendiri: contoh transformasi hierarkis (pivot) dalam grafika komputer.",petunjuk:"Pintu di tengah dinding gebyok."},bebatur:{kategori:"Struktur",title:"Bebatur",jawa:"bebatur",body:"Lantai dasar yang ditinggikan dan menjadi alas seluruh bangunan. Bebatur menjaga lantai tetap kering saat hujan dan menegaskan batas antara bangunan dan halaman.",fakta:"Bebatur di replika ini setinggi 60 cm, dengan anak tangga di depan dan di samping.",petunjuk:"Lantai batu yang ditinggikan di bawah rumah."},gamelan:{kategori:"Seni & Perabot",title:"Gamelan",jawa:"gamelan",body:"Ansambel musik tradisional yang terdiri dari metalofon (saron, bonang, gender), gong, kendang, dan instrumen lain. Gamelan Jawa memakai dua sistem nada (laras): slendro dengan 5 nada dan pelog dengan 7 nada. Gamelan campursari diselaraskan ke tangga nada diatonis sehingga bisa membawakan lagu dolanan dan lagu populer. Di replika ini tersedia lancaran, Gundul-Gundul Pacul, dan Gambang Suling. UNESCO menetapkan gamelan sebagai Warisan Budaya Takbenda pada tahun 2021.",fakta:"Musik gamelan berputar dalam siklus. Gong ageng menandai akhir lagu, sementara kenong dan kempul membagi setiap gongan. Struktur ini disebut kolotomik. Tekan E untuk memainkan lagu dan Q untuk ganti lagu, atau pilih lagu di menu Lagu.",petunjuk:"Di sisi kiri pendopo."},gong:{kategori:"Seni & Perabot",title:"Gong Ageng & Kempul",jawa:"gong ageng, kempul",body:"Gong ageng adalah gong terbesar dengan nada paling rendah dan gaung yang panjang. Kempul adalah gong gantung yang lebih kecil. Gong ageng dipukul di akhir setiap gongan sebagai penanda selesainya satu putaran lagu.",fakta:"Gaung gong yang mengalun naik-turun disebut ombak. Efek ini terjadi karena dua frekuensi yang sangat berdekatan saling berinterferensi (beating), dan disimulasikan juga dalam suara replika ini.",petunjuk:"Dua gong yang tergantung pada gawangan gamelan."},saron:{kategori:"Seni & Perabot",title:"Saron",jawa:"saron",body:"Metalofon berbilah perunggu di atas rancakan (kotak resonator) kayu, dipukul dengan tabuh. Saron memainkan balungan, yaitu kerangka melodi gending. Pada laras slendro, tujuh bilahnya bernada 6 1 2 3 5 6 1. Nada 4 tidak dipakai dalam slendro.",fakta:"Setelah memukul satu bilah, pemain menahan bilah sebelumnya dengan tangan (dipathet) agar bunyinya tidak bertumpuk.",petunjuk:"Bilah-bilah logam di depan gong."},kendang:{kategori:"Seni & Perabot",title:"Kendang",jawa:"kendhang",body:"Gendang dua sisi dari kayu berlapis kulit. Pemain kendang memimpin tempo dan memberi tanda perubahan irama, mirip dirigen dalam orkestra.",fakta:"Bunyi dhung (rendah) dan tak (tajam) dihasilkan dari cara dan posisi pukulan tangan yang berbeda pada kulit kendang.",petunjuk:"Gendang di sisi kanan gamelan."},wayang:{kategori:"Seni & Perabot",title:"Wayang Kulit",jawa:"kelir, gedebog, simpingan, dalang",body:"Pertunjukan bayangan boneka kulit kerbau yang ditatah dan diwarnai. Dalang memainkan semua tokoh, bersuara, dan memimpin gamelan, sering semalam suntuk. Wayang ditancapkan pada gedebog (batang pisang) di depan kelir. Di kanan dan kiri kelir berderet simpingan: tokoh baik seperti Bima, Arjuna, dan Semar di kanan dalang, tokoh angkara seperti Rahwana dan para raksasa di kiri. Wayang di replika ini berasal dari foto wayang asli koleksi Tropenmuseum. UNESCO menetapkan wayang sebagai Mahakarya Warisan Budaya Lisan dan Takbenda pada tahun 2003.",fakta:"Pertunjukan dibuka dengan gunungan yang ditancapkan di tengah kelir. Tekan E untuk melihatnya: gunungan diputar lalu ditepikan, kemudian Arjuna berperang melawan raksasa (mirip adegan perang kembang). Bayangan di kelir dihitung secara real-time dari lampu blencong, dan bentuknya mengikuti siluet serta lubang tatahan wayang.",petunjuk:"Layar putih di pringgitan."},blencong:{kategori:"Seni & Perabot",title:"Blencong",jawa:"blencong",body:"Lampu minyak yang digantung di atas kepala dalang. Nyala apinya yang bergoyang membuat bayangan wayang di kelir seolah bernapas dan hidup. Bentuk blencong sering menyerupai burung Garuda.",fakta:"Semakin dekat wayang ke blencong, semakin besar bayangannya di kelir. Ini adalah prinsip proyeksi perspektif dari sumber cahaya titik.",petunjuk:"Lampu kecil yang tergantung di depan kelir."},"loro-blonyo":{kategori:"Seni & Perabot",title:"Loro Blonyo",jawa:"loro blonyo",body:"Sepasang patung pengantin pria dan wanita yang diletakkan di depan senthong tengah. Patung ini melambangkan kesuburan, kemakmuran, dan keharmonisan rumah tangga, dan sering dikaitkan dengan Dewi Sri dan Raden Sadana.",fakta:"Loro berarti dua, sedangkan blonyo berarti dirias atau dibaluri.",petunjuk:"Dua patung kecil di depan senthong tengah."},krobongan:{kategori:"Seni & Perabot",title:"Krobongan",jawa:"krobongan / pasren",body:"Senthong tengah berisi ranjang berkelambu yang tidak dipakai tidur sehari-hari. Ruang ini dipersembahkan untuk Dewi Sri, dewi padi dan kesuburan, dan dahulu juga dipakai untuk menyimpan benih padi serta benda pusaka.",fakta:"Dalam upacara pernikahan adat, pengantin dahulu dipertemukan di depan krobongan.",petunjuk:"Ranjang berkelambu di senthong tengah."},lesehan:{kategori:"Seni & Perabot",title:"Lesehan",jawa:"lesehan, tikar",body:"Tamu dijamu dengan duduk di atas tikar, mengelilingi meja rendah. Menurut tata krama Jawa, pria duduk bersila dan wanita duduk bersimpuh.",fakta:"Wedang (minuman hangat) seperti teh atau jahe hampir selalu disuguhkan untuk tamu, seperti teko dan cangkir di atas meja ini.",petunjuk:"Tikar dan meja rendah di sisi kanan pendopo."},lampu:{kategori:"Seni & Perabot",title:"Lampu Gantung",jawa:"lampu gantung",body:"Sebelum ada listrik, rumah Jawa diterangi sentir (pelita kecil), teplok (lampu minyak yang ditempel di dinding), dan lampu gantung berminyak. Lampu gantung biasanya dipasang di tengah ruang, di bawah tumpang sari.",fakta:"Lampu di replika ini adalah PointLight dengan peluruhan kuadrat (decay = 2), sesuai hukum kuadrat terbalik: dua kali lebih jauh berarti empat kali lebih redup. Efeknya paling jelas pada malam hari (tekan N).",petunjuk:"Lampu yang tergantung di pendopo, senthong, atau di bawah atap gapura."},keris:{kategori:"Pusaka & Hiasan",title:"Keris & Blawong",jawa:"keris, luk, pamor, warangka, blawong",body:"Keris adalah senjata tikam pusaka. Bilahnya (wilah) ada yang lurus (keris lurus) dan ada yang berlekuk (luk). Jumlah luk selalu ganjil, misalnya 3, 5, 7, 9, sampai 13 atau lebih. Bilah ditempa dari lapisan besi dan logam lain sehingga muncul pola keperakan yang disebut pamor. Di pangkal bilah terdapat ganja (palang melintang), gandhik di satu sisi, dan greneng bergerigi di sisi lain. Di rumah, keris disimpan pada blawong, papan kayu berukir yang dipasang tinggi di dinding. Keris di tengah blawong ini dihunus agar luk 13 dan pamornya terlihat.",fakta:"Sarung keris (warangka dan gandar) selalu lurus walaupun bilahnya ber-luk. Bilah yang berlekuk tetap bisa masuk karena lebar gandar sudah memberi ruang untuk kelokannya. UNESCO mengakui keris Indonesia sebagai Mahakarya Warisan Budaya Lisan dan Takbenda pada tahun 2005.",petunjuk:"Papan ukir dengan tiga keris di sekat senthong, sebelah kiri."},tombak:{kategori:"Pusaka & Hiasan",title:"Tombak Pusaka & Ploncon",jawa:"tombak, landeyan, ploncon",body:"Selain keris, keluarga Jawa juga menyimpan tombak sebagai pusaka. Tangkai panjangnya disebut landeyan, dan mata tombaknya disarungi warangka kayu. Tombak-tombak disimpan berdiri pada ploncon, rak kayu dengan palang berlubang. Pada replika ini satu tombak dibiarkan terhunus agar bilah ber-luk 7 dan pamornya terlihat.",fakta:"Tombak pusaka sering diberi nama kehormatan Kyai. Kyai Plered, misalnya, adalah tombak pusaka Kerajaan Mataram yang menurut babad dipakai Sutawijaya untuk mengalahkan Arya Penangsang.",petunjuk:"Rak tombak di sudut kiri dalem, dekat senthong."},"lukisan-pemandangan":{kategori:"Pusaka & Hiasan",title:"Lukisan Abdullah Suriosubroto",jawa:"Mooi Indie (Hindia Molek)",body:"Lukisan asli karya Abdullah Suriosubroto (1878–1941): gunung biru di kejauhan, lembah berkabut, dan rimbun nyiur. Inilah gaya Mooi Indie, artinya Hindia yang molek, yaitu pemandangan alam yang serba indah dan damai. Lukisan seperti ini banyak menghiasi rumah priyayi pada awal abad ke-20. Pelukis Mooi Indie lainnya antara lain Wakidi dan Basoeki Abdullah, putra Abdullah Suriosubroto sendiri.",fakta:"Istilah Mooi Indie dipopulerkan oleh pelukis S. Sudjojono sebagai kritik: menurutnya lukisan seperti ini hanya menampilkan keindahan untuk turis dan menyembunyikan kenyataan hidup rakyat di masa penjajahan.",petunjuk:"Lukisan besar di dinding kiri dalem."},"lukisan-wayang":{kategori:"Pusaka & Hiasan",title:"Wayang Beber",jawa:"wayang beber, sunggingan",body:"Gambar ini adalah adegan wayang beber Remeng Mangunjoyo dari Gunungkidul, dibuat sekitar abad ke-18. Wayang beber adalah gulungan kertas atau kain bergambar yang dibentangkan (dibeber) adegan demi adegan sambil diceritakan oleh dalang. Tokoh-tokohnya dilukis dengan teknik sungging, yaitu pewarnaan bertingkat dengan garis halus.",fakta:"Wayang beber termasuk bentuk wayang tertua di Jawa. Gulungan yang masih tersisa dirawat secara turun-temurun di Gelaran, Gunungkidul, dan di Pacitan, Jawa Timur.",petunjuk:"Lukisan berbingkai di sekat senthong, sebelah kanan."},"lukisan-raden-saleh":{kategori:"Pusaka & Hiasan",title:"Lukisan Raden Saleh",jawa:"Gunung Merapi",body:"Lukisan asli karya Raden Saleh (sekitar 1867): Gunung Merapi menjulang di atas dataran, dengan seorang penunggang kuda di jalan tanah. Raden Saleh lahir di Semarang, Jawa Tengah, sekitar tahun 1811. Ia belajar melukis di Belanda dan Jerman, dan kini dikenal sebagai pelopor seni lukis modern Indonesia.",fakta:"Karya Raden Saleh yang paling terkenal, Penangkapan Pangeran Diponegoro (1857), adalah jawaban atas lukisan Nicolaas Pieneman tentang peristiwa yang sama. Raden Saleh sengaja melukis Diponegoro dengan sikap tegak dan bermartabat.",petunjuk:"Lukisan kecil di dinding gebyok depan, di sisi kanan pintu."},"foto-sepia":{kategori:"Pusaka & Hiasan",title:"Foto Leluhur: Pakubuwana X",jawa:"potret, kuluk, beskap, kebaya",body:"Foto-foto ini adalah potret asli dari Kasunanan Surakarta: Sri Susuhunan Pakubuwana X, permaisurinya Kangjeng Ratu Pakubuwana, dan Pakubuwana X bersama permaisuri dan putrinya. Keluarga Jawa memajang foto orang tua dan leluhur dalam bingkai jati tebal sebagai tanda hormat. Foto raja sering dipajang juga oleh abdi dalem dan kawula sebagai wujud kesetiaan.",fakta:"Pakubuwana X bertakhta dari 1893 sampai 1939, salah satu masa pemerintahan terpanjang di Surakarta, dan ditetapkan sebagai Pahlawan Nasional pada tahun 2011. Warna cokelat sepia sengaja dipakai pada foto lama karena toning sepia membuat foto lebih awet.",petunjuk:"Foto berbingkai di atas loro blonyo dan di atas meja konsol."},"jam-bandul":{kategori:"Pusaka & Hiasan",title:"Jam Dinding Bandul",jawa:"jam bandhul",body:"Jam dinding berkotak kayu jati dengan bandul kuningan yang berayun di balik kaca sering ditemui di rumah-rumah lawas Jawa. Dentang jamnya menandai waktu bagi seisi rumah.",fakta:"Christiaan Huygens membuat jam bandul pertama pada tahun 1656. Periode ayunan T = 2π√(L/g) hanya bergantung pada panjang bandul. Bandul di replika ini (L = 38 cm) dianimasikan dengan rumus tersebut, sekitar 1,2 detik per ayunan bolak-balik.",petunjuk:"Di dinding kanan dalem."},pangilon:{kategori:"Pusaka & Hiasan",title:"Pangilon",jawa:"pangilon, ngilo",body:"Pangilon adalah cermin berbingkai kayu berukir. Kata ini berasal dari ngilo, yang berarti bercermin. Cermin rias biasanya diletakkan dekat senthong atau tempat beristirahat.",fakta:'Ungkapan Jawa "ora bisa ngilo githoke dhewe" (tidak bisa bercermin melihat tengkuk sendiri) menyindir orang yang mudah melihat kesalahan orang lain tetapi tidak melihat kesalahannya sendiri.',petunjuk:"Cermin di atas amben, dinding kanan."},amben:{kategori:"Pusaka & Hiasan",title:"Amben",jawa:"amben, bale-bale",body:"Dipan kayu sederhana tanpa sandaran yang dialasi tikar pandan. Amben dipakai untuk duduk santai, bercengkerama, atau tidur siang di sisi ruang.",fakta:"Amben dan bale-bale dibuat tinggi dari lantai agar penghuninya terhindar dari dinginnya lantai tanah atau tegel di malam hari.",petunjuk:"Dipan rendah di sisi kanan dalem."},kinangan:{kategori:"Pusaka & Hiasan",title:"Kinangan",jawa:"kinangan, nginang, kecohan",body:"Nginang adalah kebiasaan mengunyah sirih dengan kapur, gambir, dan pinang. Bahan-bahannya disimpan dalam cupu-cupu kecil di atas bokor kuningan. Kecohan adalah wadah ludah kuningan yang selalu menyertai kinangan.",fakta:"Mengunyah sirih membuat ludah dan gigi berwarna merah. Sesudahnya, sejumput tembakau (susur) digosokkan ke gigi.",petunjuk:"Bokor kecil di atas amben dan wadah kuningan di lantai depannya."},gawangan:{kategori:"Pusaka & Hiasan",title:"Gawangan & Kain Batik",jawa:"gawangan, jarik, parang",body:"Gawangan adalah penyangga kayu tempat kain dibentangkan saat membatik tulis dengan canting. Di rumah, gawangan juga dipakai untuk menyampirkan jarik agar tidak kusut. Kain di sini bermotif parang, pola diagonal yang berulang tanpa putus.",fakta:"Motif parang dahulu termasuk motif larangan yang hanya boleh dikenakan keluarga keraton. UNESCO menetapkan batik Indonesia sebagai Warisan Budaya Takbenda pada 2 Oktober 2009, yang kini diperingati sebagai Hari Batik Nasional.",petunjuk:"Penyangga kain di sudut depan kanan dalem."},guci:{kategori:"Pusaka & Hiasan",title:"Guci Porselen Biru-Putih",jawa:"guci",body:"Porselen biru-putih dari Tiongkok masuk ke Jawa melalui perdagangan laut selama berabad-abad dan menjadi barang pajangan bergengsi. Kehadirannya di rumah Jawa menunjukkan akulturasi budaya Jawa dan Tionghoa.",fakta:"Warna biru pada porselen ini berasal dari pigmen kobalt yang dilukis di bawah lapisan glasir, lalu dibakar pada suhu tinggi.",petunjuk:"Di atas meja konsol, sudut depan kiri dalem."},klasa:{kategori:"Pusaka & Hiasan",title:"Klasa",jawa:"klasa, tikar pandan",body:"Tikar dari anyaman daun pandan yang dikeringkan. Klasa digelar untuk duduk lesehan, alas tidur, atau alas di depan senthong tengah saat upacara.",fakta:"Daun pandan duri direbus, dijemur, lalu dibelah menjadi pita-pita tipis sebelum dianyam selang-seling atas-bawah.",petunjuk:"Tikar di depan senthong tengah dan di atas amben."},sesaji:{kategori:"Pusaka & Hiasan",title:"Bokor & Pedupaan",jawa:"bokor, pedupan",body:"Di depan senthong tengah sering diletakkan meja kecil berisi bokor kuningan dengan rangkaian bunga melati dan mawar, serta pedupaan tempat membakar dupa atau ratus. Wewangian ini menyertai doa dan menjaga suasana sakral krobongan.",fakta:"Ratus adalah campuran rempah dan kayu wangi yang dibakar. Asapnya juga dipakai untuk mengharumkan rambut dan kain.",petunjuk:"Meja kecil di antara loro blonyo."},langse:{kategori:"Pusaka & Hiasan",title:"Langse",jawa:"langse",body:"Tirai kain tebal, biasanya beludru merah marun atau kain batik, yang menutup pintu senthong tengah. Langse disibak ke kanan dan kiri lalu diikat tali berumbai, sehingga krobongan terlihat tetapi tetap terasa terjaga.",fakta:"Bagian atas tirai yang bertepi lengkung disebut lambrekin, dari kata Belanda lambrequin.",petunjuk:"Tirai merah di pintu senthong tengah."},tebeng:{kategori:"Pusaka & Hiasan",title:"Tebeng Ukir Lung-lungan",jawa:"tebeng, lung-lungan, prada",body:"Tebeng adalah panel di atas pintu. Panel ini diukir motif lung-lungan, yaitu sulur tanaman yang melingkar, lalu dilapisi prada (lapisan emas) agar berkilau di ruang yang remang.",fakta:"Ukiran Jawa jarang menggambarkan makhluk hidup secara utuh. Bentuk tumbuhan disamarkan menjadi sulur dan daun, sesuai pengaruh seni Islam di Jawa.",petunjuk:"Panel emas di atas pintu senthong tengah."},lemari:{kategori:"Pusaka & Hiasan",title:"Lemari Jati Lawasan",jawa:"lemari",body:"Lemari besar dari kayu jati berkaki pendek dengan pintu berpanel kaca es. Lemari ini menyimpan kain batik, pakaian, dan kadang pusaka keluarga.",fakta:"Akar wangi sering diselipkan di antara lipatan kain di dalam lemari agar kain harum dan tidak dimakan ngengat.",petunjuk:"Lemari di dinding kiri dalem dan di senthong tengen."},peti:{kategori:"Pusaka & Hiasan",title:"Peti Kayu",jawa:"kothak, peti",body:"Peti kayu jati bersabuk kuningan untuk menyimpan kain, perhiasan, dan barang berharga. Peti mudah dipindahkan sehingga juga dipakai untuk membawa seserahan dalam upacara pernikahan.",fakta:"Sabuk logam pada peti bukan sekadar hiasan: sabuk ini memperkuat sambungan papan kayu agar tidak merenggang.",petunjuk:"Di senthong tengen (kanan)."},robyong:{kategori:"Pusaka & Hiasan",title:"Lampu Robyong",jawa:"lampu robyong",body:"Lampu gantung bercabang banyak dengan rangka kuningan dan kap kaca susu, digantung di tengah ruang di bawah tumpang sari. Robyong menjadi penanda kemewahan rumah priyayi dan masih dapat dilihat di keraton-keraton penerus Mataram Islam.",fakta:"Mangkunegara IV dikenal memasang puluhan lampu robyong di Pendhapa Ageng Pura Mangkunegaran, Surakarta.",petunjuk:"Lampu bercabang di tengah dalem."},teplok:{kategori:"Pusaka & Hiasan",title:"Lampu Teplok",jawa:"lampu teplok, semprong",body:"Lampu minyak tanah yang ditempelkan (ditéplok) pada dinding atau tiang. Nyala sumbunya dilindungi semprong kaca, dan piringan logam di belakangnya memantulkan cahaya ke dalam ruang.",fakta:"Semprong yang menyempit di atas membuat udara panas naik dengan cepat dan menarik udara segar dari bawah (efek cerobong), sehingga api lebih stabil, terang, dan tidak berjelaga.",petunjuk:"Lampu kecil di dua soko guru belakang dalem."},gapura:{kategori:"Halaman",title:"Gapura Paduraksa",jawa:"regol, paduraksa",body:"Gerbang masuk dari bata merah yang kedua pilarnya disatukan balok kayu berukir dan atap genteng limasan. Gapura beratap seperti ini disebut paduraksa, berbeda dengan candi bentar yang terbelah tanpa atap. Pilarnya dihiasi panel ukiran sulur dan bunga dari batu paras, dan dua lentera digantung di bawah atapnya untuk menerangi jalan masuk.",fakta:"Gapura Bajang Ratu di Trowulan, Jawa Timur, peninggalan Majapahit, adalah contoh gapura paduraksa yang masih berdiri hingga kini.",petunjuk:"Gerbang di ujung jalan setapak."},sumur:{kategori:"Halaman",title:"Sumur",jawa:"sumur, timba, kerekan, genthong",body:"Sumur menjadi sumber air utama rumah tradisional. Timba (ember) diikat tali yang melewati kerekan, diturunkan sampai terguling dan terisi, lalu ditarik ke atas dan airnya dituang ke genthong (gentong tanah liat). Kegiatan mengambil air disebut ngangsu.",fakta:"Sumur biasanya ditempatkan di samping atau belakang rumah, terpisah dari ruang utama, seperti pada replika ini.",petunjuk:"Di halaman samping kanan rumah."},kolam:{kategori:"Halaman",title:"Kolam Teratai",jawa:"blumbang, tunjung",body:"Teratai tumbuh di air berlumpur, tetapi bunganya tetap bersih. Karena itu teratai menjadi lambang kesucian dalam tradisi Hindu-Buddha dan banyak muncul pada relief Candi Borobudur dan Prambanan. Kolam juga membantu menyejukkan udara halaman.",fakta:"Permukaan daun teratai menolak air (efek lotus), sehingga butiran air menggelinding sambil membawa kotoran.",petunjuk:"Kolam bundar di halaman depan sebelah kiri."},kelapa:{kategori:"Halaman",title:"Pohon Kelapa",jawa:"glugu, janur",body:"Pohon kelapa dijuluki pohon seribu guna. Batangnya (glugu) dipakai untuk kayu bangunan, daun mudanya (janur) untuk hiasan upacara, lidinya untuk sapu, sabutnya untuk tali, dan buahnya untuk makanan dan minyak.",fakta:"Janur kuning yang dipasang melengkung di mulut jalan menandakan ada hajatan pernikahan.",petunjuk:"Pohon tinggi berbatang ramping di halaman."}},Hl=Object.keys(qe),ew=8,df=3.5,Gp="joglo-jurnal",pn=i=>document.getElementById(i);function ye(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function nw({x:i,y:t,z:e}){if(t>6)return null;const n=Math.abs(i);return n<=7.4&&e>=-11.9&&e<=-8.4?"senthong":n<=6.5&&e>-8.4&&e<=-1?"dalem":n<=7.4&&e>-1&&e<=2.5?"pringgitan":n<=6.6&&e>2.5&&e<=14.6?"pendopo":n<22&&e>-22&&e<36?"halaman":null}function iw(){try{const i=JSON.parse(localStorage.getItem(Gp)??"[]");return new Set(i.filter(t=>qe[t]))}catch{return new Set}}function aw({scene:i,camera:t,dom:e,rig:n,house:a,env:s,audio:r,doorBoxes:o,onDoorsChanged:l,onLampsChanged:c,onSongChanged:u}){const h=[a.group,...s.interactables],f=new Su,d=new st,g=new st(0,0);let _=!1,p=!1;e.addEventListener("pointermove",F=>{const j=e.getBoundingClientRect();d.set((F.clientX-j.left)/j.width*2-1,-((F.clientY-j.top)/j.height)*2+1),_=!0,p=F.buttons!==0}),e.addEventListener("pointerleave",()=>_=!1),e.addEventListener("pointerup",()=>p=!1);const m=iw(),y=new Set;function v(){try{localStorage.setItem(Gp,JSON.stringify([...m]))}catch{}}function x(F,j=!0){if(!qe[F]||m.has(F))return!1;m.add(F),j&&y.add(F),v(),T(),M&&rt();const it=pn("journal-btn");return it.classList.remove("pulse"),it.offsetWidth,it.classList.add("pulse"),!0}function T(){pn("journal-btn").textContent=`Jurnal ${m.size}/${Hl.length}`}const b=a.gamelan.userData,E=b.gongs.map(F=>({pivot:F,angle:0,vel:0})),C=new Map;let S=0;function w(F){if(F.kind==="gong"||F.kind==="kempul"){const j=E.find(it=>it.pivot.userData.kind===F.kind);j&&(j.vel+=F.kind==="gong"?.5:.7)}else if(F.kind==="saron"){const j=F.bar??w0.indexOf(F.step),it=F.row!==void 0?[F.row]:[0,1];for(const J of it)b.bars[J]?.[j]&&C.set(b.bars[J][j],1)}else F.kind==="kendang"&&(S=1)}function D(F){for(const j of E)j.vel+=(-13.6*j.angle-.9*j.vel)*F,j.angle+=j.vel*F,j.pivot.rotation.z=j.angle;for(const[j,it]of C){const J=it*Math.exp(-F*12);j.position.y=j.userData.restY-.012*J,J<.01?(j.position.y=j.userData.restY,C.delete(j)):C.set(j,J)}S*=Math.exp(-F*10),b.kendang.scale.setScalar(1+.05*S)}const I=a.kelir.userData,U={on:!1,t:0,nextKnock:0};function Y(){U.on=!U.on,U.t=0,U.nextKnock=.3,I.blencong.castShadow=U.on,I.flame.visible=U.on,U.on||(I.blencong.intensity=0)}function G(F){const j=Math.min(1,F*3);if(!U.on){for(const Ft of I.puppets)Ft.position.lerp(Ft.userData.rest,j),Ft.rotation.z+=(0-Ft.rotation.z)*j;return}const it=U.t+=F,J=.85+.08*Math.sin(it*13)+.05*Math.sin(it*29+1)+.04*Math.random();I.blencong.intensity=3*J,I.flame.scale.set(1,.8+.4*J,1);const[ht,Lt,Rt]=I.puppets,_t=ht.userData.rest,Kt=Lt.userData.rest,N=Rt.userData.rest,ft=Ft=>Ft<=0?0:Ft>=1?1:Ft*Ft*(3-2*Ft),vt=ft((it-5)/1.5),Pt=1-vt;Rt.position.set(N.x+.55*vt,N.y+.1*Pt*Math.abs(Math.sin(it*1.2)),N.z+Pt*.3*(.5-.5*Math.cos(it*1.1))-.04*vt),Rt.rotation.z=Pt*.3*Math.sin(it*1.6)-vt*.12;const ct=ft((it-5.5)/1.5),et=Math.max(0,it-5.5),It=Math.max(0,Math.sin(et*2.4))**6;if(ht.position.set(_t.x+ct*(.12+.15*Math.sin(et*.6)+.12*It),_t.y+ct*(.06+.03*Math.abs(Math.sin(et*3))),_t.z+ct*.2*(.5+.5*Math.sin(et*.7))),Lt.position.set(Kt.x-ct*(.12+.15*Math.sin(et*.6+1)+.12*Math.max(0,Math.sin(et*2.4+Math.PI))**6),Kt.y+ct*(.06+.03*Math.abs(Math.sin(et*2.6+1))),Kt.z+ct*.2*(.5+.5*Math.sin(et*.5+2))),ht.rotation.z=ct*(.08*Math.sin(et*2.1)-.15*It),Lt.rotation.z=-ct*.08*Math.sin(et*1.8+.5),it>=U.nextKnock){const Ft=2+Math.floor(Math.random()*3);for(let fe=0;fe<Ft;fe++)r.strike("cempala",{delay:fe*.16});U.nextKnock=it+1.6+Math.random()*2.6}}const V=s.well.userData.well;V.sound=F=>r.strike(F);function Z(F){const j=F.userData.off=!F.userData.off;for(const it of[].concat(F.userData.bulb))it.material=j?it.userData.offMat??A.bulbOff:it.userData.onMat??A.bulb;c()}let W=0;const mt=()=>({label:r.playing?`Hentikan "${r.songTitle}"`:`Mainkan "${r.songTitle}"`,run:()=>r.toggleGendhing()}),Mt=()=>({label:"Ganti lagu",run:()=>u(r.nextSong())}),Et={e:F=>({label:F.userData.off?"Nyalakan lampu":"Matikan lampu",run:()=>Z(F)})},qt={pintu:{e:F=>({label:`${F.userData.open?"Tutup":"Buka"} pintu`,run:()=>(a.toggleDoor(F),l())})},gamelan:{e:mt,q:Mt},gong:{e:F=>{const j=F.userData.kind;return{label:`Pukul ${j==="gong"?"gong ageng":"kempul"}`,run:()=>r.strike(j,{step:3})}},q:mt},saron:{e:F=>({label:`Pukul bilah nada ${q2(F.userData.step)}`,run:()=>r.strike("saron",{step:F.userData.step,row:b.bars.findIndex(j=>j.includes(F))})}),q:mt},kendang:{e:()=>{const F=W%2?"tak":"dhung";return{label:`Pukul kendang (${F})`,run:()=>(r.strike("kendang",{stroke:F}),W++)}},q:mt},wayang:{e:()=>({label:U.on?"Akhiri pertunjukan wayang":"Mulai pertunjukan wayang",run:Y})},blencong:{e:()=>({label:U.on?"Padamkan blencong":"Nyalakan blencong",run:Y})},sumur:{e:()=>({label:V.label(),run:()=>V.start(),busy:V.busy})},lampu:Et,robyong:Et,teplok:Et},$t=new P;function de(F){for(let j=F;j;j=j.parent)if(j.userData.info)return j;return null}function ie(){const F=n.mode==="walk";if(n.tour||F&&!n.locked||!F&&(!_||p))return null;f.setFromCamera(F?g:d,t),f.far=F?ew:1/0;const j=f.intersectObjects(h,!0).find(ht=>ht.object.isMesh&&ht.object.visible);let it=j?de(j.object):null,J=j?.distance??1/0;if(it?.userData.info!=="pintu"){const ht=Math.min(f.far,j?j.distance+.2:1/0);for(const[Lt,Rt]of o)if(f.ray.intersectBox(Rt,$t)){const _t=$t.distanceTo(f.ray.origin);_t<=ht&&_t<=(F?df:1/0)&&(it=Lt,J=_t)}}return it?{object:it,id:it.userData.info,distance:J,walking:F}:null}const Q=pn("info-card"),ot=pn("interact-hint"),At=pn("crosshair"),kt=new S_(new ln,16764779);kt.visible=!1,kt.material.transparent=!0,kt.material.opacity=.85,i.add(kt);let Tt=null,Jt="";function ve(F){const j=qt[F.id];if(!j)return[];const it=!F.walking||F.distance<=df;return["e","q"].filter(J=>j[J]).map(J=>({key:J.toUpperCase(),near:it,...j[J](F.object)}))}function L(F,j){const it=qe[F.id];Q.replaceChildren();const J=ye("div","info-meta");J.append(ye("span","info-cat",it.kategori)),y.has(F.id)&&J.append(ye("span","info-new","Baru ditemukan!")),Q.append(J,ye("h2","info-title",it.title),ye("p","info-jawa",it.jawa),ye("p","info-body",it.body));const ht=ye("p","info-fakta");if(ht.append(ye("strong","","Tahukah kamu? "),it.fakta),Q.append(ht),j.length){const Lt=ye("div","info-keys");if(!j[0].near)Lt.append(ye("span","far","Mendekatlah untuk berinteraksi"));else for(const Rt of j){const _t=ye("span",Rt.busy?"busy":"");_t.append(ye("kbd","",Rt.key),` ${Rt.label}`),Lt.append(_t)}Q.append(Lt)}Q.hidden=!1}function lt(F){const j=F?.object!==Tt?.object;if(j&&Tt&&y.delete(Tt.id),Tt=F,!F){Q.hidden=!0,ot.style.display="none",At.classList.remove("target"),kt.visible=!1,Jt="";return}j&&x(F.id);const it=ve(F),J=it.length>0&&it[0].near,ht=`${F.id}|${y.has(F.id)}|${it.map(Lt=>`${Lt.key}${Lt.label}${Lt.near}${Lt.busy}`).join()}`;ht!==Jt&&(Jt=ht,L(F,it)),Q.classList.toggle("right",!F.walking&&d.x<0),At.classList.toggle("target",J),F.walking?(ot.textContent=J?`${qe[F.id].title} · E: ${it[0].label}`:qe[F.id].title,ot.style.display="block"):ot.style.display="none",kt.visible=qe[F.id].kategori!=="Ruang",kt.visible&&kt.box.setFromObject(F.object)}const at=pn("zone-toast");let tt=null,nt=null,gt=0,ut=0;function yt(F){const j=nw(t.position);if(j!==nt&&(nt=j,gt=0),gt+=F,nt!==tt&&gt>.4&&(tt=nt,tt)){const it=qe[tt],J=x(tt,!1);at.replaceChildren(ye("strong","",it.title),ye("span","",it.ringkas)),J&&at.append(ye("em","","Ditambahkan ke jurnal")),at.classList.add("show"),ut=3.5}ut>0&&(ut-=F)<=0&&at.classList.remove("show")}const jt=pn("journal"),Vt=pn("journal-list"),k=pn("journal-detail");let M=!1,H=null;function K(F){if(H=F,k.replaceChildren(),!F){k.append(ye("h3","","Selamat menjelajah!"),ye("p","","Arahkan mouse (mode orbit) atau crosshair (mode jalan) ke bagian rumah untuk menemukan pengetahuan baru. Memasuki setiap ruang juga menambah jurnal."),ye("p","","Tekan E/Q pada gamelan, wayang, sumur, pintu, dan lampu untuk mencobanya. Q pada gamelan mengganti lagu."));return}const j=qe[F],it=ye("p","info-fakta");it.append(ye("strong","","Tahukah kamu? "),j.fakta),k.append(ye("span","info-cat",j.kategori),ye("h3","",j.title),ye("p","info-jawa",j.jawa),ye("p","",j.body),it)}function rt(){Vt.replaceChildren(),pn("journal-count").textContent=`${m.size} dari ${Hl.length} ditemukan`;for(const F of tw){const j=Hl.filter(J=>qe[J].kategori===F),it=j.filter(J=>m.has(J)).length;Vt.append(ye("h4","",`${F} (${it}/${j.length})`));for(const J of j){const ht=ye("button","journal-item");ht.type="button",m.has(J)?(ht.textContent=qe[J].title,ht.classList.toggle("selected",J===H),ht.onclick=()=>{K(J),rt()}):(ht.disabled=!0,ht.append(ye("span","","???"),ye("small","",qe[J].petunjuk))),Vt.append(ht)}}}function $(){M=!0,n.locked&&n.walk.unlock(),rt(),K(H),jt.hidden=!1,pn("journal-close").focus()}function Dt(){M=!1,jt.hidden=!0}return pn("journal-close").onclick=Dt,jt.addEventListener("click",F=>F.target===jt&&Dt()),pn("journal-reset").onclick=()=>{m.clear(),y.clear(),v(),tt=null,H=null,T(),rt(),K(null)},T(),{get journalOpen(){return M},toggleJournal(){M?Dt():$()},closeJournal:Dt,press(F){if(!Tt)return!1;const j=ve(Tt).find(it=>it.key===(F==="KeyQ"?"Q":"E"));return!j||!j.near||j.busy?!1:(j.run(),Jt="",lt(Tt),!0)},refresh(){Jt="",lt(ie())},update(F){for(const j of r.drainEvents())w(j);D(F),G(F),V.update(F),yt(F),lt(ie())}}}const sw=new St(16758845),rw=5;function ow(i){if(!i.emissive)return null;const t=i.clone();return t.onBeforeCompile=i.onBeforeCompile,t.customProgramCacheKey=i.customProgramCacheKey,t.emissive=sw.clone(),t.emissiveIntensity=.35,t}function lw({roots:i,camera:t,dom:e,rig:n,ids:a,onPick:s}){const r=new Map;for(const _ of i)_.traverse(p=>{const m=p.userData.info;a.has(m)&&(r.has(m)||r.set(m,[]),r.get(m).push(p))});let o=null;const l=[],c=[];function u(){for(const[_,p,m]of l)_.material===m&&(_.material=p);for(const _ of c)_.dispose();l.length=0,c.length=0,o=null}function h(_){u(),o=_;const p=new Map,m=new Set,y=v=>{if(!p.has(v)){const x=ow(v);p.set(v,x),x&&c.push(x)}return p.get(v)??v};for(const v of r.get(_)??[])v.traverse(x=>{if(!x.isMesh||m.has(x))return;m.add(x);const T=x.material,b=Array.isArray(T)?T.map(y):y(T);b!==T&&(x.material=b,l.push([x,T,b]))});return(r.get(_)?.length??0)>0}const f=new Su,d=new st;let g=null;return e.addEventListener("pointerdown",_=>{g=_.button===0?{x:_.clientX,y:_.clientY}:null}),e.addEventListener("pointerup",_=>{if(!g||n.mode!=="orbit"||n.tour||Math.hypot(_.clientX-g.x,_.clientY-g.y)>rw)return;g=null;const p=e.getBoundingClientRect();d.set((_.clientX-p.left)/p.width*2-1,-((_.clientY-p.top)/p.height)*2+1),f.setFromCamera(d,t);const m=f.intersectObjects(i,!0).find(y=>y.object.isMesh&&y.object.visible);for(let y=m?.object;y;y=y.parent){const v=y.userData.info;if(v){a.has(v)&&s(v);return}}}),{highlight:h,clear:u,get current(){return o},has:_=>r.has(_),update(_){const p=.36+.14*Math.sin(_*3);for(const m of c)m.emissiveIntensity=p}}}const re=i=>document.getElementById(i),ir=re("house-viewport"),Vp=re("component-view"),Ii=new V2(Vp),gn=new rb({antialias:!0});gn.setPixelRatio(Math.min(window.devicePixelRatio,2));gn.shadowMap.enabled=!0;gn.shadowMap.type=_f;ir.append(gn.domElement);const Sn=new Uf;Sn.background=new St;Sn.fog=new hu(16777215,60,190);const Bi=new Qe(60,1,.05,400),Jc=new $f(14675967,7047754,1.6);Sn.add(Jc);const In=new kc(16773590,2.6);In.position.set(35,60,31);In.target.position.set(0,0,6);In.castShadow=!0;In.shadow.mapSize.set(4096,4096);Object.assign(In.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:180});In.shadow.bias=-5e-4;In.shadow.normalBias=.03;Sn.add(In,In.target);const xi=zM(),ar=m2(le(2026));Sn.add(xi.group,ar.group);Sn.updateMatrixWorld(!0);const Fs=[];Sn.traverse(i=>{i.isMesh&&i.userData.solid&&Fs.push(new ln().setFromObject(i))});const zu=new Map;for(const i of xi.doors){const t=i.children.map(e=>e.rotation.y);for(const e of i.children)e.rotation.y=0;i.updateMatrixWorld(!0),zu.set(i,new ln().setFromObject(i)),i.children.forEach((e,n)=>e.rotation.y=t[n]),i.updateMatrixWorld(!0)}function Wp(){for(const[i,t]of zu){const e=Fs.indexOf(t);i.userData.open&&e>=0?Fs.splice(e,1):!i.userData.open&&e<0&&Fs.push(t)}}Wp();const ff={day:{sky:11130096,hemiSky:14675967,hemi:1.6,sun:2.6,sunColor:16773590,lamp:1.5},night:{sky:857392,hemiSky:5925530,hemi:.35,sun:.3,sunColor:10466559,lamp:14}};let bo=!1;function Hu(){const i=bo?ff.night:ff.day;Sn.background.setHex(i.sky),Sn.fog.color.setHex(i.sky),Jc.color.setHex(i.hemiSky),Jc.intensity=i.hemi,In.intensity=i.sun,In.color.setHex(i.sunColor);for(const t of[...xi.lamps,...ar.lamps])t.userData.light.intensity=t.userData.off?0:i.lamp*(t.userData.power??1);re("night").textContent=bo?"Siang":"Malam"}Hu();const pf={orbit:"Drag kiri: putar · Drag kanan: geser · Scroll: zoom · WASD: geser.<br>Saat sudah dekat/di dalam: drag = menoleh, scroll = maju/mundur.<br>Arahkan mouse ke benda untuk info · E/Q: interaksi · J: jurnal · M: suara.",walk:"Klik layar lalu WASD: jalan · Shift: lari · Spasi: lompat · Ctrl: jongkok · Mouse: menoleh · Esc: lepas mouse.<br>Arahkan crosshair ke benda untuk info · E/Q: interaksi · J: jurnal · M: suara.",tour:"Tur otomatis berjalan. Klik tombol tur atau pilih preset untuk berhenti."},Ie=new H2(Bi,ir,Fs,Yp),Ri=new Q2,Dn=aw({scene:Sn,camera:Bi,rig:Ie,house:xi,env:ar,audio:Ri,doorBoxes:zu,dom:gn.domElement,onDoorsChanged:()=>Jp(),onLampsChanged:()=>Hu(),onSongChanged:i=>re("song").value=i.id});for(const i of Zi)re("song").append(new Option(i.title,i.id));re("song").onchange=i=>{Ri.setSong(i.target.value),Dn.refresh(),i.target.blur()};const cw=new Map(G2.map(i=>[i.id,i])),Gu=re("view-select");for(const{label:i,items:t}of Hp){const e=document.createElement("optgroup");e.label=i,e.append(...t.map(({id:n,label:a})=>new Option(a,n))),Gu.append(e)}let ia=null;function jp(){const i=ia?Ii.viewport:ir,t=ia?Ii.camera:Bi,{clientWidth:e,clientHeight:n}=i;!e||!n||(t.aspect=e/n,t.updateProjectionMatrix(),gn.setSize(e,n))}function Xp(){ia=cw.get(Gu.value)??null,Ie.keys={},Ie.locked&&Ie.walk.unlock(),Ri.stopAll(),Dn.closeJournal();const i=ia!==null;re("house-view").hidden=i,Vp.hidden=!i,(i?Ii.viewport:ir).append(gn.domElement),jp(),i&&Ii.show(ia)}Gu.addEventListener("change",Xp);const qp=new ResizeObserver(jp);qp.observe(ir);qp.observe(Ii.viewport);const Mo=new Map;function sr(i,t=!1){const e=pi.find(n=>n.key===i);if(e){Ie.goTo(i,t);for(const[n,a]of Mo)a.classList.toggle("active",n===i);re("view-name").textContent=e.label}}pi.forEach((i,t)=>{const e=document.createElement("button");e.type="button",e.textContent=i.label,e.title=`${i.label} (${t+1})`,e.onclick=()=>sr(i.key),Mo.set(i.key,e),re("presets").append(e)});re("reset-view").onclick=()=>sr(pi[0].key);const uw=["Ruang","Struktur"],Vu=Object.entries(qe).filter(([,i])=>uw.includes(i.kategori));re("parts-count").textContent=`${Vu.length} Elemen`;const So=new Map,rr=lw({roots:[xi.group,ar.group],camera:Bi,rig:Ie,dom:gn.domElement,ids:new Set(Vu.map(([i])=>i)),onPick:i=>ju(i,{moveCamera:!1})});function Wu(i){const t=re("part-detail");t.replaceChildren();const e=(s,r,o)=>{const l=document.createElement(s);return l.className=r,l.textContent=o,t.append(l),l};if(!i){e("p","detail-empty","Pilih komponen pada daftar di atas, atau klik bagian rumah pada model.");return}const n=qe[i];e("p","detail-cat",n.kategori),e("h3","detail-title",n.title),e("p","detail-jawa",n.jawa),e("p","detail-body",n.body),n.fakta&&e("p","detail-fakta",n.fakta),rr.has(i)||e("p","detail-note","Komponen ini berupa area, jadi kamera diarahkan ke sana tanpa sorotan.");const a=e("button","detail-clear","Lepas sorotan (Esc)");a.type="button",a.onclick=Xu}function ju(i,{moveCamera:t=!0,instant:e=!1}={}){for(const[n,a]of So)a.setAttribute("aria-pressed",String(n===i));if(So.get(i).scrollIntoView({block:"nearest",behavior:"smooth"}),Wu(i),rr.highlight(i),!!t){if(Mo.has(i))sr(i,e);else if(zp.some(n=>n.key===i)){Ie.goTo(i,e);for(const n of Mo.values())n.classList.remove("active");re("view-name").textContent=qe[i].title}}}function Xu(){for(const i of So.values())i.setAttribute("aria-pressed","false");Wu(null),rr.clear()}for(const[i,t]of Vu){const e=document.createElement("button");e.type="button",e.className="part",e.setAttribute("aria-pressed","false"),e.innerHTML='<span class="part-tag"></span><span class="part-name"></span><span class="part-arrow" aria-hidden="true">→</span>',e.querySelector(".part-tag").textContent=t.kategori,e.querySelector(".part-name").textContent=t.title,e.onclick=()=>rr.current===i?Xu():ju(i),So.set(i,e),re("parts-list").append(e)}Wu(null);for(const i of document.querySelectorAll("[data-dialog]"))i.onclick=()=>re(i.dataset.dialog).showModal();for(const i of document.querySelectorAll("dialog"))i.querySelector(".dialog-close").onclick=()=>i.close(),i.addEventListener("click",t=>t.target===i&&i.close());function Yp(){const i=Ie.mode==="walk";re("mode").textContent=i?"Mode: Jalan":"Mode: Orbit",re("mode").classList.toggle("active",i),re("tour").textContent=Ie.tour?"Hentikan tur":"Tur otomatis",re("tour").classList.toggle("active",!!Ie.tour),re("help").innerHTML=Ie.tour?pf.tour:pf[Ie.mode],re("crosshair").style.display=i?"block":"none",Dn.refresh(),re("lock-hint").style.display=i&&!Ie.locked?"block":"none"}const Kp=()=>Ie.setMode(Ie.mode==="orbit"?"walk":"orbit"),$p=()=>Ie.tour?Ie.stopTour():Ie.startTour();function Jp(){Wp(),re("door").textContent=xi.doors.some(i=>i.userData.open)?"Tutup pintu":"Buka pintu",Dn.refresh()}const Zp=()=>{xi.toggleDoors(),Jp()},qu=()=>{bo=!bo,Hu()},hw=()=>{re("house-view").classList.toggle("clean")},Qp=()=>{Ri.setMuted(!Ri.muted),re("sound").textContent=Ri.muted?"Suara: mati":"Suara: nyala",re("sound").classList.toggle("active",Ri.muted)},ts=new Us;ts.dom.id="stats";ts.dom.style.display="none";re("house-view").append(ts.dom);const es=document.createElement("div");es.id="coords";es.style.display="none";re("house-view").append(es);const dw=()=>{const i=ts.dom.style.display==="none";ts.dom.style.display=i?"block":"none",es.style.display=i?"block":"none"},Gl=new P,fw=["U","TL","T","TG","S","BD","B","BL"];function pw(){if(es.style.display==="none")return;const i=Bi.position;Bi.getWorldDirection(Gl);const t=(oe.radToDeg(Math.atan2(Gl.x,-Gl.z))+360)%360;es.textContent=`X ${i.x.toFixed(2)}  Y ${i.y.toFixed(2)}  Z ${i.z.toFixed(2)}
Arah ${t.toFixed(0)}° ${fw[Math.round(t/45)%8]}`}let Zc=!1;function mw(){gn.domElement.toBlob(i=>{const t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=`joglo-${new Date().toISOString().replace(/[:.]/g,"-")}.png`,t.click(),URL.revokeObjectURL(t.href)})}re("mode").onclick=Kp;re("tour").onclick=$p;re("door").onclick=Zp;re("night").onclick=qu;re("sound").onclick=Qp;re("journal-btn").onclick=()=>Dn.toggleJournal();for(const i of document.querySelectorAll("#house-view button"))i.addEventListener("click",()=>i.blur());addEventListener("keydown",i=>{if(ia||i.target.closest?.("input, select, textarea, [contenteditable]")||i.repeat)return;if(Dn.journalOpen){(i.code==="KeyJ"||i.code==="Escape")&&Dn.closeJournal();return}if(i.code==="KeyE"||i.code==="KeyQ")return Dn.press(i.code);if(i.ctrlKey||i.metaKey||i.altKey||document.querySelector("dialog[open]"))return;if(i.code==="Escape")return Xu();const t=Number(i.key);t>=1&&t<=pi.length?sr(pi[t-1].key):i.code==="KeyF"?Kp():i.code==="KeyT"?$p():i.code==="KeyP"?Zp():i.code==="KeyN"?qu():i.code==="KeyH"?hw():i.code==="KeyG"?dw():i.code==="KeyC"?Zc=!0:i.code==="KeyJ"?Dn.toggleJournal():i.code==="KeyM"&&Qp()});let mf=performance.now();gn.setAnimationLoop(i=>{const t=Math.min((i-mf)/1e3,.05);if(mf=i,KM(i/1e3),ia){Ii.controls.update(),gn.render(Ii.scene,Ii.camera);return}Ie.update(t),xi.update(t),rr.update(i/1e3),Dn.update(t),gn.render(Sn,Bi),Zc&&(Zc=!1,mw()),ts.update(),pw()});const Os=new URLSearchParams(location.search);sr(Os.get("view")??pi[0].key,!0);Os.has("night")&&qu();Os.has("part")&&qe[Os.get("part")]&&ju(Os.get("part"),{instant:!0});Yp();Xp();window.__joglo={scene:Sn,camera:Bi,rig:Ie,renderer:gn,house:xi,env:ar,audio:Ri,interactions:Dn};
