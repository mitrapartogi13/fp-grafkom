(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();const gc="180",xa={ROTATE:0,DOLLY:1,PAN:2},_a={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},X0=0,lu=1,j0=2,cd=1,ud=2,ei=3,Si=0,sn=1,ke=2,vi=0,ya=1,cu=2,uu=3,hu=4,q0=5,Bi=100,Y0=101,K0=102,$0=103,J0=104,Z0=200,Q0=201,tp=202,ep=203,cl=204,ul=205,np=206,ip=207,ap=208,sp=209,rp=210,op=211,lp=212,cp=213,up=214,hl=0,dl=1,fl=2,Ta=3,pl=4,ml=5,gl=6,_l=7,Wr=0,hp=1,dp=2,xi=0,fp=1,pp=2,mp=3,gp=4,_p=5,vp=6,xp=7,hd=300,Aa=301,Ra=302,vl=303,xl=304,Xr=306,si=1e3,zn=1001,yl=1002,pn=1003,yp=1004,Fs=1005,en=1006,co=1007,Hn=1008,Xn=1009,dd=1010,fd=1011,gs=1012,_c=1013,Gi=1014,Gn=1015,Ba=1016,vc=1017,xc=1018,_s=1020,pd=35902,md=35899,gd=1021,_d=1022,nn=1023,vs=1026,xs=1027,jr=1028,yc=1029,vd=1030,bc=1031,Mc=1033,Mr=33776,Sr=33777,wr=33778,Er=33779,bl=35840,Ml=35841,Sl=35842,wl=35843,El=36196,Tl=37492,Al=37496,Rl=37808,Cl=37809,Pl=37810,kl=37811,Dl=37812,Ll=37813,Il=37814,Ul=37815,Nl=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,Hl=37821,Gl=36492,Vl=36494,Wl=36495,Xl=36283,jl=36284,ql=36285,Yl=36286,bp=3200,Sc=3201,qr=0,Mp=1,ni="",He="srgb",Ca="srgb-linear",kr="linear",ye="srgb",$i=7680,du=519,Sp=512,wp=513,Ep=514,xd=515,Tp=516,Ap=517,Rp=518,Cp=519,fu=35044,pu="300 es",Vn=2e3,Dr=2001;class ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const a=n[t];if(a!==void 0){const s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const a=n.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let mu=1234567;const cs=Math.PI/180,ys=180/Math.PI;function qi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function wc(i,t){return(i%t+t)%t}function Pp(i,t,e,n,a){return n+(i-t)*(a-n)/(e-t)}function kp(i,t,e){return i!==t?(e-i)/(t-i):0}function us(i,t,e){return(1-e)*i+e*t}function Dp(i,t,e,n){return us(i,t,1-Math.exp(-e*n))}function Lp(i,t=1){return t-Math.abs(wc(i,t*2)-t)}function Ip(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Up(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Np(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Fp(i,t){return i+Math.random()*(t-i)}function Op(i){return i*(.5-Math.random())}function Bp(i){i!==void 0&&(mu=i);let t=mu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zp(i){return i*cs}function Hp(i){return i*ys}function Gp(i){return(i&i-1)===0&&i!==0}function Vp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Wp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Xp(i,t,e,n,a){const s=Math.cos,r=Math.sin,o=s(e/2),l=r(e/2),c=s((t+n)/2),u=r((t+n)/2),h=s((t-n)/2),d=r((t-n)/2),f=s((n-t)/2),g=r((n-t)/2);switch(a){case"XYX":i.set(o*u,l*h,l*d,o*c);break;case"YZY":i.set(l*d,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*d,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function ga(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const pe={DEG2RAD:cs,RAD2DEG:ys,generateUUID:qi,clamp:Jt,euclideanModulo:wc,mapLinear:Pp,inverseLerp:kp,lerp:us,damp:Dp,pingpong:Lp,smoothstep:Ip,smootherstep:Up,randInt:Np,randFloat:Fp,randFloatSpread:Op,seededRandom:Bp,degToRad:zp,radToDeg:Hp,isPowerOfTwo:Gp,ceilPowerOfTwo:Vp,floorPowerOfTwo:Wp,setQuaternionFromProperEuler:Xp,normalize:Ke,denormalize:ga};class st{constructor(t=0,e=0){st.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6],this.y=a[1]*e+a[4]*n+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),a=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*a+t.x,this.y=s*a+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vi{constructor(t=0,e=0,n=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=a}static slerpFlat(t,e,n,a,s,r,o){let l=n[a+0],c=n[a+1],u=n[a+2],h=n[a+3];const d=s[r+0],f=s[r+1],g=s[r+2],_=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==d||c!==f||u!==g){let p=1-o;const m=l*d+c*f+u*g+h*_,y=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const T=Math.sqrt(x),b=Math.atan2(T,m*y);p=Math.sin(p*b)/T,o=Math.sin(o*b)/T}const v=o*y;if(l=l*p+d*v,c=c*p+f*v,u=u*p+g*v,h=h*p+_*v,p===1-o){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,a,s,r){const o=n[a],l=n[a+1],c=n[a+2],u=n[a+3],h=s[r],d=s[r+1],f=s[r+2],g=s[r+3];return t[e]=o*g+u*h+l*f-c*d,t[e+1]=l*g+u*d+c*h-o*f,t[e+2]=c*g+u*f+o*d-l*h,t[e+3]=u*g-o*h-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,a){return this._x=t,this._y=e,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(a/2),h=o(s/2),d=l(n/2),f=l(a/2),g=l(s/2);switch(r){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,a=Math.sin(n);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],a=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(r-a)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(a+r)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(s-c)/f,this._x=(a+r)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(r-a)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const a=Math.min(1,e/n);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,a=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*o+a*c-s*l,this._y=a*u+r*l+s*o-n*c,this._z=s*u+r*c+n*l-a*o,this._w=r*u-n*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,a=this._y,s=this._z,r=this._w;let o=r*t._w+n*t._x+a*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=n,this._y=a,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*a+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-e)*u)/c,d=Math.sin(e*u)/c;return this._w=r*h+this._w*d,this._x=n*h+this._x*d,this._y=a*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*a,this.y=s[1]*e+s[4]*n+s[7]*a,this.z=s[2]*e+s[5]*n+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,a=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*a+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*a+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*a+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*n),u=2*(o*e-s*a),h=2*(s*n-r*e);return this.x=e+l*c+r*h-o*u,this.y=n+l*u+o*c-s*h,this.z=a+l*h+s*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*a,this.y=s[1]*e+s[5]*n+s[9]*a,this.z=s[2]*e+s[6]*n+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,a=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=a*l-s*o,this.y=s*r-n*l,this.z=n*o-a*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return uo.copy(this).projectOnVector(t),this.sub(uo)}reflect(t){return this.sub(uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,a=this.z-t.z;return e*e+n*n+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const a=Math.sin(e)*t;return this.x=a*Math.sin(n),this.y=Math.cos(e)*t,this.z=a*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const uo=new k,gu=new Vi;class $t{constructor(t,e,n,a,s,r,o,l,c){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,r,o,l,c)}set(t,e,n,a,s,r,o,l,c){const u=this.elements;return u[0]=t,u[1]=a,u[2]=o,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,a=e.elements,s=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],_=a[0],p=a[3],m=a[6],y=a[1],x=a[4],v=a[7],T=a[2],b=a[5],E=a[8];return s[0]=r*_+o*y+l*T,s[3]=r*p+o*x+l*b,s[6]=r*m+o*v+l*E,s[1]=c*_+u*y+h*T,s[4]=c*p+u*x+h*b,s[7]=c*m+u*v+h*E,s[2]=d*_+f*y+g*T,s[5]=d*p+f*x+g*b,s[8]=d*m+f*v+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*o*c-n*s*u+n*o*l+a*s*c-a*r*l}invert(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*r-o*c,d=o*l-u*s,f=c*s-r*l,g=e*h+n*d+a*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(a*c-u*n)*_,t[2]=(o*n-a*r)*_,t[3]=d*_,t[4]=(u*e-a*l)*_,t[5]=(a*s-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*s)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ho.makeScale(t,e)),this}rotate(t){return this.premultiply(ho.makeRotation(-t)),this}translate(t,e){return this.premultiply(ho.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let a=0;a<9;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ho=new $t;function yd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jp(){const i=bs("canvas");return i.style.display="block",i}const _u={};function Ms(i){i in _u||(_u[i]=!0,console.warn(i))}function qp(i,t,e){return new Promise(function(n,a){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}const vu=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xu=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yp(){const i={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(a,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===ye&&(a.r=ai(a.r),a.g=ai(a.g),a.b=ai(a.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(a.applyMatrix3(this.spaces[s].toXYZ),a.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ye&&(a.r=ba(a.r),a.g=ba(a.g),a.b=ba(a.b))),a},workingToColorSpace:function(a,s){return this.convert(a,this.workingColorSpace,s)},colorSpaceToWorking:function(a,s){return this.convert(a,s,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===ni?kr:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,s=this.workingColorSpace){return a.fromArray(this.spaces[s].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,s,r){return a.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,s){return Ms("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,s)},toWorkingColorSpace:function(a,s){return Ms("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ca]:{primaries:t,whitePoint:n,transfer:kr,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:vu,fromXYZ:xu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),i}const ce=Yp();function ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ba(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ji;class Kp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ji===void 0&&(Ji=bs("canvas")),Ji.width=t.width,Ji.height=t.height;const a=Ji.getContext("2d");t instanceof ImageData?a.putImageData(t,0,0):a.drawImage(t,0,0,t.width,t.height),n=Ji}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const a=n.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=ai(s[r]/255)*255;return n.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ai(e[n]/255)*255):e[n]=ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let $p=0;class Ec{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(fo(a[r].image)):s.push(fo(a[r]))}else s=fo(a);n.url=s}return e||(t.images[this.uuid]=n),n}}function fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jp=0;const po=new k;class Ve extends ji{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=zn,a=zn,s=en,r=Hn,o=nn,l=Xn,c=Ve.DEFAULT_ANISOTROPY,u=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=qi(),this.name="",this.source=new Ec(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(po).x}get height(){return this.source.getSize(po).y}get depth(){return this.source.getSize(po).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}a&&n&&a.isVector2&&n.isVector2||a&&n&&a.isVector3&&n.isVector3||a&&n&&a.isMatrix3&&n.isMatrix3?a.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case si:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case si:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=hd;Ve.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,a=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,a){return this.x=t,this.y=e,this.z=n,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*a+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*a+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*a+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,a,s;const l=t.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,v=(f+1)/2,T=(m+1)/2,b=(u+d)/4,E=(h+_)/4,C=(g+p)/4;return x>v&&x>T?x<.01?(n=0,a=.707106781,s=.707106781):(n=Math.sqrt(x),a=b/n,s=E/n):v>T?v<.01?(n=.707106781,a=0,s=.707106781):(a=Math.sqrt(v),n=b/a,s=C/a):T<.01?(n=.707106781,a=.707106781,s=0):(s=Math.sqrt(T),n=E/s,a=C/s),this.set(n,a,s,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-_)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zp extends ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const a={width:t,height:e,depth:n.depth},s=new Ve(a);this.textures=[];const r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:en,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=n,this.textures[a].isArrayTexture=this.textures[a].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const a=Object.assign({},t.textures[e].image);this.textures[e].source=new Ec(a)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends Zp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class bd extends Ve{constructor(t=null,e=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=pn,this.minFilter=pn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qp extends Ve{constructor(t=null,e=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:a},this.magFilter=pn,this.minFilter=pn,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rn{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,An):An.fromBufferAttribute(s,r),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Os.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Os.copy(n.boundingBox)),Os.applyMatrix4(t.matrixWorld),this.union(Os)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Wa),Bs.subVectors(this.max,Wa),Zi.subVectors(t.a,Wa),Qi.subVectors(t.b,Wa),ta.subVectors(t.c,Wa),ci.subVectors(Qi,Zi),ui.subVectors(ta,Qi),ki.subVectors(Zi,ta);let e=[0,-ci.z,ci.y,0,-ui.z,ui.y,0,-ki.z,ki.y,ci.z,0,-ci.x,ui.z,0,-ui.x,ki.z,0,-ki.x,-ci.y,ci.x,0,-ui.y,ui.x,0,-ki.y,ki.x,0];return!mo(e,Zi,Qi,ta,Bs)||(e=[1,0,0,0,1,0,0,0,1],!mo(e,Zi,Qi,ta,Bs))?!1:(zs.crossVectors(ci,ui),e=[zs.x,zs.y,zs.z],mo(e,Zi,Qi,ta,Bs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Yn=[new k,new k,new k,new k,new k,new k,new k,new k],An=new k,Os=new rn,Zi=new k,Qi=new k,ta=new k,ci=new k,ui=new k,ki=new k,Wa=new k,Bs=new k,zs=new k,Di=new k;function mo(i,t,e,n,a){for(let s=0,r=i.length-3;s<=r;s+=3){Di.fromArray(i,s);const o=a.x*Math.abs(Di.x)+a.y*Math.abs(Di.y)+a.z*Math.abs(Di.z),l=t.dot(Di),c=e.dot(Di),u=n.dot(Di);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const tm=new rn,Xa=new k,go=new k;class oi{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):tm.setFromPoints(t).getCenter(n);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xa.subVectors(t,this.center);const e=Xa.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),a=(n-this.radius)*.5;this.center.addScaledVector(Xa,a/n),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xa.copy(t.center).add(go)),this.expandByPoint(Xa.copy(t.center).sub(go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Kn=new k,_o=new k,Hs=new k,hi=new k,vo=new k,Gs=new k,xo=new k;class Yr{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,a){_o.copy(t).add(e).multiplyScalar(.5),Hs.copy(e).sub(t).normalize(),hi.copy(this.origin).sub(_o);const s=t.distanceTo(e)*.5,r=-this.direction.dot(Hs),o=hi.dot(this.direction),l=-hi.dot(Hs),c=hi.lengthSq(),u=Math.abs(1-r*r);let h,d,f,g;if(u>0)if(h=r*l-o,d=r*o-l,g=s*u,h>=0)if(d>=-g)if(d<=g){const _=1/u;h*=_,d*=_,f=h*(h+r*d+2*o)+d*(r*h+d+2*l)+c}else d=s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-r*s+o)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(r*s+o)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=r>0?-s:s,h=Math.max(0,-(r*d+o)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(_o).addScaledVector(Hs,d),f}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),a=Kn.dot(Kn)-n*n,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,a,s,r,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,a=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,a=(t.min.x-d.x)*c),u>=0?(s=(t.min.y-d.y)*u,r=(t.max.y-d.y)*u):(s=(t.max.y-d.y)*u,r=(t.min.y-d.y)*u),n>r||s>a||((s>n||isNaN(n))&&(n=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(t.min.z-d.z)*h,l=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,l=(t.min.z-d.z)*h),n>l||o>a)||((o>n||n!==n)&&(n=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,a,s){vo.subVectors(e,t),Gs.subVectors(n,t),xo.crossVectors(vo,Gs);let r=this.direction.dot(xo),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;hi.subVectors(this.origin,t);const l=o*this.direction.dot(Gs.crossVectors(hi,Gs));if(l<0)return null;const c=o*this.direction.dot(vo.cross(hi));if(c<0||l+c>r)return null;const u=-o*hi.dot(xo);return u<0?null:this.at(u/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class me{constructor(t,e,n,a,s,r,o,l,c,u,h,d,f,g,_,p){me.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,a,s,r,o,l,c,u,h,d,f,g,_,p)}set(t,e,n,a,s,r,o,l,c,u,h,d,f,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=a,m[1]=s,m[5]=r,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new me().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,a=1/ea.setFromMatrixColumn(t,0).length(),s=1/ea.setFromMatrixColumn(t,1).length(),r=1/ea.setFromMatrixColumn(t,2).length();return e[0]=n[0]*a,e[1]=n[1]*a,e[2]=n[2]*a,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,a=t.y,s=t.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(a),c=Math.sin(a),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const d=r*u,f=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d+_*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*u,f=l*h,g=c*u,_=c*h;e[0]=d-_*o,e[4]=-r*h,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*u,e[9]=_-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*u,f=r*h,g=o*u,_=o*h;e[0]=l*u,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*h,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=_-d*h,e[8]=g*h+f,e[1]=h,e[5]=r*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*h+g,e[10]=d-_*h}else if(t.order==="XZY"){const d=r*l,f=r*c,g=o*l,_=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=d*h+_,e[5]=r*u,e[9]=f*h-g,e[2]=g*h-f,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(em,t,nm)}lookAt(t,e,n){const a=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),di.crossVectors(n,un),di.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),di.crossVectors(n,un)),di.normalize(),Vs.crossVectors(un,di),a[0]=di.x,a[4]=Vs.x,a[8]=un.x,a[1]=di.y,a[5]=Vs.y,a[9]=un.y,a[2]=di.z,a[6]=Vs.z,a[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,a=e.elements,s=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],x=n[7],v=n[11],T=n[15],b=a[0],E=a[4],C=a[8],S=a[12],w=a[1],D=a[5],U=a[9],B=a[13],Z=a[2],W=a[6],X=a[10],J=a[14],j=a[3],vt=a[7],wt=a[11],Ct=a[15];return s[0]=r*b+o*w+l*Z+c*j,s[4]=r*E+o*D+l*W+c*vt,s[8]=r*C+o*U+l*X+c*wt,s[12]=r*S+o*B+l*J+c*Ct,s[1]=u*b+h*w+d*Z+f*j,s[5]=u*E+h*D+d*W+f*vt,s[9]=u*C+h*U+d*X+f*wt,s[13]=u*S+h*B+d*J+f*Ct,s[2]=g*b+_*w+p*Z+m*j,s[6]=g*E+_*D+p*W+m*vt,s[10]=g*C+_*U+p*X+m*wt,s[14]=g*S+_*B+p*J+m*Ct,s[3]=y*b+x*w+v*Z+T*j,s[7]=y*E+x*D+v*W+T*vt,s[11]=y*C+x*U+v*X+T*wt,s[15]=y*S+x*B+v*J+T*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+s*l*h-a*c*h-s*o*d+n*c*d+a*o*f-n*l*f)+_*(+e*l*f-e*c*d+s*r*d-a*r*f+a*c*u-s*l*u)+p*(+e*c*h-e*o*f-s*r*h+n*r*f+s*o*u-n*c*u)+m*(-a*o*u-e*l*h+e*o*d+a*r*h-n*r*d+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=h*p*c-_*d*c+_*l*f-o*p*f-h*l*m+o*d*m,x=g*d*c-u*p*c-g*l*f+r*p*f+u*l*m-r*d*m,v=u*_*c-g*h*c+g*o*f-r*_*f-u*o*m+r*h*m,T=g*h*l-u*_*l-g*o*d+r*_*d+u*o*p-r*h*p,b=e*y+n*x+a*v+s*T;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return t[0]=y*E,t[1]=(_*d*s-h*p*s-_*a*f+n*p*f+h*a*m-n*d*m)*E,t[2]=(o*p*s-_*l*s+_*a*c-n*p*c-o*a*m+n*l*m)*E,t[3]=(h*l*s-o*d*s-h*a*c+n*d*c+o*a*f-n*l*f)*E,t[4]=x*E,t[5]=(u*p*s-g*d*s+g*a*f-e*p*f-u*a*m+e*d*m)*E,t[6]=(g*l*s-r*p*s-g*a*c+e*p*c+r*a*m-e*l*m)*E,t[7]=(r*d*s-u*l*s+u*a*c-e*d*c-r*a*f+e*l*f)*E,t[8]=v*E,t[9]=(g*h*s-u*_*s-g*n*f+e*_*f+u*n*m-e*h*m)*E,t[10]=(r*_*s-g*o*s+g*n*c-e*_*c-r*n*m+e*o*m)*E,t[11]=(u*o*s-r*h*s-u*n*c+e*h*c+r*n*f-e*o*f)*E,t[12]=T*E,t[13]=(u*_*a-g*h*a+g*n*d-e*_*d-u*n*p+e*h*p)*E,t[14]=(g*o*a-r*_*a-g*n*l+e*_*l+r*n*p-e*o*p)*E,t[15]=(r*h*a-u*o*a+u*n*l-e*h*l-r*n*d+e*o*d)*E,this}scale(t){const e=this.elements,n=t.x,a=t.y,s=t.z;return e[0]*=n,e[4]*=a,e[8]*=s,e[1]*=n,e[5]*=a,e[9]*=s,e[2]*=n,e[6]*=a,e[10]*=s,e[3]*=n,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,a))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),a=Math.sin(e),s=1-n,r=t.x,o=t.y,l=t.z,c=s*r,u=s*o;return this.set(c*r+n,c*o-a*l,c*l+a*o,0,c*o+a*l,u*o+n,u*l-a*r,0,c*l-a*o,u*l+a*r,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,a,s,r){return this.set(1,n,s,0,t,1,r,0,e,a,1,0,0,0,0,1),this}compose(t,e,n){const a=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,u=r+r,h=o+o,d=s*c,f=s*u,g=s*h,_=r*u,p=r*h,m=o*h,y=l*c,x=l*u,v=l*h,T=n.x,b=n.y,E=n.z;return a[0]=(1-(_+m))*T,a[1]=(f+v)*T,a[2]=(g-x)*T,a[3]=0,a[4]=(f-v)*b,a[5]=(1-(d+m))*b,a[6]=(p+y)*b,a[7]=0,a[8]=(g+x)*E,a[9]=(p-y)*E,a[10]=(1-(d+_))*E,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,n){const a=this.elements;let s=ea.set(a[0],a[1],a[2]).length();const r=ea.set(a[4],a[5],a[6]).length(),o=ea.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],Rn.copy(this);const c=1/s,u=1/r,h=1/o;return Rn.elements[0]*=c,Rn.elements[1]*=c,Rn.elements[2]*=c,Rn.elements[4]*=u,Rn.elements[5]*=u,Rn.elements[6]*=u,Rn.elements[8]*=h,Rn.elements[9]*=h,Rn.elements[10]*=h,e.setFromRotationMatrix(Rn),n.x=s,n.y=r,n.z=o,this}makePerspective(t,e,n,a,s,r,o=Vn,l=!1){const c=this.elements,u=2*s/(e-t),h=2*s/(n-a),d=(e+t)/(e-t),f=(n+a)/(n-a);let g,_;if(l)g=s/(r-s),_=r*s/(r-s);else if(o===Vn)g=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===Dr)g=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,a,s,r,o=Vn,l=!1){const c=this.elements,u=2/(e-t),h=2/(n-a),d=-(e+t)/(e-t),f=-(n+a)/(n-a);let g,_;if(l)g=1/(r-s),_=r/(r-s);else if(o===Vn)g=-2/(r-s),_=-(r+s)/(r-s);else if(o===Dr)g=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let a=0;a<16;a++)if(e[a]!==n[a])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ea=new k,Rn=new me,em=new k(0,0,0),nm=new k(1,1,1),di=new k,Vs=new k,un=new k,yu=new me,bu=new Vi;class mn{constructor(t=0,e=0,n=0,a=mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,a=this._order){return this._x=t,this._y=e,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],u=a[9],h=a[2],d=a[6],f=a[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Jt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return bu.setFromEuler(this),this.setFromQuaternion(bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mn.DEFAULT_ORDER="XYZ";class Tc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let im=0;const Mu=new k,na=new Vi,$n=new me,Ws=new k,ja=new k,am=new k,sm=new Vi,Su=new k(1,0,0),wu=new k(0,1,0),Eu=new k(0,0,1),Tu={type:"added"},rm={type:"removed"},ia={type:"childadded",child:null},yo={type:"childremoved",child:null};class Te extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new k,e=new mn,n=new Vi,a=new k(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new me},normalMatrix:{value:new $t}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return na.setFromAxisAngle(t,e),this.quaternion.multiply(na),this}rotateOnWorldAxis(t,e){return na.setFromAxisAngle(t,e),this.quaternion.premultiply(na),this}rotateX(t){return this.rotateOnAxis(Su,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Eu,t)}translateOnAxis(t,e){return Mu.copy(t).applyQuaternion(this.quaternion),this.position.add(Mu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Su,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ws.copy(t):Ws.set(t,e,n);const a=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(ja,Ws,this.up):$n.lookAt(Ws,ja,this.up),this.quaternion.setFromRotationMatrix($n),a&&($n.extractRotation(a.matrixWorld),na.setFromRotationMatrix($n),this.quaternion.premultiply(na.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),ia.child=t,this.dispatchEvent(ia),ia.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rm),yo.child=t,this.dispatchEvent(yo),yo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),ia.child=t,this.dispatchEvent(ia),ia.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,a=this.children.length;n<a;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,t,am),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,a=e.length;n<a;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(t),a.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=a,n;function r(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const a=t.children[n];this.add(a.clone())}return this}}Te.DEFAULT_UP=new k(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new k,Jn=new k,bo=new k,Zn=new k,aa=new k,sa=new k,Au=new k,Mo=new k,So=new k,wo=new k,Eo=new fe,To=new fe,Ao=new fe;class kn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,a){a.subVectors(n,e),Cn.subVectors(t,e),a.cross(Cn);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,n,a,s){Cn.subVectors(a,e),Jn.subVectors(n,e),bo.subVectors(t,e);const r=Cn.dot(Cn),o=Cn.dot(Jn),l=Cn.dot(bo),c=Jn.dot(Jn),u=Jn.dot(bo),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-o*u)*d,g=(r*u-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,a){return this.getBarycoord(t,e,n,a,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,a,s,r,o,l){return this.getBarycoord(t,e,n,a,Zn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Zn.x),l.addScaledVector(r,Zn.y),l.addScaledVector(o,Zn.z),l)}static getInterpolatedAttribute(t,e,n,a,s,r){return Eo.setScalar(0),To.setScalar(0),Ao.setScalar(0),Eo.fromBufferAttribute(t,e),To.fromBufferAttribute(t,n),Ao.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(Eo,s.x),r.addScaledVector(To,s.y),r.addScaledVector(Ao,s.z),r}static isFrontFacing(t,e,n,a){return Cn.subVectors(n,e),Jn.subVectors(t,e),Cn.cross(Jn).dot(a)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,a){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,n,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Cn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,a,s){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,a,s)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,a=this.b,s=this.c;let r,o;aa.subVectors(a,n),sa.subVectors(s,n),Mo.subVectors(t,n);const l=aa.dot(Mo),c=sa.dot(Mo);if(l<=0&&c<=0)return e.copy(n);So.subVectors(t,a);const u=aa.dot(So),h=sa.dot(So);if(u>=0&&h<=u)return e.copy(a);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(aa,r);wo.subVectors(t,s);const f=aa.dot(wo),g=sa.dot(wo);if(g>=0&&f<=g)return e.copy(s);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(sa,o);const p=u*g-f*h;if(p<=0&&h-u>=0&&f-g>=0)return Au.subVectors(s,a),o=(h-u)/(h-u+(f-g)),e.copy(a).addScaledVector(Au,o);const m=1/(p+_+d);return r=_*m,o=d*m,e.copy(n).addScaledVector(aa,r).addScaledVector(sa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Xs={h:0,s:0,l:0};function Ro(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Tt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,a=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,a),this}setHSL(t,e,n,a=ce.workingColorSpace){if(t=wc(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=Ro(r,s,t+1/3),this.g=Ro(r,s,t),this.b=Ro(r,s,t-1/3)}return ce.colorSpaceToWorking(this,a),this}setStyle(t,e=He){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){const n=Md[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ai(t.r),this.g=ai(t.g),this.b=ai(t.b),this}copyLinearToSRGB(t){return this.r=ba(t.r),this.g=ba(t.g),this.b=ba(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return ce.workingToColorSpace(je.copy(this),t),Math.round(Jt(je.r*255,0,255))*65536+Math.round(Jt(je.g*255,0,255))*256+Math.round(Jt(je.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(je.copy(this),e);const n=je.r,a=je.g,s=je.b,r=Math.max(n,a,s),o=Math.min(n,a,s);let l,c;const u=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=u<=.5?h/(r+o):h/(2-r-o),r){case n:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-n)/h+2;break;case s:l=(n-a)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=He){ce.workingToColorSpace(je.copy(this),t);const e=je.r,n=je.g,a=je.b;return t!==He?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Xs);const n=us(fi.h,Xs.h,e),a=us(fi.s,Xs.s,e),s=us(fi.l,Xs.l,e);return this.setHSL(n,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*a,this.g=s[1]*e+s[4]*n+s[7]*a,this.b=s[2]*e+s[5]*n+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new Tt;Tt.NAMES=Md;let om=0;class Ai extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=ya,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=ul,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=Ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ya&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==ul&&(n.blendDst=this.blendDst),this.blendEquation!==Bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ta&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=a(t.textures),r=a(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const a=e.length;n=new Array(a);for(let s=0;s!==a;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Ss extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Wr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new k,js=new st;let lm=0;class Ne{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fu,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[n+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)js.fromBufferAttribute(this,e),js.applyMatrix3(t),this.setXY(e,js.x,js.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ga(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ga(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ga(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ga(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ga(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,a){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),a=Ke(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this}setXYZW(t,e,n,a,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),a=Ke(a,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fu&&(t.usage=this.usage),t}}class Sd extends Ne{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class wd extends Ne{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Wt extends Ne{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cm=0;const yn=new me,Co=new Te,ra=new k,hn=new rn,qa=new rn,ze=new k;class we extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yd(t)?wd:Sd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new $t().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Co.lookAt(t),Co.updateMatrix(),this.applyMatrix4(Co.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Wt(n,3))}else{const n=Math.min(t.length,e.count);for(let a=0;a<n;a++){const s=t[a];e.setXYZ(a,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,a=e.length;n<a;n++){const s=e[n];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];qa.setFromBufferAttribute(o),this.morphTargetsRelative?(ze.addVectors(hn.min,qa.min),hn.expandByPoint(ze),ze.addVectors(hn.max,qa.max),hn.expandByPoint(ze)):(hn.expandByPoint(qa.min),hn.expandByPoint(qa.max))}hn.getCenter(n);let a=0;for(let s=0,r=t.count;s<r;s++)ze.fromBufferAttribute(t,s),a=Math.max(a,n.distanceToSquared(ze));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ze.fromBufferAttribute(o,c),l&&(ra.fromBufferAttribute(t,c),ze.add(ra)),a=Math.max(a,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,a=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ne(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new k,l[C]=new k;const c=new k,u=new k,h=new k,d=new st,f=new st,g=new st,_=new k,p=new k;function m(C,S,w){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),d.fromBufferAttribute(s,C),f.fromBufferAttribute(s,S),g.fromBufferAttribute(s,w),u.sub(c),h.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(D),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-g.x).multiplyScalar(D),o[C].add(_),o[S].add(_),o[w].add(_),l[C].add(p),l[S].add(p),l[w].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,S=y.length;C<S;++C){const w=y[C],D=w.start,U=w.count;for(let B=D,Z=D+U;B<Z;B+=3)m(t.getX(B+0),t.getX(B+1),t.getX(B+2))}const x=new k,v=new k,T=new k,b=new k;function E(C){T.fromBufferAttribute(a,C),b.copy(T);const S=o[C];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),v.crossVectors(b,S);const D=v.dot(l[C])<0?-1:1;r.setXYZW(C,x.x,x.y,x.z,D)}for(let C=0,S=y.length;C<S;++C){const w=y[C],D=w.start,U=w.count;for(let B=D,Z=D+U;B<Z;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ne(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const a=new k,s=new k,r=new k,o=new k,l=new k,c=new k,u=new k,h=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);a.fromBufferAttribute(e,g),s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,p),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)a.fromBufferAttribute(e,d+0),s.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),u.subVectors(r,s),h.subVectors(a,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(o,l){const c=o.array,u=o.itemSize,h=o.normalized,d=new c.constructor(l.length*u);let f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let m=0;m<u;m++)d[g++]=c[f++]}return new Ne(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new we,n=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,n);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(t.data))}u.length>0&&(a[l]=u,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const a=t.attributes;for(const c in a){const u=a[c];this.setAttribute(c,u.clone(e))}const s=t.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ru=new me,Li=new Yr,qs=new oi,Cu=new k,Ys=new k,Ks=new k,$s=new k,Po=new k,Js=new k,Pu=new k,Zs=new k;class re extends Te{constructor(t=new we,e=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const n=this.geometry,a=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){Js.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Po.fromBufferAttribute(h,t),r?Js.addScaledVector(Po,u):Js.addScaledVector(Po.sub(e),u))}e.add(Js)}return e}raycast(t,e){const n=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qs.copy(n.boundingSphere),qs.applyMatrix4(s),Li.copy(t.ray).recast(t.near),!(qs.containsPoint(Li.origin)===!1&&(Li.intersectSphere(qs,Cu)===null||Li.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Ru.copy(s).invert(),Li.copy(t.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,T=x;v<T;v+=3){const b=o.getX(v),E=o.getX(v+1),C=o.getX(v+2);a=Qs(this,m,t,n,c,u,h,b,E,C),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=o.getX(p),x=o.getX(p+1),v=o.getX(p+2);a=Qs(this,r,t,n,c,u,h,y,x,v),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const p=d[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,T=x;v<T;v+=3){const b=v,E=v+1,C=v+2;a=Qs(this,m,t,n,c,u,h,b,E,C),a&&(a.faceIndex=Math.floor(v/3),a.face.materialIndex=p.materialIndex,e.push(a))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){const y=p,x=p+1,v=p+2;a=Qs(this,r,t,n,c,u,h,y,x,v),a&&(a.faceIndex=Math.floor(p/3),e.push(a))}}}}function um(i,t,e,n,a,s,r,o){let l;if(t.side===sn?l=n.intersectTriangle(r,s,a,!0,o):l=n.intersectTriangle(a,s,r,t.side===Si,o),l===null)return null;Zs.copy(o),Zs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Zs);return c<e.near||c>e.far?null:{distance:c,point:Zs.clone(),object:i}}function Qs(i,t,e,n,a,s,r,o,l,c){i.getVertexPosition(o,Ys),i.getVertexPosition(l,Ks),i.getVertexPosition(c,$s);const u=um(i,t,e,n,Ys,Ks,$s,Pu);if(u){const h=new k;kn.getBarycoord(Pu,Ys,Ks,$s,h),a&&(u.uv=kn.getInterpolatedAttribute(a,o,l,c,h,new st)),s&&(u.uv1=kn.getInterpolatedAttribute(s,o,l,c,h,new st)),r&&(u.normal=kn.getInterpolatedAttribute(r,o,l,c,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new k,materialIndex:0};kn.getNormal(Ys,Ks,$s,d.normal),u.face=d,u.barycoord=h}return u}class Ri extends we{constructor(t=1,e=1,n=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],u=[],h=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,a,r,2),g("x","z","y",1,-1,t,n,-e,a,r,3),g("x","y","z",1,-1,t,e,n,a,s,4),g("x","y","z",-1,-1,t,e,-n,a,s,5),this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(h,2));function g(_,p,m,y,x,v,T,b,E,C,S){const w=v/E,D=T/C,U=v/2,B=T/2,Z=b/2,W=E+1,X=C+1;let J=0,j=0;const vt=new k;for(let wt=0;wt<X;wt++){const Ct=wt*D-B;for(let Yt=0;Yt<W;Yt++){const ee=Yt*w-U;vt[_]=ee*y,vt[p]=Ct*x,vt[m]=Z,c.push(vt.x,vt.y,vt.z),vt[_]=0,vt[p]=0,vt[m]=b>0?1:-1,u.push(vt.x,vt.y,vt.z),h.push(Yt/E),h.push(1-wt/C),J+=1}}for(let wt=0;wt<C;wt++)for(let Ct=0;Ct<E;Ct++){const Yt=d+Ct+W*wt,ee=d+Ct+W*(wt+1),oe=d+(Ct+1)+W*(wt+1),se=d+(Ct+1)+W*wt;l.push(Yt,ee,se),l.push(ee,oe,se),j+=6}o.addGroup(f,j,S),f+=j,d+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pa(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const a=i[e][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=a.clone():Array.isArray(a)?t[e][n]=a.slice():t[e][n]=a}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=Pa(i[e]);for(const a in n)t[a]=n[a]}return t}function hm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ed(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Ac={clone:Pa,merge:$e};var dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dm,this.fragmentShader=fm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pa(t.uniforms),this.uniformsGroups=hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?e.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[a]={type:"m4",value:r.toArray()}:e.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Td extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new k,ku=new st,Du=new st;class Je extends Td{constructor(t=50,e=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ys*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ys*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Du),e.subVectors(Du,ku)}setViewOffset(t,e,n,a,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cs*.5*this.fov)/this.zoom,n=2*e,a=this.aspect*n,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,e-=r.offsetY*n/c,a*=r.width/l,n*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const oa=-90,la=1;class pm extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Je(oa,la,t,e);a.layers=this.layers,this.add(a);const s=new Je(oa,la,t,e);s.layers=this.layers,this.add(s);const r=new Je(oa,la,t,e);r.layers=this.layers,this.add(r);const o=new Je(oa,la,t,e);o.layers=this.layers,this.add(o);const l=new Je(oa,la,t,e);l.layers=this.layers,this.add(l);const c=new Je(oa,la,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,a,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,a),t.render(e,s),t.setRenderTarget(n,1,a),t.render(e,r),t.setRenderTarget(n,2,a),t.render(e,o),t.setRenderTarget(n,3,a),t.render(e,l),t.setRenderTarget(n,4,a),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,a),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ad extends Ve{constructor(t=[],e=Aa,n,a,s,r,o,l,c,u){super(t,e,n,a,s,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class mm extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},a=[n,n,n,n,n,n];this.texture=new Ad(a),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new Ri(5,5,5),s=new ri({name:"CubemapFromEquirect",uniforms:Pa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:vi});s.uniforms.tEquirect.value=e;const r=new re(a,s),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=en),new pm(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,n=!0,a=!0){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,a);t.setRenderTarget(s)}}class yt extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gm={type:"move"};class ko{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,n),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Rc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Tt(t),this.near=e,this.far=n}clone(){return new Rc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Rd extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const tr=new k,Lu=new k;class Cc extends Te{constructor(){super(),this.isLOD=!0,this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,a=e.length;n<a;n++){const s=e[n];this.addLevel(s.object.clone(),s.distance,s.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const a=this.levels;let s;for(s=0;s<a.length&&!(e<a[s].distance);s++);return a.splice(s,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const a=e.splice(n,1);return this.remove(a[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,a;for(n=1,a=e.length;n<a;n++){let s=e[n].distance;if(e[n].object.visible&&(s-=s*e[n].hysteresis),t<s)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){tr.setFromMatrixPosition(this.matrixWorld);const a=t.ray.origin.distanceTo(tr);this.getObjectForDistance(a).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){tr.setFromMatrixPosition(t.matrixWorld),Lu.setFromMatrixPosition(this.matrixWorld);const n=tr.distanceTo(Lu)/t.zoom;e[0].object.visible=!0;let a,s;for(a=1,s=e.length;a<s;a++){let r=e[a].distance;if(e[a].object.visible&&(r-=r*e[a].hysteresis),n>=r)e[a-1].object.visible=!1,e[a].object.visible=!0;else break}for(this._currentLevel=a-1;a<s;a++)e[a].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let a=0,s=n.length;a<s;a++){const r=n[a];e.object.levels.push({object:r.object.uuid,distance:r.distance,hysteresis:r.hysteresis})}return e}}class ka extends Ve{constructor(t=null,e=1,n=1,a,s,r,o,l,c=pn,u=pn,h,d){super(null,r,o,l,c,u,a,s,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Iu extends Ne{constructor(t,e,n,a=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ca=new me,Uu=new me,er=[],Nu=new rn,_m=new me,Ya=new re,Ka=new oi;class za extends re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Iu(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<n;a++)this.setMatrixAt(a,_m)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ca),Nu.copy(t.boundingBox).applyMatrix4(ca),this.boundingBox.union(Nu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new oi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ca),Ka.copy(t.boundingSphere).applyMatrix4(ca),this.boundingSphere.union(Ka)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,a=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let o=0;o<n.length;o++)n[o]=a[r+o]}raycast(t,e){const n=this.matrixWorld,a=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ka.copy(this.boundingSphere),Ka.applyMatrix4(n),t.ray.intersectsSphere(Ka)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,ca),Uu.multiplyMatrices(n,ca),Ya.matrixWorld=Uu,Ya.raycast(t,er);for(let r=0,o=er.length;r<o;r++){const l=er[r];l.instanceId=s,l.object=this,e.push(l)}er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Iu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,a=n.length+1;this.morphTexture===null&&(this.morphTexture=new ka(new Float32Array(a*this.count),a,this.count,jr,Gn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=a*t;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Do=new k,vm=new k,xm=new $t;class Fn{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,a){return this.normal.set(t,e,n),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const a=Do.subVectors(n,e).cross(vm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Do),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||xm.getNormalMatrix(t),a=this.coplanarPoint(Do).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new oi,ym=new st(.5,.5),nr=new k;class Pc{constructor(t=new Fn,e=new Fn,n=new Fn,a=new Fn,s=new Fn,r=new Fn){this.planes=[t,e,n,a,s,r]}set(t,e,n,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn,n=!1){const a=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],d=s[6],f=s[7],g=s[8],_=s[9],p=s[10],m=s[11],y=s[12],x=s[13],v=s[14],T=s[15];if(a[0].setComponents(c-r,f-u,m-g,T-y).normalize(),a[1].setComponents(c+r,f+u,m+g,T+y).normalize(),a[2].setComponents(c+o,f+h,m+_,T+x).normalize(),a[3].setComponents(c-o,f-h,m-_,T-x).normalize(),n)a[4].setComponents(l,d,p,v).normalize(),a[5].setComponents(c-l,f-d,m-p,T-v).normalize();else if(a[4].setComponents(c-l,f-d,m-p,T-v).normalize(),e===Vn)a[5].setComponents(c+l,f+d,m+p,T+v).normalize();else if(e===Dr)a[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){Ii.center.set(0,0,0);const e=ym.distanceTo(t.center);return Ii.radius=.7071067811865476+e,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const a=e[n];if(nr.x=a.normal.x>0?t.max.x:t.min.x,nr.y=a.normal.y>0?t.max.y:t.min.y,nr.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(nr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Cd extends Ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lr=new k,Ir=new k,Fu=new me,$a=new Yr,ir=new oi,Lo=new k,Ou=new k;class bm extends Te{constructor(t=new we,e=new Cd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let a=1,s=e.count;a<s;a++)Lr.fromBufferAttribute(e,a-1),Ir.fromBufferAttribute(e,a),n[a]=n[a-1],n[a]+=Lr.distanceTo(Ir);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere),ir.applyMatrix4(a),ir.radius+=s,t.ray.intersectsSphere(ir)===!1)return;Fu.copy(a).invert(),$a.copy(t.ray).applyMatrix4(Fu);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=c){const m=u.getX(_),y=u.getX(_+1),x=ar(this,t,$a,l,m,y,_);x&&e.push(x)}if(this.isLineLoop){const _=u.getX(g-1),p=u.getX(f),m=ar(this,t,$a,l,_,p,g-1);m&&e.push(m)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let _=f,p=g-1;_<p;_+=c){const m=ar(this,t,$a,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){const _=ar(this,t,$a,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const a=e[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ar(i,t,e,n,a,s,r){const o=i.geometry.attributes.position;if(Lr.fromBufferAttribute(o,a),Ir.fromBufferAttribute(o,s),e.distanceSqToSegment(Lr,Ir,Lo,Ou)>n)return;Lo.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Lo);if(!(c<t.near||c>t.far))return{distance:c,point:Ou.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const Bu=new k,zu=new k;class Mm extends bm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let a=0,s=e.count;a<s;a+=2)Bu.fromBufferAttribute(e,a),zu.fromBufferAttribute(e,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+Bu.distanceTo(zu);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Pd extends Ve{constructor(t,e,n,a,s,r,o,l,c){super(t,e,n,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kd extends Ve{constructor(t,e,n=Gi,a,s,r,o=pn,l=pn,c,u=vs,h=1){if(u!==vs&&u!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:h};super(d,a,s,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ec(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Dd extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Kr extends we{constructor(t=1,e=32,n=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:a},e=Math.max(3,e);const s=[],r=[],o=[],l=[],c=new k,u=new st;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=e;h++,d+=3){const f=n+h/e*a;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(r[d]/t+1)/2,u.y=(r[d+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(o,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class $r extends we{constructor(t=1,e=1,n=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const u=[],h=[],d=[],f=[];let g=0;const _=[],p=n/2;let m=0;y(),r===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function y(){const v=new k,T=new k;let b=0;const E=(e-t)/n;for(let C=0;C<=s;C++){const S=[],w=C/s,D=w*(e-t)+t;for(let U=0;U<=a;U++){const B=U/a,Z=B*l+o,W=Math.sin(Z),X=Math.cos(Z);T.x=D*W,T.y=-w*n+p,T.z=D*X,h.push(T.x,T.y,T.z),v.set(W,E,X).normalize(),d.push(v.x,v.y,v.z),f.push(B,1-w),S.push(g++)}_.push(S)}for(let C=0;C<a;C++)for(let S=0;S<s;S++){const w=_[S][C],D=_[S+1][C],U=_[S+1][C+1],B=_[S][C+1];(t>0||S!==0)&&(u.push(w,D,B),b+=3),(e>0||S!==s-1)&&(u.push(D,U,B),b+=3)}c.addGroup(m,b,0),m+=b}function x(v){const T=g,b=new st,E=new k;let C=0;const S=v===!0?t:e,w=v===!0?1:-1;for(let U=1;U<=a;U++)h.push(0,p*w,0),d.push(0,w,0),f.push(.5,.5),g++;const D=g;for(let U=0;U<=a;U++){const Z=U/a*l+o,W=Math.cos(Z),X=Math.sin(Z);E.x=S*X,E.y=p*w,E.z=S*W,h.push(E.x,E.y,E.z),d.push(0,w,0),b.x=W*.5+.5,b.y=X*.5*w+.5,f.push(b.x,b.y),g++}for(let U=0;U<a;U++){const B=T+U,Z=D+U;v===!0?u.push(Z,Z+1,B):u.push(Z+1,Z,B),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $r(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kc extends we{constructor(t=[],e=[],n=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:a};const s=[],r=[];o(a),c(n),u(),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(s.slice(),3)),this.setAttribute("uv",new Wt(r,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const x=new k,v=new k,T=new k;for(let b=0;b<e.length;b+=3)f(e[b+0],x),f(e[b+1],v),f(e[b+2],T),l(x,v,T,y)}function l(y,x,v,T){const b=T+1,E=[];for(let C=0;C<=b;C++){E[C]=[];const S=y.clone().lerp(v,C/b),w=x.clone().lerp(v,C/b),D=b-C;for(let U=0;U<=D;U++)U===0&&C===b?E[C][U]=S:E[C][U]=S.clone().lerp(w,U/D)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const w=Math.floor(S/2);S%2===0?(d(E[C][w+1]),d(E[C+1][w]),d(E[C][w])):(d(E[C][w+1]),d(E[C+1][w+1]),d(E[C+1][w]))}}function c(y){const x=new k;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(y),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function u(){const y=new k;for(let x=0;x<s.length;x+=3){y.x=s[x+0],y.y=s[x+1],y.z=s[x+2];const v=p(y)/2/Math.PI+.5,T=m(y)/Math.PI+.5;r.push(v,1-T)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const x=r[y+0],v=r[y+2],T=r[y+4],b=Math.max(x,v,T),E=Math.min(x,v,T);b>.9&&E<.1&&(x<.2&&(r[y+0]+=1),v<.2&&(r[y+2]+=1),T<.2&&(r[y+4]+=1))}}function d(y){s.push(y.x,y.y,y.z)}function f(y,x){const v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){const y=new k,x=new k,v=new k,T=new k,b=new st,E=new st,C=new st;for(let S=0,w=0;S<s.length;S+=9,w+=6){y.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),b.set(r[w+0],r[w+1]),E.set(r[w+2],r[w+3]),C.set(r[w+4],r[w+5]),T.copy(y).add(x).add(v).divideScalar(3);const D=p(T);_(b,w+0,y,D),_(E,w+2,x,D),_(C,w+4,v,D)}}function _(y,x,v,T){T<0&&y.x===1&&(r[x]=y.x-1),v.x===0&&v.z===0&&(r[x]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kc(t.vertices,t.indices,t.radius,t.details)}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,a=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(a),e.push(s),a=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let a=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let o=0,l=s-1,c;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),c=n[a]-r,c<0)o=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,n[a]===r)return a/(s-1);const u=n[a],d=n[a+1]-u,f=(r-u)/d;return(a+f)/(s-1)}getTangent(t,e){let a=t-1e-4,s=t+1e-4;a<0&&(a=0),s>1&&(s=1);const r=this.getPoint(a),o=this.getPoint(s),l=e||(r.isVector2?new st:new k);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new k,a=[],s=[],r=[],o=new k,l=new me;for(let f=0;f<=t;f++){const g=f/t;a[f]=this.getTangentAt(g,new k)}s[0]=new k,r[0]=new k;let c=Number.MAX_VALUE;const u=Math.abs(a[0].x),h=Math.abs(a[0].y),d=Math.abs(a[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(a[0],n).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),o.crossVectors(a[f-1],a[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Jt(a[f-1].dot(a[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}r[f].crossVectors(a[f],s[f])}if(e===!0){let f=Math.acos(Jt(s[0].dot(s[t]),-1,1));f/=t,a[0].dot(o.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(l.makeRotationAxis(a[g],f*g)),r[g].crossVectors(a[g],s[g])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dc extends qn{constructor(t=0,e=0,n=1,a=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){const n=e,a=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sm extends Dc{constructor(t,e,n,a,s,r){super(t,e,n,n,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Lc(){let i=0,t=0,e=0,n=0;function a(s,r,o,l){i=s,t=o,e=-3*s+3*r-2*o-l,n=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){a(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,u,h){let d=(r-s)/c-(o-s)/(c+u)+(o-r)/u,f=(o-r)/u-(l-r)/(u+h)+(l-o)/h;d*=u,f*=u,a(r,o,d,f)},calc:function(s){const r=s*s,o=r*s;return i+t*s+e*r+n*o}}}const sr=new k,Io=new Lc,Uo=new Lc,No=new Lc;class Da extends qn{constructor(t=[],e=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=a}getPoint(t,e=new k){const n=e,a=this.points,s=a.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=a[(o-1)%s]:(sr.subVectors(a[0],a[1]).add(a[0]),c=sr);const h=a[o%s],d=a[(o+1)%s];if(this.closed||o+2<s?u=a[(o+2)%s]:(sr.subVectors(a[s-1],a[s-2]).add(a[s-1]),u=sr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Io.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,_,p),Uo.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,_,p),No.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,_,p)}else this.curveType==="catmullrom"&&(Io.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Uo.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),No.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Io.calc(l),Uo.calc(l),No.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const a=this.points[e];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(new k().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hu(i,t,e,n,a){const s=(n-t)*.5,r=(a-e)*.5,o=i*i,l=i*o;return(2*e-2*n+s+r)*l+(-3*e+3*n-2*s-r)*o+s*i+e}function wm(i,t){const e=1-i;return e*e*t}function Em(i,t){return 2*(1-i)*i*t}function Tm(i,t){return i*i*t}function hs(i,t,e,n){return wm(i,t)+Em(i,e)+Tm(i,n)}function Am(i,t){const e=1-i;return e*e*e*t}function Rm(i,t){const e=1-i;return 3*e*e*i*t}function Cm(i,t){return 3*(1-i)*i*i*t}function Pm(i,t){return i*i*i*t}function ds(i,t,e,n,a){return Am(i,t)+Rm(i,e)+Cm(i,n)+Pm(i,a)}class Ld extends qn{constructor(t=new st,e=new st,n=new st,a=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new st){const n=e,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(ds(t,a.x,s.x,r.x,o.x),ds(t,a.y,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class km extends qn{constructor(t=new k,e=new k,n=new k,a=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=a}getPoint(t,e=new k){const n=e,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return n.set(ds(t,a.x,s.x,r.x,o.x),ds(t,a.y,s.y,r.y,o.y),ds(t,a.z,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Id extends qn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dm extends qn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ud extends qn{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){const n=e,a=this.v0,s=this.v1,r=this.v2;return n.set(hs(t,a.x,s.x,r.x),hs(t,a.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nd extends qn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,a=this.v0,s=this.v1,r=this.v2;return n.set(hs(t,a.x,s.x,r.x),hs(t,a.y,s.y,r.y),hs(t,a.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ic extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){const n=e,a=this.points,s=(a.length-1)*t,r=Math.floor(s),o=s-r,l=a[r===0?r:r-1],c=a[r],u=a[r>a.length-2?a.length-1:r+1],h=a[r>a.length-3?a.length-1:r+2];return n.set(Hu(o,l.x,c.x,u.x,h.x),Hu(o,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const a=this.points[e];t.points.push(a.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const a=t.points[e];this.points.push(new st().fromArray(a))}return this}}var Ur=Object.freeze({__proto__:null,ArcCurve:Sm,CatmullRomCurve3:Da,CubicBezierCurve:Ld,CubicBezierCurve3:km,EllipseCurve:Dc,LineCurve:Id,LineCurve3:Dm,QuadraticBezierCurve:Ud,QuadraticBezierCurve3:Nd,SplineCurve:Ic});class Lm extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ur[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),a=this.getCurveLengths();let s=0;for(;s<a.length;){if(a[s]>=n){const r=a[s]-n,o=this.curves[s],l=o.getLength(),c=l===0?0:1-r/l;return o.getPointAt(c,e)}s++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,a=this.curves.length;n<a;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let a=0,s=this.curves;a<s.length;a++){const r=s[a],o=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const a=t.curves[e];this.curves.push(a.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const a=this.curves[e];t.curves.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const a=t.curves[e];this.curves.push(new Ur[a.type]().fromJSON(a))}return this}}class Gu extends Lm{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Id(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,a){const s=new Ud(this.currentPoint.clone(),new st(t,e),new st(n,a));return this.curves.push(s),this.currentPoint.set(n,a),this}bezierCurveTo(t,e,n,a,s,r){const o=new Ld(this.currentPoint.clone(),new st(t,e),new st(n,a),new st(s,r));return this.curves.push(o),this.currentPoint.set(s,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Ic(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,a,s,r){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,a,s,r),this}absarc(t,e,n,a,s,r){return this.absellipse(t,e,n,n,a,s,r),this}ellipse(t,e,n,a,s,r,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,a,s,r,o,l),this}absellipse(t,e,n,a,s,r,o,l){const c=new Dc(t,e,n,a,s,r,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wn extends Gu{constructor(t){super(t),this.uuid=qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,a=this.holes.length;n<a;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const a=t.holes[e];this.holes.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const a=this.holes[e];t.holes.push(a.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const a=t.holes[e];this.holes.push(new Gu().fromJSON(a))}return this}}function Im(i,t,e=2){const n=t&&t.length,a=n?t[0]*e:i.length;let s=Fd(i,0,a,e,!0);const r=[];if(!s||s.next===s.prev)return r;let o,l,c;if(n&&(s=Bm(i,t,s,e)),i.length>80*e){o=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=e;d<a;d+=e){const f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>u&&(u=f),g>h&&(h=g)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return ws(s,r,e,o,l,c,0),r}function Fd(i,t,e,n,a){let s;if(a===$m(i,t,e,n)>0)for(let r=t;r<e;r+=n)s=Vu(r/n|0,i[r],i[r+1],s);else for(let r=e-n;r>=t;r-=n)s=Vu(r/n|0,i[r],i[r+1],s);return s&&La(s,s.next)&&(Ts(s),s=s.next),s}function Wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(La(e,e.next)||Ce(e.prev,e,e.next)===0)){if(Ts(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ws(i,t,e,n,a,s,r){if(!i)return;!r&&s&&Wm(i,n,a,s);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(s?Nm(i,n,a,s):Um(i)){t.push(l.i,i.i,c.i),Ts(i),i=c.next,o=c.next;continue}if(i=c,i===o){r?r===1?(i=Fm(Wi(i),t),ws(i,t,e,n,a,s,2)):r===2&&Om(i,t,e,n,a,s):ws(Wi(i),t,e,n,a,s,1);break}}}function Um(i){const t=i.prev,e=i,n=i.next;if(Ce(t,e,n)>=0)return!1;const a=t.x,s=e.x,r=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(a,s,r),h=Math.min(o,l,c),d=Math.max(a,s,r),f=Math.max(o,l,c);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&as(a,o,s,l,r,c,g.x,g.y)&&Ce(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Nm(i,t,e,n){const a=i.prev,s=i,r=i.next;if(Ce(a,s,r)>=0)return!1;const o=a.x,l=s.x,c=r.x,u=a.y,h=s.y,d=r.y,f=Math.min(o,l,c),g=Math.min(u,h,d),_=Math.max(o,l,c),p=Math.max(u,h,d),m=Kl(f,g,t,e,n),y=Kl(_,p,t,e,n);let x=i.prevZ,v=i.nextZ;for(;x&&x.z>=m&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==a&&x!==r&&as(o,u,l,h,c,d,x.x,x.y)&&Ce(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==a&&v!==r&&as(o,u,l,h,c,d,v.x,v.y)&&Ce(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=m;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=p&&x!==a&&x!==r&&as(o,u,l,h,c,d,x.x,x.y)&&Ce(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==a&&v!==r&&as(o,u,l,h,c,d,v.x,v.y)&&Ce(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Fm(i,t){let e=i;do{const n=e.prev,a=e.next.next;!La(n,a)&&Bd(n,e,e.next,a)&&Es(n,a)&&Es(a,n)&&(t.push(n.i,e.i,a.i),Ts(e),Ts(e.next),e=i=a),e=e.next}while(e!==i);return Wi(e)}function Om(i,t,e,n,a,s){let r=i;do{let o=r.next.next;for(;o!==r.prev;){if(r.i!==o.i&&qm(r,o)){let l=zd(r,o);r=Wi(r,r.next),l=Wi(l,l.next),ws(r,t,e,n,a,s,0),ws(l,t,e,n,a,s,0);return}o=o.next}r=r.next}while(r!==i)}function Bm(i,t,e,n){const a=[];for(let s=0,r=t.length;s<r;s++){const o=t[s]*n,l=s<r-1?t[s+1]*n:i.length,c=Fd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),a.push(jm(c))}a.sort(zm);for(let s=0;s<a.length;s++)e=Hm(a[s],e);return e}function zm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),a=(t.next.y-t.y)/(t.next.x-t.x);e=n-a}return e}function Hm(i,t){const e=Gm(i,t);if(!e)return t;const n=zd(e,i);return Wi(n,n.next),Wi(e,e.next)}function Gm(i,t){let e=t;const n=i.x,a=i.y;let s=-1/0,r;if(La(i,e))return e;do{if(La(i,e.next))return e.next;if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>s&&(s=h,r=e.x<e.next.x?e:e.next,h===n))return r}e=e.next}while(e!==t);if(!r)return null;const o=r,l=r.x,c=r.y;let u=1/0;e=r;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Od(a<c?n:s,a,l,c,a<c?s:n,a,e.x,e.y)){const h=Math.abs(a-e.y)/(n-e.x);Es(e,i)&&(h<u||h===u&&(e.x>r.x||e.x===r.x&&Vm(r,e)))&&(r=e,u=h)}e=e.next}while(e!==o);return r}function Vm(i,t){return Ce(i.prev,i,t.prev)<0&&Ce(t.next,i,i.next)<0}function Wm(i,t,e,n){let a=i;do a.z===0&&(a.z=Kl(a.x,a.y,t,e,n)),a.prevZ=a.prev,a.nextZ=a.next,a=a.next;while(a!==i);a.prevZ.nextZ=null,a.prevZ=null,Xm(a)}function Xm(i){let t,e=1;do{let n=i,a;i=null;let s=null;for(t=0;n;){t++;let r=n,o=0;for(let c=0;c<e&&(o++,r=r.nextZ,!!r);c++);let l=e;for(;o>0||l>0&&r;)o!==0&&(l===0||!r||n.z<=r.z)?(a=n,n=n.nextZ,o--):(a=r,r=r.nextZ,l--),s?s.nextZ=a:i=a,a.prevZ=s,s=a;n=r}s.nextZ=null,e*=2}while(t>1);return i}function Kl(i,t,e,n,a){return i=(i-e)*a|0,t=(t-n)*a|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function jm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Od(i,t,e,n,a,s,r,o){return(a-r)*(t-o)>=(i-r)*(s-o)&&(i-r)*(n-o)>=(e-r)*(t-o)&&(e-r)*(s-o)>=(a-r)*(n-o)}function as(i,t,e,n,a,s,r,o){return!(i===r&&t===o)&&Od(i,t,e,n,a,s,r,o)}function qm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Ym(i,t)&&(Es(i,t)&&Es(t,i)&&Km(i,t)&&(Ce(i.prev,i,t.prev)||Ce(i,t.prev,t))||La(i,t)&&Ce(i.prev,i,i.next)>0&&Ce(t.prev,t,t.next)>0)}function Ce(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function La(i,t){return i.x===t.x&&i.y===t.y}function Bd(i,t,e,n){const a=or(Ce(i,t,e)),s=or(Ce(i,t,n)),r=or(Ce(e,n,i)),o=or(Ce(e,n,t));return!!(a!==s&&r!==o||a===0&&rr(i,e,t)||s===0&&rr(i,n,t)||r===0&&rr(e,i,n)||o===0&&rr(e,t,n))}function rr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function or(i){return i>0?1:i<0?-1:0}function Ym(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Bd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Es(i,t){return Ce(i.prev,i,i.next)<0?Ce(i,t,i.next)>=0&&Ce(i,i.prev,t)>=0:Ce(i,t,i.prev)<0||Ce(i,i.next,t)<0}function Km(i,t){let e=i,n=!1;const a=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&a<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zd(i,t){const e=$l(i.i,i.x,i.y),n=$l(t.i,t.x,t.y),a=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=a,a.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Vu(i,t,e,n){const a=$l(i,t,e);return n?(a.next=n.next,a.prev=n,n.next.prev=a,n.next=a):(a.prev=a,a.next=a),a}function Ts(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function $l(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $m(i,t,e,n){let a=0;for(let s=t,r=e-n;s<e;s+=n)a+=(i[r]-i[s])*(i[s+1]+i[r+1]),r=s;return a}class Jm{static triangulate(t,e,n=2){return Im(t,e,n)}}class ii{static area(t){const e=t.length;let n=0;for(let a=e-1,s=0;s<e;a=s++)n+=t[a].x*t[s].y-t[s].x*t[a].y;return n*.5}static isClockWise(t){return ii.area(t)<0}static triangulateShape(t,e){const n=[],a=[],s=[];Wu(t),Xu(n,t);let r=t.length;e.forEach(Wu);for(let l=0;l<e.length;l++)a.push(r),r+=e[l].length,Xu(n,e[l]);const o=Jm.triangulate(n,a);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Wu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Xu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Yi extends we{constructor(t=new wn([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,a=[],s=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];r(c)}this.setAttribute("position",new Wt(a,3)),this.setAttribute("uv",new Wt(s,2)),this.computeVertexNormals();function r(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Zm;let x,v=!1,T,b,E,C;m&&(x=m.getSpacedPoints(u),v=!0,d=!1,T=m.computeFrenetFrames(u,!1),b=new k,E=new k,C=new k),d||(p=0,f=0,g=0,_=0);const S=o.extractPoints(c);let w=S.shape;const D=S.holes;if(!ii.isClockWise(w)){w=w.reverse();for(let at=0,et=D.length;at<et;at++){const Q=D[at];ii.isClockWise(Q)&&(D[at]=Q.reverse())}}function B(at){const Q=10000000000000001e-36;let nt=at[0];for(let xt=1;xt<=at.length;xt++){const ct=xt%at.length,gt=at[ct],Ht=gt.x-nt.x,Gt=gt.y-nt.y,P=Ht*Ht+Gt*Gt,M=Math.max(Math.abs(gt.x),Math.abs(gt.y),Math.abs(nt.x),Math.abs(nt.y)),O=Q*M*M;if(P<=O){at.splice(ct,1),xt--;continue}nt=gt}}B(w),D.forEach(B);const Z=D.length,W=w;for(let at=0;at<Z;at++){const et=D[at];w=w.concat(et)}function X(at,et,Q){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(et,Q)}const J=w.length;function j(at,et,Q){let nt,xt,ct;const gt=at.x-et.x,Ht=at.y-et.y,Gt=Q.x-at.x,P=Q.y-at.y,M=gt*gt+Ht*Ht,O=gt*P-Ht*Gt;if(Math.abs(O)>Number.EPSILON){const Y=Math.sqrt(M),rt=Math.sqrt(Gt*Gt+P*P),$=et.x-Ht/Y,Pt=et.y+gt/Y,ft=Q.x-P/rt,Lt=Q.y+Gt/rt,kt=((ft-$)*P-(Lt-Pt)*Gt)/(gt*P-Ht*Gt);nt=$+gt*kt-at.x,xt=Pt+Ht*kt-at.y;const ht=nt*nt+xt*xt;if(ht<=2)return new st(nt,xt);ct=Math.sqrt(ht/2)}else{let Y=!1;gt>Number.EPSILON?Gt>Number.EPSILON&&(Y=!0):gt<-Number.EPSILON?Gt<-Number.EPSILON&&(Y=!0):Math.sign(Ht)===Math.sign(P)&&(Y=!0),Y?(nt=-Ht,xt=gt,ct=Math.sqrt(M)):(nt=gt,xt=Ht,ct=Math.sqrt(M/2))}return new st(nt/ct,xt/ct)}const vt=[];for(let at=0,et=W.length,Q=et-1,nt=at+1;at<et;at++,Q++,nt++)Q===et&&(Q=0),nt===et&&(nt=0),vt[at]=j(W[at],W[Q],W[nt]);const wt=[];let Ct,Yt=vt.concat();for(let at=0,et=Z;at<et;at++){const Q=D[at];Ct=[];for(let nt=0,xt=Q.length,ct=xt-1,gt=nt+1;nt<xt;nt++,ct++,gt++)ct===xt&&(ct=0),gt===xt&&(gt=0),Ct[nt]=j(Q[nt],Q[ct],Q[gt]);wt.push(Ct),Yt=Yt.concat(Ct)}let ee;if(p===0)ee=ii.triangulateShape(W,D);else{const at=[],et=[];for(let Q=0;Q<p;Q++){const nt=Q/p,xt=f*Math.cos(nt*Math.PI/2),ct=g*Math.sin(nt*Math.PI/2)+_;for(let gt=0,Ht=W.length;gt<Ht;gt++){const Gt=X(W[gt],vt[gt],ct);Ft(Gt.x,Gt.y,-xt),nt===0&&at.push(Gt)}for(let gt=0,Ht=Z;gt<Ht;gt++){const Gt=D[gt];Ct=wt[gt];const P=[];for(let M=0,O=Gt.length;M<O;M++){const Y=X(Gt[M],Ct[M],ct);Ft(Y.x,Y.y,-xt),nt===0&&P.push(Y)}nt===0&&et.push(P)}}ee=ii.triangulateShape(at,et)}const oe=ee.length,se=g+_;for(let at=0;at<J;at++){const et=d?X(w[at],Yt[at],se):w[at];v?(E.copy(T.normals[0]).multiplyScalar(et.x),b.copy(T.binormals[0]).multiplyScalar(et.y),C.copy(x[0]).add(E).add(b),Ft(C.x,C.y,C.z)):Ft(et.x,et.y,0)}for(let at=1;at<=u;at++)for(let et=0;et<J;et++){const Q=d?X(w[et],Yt[et],se):w[et];v?(E.copy(T.normals[at]).multiplyScalar(Q.x),b.copy(T.binormals[at]).multiplyScalar(Q.y),C.copy(x[at]).add(E).add(b),Ft(C.x,C.y,C.z)):Ft(Q.x,Q.y,h/u*at)}for(let at=p-1;at>=0;at--){const et=at/p,Q=f*Math.cos(et*Math.PI/2),nt=g*Math.sin(et*Math.PI/2)+_;for(let xt=0,ct=W.length;xt<ct;xt++){const gt=X(W[xt],vt[xt],nt);Ft(gt.x,gt.y,h+Q)}for(let xt=0,ct=D.length;xt<ct;xt++){const gt=D[xt];Ct=wt[xt];for(let Ht=0,Gt=gt.length;Ht<Gt;Ht++){const P=X(gt[Ht],Ct[Ht],nt);v?Ft(P.x,P.y+x[u-1].y,x[u-1].x+Q):Ft(P.x,P.y,h+Q)}}}tt(),lt();function tt(){const at=a.length/3;if(d){let et=0,Q=J*et;for(let nt=0;nt<oe;nt++){const xt=ee[nt];It(xt[2]+Q,xt[1]+Q,xt[0]+Q)}et=u+p*2,Q=J*et;for(let nt=0;nt<oe;nt++){const xt=ee[nt];It(xt[0]+Q,xt[1]+Q,xt[2]+Q)}}else{for(let et=0;et<oe;et++){const Q=ee[et];It(Q[2],Q[1],Q[0])}for(let et=0;et<oe;et++){const Q=ee[et];It(Q[0]+J*u,Q[1]+J*u,Q[2]+J*u)}}n.addGroup(at,a.length/3-at,0)}function lt(){const at=a.length/3;let et=0;At(W,et),et+=W.length;for(let Q=0,nt=D.length;Q<nt;Q++){const xt=D[Q];At(xt,et),et+=xt.length}n.addGroup(at,a.length/3-at,1)}function At(at,et){let Q=at.length;for(;--Q>=0;){const nt=Q;let xt=Q-1;xt<0&&(xt=at.length-1);for(let ct=0,gt=u+p*2;ct<gt;ct++){const Ht=J*ct,Gt=J*(ct+1),P=et+nt+Ht,M=et+xt+Ht,O=et+xt+Gt,Y=et+nt+Gt;Kt(P,M,O,Y)}}}function Ft(at,et,Q){l.push(at),l.push(et),l.push(Q)}function It(at,et,Q){ue(at),ue(et),ue(Q);const nt=a.length/3,xt=y.generateTopUV(n,a,nt-3,nt-2,nt-1);L(xt[0]),L(xt[1]),L(xt[2])}function Kt(at,et,Q,nt){ue(at),ue(et),ue(nt),ue(et),ue(Q),ue(nt);const xt=a.length/3,ct=y.generateSideWallUV(n,a,xt-6,xt-3,xt-2,xt-1);L(ct[0]),L(ct[1]),L(ct[3]),L(ct[1]),L(ct[2]),L(ct[3])}function ue(at){a.push(l[at*3+0]),a.push(l[at*3+1]),a.push(l[at*3+2])}function L(at){s.push(at.x),s.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qm(e,n,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}const a=t.options.extrudePath;return a!==void 0&&(t.options.extrudePath=new Ur[a.type]().fromJSON(a)),new Yi(n,t.options)}}const Zm={generateTopUV:function(i,t,e,n,a){const s=t[e*3],r=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[a*3],u=t[a*3+1];return[new st(s,r),new st(o,l),new st(c,u)]},generateSideWallUV:function(i,t,e,n,a,s){const r=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],h=t[n*3+2],d=t[a*3],f=t[a*3+1],g=t[a*3+2],_=t[s*3],p=t[s*3+1],m=t[s*3+2];return Math.abs(o-u)<Math.abs(r-c)?[new st(r,1-l),new st(c,1-h),new st(d,1-g),new st(_,1-m)]:[new st(o,1-l),new st(u,1-h),new st(f,1-g),new st(p,1-m)]}};function Qm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,a=i.length;n<a;n++){const s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Jr extends kc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,a=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,s,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Jr(t.radius,t.detail)}}class Uc extends we{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,n=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:a},e=Math.floor(e),a=Jt(a,0,Math.PI*2);const s=[],r=[],o=[],l=[],c=[],u=1/e,h=new k,d=new st,f=new k,g=new k,_=new k;let p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){const x=n+y*u*a,v=Math.sin(x),T=Math.cos(x);for(let b=0;b<=t.length-1;b++){h.x=t[b].x*v,h.y=t[b].y,h.z=t[b].x*T,r.push(h.x,h.y,h.z),d.x=y/e,d.y=b/(t.length-1),o.push(d.x,d.y);const E=l[3*b+0]*v,C=l[3*b+1],S=l[3*b+0]*T;c.push(E,C,S)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){const v=x+y*t.length,T=v,b=v+t.length,E=v+t.length+1,C=v+1;s.push(T,b,C),s.push(E,C,b)}this.setIndex(s),this.setAttribute("position",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2)),this.setAttribute("normal",new Wt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.points,t.segments,t.phiStart,t.phiLength)}}class _n extends we{constructor(t=1,e=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:a};const s=t/2,r=e/2,o=Math.floor(n),l=Math.floor(a),c=o+1,u=l+1,h=t/o,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<u;m++){const y=m*d-r;for(let x=0;x<c;x++){const v=x*h-s;g.push(v,-y,0),_.push(0,0,1),p.push(x/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){const x=y+c*m,v=y+c*(m+1),T=y+1+c*(m+1),b=y+1+c*m;f.push(x,v,b),f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.width,t.height,t.widthSegments,t.heightSegments)}}class Nc extends we{constructor(t=new wn([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],a=[],s=[],r=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2));function c(u){const h=a.length/3,d=u.extractPoints(e);let f=d.shape;const g=d.holes;ii.isClockWise(f)===!1&&(f=f.reverse());for(let p=0,m=g.length;p<m;p++){const y=g[p];ii.isClockWise(y)===!0&&(g[p]=y.reverse())}const _=ii.triangulateShape(f,g);for(let p=0,m=g.length;p<m;p++){const y=g[p];f=f.concat(y)}for(let p=0,m=f.length;p<m;p++){const y=f[p];a.push(y.x,y.y,0),s.push(0,0,1),r.push(y.x,y.y)}for(let p=0,m=_.length;p<m;p++){const y=_[p],x=y[0]+h,v=y[1]+h,T=y[2]+h;n.push(x,v,T),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return tg(e,t)}static fromJSON(t,e){const n=[];for(let a=0,s=t.shapes.length;a<s;a++){const r=e[t.shapes[a]];n.push(r)}return new Nc(n,t.curveSegments)}}function tg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const a=i[e];t.shapes.push(a.uuid)}else t.shapes.push(i.uuid);return t}class Zr extends we{constructor(t=1,e=32,n=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+o,Math.PI);let c=0;const u=[],h=new k,d=new k,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const y=[],x=m/n;let v=0;m===0&&r===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const b=T/e;h.x=-t*Math.cos(a+b*s)*Math.sin(r+x*o),h.y=t*Math.cos(r+x*o),h.z=t*Math.sin(a+b*s)*Math.sin(r+x*o),g.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),p.push(b+v,1-x),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const x=u[m][y+1],v=u[m][y],T=u[m+1][y],b=u[m+1][y+1];(m!==0||r>0)&&f.push(x,v,b),(m!==n-1||l<Math.PI)&&f.push(v,T,b)}this.setIndex(f),this.setAttribute("position",new Wt(g,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ei extends we{constructor(t=1,e=.4,n=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:a,arc:s},n=Math.floor(n),a=Math.floor(a);const r=[],o=[],l=[],c=[],u=new k,h=new k,d=new k;for(let f=0;f<=n;f++)for(let g=0;g<=a;g++){const _=g/a*s,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(_),h.y=(t+e*Math.cos(p))*Math.sin(_),h.z=e*Math.sin(p),o.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/a),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=a;g++){const _=(a+1)*f+g-1,p=(a+1)*(f-1)+g-1,m=(a+1)*(f-1)+g,y=(a+1)*f+g;r.push(_,p,y),r.push(p,m,y)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("normal",new Wt(l,3)),this.setAttribute("uv",new Wt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Qr extends we{constructor(t=new Nd(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:a,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new k,l=new k,c=new st;let u=new k;const h=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Wt(h,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(f,2));function _(){for(let x=0;x<e;x++)p(x);p(s===!1?e:0),y(),m()}function p(x){u=t.getPointAt(x/e,u);const v=r.normals[x],T=r.binormals[x];for(let b=0;b<=a;b++){const E=b/a*Math.PI*2,C=Math.sin(E),S=-Math.cos(E);l.x=S*v.x+C*T.x,l.y=S*v.y+C*T.y,l.z=S*v.z+C*T.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=u.x+n*l.x,o.y=u.y+n*l.y,o.z=u.z+n*l.z,h.push(o.x,o.y,o.z)}}function m(){for(let x=1;x<=e;x++)for(let v=1;v<=a;v++){const T=(a+1)*(x-1)+(v-1),b=(a+1)*x+(v-1),E=(a+1)*x+v,C=(a+1)*(x-1)+v;g.push(T,b,C),g.push(b,E,C)}}function y(){for(let x=0;x<=e;x++)for(let v=0;v<=a;v++)c.x=x/e,c.y=v/a,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Qr(new Ur[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class eg extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ss extends Ai{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Tt(16777215),this.specular=new Tt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Wr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fe extends Ai{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qr,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Wr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fc extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Hd extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Fo={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class ng{constructor(t,e,n){const a=this;let s=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){o++,s===!1&&a.onStart!==void 0&&a.onStart(u,r,o),s=!0},this.itemEnd=function(u){r++,a.onProgress!==void 0&&a.onProgress(u,r,o),r===o&&(s=!1,a.onLoad!==void 0&&a.onLoad())},this.itemError=function(u){a.onError!==void 0&&a.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const ig=new ng;class Oc{constructor(t){this.manager=t!==void 0?t:ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(a,s){n.load(t,a,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}Oc.DEFAULT_MATERIAL_NAME="__DEFAULT";const ua=new WeakMap;class ag extends Oc{constructor(t){super(t)}load(t,e,n,a){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const s=this,r=Fo.get(`image:${t}`);if(r!==void 0){if(r.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(r),s.manager.itemEnd(t)},0);else{let h=ua.get(r);h===void 0&&(h=[],ua.set(r,h)),h.push({onLoad:e,onError:a})}return r}const o=bs("img");function l(){u(),e&&e(this);const h=ua.get(this)||[];for(let d=0;d<h.length;d++){const f=h[d];f.onLoad&&f.onLoad(this)}ua.delete(this),s.manager.itemEnd(t)}function c(h){u(),a&&a(h),Fo.remove(`image:${t}`);const d=ua.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(h)}ua.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Fo.add(`image:${t}`,o),s.manager.itemStart(t),o.src=t,o}}class Gd extends Oc{constructor(t){super(t)}load(t,e,n,a){const s=new Ve,r=new ag(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){s.image=o,s.needsUpdate=!0,e!==void 0&&e(s)},n,a),s}}class Bc extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Vd extends Bc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oo=new me,ju=new k,qu=new k;class Wd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Pc,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),Oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oo,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Yu=new me,Ja=new k,Bo=new k;class sg extends Wd{constructor(){super(new Je(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,a=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ja.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ja),Bo.copy(n.position),Bo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bo),n.updateMatrixWorld(),a.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,n.coordinateSystem,n.reversedDepth)}}class ks extends Bc{constructor(t,e,n=0,a=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=a,this.shadow=new sg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Xd extends Td{constructor(t=-1,e=1,n=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=n-t,r=n+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class rg extends Wd{constructor(){super(new Xd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Jl extends Bc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new rg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class og extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const Ku=new me;class jd{constructor(t,e,n=0,a=1/0){this.ray=new Yr(t,e),this.near=n,this.far=a,this.camera=null,this.layers=new Tc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ku.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ku),this}intersectObject(t,e=!0,n=[]){return Zl(t,this,n,e),n.sort($u),n}intersectObjects(t,e=!0,n=[]){for(let a=0,s=t.length;a<s;a++)Zl(t[a],this,n,e);return n.sort($u),n}}function $u(i,t){return i.distance-t.distance}function Zl(i,t,e,n){let a=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(a=!1),a===!0&&n===!0){const s=i.children;for(let r=0,o=s.length;r<o;r++)Zl(s[r],t,e,!0)}}class Ju{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Jt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Jt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class lg extends Mm{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),a=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new we;s.setIndex(new Ne(n,1)),s.setAttribute("position",new Wt(a,3)),super(s,new Cd({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}}class qd extends ji{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Zu(i,t,e,n){const a=cg(n);switch(e){case gd:return i*t;case jr:return i*t/a.components*a.byteLength;case yc:return i*t/a.components*a.byteLength;case vd:return i*t*2/a.components*a.byteLength;case bc:return i*t*2/a.components*a.byteLength;case _d:return i*t*3/a.components*a.byteLength;case nn:return i*t*4/a.components*a.byteLength;case Mc:return i*t*4/a.components*a.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ml:case wl:return Math.max(i,16)*Math.max(t,8)/4;case bl:case Sl:return Math.max(i,8)*Math.max(t,8)/2;case El:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ql:case Yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cg(i){switch(i){case Xn:case dd:return{byteLength:1,components:1};case gs:case fd:case Ba:return{byteLength:2,components:1};case vc:case xc:return{byteLength:2,components:4};case Gi:case _c:case Gn:return{byteLength:4,components:1};case pd:case md:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gc);function Yd(){let i=null,t=!1,e=null,n=null;function a(s,r){e(s,r),n=i.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(a),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function ug(i){const t=new WeakMap;function e(o,l){const c=o.array,u=o.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<h.length;f++){const g=h[d],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dg=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_g=`#ifdef USE_AOMAP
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
#endif`,vg=`#ifdef USE_AOMAP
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
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wg=`#ifdef USE_IRIDESCENCE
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
#endif`,Eg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ig=`#define PI 3.141592653589793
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
} // validated`,Ug=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$g=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zg=`#ifdef USE_GRADIENTMAP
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
}`,Qg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n_=`uniform bool receiveShadow;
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
#endif`,i_=`#ifdef USE_ENVMAP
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
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l_=`PhysicalMaterial material;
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
#endif`,c_=`struct PhysicalMaterial {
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
}`,u_=`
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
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
#endif`,d_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,__=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y_=`#if defined( USE_POINTS_UV )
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
#endif`,b_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`#ifdef USE_MORPHTARGETS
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
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,L_=`#ifdef USE_NORMALMAP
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
#endif`,I_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,z_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K_=`float getShadowMask() {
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
}`,$_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,Z_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,av=`#ifdef USE_TRANSMISSION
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
#endif`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hv=`uniform sampler2D t2D;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,xv=`#define DISTANCE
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
}`,yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#define LAMBERT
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define MATCAP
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
}`,Cv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,kv=`#define NORMAL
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
}`,Dv=`#define PHONG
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
}`,Lv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Uv=`#define STANDARD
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
}`,Nv=`#define TOON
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
}`,Fv=`#define TOON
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
}`,Ov=`uniform float size;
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
}`,Bv=`uniform vec3 diffuse;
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
}`,zv=`#include <common>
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
}`,Hv=`uniform vec3 color;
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
}`,Gv=`uniform float rotation;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:hg,alphahash_pars_fragment:dg,alphamap_fragment:fg,alphamap_pars_fragment:pg,alphatest_fragment:mg,alphatest_pars_fragment:gg,aomap_fragment:_g,aomap_pars_fragment:vg,batching_pars_vertex:xg,batching_vertex:yg,begin_vertex:bg,beginnormal_vertex:Mg,bsdfs:Sg,iridescence_fragment:wg,bumpmap_pars_fragment:Eg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:Ag,clipping_planes_pars_vertex:Rg,clipping_planes_vertex:Cg,color_fragment:Pg,color_pars_fragment:kg,color_pars_vertex:Dg,color_vertex:Lg,common:Ig,cube_uv_reflection_fragment:Ug,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Fg,displacementmap_vertex:Og,emissivemap_fragment:Bg,emissivemap_pars_fragment:zg,colorspace_fragment:Hg,colorspace_pars_fragment:Gg,envmap_fragment:Vg,envmap_common_pars_fragment:Wg,envmap_pars_fragment:Xg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:i_,envmap_vertex:qg,fog_vertex:Yg,fog_pars_vertex:Kg,fog_fragment:$g,fog_pars_fragment:Jg,gradientmap_pars_fragment:Zg,lightmap_pars_fragment:Qg,lights_lambert_fragment:t_,lights_lambert_pars_fragment:e_,lights_pars_begin:n_,lights_toon_fragment:a_,lights_toon_pars_fragment:s_,lights_phong_fragment:r_,lights_phong_pars_fragment:o_,lights_physical_fragment:l_,lights_physical_pars_fragment:c_,lights_fragment_begin:u_,lights_fragment_maps:h_,lights_fragment_end:d_,logdepthbuf_fragment:f_,logdepthbuf_pars_fragment:p_,logdepthbuf_pars_vertex:m_,logdepthbuf_vertex:g_,map_fragment:__,map_pars_fragment:v_,map_particle_fragment:x_,map_particle_pars_fragment:y_,metalnessmap_fragment:b_,metalnessmap_pars_fragment:M_,morphinstance_vertex:S_,morphcolor_vertex:w_,morphnormal_vertex:E_,morphtarget_pars_vertex:T_,morphtarget_vertex:A_,normal_fragment_begin:R_,normal_fragment_maps:C_,normal_pars_fragment:P_,normal_pars_vertex:k_,normal_vertex:D_,normalmap_pars_fragment:L_,clearcoat_normal_fragment_begin:I_,clearcoat_normal_fragment_maps:U_,clearcoat_pars_fragment:N_,iridescence_pars_fragment:F_,opaque_fragment:O_,packing:B_,premultiplied_alpha_fragment:z_,project_vertex:H_,dithering_fragment:G_,dithering_pars_fragment:V_,roughnessmap_fragment:W_,roughnessmap_pars_fragment:X_,shadowmap_pars_fragment:j_,shadowmap_pars_vertex:q_,shadowmap_vertex:Y_,shadowmask_pars_fragment:K_,skinbase_vertex:$_,skinning_pars_vertex:J_,skinning_vertex:Z_,skinnormal_vertex:Q_,specularmap_fragment:tv,specularmap_pars_fragment:ev,tonemapping_fragment:nv,tonemapping_pars_fragment:iv,transmission_fragment:av,transmission_pars_fragment:sv,uv_pars_fragment:rv,uv_pars_vertex:ov,uv_vertex:lv,worldpos_vertex:cv,background_vert:uv,background_frag:hv,backgroundCube_vert:dv,backgroundCube_frag:fv,cube_vert:pv,cube_frag:mv,depth_vert:gv,depth_frag:_v,distanceRGBA_vert:vv,distanceRGBA_frag:xv,equirect_vert:yv,equirect_frag:bv,linedashed_vert:Mv,linedashed_frag:Sv,meshbasic_vert:wv,meshbasic_frag:Ev,meshlambert_vert:Tv,meshlambert_frag:Av,meshmatcap_vert:Rv,meshmatcap_frag:Cv,meshnormal_vert:Pv,meshnormal_frag:kv,meshphong_vert:Dv,meshphong_frag:Lv,meshphysical_vert:Iv,meshphysical_frag:Uv,meshtoon_vert:Nv,meshtoon_frag:Fv,points_vert:Ov,points_frag:Bv,shadow_vert:zv,shadow_frag:Hv,sprite_vert:Gv,sprite_frag:Vv},Mt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},On={basic:{uniforms:$e([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:$e([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:$e([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:$e([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:$e([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:$e([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:$e([Mt.points,Mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:$e([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:$e([Mt.common,Mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:$e([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:$e([Mt.sprite,Mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:$e([Mt.common,Mt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:$e([Mt.lights,Mt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};On.physical={uniforms:$e([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const lr={r:0,b:0,g:0},Ui=new mn,Wv=new me;function Xv(i,t,e,n,a,s,r){const o=new Tt(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function g(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function _(x){let v=!1;const T=g(x);T===null?m(o,l):T&&T.isColor&&(m(T,1),v=!0);const b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,v){const T=g(v);T&&(T.isCubeTexture||T.mapping===Xr)?(u===void 0&&(u=new re(new Ri(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Pa(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(u)),Ui.copy(v.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(Ui)),u.material.toneMapped=ce.getTransfer(T.colorSpace)!==ye,(h!==T||d!==T.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new re(new _n(2,2),new ri({name:"BackgroundMaterial",uniforms:Pa(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=ce.getTransfer(T.colorSpace)!==ye,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function m(x,v){x.getRGB(lr,Ed(i)),n.buffers.color.setClear(lr.r,lr.g,lr.b,v,r)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,v=1){o.set(x),l=v,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,m(o,l)},render:_,addToRenderList:p,dispose:y}}function jv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=d(null);let s=a,r=!1;function o(w,D,U,B,Z){let W=!1;const X=h(B,U,D);s!==X&&(s=X,c(s.object)),W=f(w,B,U,Z),W&&g(w,B,U,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,v(w,D,U,B),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function u(w){return i.deleteVertexArray(w)}function h(w,D,U){const B=U.wireframe===!0;let Z=n[w.id];Z===void 0&&(Z={},n[w.id]=Z);let W=Z[D.id];W===void 0&&(W={},Z[D.id]=W);let X=W[B];return X===void 0&&(X=d(l()),W[B]=X),X}function d(w){const D=[],U=[],B=[];for(let Z=0;Z<e;Z++)D[Z]=0,U[Z]=0,B[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:B,object:w,attributes:{},index:null}}function f(w,D,U,B){const Z=s.attributes,W=D.attributes;let X=0;const J=U.getAttributes();for(const j in J)if(J[j].location>=0){const wt=Z[j];let Ct=W[j];if(Ct===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(Ct=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(Ct=w.instanceColor)),wt===void 0||wt.attribute!==Ct||Ct&&wt.data!==Ct.data)return!0;X++}return s.attributesNum!==X||s.index!==B}function g(w,D,U,B){const Z={},W=D.attributes;let X=0;const J=U.getAttributes();for(const j in J)if(J[j].location>=0){let wt=W[j];wt===void 0&&(j==="instanceMatrix"&&w.instanceMatrix&&(wt=w.instanceMatrix),j==="instanceColor"&&w.instanceColor&&(wt=w.instanceColor));const Ct={};Ct.attribute=wt,wt&&wt.data&&(Ct.data=wt.data),Z[j]=Ct,X++}s.attributes=Z,s.attributesNum=X,s.index=B}function _(){const w=s.newAttributes;for(let D=0,U=w.length;D<U;D++)w[D]=0}function p(w){m(w,0)}function m(w,D){const U=s.newAttributes,B=s.enabledAttributes,Z=s.attributeDivisors;U[w]=1,B[w]===0&&(i.enableVertexAttribArray(w),B[w]=1),Z[w]!==D&&(i.vertexAttribDivisor(w,D),Z[w]=D)}function y(){const w=s.newAttributes,D=s.enabledAttributes;for(let U=0,B=D.length;U<B;U++)D[U]!==w[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function x(w,D,U,B,Z,W,X){X===!0?i.vertexAttribIPointer(w,D,U,Z,W):i.vertexAttribPointer(w,D,U,B,Z,W)}function v(w,D,U,B){_();const Z=B.attributes,W=U.getAttributes(),X=D.defaultAttributeValues;for(const J in W){const j=W[J];if(j.location>=0){let vt=Z[J];if(vt===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(vt=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(vt=w.instanceColor)),vt!==void 0){const wt=vt.normalized,Ct=vt.itemSize,Yt=t.get(vt);if(Yt===void 0)continue;const ee=Yt.buffer,oe=Yt.type,se=Yt.bytesPerElement,tt=oe===i.INT||oe===i.UNSIGNED_INT||vt.gpuType===_c;if(vt.isInterleavedBufferAttribute){const lt=vt.data,At=lt.stride,Ft=vt.offset;if(lt.isInstancedInterleavedBuffer){for(let It=0;It<j.locationSize;It++)m(j.location+It,lt.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let It=0;It<j.locationSize;It++)p(j.location+It);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let It=0;It<j.locationSize;It++)x(j.location+It,Ct/j.locationSize,oe,wt,At*se,(Ft+Ct/j.locationSize*It)*se,tt)}else{if(vt.isInstancedBufferAttribute){for(let lt=0;lt<j.locationSize;lt++)m(j.location+lt,vt.meshPerAttribute);w.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let lt=0;lt<j.locationSize;lt++)p(j.location+lt);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let lt=0;lt<j.locationSize;lt++)x(j.location+lt,Ct/j.locationSize,oe,wt,Ct*se,Ct/j.locationSize*lt*se,tt)}}else if(X!==void 0){const wt=X[J];if(wt!==void 0)switch(wt.length){case 2:i.vertexAttrib2fv(j.location,wt);break;case 3:i.vertexAttrib3fv(j.location,wt);break;case 4:i.vertexAttrib4fv(j.location,wt);break;default:i.vertexAttrib1fv(j.location,wt)}}}}y()}function T(){C();for(const w in n){const D=n[w];for(const U in D){const B=D[U];for(const Z in B)u(B[Z].object),delete B[Z];delete D[U]}delete n[w]}}function b(w){if(n[w.id]===void 0)return;const D=n[w.id];for(const U in D){const B=D[U];for(const Z in B)u(B[Z].object),delete B[Z];delete D[U]}delete n[w.id]}function E(w){for(const D in n){const U=n[D];if(U[w.id]===void 0)continue;const B=U[w.id];for(const Z in B)u(B[Z].object),delete B[Z];delete U[w.id]}}function C(){S(),r=!0,s!==a&&(s=a,c(s.object))}function S(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function qv(i,t,e){let n;function a(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function o(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let g=0;g<h;g++)f+=u[g];e.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],u[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*d[_];e.update(g,n,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Yv(i,t,e,n){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");a=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(E){return!(E!==nn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){const C=E===Ba&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Xn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Gn&&!C)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:b}}function Kv(i){const t=this;let e=null,n=0,a=!1,s=!1;const r=new Fn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||a;return a=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!a||g===null||g.length===0||s&&!p)s?u(null):c();else{const y=s?0:n,x=y*4;let v=m.clippingState||null;l.value=v,v=u(g,d,x,f);for(let T=0;T!==x;++T)v[T]=e[T];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,g){const _=h!==null?h.length:0;let p=null;if(_!==0){if(p=l.value,g!==!0||p===null){const m=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,v=f;x!==_;++x,v+=4)r.copy(h[x]).applyMatrix4(y,o),r.normal.toArray(p,v),p[v+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function $v(i){let t=new WeakMap;function e(r,o){return o===vl?r.mapping=Aa:o===xl&&(r.mapping=Ra),r}function n(r){if(r&&r.isTexture){const o=r.mapping;if(o===vl||o===xl)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new mm(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",a),e(c.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const va=4,Qu=[.125,.215,.35,.446,.526,.582],zi=20,zo=new Xd,th=new Tt;let Ho=null,Go=0,Vo=0,Wo=!1;const Fi=(1+Math.sqrt(5))/2,ha=1/Fi,eh=[new k(-Fi,ha,0),new k(Fi,ha,0),new k(-ha,0,Fi),new k(ha,0,Fi),new k(0,Fi,-ha),new k(0,Fi,ha),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],Jv=new k;class nh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,a=100,s={}){const{size:r=256,position:o=Jv}=s;Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,a,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ah(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ho,Go,Vo),this._renderer.xr.enabled=Wo,t.scissorTest=!1,cr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Aa||t.mapping===Ra?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ho=this._renderer.getRenderTarget(),Go=this._renderer.getActiveCubeFace(),Vo=this._renderer.getActiveMipmapLevel(),Wo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Ba,format:nn,colorSpace:Ca,depthBuffer:!1},a=ih(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ih(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zv(s)),this._blurMaterial=Qv(s,t,e)}return a}_compileMaterial(t){const e=new re(this._lodPlanes[0],t);this._renderer.compile(e,zo)}_sceneToCubeUV(t,e,n,a,s){const l=new Je(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(th),h.toneMapping=xi,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(a),h.clearDepth(),h.setRenderTarget(null));const _=new Ss({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),p=new re(new Ri,_);let m=!1;const y=t.background;y?y.isColor&&(_.color.copy(y),t.background=null,m=!0):(_.color.copy(th),m=!0);for(let x=0;x<6;x++){const v=x%3;v===0?(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[x],s.y,s.z)):v===1?(l.up.set(0,0,c[x]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[x],s.z)):(l.up.set(0,c[x],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[x]));const T=this._cubeSize;cr(a,v*T,x>2?T:0,T,T),h.setRenderTarget(a),m&&h.render(p,l),h.render(t,l)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=y}_textureToCubeUV(t,e){const n=this._renderer,a=t.mapping===Aa||t.mapping===Ra;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ah());const s=a?this._cubemapMaterial:this._equirectMaterial,r=new re(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;cr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,zo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=eh[(a-s-1)%eh.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,a,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,a,"latitudinal",s),this._halfBlur(r,t,n,n,a,"longitudinal",s)}_halfBlur(t,e,n,a,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new re(this._lodPlanes[a],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*zi-1),_=s/g,p=isFinite(s)?1+Math.floor(u*_):zi;p>zi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${zi}`);const m=[];let y=0;for(let E=0;E<zi;++E){const C=E/_,S=Math.exp(-C*C/2);m.push(S),E===0?y+=S:E<p&&(y+=2*S)}for(let E=0;E<m.length;E++)m[E]=m[E]/y;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;const v=this._sizeLods[a],T=3*v*(a>x-va?a-x+va:0),b=4*(this._cubeSize-v);cr(e,T,b,3*v,2*v),l.setRenderTarget(e),l.render(h,zo)}}function Zv(i){const t=[],e=[],n=[];let a=i;const s=i-va+1+Qu.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);e.push(o);let l=1/o;r>i-va?l=Qu[r-i+va-1]:r===0&&(l=0),n.push(l);const c=1/(o-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,_=3,p=2,m=1,y=new Float32Array(_*g*f),x=new Float32Array(p*g*f),v=new Float32Array(m*g*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,C=b>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];y.set(S,_*g*b),x.set(d,p*g*b);const w=[b,b,b,b,b,b];v.set(w,m*g*b)}const T=new we;T.setAttribute("position",new Ne(y,_)),T.setAttribute("uv",new Ne(x,p)),T.setAttribute("faceIndex",new Ne(v,m)),t.push(T),a>va&&a--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ih(i,t,e){const n=new wi(i,t,e);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(i,t,e,n,a){i.viewport.set(t,e,n,a),i.scissor.set(t,e,n,a)}function Qv(i,t,e){const n=new Float32Array(zi),a=new k(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:zc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ah(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function sh(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function tx(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===vl||l===xl,u=l===Aa||l===Ra;if(c||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new nh(i)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&a(f)?(e===null&&(e=new nh(i)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function a(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function ex(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return t[n]=a,a}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const a=e(n);return a===null&&Ms("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function nx(i,t,e,n){const a={},s=new WeakMap;function r(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete a[d.id];const f=s.get(d);f&&(t.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return a[d.id]===!0||(d.addEventListener("dispose",r),a[d.id]=!0,e.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){const T=y[x+0],b=y[x+1],E=y[x+2];d.push(T,b,b,E,E,T)}}else if(g!==void 0){const y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const T=x+0,b=x+1,E=x+2;d.push(T,b,b,E,E,T)}}else return;const p=new(yd(d)?wd:Sd)(d,1);p.version=_;const m=s.get(h);m&&t.remove(m),s.set(h,p)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function ix(i,t,e){let n;function a(d){n=d}let s,r;function o(d){s=d.type,r=d.bytesPerElement}function l(d,f){i.drawElements(n,f,s,d*r),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,d*r,g),e.update(f,n,g))}function u(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(d,f,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/r,f[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,_,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y]*_[y];e.update(m,n,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ax(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=o*(s/3);break;case i.LINES:e.lines+=o*(s/2);break;case i.LINE_STRIP:e.lines+=o*(s-1);break;case i.LINE_LOOP:e.lines+=o*s;break;case i.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:n}}function sx(i,t,e){const n=new WeakMap,a=new fe;function s(r,o,l){const c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let w=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",w)};var f=w;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let T=o.attributes.position.count*v,b=1;T>t.maxTextureSize&&(b=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*b*4*h),C=new bd(E,T,b,h);C.type=Gn,C.needsUpdate=!0;const S=v*4;for(let D=0;D<h;D++){const U=m[D],B=y[D],Z=x[D],W=T*b*4*D;for(let X=0;X<U.count;X++){const J=X*S;g===!0&&(a.fromBufferAttribute(U,X),E[W+J+0]=a.x,E[W+J+1]=a.y,E[W+J+2]=a.z,E[W+J+3]=0),_===!0&&(a.fromBufferAttribute(B,X),E[W+J+4]=a.x,E[W+J+5]=a.y,E[W+J+6]=a.z,E[W+J+7]=0),p===!0&&(a.fromBufferAttribute(Z,X),E[W+J+8]=a.x,E[W+J+9]=a.y,E[W+J+10]=a.z,E[W+J+11]=Z.itemSize===4?a.w:1)}}d={count:h,texture:C,size:new st(T,b)},n.set(o,d),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let p=0;p<c.length;p++)g+=c[p];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function rx(i,t,e,n){let a=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(a.get(h)!==c&&(t.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;a.get(d)!==c&&(d.update(),a.set(d,c))}return h}function r(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}const Kd=new Ve,rh=new kd(1,1),$d=new bd,Jd=new Qp,Zd=new Ad,oh=[],lh=[],ch=new Float32Array(16),uh=new Float32Array(9),hh=new Float32Array(4);function Ha(i,t,e){const n=i[0];if(n<=0||n>0)return i;const a=t*e;let s=oh[a];if(s===void 0&&(s=new Float32Array(a),oh[a]=s),t!==0){n.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,i[r].toArray(s,o)}return s}function Oe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Be(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function to(i,t){let e=lh[t];e===void 0&&(e=new Int32Array(t),lh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ox(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2fv(this.addr,t),Be(e,t)}}function cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;i.uniform3fv(this.addr,t),Be(e,t)}}function ux(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4fv(this.addr,t),Be(e,t)}}function hx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),Be(e,n)}}function dx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;uh.set(n),i.uniformMatrix3fv(this.addr,!1,uh),Be(e,n)}}function fx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Oe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Oe(e,n))return;ch.set(n),i.uniformMatrix4fv(this.addr,!1,ch),Be(e,n)}}function px(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2iv(this.addr,t),Be(e,t)}}function gx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3iv(this.addr,t),Be(e,t)}}function _x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4iv(this.addr,t),Be(e,t)}}function vx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;i.uniform2uiv(this.addr,t),Be(e,t)}}function yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;i.uniform3uiv(this.addr,t),Be(e,t)}}function bx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;i.uniform4uiv(this.addr,t),Be(e,t)}}function Mx(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let s;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=xd,s=rh):s=Kd,e.setTexture2D(t||s,a)}function Sx(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture3D(t||Jd,a)}function wx(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTextureCube(t||Zd,a)}function Ex(i,t,e){const n=this.cache,a=e.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),e.setTexture2DArray(t||$d,a)}function Tx(i){switch(i){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return ux;case 35674:return hx;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return _x;case 5125:return vx;case 36294:return xx;case 36295:return yx;case 36296:return bx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return Sx;case 35680:case 36300:case 36308:case 36293:return wx;case 36289:case 36303:case 36311:case 36292:return Ex}}function Ax(i,t){i.uniform1fv(this.addr,t)}function Rx(i,t){const e=Ha(t,this.size,2);i.uniform2fv(this.addr,e)}function Cx(i,t){const e=Ha(t,this.size,3);i.uniform3fv(this.addr,e)}function Px(i,t){const e=Ha(t,this.size,4);i.uniform4fv(this.addr,e)}function kx(i,t){const e=Ha(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dx(i,t){const e=Ha(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lx(i,t){const e=Ha(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ix(i,t){i.uniform1iv(this.addr,t)}function Ux(i,t){i.uniform2iv(this.addr,t)}function Nx(i,t){i.uniform3iv(this.addr,t)}function Fx(i,t){i.uniform4iv(this.addr,t)}function Ox(i,t){i.uniform1uiv(this.addr,t)}function Bx(i,t){i.uniform2uiv(this.addr,t)}function zx(i,t){i.uniform3uiv(this.addr,t)}function Hx(i,t){i.uniform4uiv(this.addr,t)}function Gx(i,t,e){const n=this.cache,a=t.length,s=to(e,a);Oe(n,s)||(i.uniform1iv(this.addr,s),Be(n,s));for(let r=0;r!==a;++r)e.setTexture2D(t[r]||Kd,s[r])}function Vx(i,t,e){const n=this.cache,a=t.length,s=to(e,a);Oe(n,s)||(i.uniform1iv(this.addr,s),Be(n,s));for(let r=0;r!==a;++r)e.setTexture3D(t[r]||Jd,s[r])}function Wx(i,t,e){const n=this.cache,a=t.length,s=to(e,a);Oe(n,s)||(i.uniform1iv(this.addr,s),Be(n,s));for(let r=0;r!==a;++r)e.setTextureCube(t[r]||Zd,s[r])}function Xx(i,t,e){const n=this.cache,a=t.length,s=to(e,a);Oe(n,s)||(i.uniform1iv(this.addr,s),Be(n,s));for(let r=0;r!==a;++r)e.setTexture2DArray(t[r]||$d,s[r])}function jx(i){switch(i){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Px;case 35674:return kx;case 35675:return Dx;case 35676:return Lx;case 5124:case 35670:return Ix;case 35667:case 35671:return Ux;case 35668:case 35672:return Nx;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}class qx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}}class Yx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jx(e.type)}}class Kx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,e[o.id],n)}}}const Xo=/(\w+)(\])?(\[|\.)?/g;function dh(i,t){i.seq.push(t),i.map[t.id]=t}function $x(i,t,e){const n=i.name,a=n.length;for(Xo.lastIndex=0;;){const s=Xo.exec(n),r=Xo.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){dh(e,c===void 0?new qx(o,i,t):new Yx(o,i,t));break}else{let h=e.map[o];h===void 0&&(h=new Kx(o),dh(e,h)),e=h}}}class Tr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const s=t.getActiveUniform(e,a),r=t.getUniformLocation(e,s.name);$x(s,r,this)}}setValue(t,e,n,a){const s=this.map[e];s!==void 0&&s.setValue(t,n,a)}setOptional(t,e,n){const a=e[n];a!==void 0&&this.setValue(t,n,a)}static upload(t,e,n,a){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){const n=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in e&&n.push(r)}return n}}function fh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Jx=37297;let Zx=0;function Qx(i,t){const e=i.split(`
`),n=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=a;r<s;r++){const o=r+1;n.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return n.join(`
`)}const ph=new $t;function t1(i){ce._getMatrix(ph,ce.workingColorSpace,i);const t=`mat3( ${ph.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case kr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Qx(i.getShaderSource(t),o)}else return s}function e1(i,t){const e=t1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function n1(i,t){let e;switch(t){case fp:e="Linear";break;case pp:e="Reinhard";break;case mp:e="Cineon";break;case gp:e="ACESFilmic";break;case vp:e="AgX";break;case xp:e="Neutral";break;case _p:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ur=new k;function i1(){ce.getLuminanceCoefficients(ur);const i=ur.x.toFixed(4),t=ur.y.toFixed(4),e=ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function s1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const s=i.getActiveAttrib(t,a),r=s.name;let o=1;s.type===i.FLOAT_MAT2&&(o=2),s.type===i.FLOAT_MAT3&&(o=3),s.type===i.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:o}}return e}function rs(i){return i!==""}function gh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function _h(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ql(i){return i.replace(o1,c1)}const l1=new Map;function c1(i,t){let e=Zt[t];if(e===void 0){const n=l1.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ql(e)}const u1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(u1,h1)}function h1(i,t,e,n){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function d1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ud?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function f1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Aa:case Ra:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function p1(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ra&&(t="ENVMAP_MODE_REFRACTION"),t}function m1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wr:t="ENVMAP_BLENDING_MULTIPLY";break;case hp:t="ENVMAP_BLENDING_MIX";break;case dp:t="ENVMAP_BLENDING_ADD";break}return t}function g1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function _1(i,t,e,n){const a=i.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=d1(e),c=f1(e),u=p1(e),h=m1(e),d=g1(e),f=a1(e),g=s1(s),_=a.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(rs).join(`
`),m.length>0&&(m+=`
`)):(p=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),m=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==xi?n1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,e1("linearToOutputTexel",e.outputColorSpace),i1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rs).join(`
`)),r=Ql(r),r=gh(r,e),r=_h(r,e),o=Ql(o),o=gh(o,e),o=_h(o,e),r=vh(r),o=vh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===pu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=y+p+r,v=y+m+o,T=fh(a,a.VERTEX_SHADER,x),b=fh(a,a.FRAGMENT_SHADER,v);a.attachShader(_,T),a.attachShader(_,b),e.index0AttributeName!==void 0?a.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function E(D){if(i.debug.checkShaderErrors){const U=a.getProgramInfoLog(_)||"",B=a.getShaderInfoLog(T)||"",Z=a.getShaderInfoLog(b)||"",W=U.trim(),X=B.trim(),J=Z.trim();let j=!0,vt=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,_,T,b);else{const wt=mh(a,T,"vertex"),Ct=mh(a,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+W+`
`+wt+`
`+Ct)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(X===""||J==="")&&(vt=!1);vt&&(D.diagnostics={runnable:j,programLog:W,vertexShader:{log:X,prefix:p},fragmentShader:{log:J,prefix:m}})}a.deleteShader(T),a.deleteShader(b),C=new Tr(a,_),S=r1(a,_)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=a.getProgramParameter(_,Jx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=b,this}let v1=0;class x1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,a=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new y1(t),e.set(t,n)),n}}class y1{constructor(t){this.id=v1++,this.code=t,this.usedTimes=0}}function b1(i,t,e,n,a,s,r){const o=new Tc,l=new x1,c=new Set,u=[],h=a.logarithmicDepthBuffer,d=a.vertexTextures;let f=a.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,w,D,U,B){const Z=U.fog,W=B.geometry,X=S.isMeshStandardMaterial?U.environment:null,J=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),j=J&&J.mapping===Xr?J.image.height:null,vt=g[S.type];S.precision!==null&&(f=a.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ct=wt!==void 0?wt.length:0;let Yt=0;W.morphAttributes.position!==void 0&&(Yt=1),W.morphAttributes.normal!==void 0&&(Yt=2),W.morphAttributes.color!==void 0&&(Yt=3);let ee,oe,se,tt;if(vt){const te=On[vt];ee=te.vertexShader,oe=te.fragmentShader}else ee=S.vertexShader,oe=S.fragmentShader,l.update(S),se=l.getVertexShaderID(S),tt=l.getFragmentShaderID(S);const lt=i.getRenderTarget(),At=i.state.buffers.depth.getReversed(),Ft=B.isInstancedMesh===!0,It=B.isBatchedMesh===!0,Kt=!!S.map,ue=!!S.matcap,L=!!J,at=!!S.aoMap,et=!!S.lightMap,Q=!!S.bumpMap,nt=!!S.normalMap,xt=!!S.displacementMap,ct=!!S.emissiveMap,gt=!!S.metalnessMap,Ht=!!S.roughnessMap,Gt=S.anisotropy>0,P=S.clearcoat>0,M=S.dispersion>0,O=S.iridescence>0,Y=S.sheen>0,rt=S.transmission>0,$=Gt&&!!S.anisotropyMap,Pt=P&&!!S.clearcoatMap,ft=P&&!!S.clearcoatNormalMap,Lt=P&&!!S.clearcoatRoughnessMap,kt=O&&!!S.iridescenceMap,ht=O&&!!S.iridescenceThicknessMap,bt=Y&&!!S.sheenColorMap,H=Y&&!!S.sheenRoughnessMap,G=!!S.specularMap,K=!!S.specularColorMap,_t=!!S.specularIntensityMap,I=rt&&!!S.transmissionMap,ot=rt&&!!S.thicknessMap,pt=!!S.gradientMap,St=!!S.alphaMap,ut=S.alphaTest>0,it=!!S.alphaHash,Ut=!!S.extensions;let Xt=xi;S.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Xt=i.toneMapping);const he={shaderID:vt,shaderType:S.type,shaderName:S.name,vertexShader:ee,fragmentShader:oe,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:tt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:It,batchingColor:It&&B._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&B.instanceColor!==null,instancingMorph:Ft&&B.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Ca,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:ue,envMap:L,envMapMode:L&&J.mapping,envMapCubeUVHeight:j,aoMap:at,lightMap:et,bumpMap:Q,normalMap:nt,displacementMap:d&&xt,emissiveMap:ct,normalMapObjectSpace:nt&&S.normalMapType===Mp,normalMapTangentSpace:nt&&S.normalMapType===qr,metalnessMap:gt,roughnessMap:Ht,anisotropy:Gt,anisotropyMap:$,clearcoat:P,clearcoatMap:Pt,clearcoatNormalMap:ft,clearcoatRoughnessMap:Lt,dispersion:M,iridescence:O,iridescenceMap:kt,iridescenceThicknessMap:ht,sheen:Y,sheenColorMap:bt,sheenRoughnessMap:H,specularMap:G,specularColorMap:K,specularIntensityMap:_t,transmission:rt,transmissionMap:I,thicknessMap:ot,gradientMap:pt,opaque:S.transparent===!1&&S.blending===ya&&S.alphaToCoverage===!1,alphaMap:St,alphaTest:ut,alphaHash:it,combine:S.combine,mapUv:Kt&&_(S.map.channel),aoMapUv:at&&_(S.aoMap.channel),lightMapUv:et&&_(S.lightMap.channel),bumpMapUv:Q&&_(S.bumpMap.channel),normalMapUv:nt&&_(S.normalMap.channel),displacementMapUv:xt&&_(S.displacementMap.channel),emissiveMapUv:ct&&_(S.emissiveMap.channel),metalnessMapUv:gt&&_(S.metalnessMap.channel),roughnessMapUv:Ht&&_(S.roughnessMap.channel),anisotropyMapUv:$&&_(S.anisotropyMap.channel),clearcoatMapUv:Pt&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:ft&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:H&&_(S.sheenRoughnessMap.channel),specularMapUv:G&&_(S.specularMap.channel),specularColorMapUv:K&&_(S.specularColorMap.channel),specularIntensityMapUv:_t&&_(S.specularIntensityMap.channel),transmissionMapUv:I&&_(S.transmissionMap.channel),thicknessMapUv:ot&&_(S.thicknessMap.channel),alphaMapUv:St&&_(S.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(nt||Gt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!W.attributes.uv&&(Kt||St),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:At,skinning:B.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Yt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xt,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&ce.getTransfer(S.map.colorSpace)===ye,decodeVideoTextureEmissive:ct&&S.emissiveMap.isVideoTexture===!0&&ce.getTransfer(S.emissiveMap.colorSpace)===ye,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ke,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ut&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&S.extensions.multiDraw===!0||It)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return he.vertexUv1s=c.has(1),he.vertexUv2s=c.has(2),he.vertexUv3s=c.has(3),c.clear(),he}function m(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)w.push(D),w.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(y(w,S),x(w,S),w.push(i.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function y(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function x(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const w=g[S.type];let D;if(w){const U=On[w];D=Ac.clone(U.uniforms)}else D=S.uniforms;return D}function T(S,w){let D;for(let U=0,B=u.length;U<B;U++){const Z=u[U];if(Z.cacheKey===w){D=Z,++D.usedTimes;break}}return D===void 0&&(D=new _1(i,w,S,s),u.push(D)),D}function b(S){if(--S.usedTimes===0){const w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:C}}function M1(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function a(r,o,l){i.get(r)[o]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:a,dispose:s}}function S1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function bh(){const i=[];let t=0;const e=[],n=[],a=[];function s(){t=0,e.length=0,n.length=0,a.length=0}function r(h,d,f,g,_,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=_,m.group=p),t++,m}function o(h,d,f,g,_,p){const m=r(h,d,f,g,_,p);f.transmission>0?n.push(m):f.transparent===!0?a.push(m):e.push(m)}function l(h,d,f,g,_,p){const m=r(h,d,f,g,_,p);f.transmission>0?n.unshift(m):f.transparent===!0?a.unshift(m):e.unshift(m)}function c(h,d){e.length>1&&e.sort(h||S1),n.length>1&&n.sort(d||yh),a.length>1&&a.sort(d||yh)}function u(){for(let h=t,d=i.length;h<d;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:a,init:s,push:o,unshift:l,finish:u,sort:c}}function w1(){let i=new WeakMap;function t(n,a){const s=i.get(n);let r;return s===void 0?(r=new bh,i.set(n,[r])):a>=s.length?(r=new bh,s.push(r)):r=s[a],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function E1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Tt};break;case"SpotLight":e={position:new k,direction:new k,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function T1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let A1=0;function R1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C1(i){const t=new E1,e=T1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const a=new k,s=new me,r=new me;function o(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,p=0,m=0,y=0,x=0,v=0,T=0,b=0,E=0;c.sort(R1);for(let S=0,w=c.length;S<w;S++){const D=c[S],U=D.color,B=D.intensity,Z=D.distance,W=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=U.r*B,h+=U.g*B,d+=U.b*B;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],B);E++}else if(D.isDirectionalLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const J=D.shadow,j=e.get(D);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=D.shadow.matrix,y++}n.directional[f]=X,f++}else if(D.isSpotLight){const X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(U).multiplyScalar(B),X.distance=Z,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[_]=X;const J=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,J.updateMatrices(D),D.castShadow&&b++),n.spotLightMatrix[_]=J.matrix,D.castShadow){const j=e.get(D);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=W,v++}_++}else if(D.isRectAreaLight){const X=t.get(D);X.color.copy(U).multiplyScalar(B),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[p]=X,p++}else if(D.isPointLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const J=D.shadow,j=e.get(D);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,j.shadowCameraNear=J.camera.near,j.shadowCameraFar=J.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=D.shadow.matrix,x++}n.point[g]=X,g++}else if(D.isHemisphereLight){const X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(B),X.groundColor.copy(D.groundColor).multiplyScalar(B),n.hemi[m]=X,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==p||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+T-b,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=_,C.rectAreaLength=p,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=E,n.version=A1++)}function l(c,u){let h=0,d=0,f=0,g=0,_=0;const p=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const x=c[m];if(x.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(p),h++}else if(x.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(x.matrixWorld),a.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(a),v.direction.transformDirection(p),f++}else if(x.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),r.identity(),s.copy(x.matrixWorld),s.premultiply(p),r.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:n}}function Mh(i){const t=new C1(i),e=[],n=[];function a(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function r(u){n.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function P1(i){let t=new WeakMap;function e(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new Mh(i),t.set(a,[o])):s>=r.length?(o=new Mh(i),r.push(o)):o=r[s],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const k1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D1=`uniform sampler2D shadow_pass;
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
}`;function L1(i,t,e){let n=new Pc;const a=new st,s=new st,r=new fe,o=new Fc({depthPacking:Sc}),l=new Hd,c={},u=e.maxTextureSize,h={[Si]:sn,[sn]:Si,[ke]:ke},d=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:k1,fragmentShader:D1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new we;g.setAttribute("position",new Ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new re(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cd;let m=this.type;this.render=function(b,E,C){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;const S=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(vi),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const B=m!==ei&&this.type===ei,Z=m===ei&&this.type!==ei;for(let W=0,X=b.length;W<X;W++){const J=b[W],j=J.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;a.copy(j.mapSize);const vt=j.getFrameExtents();if(a.multiply(vt),s.copy(j.mapSize),(a.x>u||a.y>u)&&(a.x>u&&(s.x=Math.floor(u/vt.x),a.x=s.x*vt.x,j.mapSize.x=s.x),a.y>u&&(s.y=Math.floor(u/vt.y),a.y=s.y*vt.y,j.mapSize.y=s.y)),j.map===null||B===!0||Z===!0){const Ct=this.type!==ei?{minFilter:pn,magFilter:pn}:{};j.map!==null&&j.map.dispose(),j.map=new wi(a.x,a.y,Ct),j.map.texture.name=J.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const wt=j.getViewportCount();for(let Ct=0;Ct<wt;Ct++){const Yt=j.getViewport(Ct);r.set(s.x*Yt.x,s.y*Yt.y,s.x*Yt.z,s.y*Yt.w),U.viewport(r),j.updateMatrices(J,Ct),n=j.getFrustum(),v(E,C,j.camera,J,this.type)}j.isPointLightShadow!==!0&&this.type===ei&&y(j,C),j.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(S,w,D)};function y(b,E){const C=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new wi(a.x,a.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,C,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,C,f,_,null)}function x(b,E,C,S){let w=null;const D=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)w=D;else if(w=C.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){const U=w.uuid,B=E.uuid;let Z=c[U];Z===void 0&&(Z={},c[U]=Z);let W=Z[B];W===void 0&&(W=w.clone(),Z[B]=W,E.addEventListener("dispose",T)),w=W}if(w.visible=E.visible,w.wireframe=E.wireframe,S===ei?w.side=E.shadowSide!==null?E.shadowSide:E.side:w.side=E.shadowSide!==null?E.shadowSide:h[E.side],w.alphaMap=E.alphaMap,w.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,w.map=E.map,w.clipShadows=E.clipShadows,w.clippingPlanes=E.clippingPlanes,w.clipIntersection=E.clipIntersection,w.displacementMap=E.displacementMap,w.displacementScale=E.displacementScale,w.displacementBias=E.displacementBias,w.wireframeLinewidth=E.wireframeLinewidth,w.linewidth=E.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const U=i.properties.get(w);U.light=C}return w}function v(b,E,C,S,w){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===ei)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const B=t.update(b),Z=b.material;if(Array.isArray(Z)){const W=B.groups;for(let X=0,J=W.length;X<J;X++){const j=W[X],vt=Z[j.materialIndex];if(vt&&vt.visible){const wt=x(b,vt,S,w);b.onBeforeShadow(i,b,E,C,B,wt,j),i.renderBufferDirect(C,null,B,wt,b,j),b.onAfterShadow(i,b,E,C,B,wt,j)}}}else if(Z.visible){const W=x(b,Z,S,w);b.onBeforeShadow(i,b,E,C,B,W,null),i.renderBufferDirect(C,null,B,W,b,null),b.onAfterShadow(i,b,E,C,B,W,null)}}const U=b.children;for(let B=0,Z=U.length;B<Z;B++)v(U[B],E,C,S,w)}function T(b){b.target.removeEventListener("dispose",T);for(const C in c){const S=c[C],w=b.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const I1={[hl]:dl,[fl]:gl,[pl]:_l,[Ta]:ml,[dl]:hl,[gl]:fl,[_l]:pl,[ml]:Ta};function U1(i,t){function e(){let I=!1;const ot=new fe;let pt=null;const St=new fe(0,0,0,0);return{setMask:function(ut){pt!==ut&&!I&&(i.colorMask(ut,ut,ut,ut),pt=ut)},setLocked:function(ut){I=ut},setClear:function(ut,it,Ut,Xt,he){he===!0&&(ut*=Xt,it*=Xt,Ut*=Xt),ot.set(ut,it,Ut,Xt),St.equals(ot)===!1&&(i.clearColor(ut,it,Ut,Xt),St.copy(ot))},reset:function(){I=!1,pt=null,St.set(-1,0,0,0)}}}function n(){let I=!1,ot=!1,pt=null,St=null,ut=null;return{setReversed:function(it){if(ot!==it){const Ut=t.get("EXT_clip_control");it?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),ot=it;const Xt=ut;ut=null,this.setClear(Xt)}},getReversed:function(){return ot},setTest:function(it){it?lt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(it){pt!==it&&!I&&(i.depthMask(it),pt=it)},setFunc:function(it){if(ot&&(it=I1[it]),St!==it){switch(it){case hl:i.depthFunc(i.NEVER);break;case dl:i.depthFunc(i.ALWAYS);break;case fl:i.depthFunc(i.LESS);break;case Ta:i.depthFunc(i.LEQUAL);break;case pl:i.depthFunc(i.EQUAL);break;case ml:i.depthFunc(i.GEQUAL);break;case gl:i.depthFunc(i.GREATER);break;case _l:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=it}},setLocked:function(it){I=it},setClear:function(it){ut!==it&&(ot&&(it=1-it),i.clearDepth(it),ut=it)},reset:function(){I=!1,pt=null,St=null,ut=null,ot=!1}}}function a(){let I=!1,ot=null,pt=null,St=null,ut=null,it=null,Ut=null,Xt=null,he=null;return{setTest:function(te){I||(te?lt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(te){ot!==te&&!I&&(i.stencilMask(te),ot=te)},setFunc:function(te,De,on){(pt!==te||St!==De||ut!==on)&&(i.stencilFunc(te,De,on),pt=te,St=De,ut=on)},setOp:function(te,De,on){(it!==te||Ut!==De||Xt!==on)&&(i.stencilOp(te,De,on),it=te,Ut=De,Xt=on)},setLocked:function(te){I=te},setClear:function(te){he!==te&&(i.clearStencil(te),he=te)},reset:function(){I=!1,ot=null,pt=null,St=null,ut=null,it=null,Ut=null,Xt=null,he=null}}}const s=new e,r=new n,o=new a,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,y=null,x=null,v=null,T=null,b=null,E=new Tt(0,0,0),C=0,S=!1,w=null,D=null,U=null,B=null,Z=null;const W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,J=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(j)[1]),X=J>=1):j.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),X=J>=2);let vt=null,wt={};const Ct=i.getParameter(i.SCISSOR_BOX),Yt=i.getParameter(i.VIEWPORT),ee=new fe().fromArray(Ct),oe=new fe().fromArray(Yt);function se(I,ot,pt,St){const ut=new Uint8Array(4),it=i.createTexture();i.bindTexture(I,it),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<pt;Ut++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(ot+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return it}const tt={};tt[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),r.setFunc(Ta),Q(!1),nt(lu),lt(i.CULL_FACE),at(vi);function lt(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function At(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Ft(I,ot){return h[I]!==ot?(i.bindFramebuffer(I,ot),h[I]=ot,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ot),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function It(I,ot){let pt=f,St=!1;if(I){pt=d.get(ot),pt===void 0&&(pt=[],d.set(ot,pt));const ut=I.textures;if(pt.length!==ut.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let it=0,Ut=ut.length;it<Ut;it++)pt[it]=i.COLOR_ATTACHMENT0+it;pt.length=ut.length,St=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,St=!0);St&&i.drawBuffers(pt)}function Kt(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const ue={[Bi]:i.FUNC_ADD,[Y0]:i.FUNC_SUBTRACT,[K0]:i.FUNC_REVERSE_SUBTRACT};ue[$0]=i.MIN,ue[J0]=i.MAX;const L={[Z0]:i.ZERO,[Q0]:i.ONE,[tp]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[rp]:i.SRC_ALPHA_SATURATE,[ap]:i.DST_COLOR,[np]:i.DST_ALPHA,[ep]:i.ONE_MINUS_SRC_COLOR,[ul]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[ip]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[lp]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function at(I,ot,pt,St,ut,it,Ut,Xt,he,te){if(I===vi){_===!0&&(At(i.BLEND),_=!1);return}if(_===!1&&(lt(i.BLEND),_=!0),I!==q0){if(I!==p||te!==S){if((m!==Bi||v!==Bi)&&(i.blendEquation(i.FUNC_ADD),m=Bi,v=Bi),te)switch(I){case ya:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,x=null,T=null,b=null,E.set(0,0,0),C=0,p=I,S=te}return}ut=ut||ot,it=it||pt,Ut=Ut||St,(ot!==m||ut!==v)&&(i.blendEquationSeparate(ue[ot],ue[ut]),m=ot,v=ut),(pt!==y||St!==x||it!==T||Ut!==b)&&(i.blendFuncSeparate(L[pt],L[St],L[it],L[Ut]),y=pt,x=St,T=it,b=Ut),(Xt.equals(E)===!1||he!==C)&&(i.blendColor(Xt.r,Xt.g,Xt.b,he),E.copy(Xt),C=he),p=I,S=!1}function et(I,ot){I.side===ke?At(i.CULL_FACE):lt(i.CULL_FACE);let pt=I.side===sn;ot&&(pt=!pt),Q(pt),I.blending===ya&&I.transparent===!1?at(vi):at(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),s.setMask(I.colorWrite);const St=I.stencilWrite;o.setTest(St),St&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ct(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(I){w!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),w=I)}function nt(I){I!==X0?(lt(i.CULL_FACE),I!==D&&(I===lu?i.cullFace(i.BACK):I===j0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),D=I}function xt(I){I!==U&&(X&&i.lineWidth(I),U=I)}function ct(I,ot,pt){I?(lt(i.POLYGON_OFFSET_FILL),(B!==ot||Z!==pt)&&(i.polygonOffset(ot,pt),B=ot,Z=pt)):At(i.POLYGON_OFFSET_FILL)}function gt(I){I?lt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function Ht(I){I===void 0&&(I=i.TEXTURE0+W-1),vt!==I&&(i.activeTexture(I),vt=I)}function Gt(I,ot,pt){pt===void 0&&(vt===null?pt=i.TEXTURE0+W-1:pt=vt);let St=wt[pt];St===void 0&&(St={type:void 0,texture:void 0},wt[pt]=St),(St.type!==I||St.texture!==ot)&&(vt!==pt&&(i.activeTexture(pt),vt=pt),i.bindTexture(I,ot||tt[I]),St.type=I,St.texture=ot)}function P(){const I=wt[vt];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function M(){try{i.compressedTexImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function O(){try{i.compressedTexImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Y(){try{i.texSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{i.texSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{i.texStorage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Lt(){try{i.texStorage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function kt(){try{i.texImage2D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{i.texImage3D(...arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(I){ee.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ee.copy(I))}function H(I){oe.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),oe.copy(I))}function G(I,ot){let pt=c.get(ot);pt===void 0&&(pt=new WeakMap,c.set(ot,pt));let St=pt.get(I);St===void 0&&(St=i.getUniformBlockIndex(ot,I.name),pt.set(I,St))}function K(I,ot){const St=c.get(ot).get(I);l.get(ot)!==St&&(i.uniformBlockBinding(ot,St,I.__bindingPointIndex),l.set(ot,St))}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},vt=null,wt={},h={},d=new WeakMap,f=[],g=null,_=!1,p=null,m=null,y=null,x=null,v=null,T=null,b=null,E=new Tt(0,0,0),C=0,S=!1,w=null,D=null,U=null,B=null,Z=null,ee.set(0,0,i.canvas.width,i.canvas.height),oe.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:lt,disable:At,bindFramebuffer:Ft,drawBuffers:It,useProgram:Kt,setBlending:at,setMaterial:et,setFlipSided:Q,setCullFace:nt,setLineWidth:xt,setPolygonOffset:ct,setScissorTest:gt,activeTexture:Ht,bindTexture:Gt,unbindTexture:P,compressedTexImage2D:M,compressedTexImage3D:O,texImage2D:kt,texImage3D:ht,updateUBOMapping:G,uniformBlockBinding:K,texStorage2D:ft,texStorage3D:Lt,texSubImage2D:Y,texSubImage3D:rt,compressedTexSubImage2D:$,compressedTexSubImage3D:Pt,scissor:bt,viewport:H,reset:_t}}function N1(i,t,e,n,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,M){return f?new OffscreenCanvas(P,M):bs("canvas")}function _(P,M,O){let Y=1;const rt=Gt(P);if((rt.width>O||rt.height>O)&&(Y=O/Math.max(rt.width,rt.height)),Y<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const $=Math.floor(Y*rt.width),Pt=Math.floor(Y*rt.height);h===void 0&&(h=g($,Pt));const ft=M?g($,Pt):h;return ft.width=$,ft.height=Pt,ft.getContext("2d").drawImage(P,0,0,$,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+$+"x"+Pt+")."),ft}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(P,M,O,Y,rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let $=M;if(M===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),M===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),M===i.RGB&&(O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),O===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),M===i.RGBA){const Pt=rt?kr:ce.getTransfer(Y);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=Pt===ye?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(P,M){let O;return P?M===null||M===Gi||M===_s?O=i.DEPTH24_STENCIL8:M===Gn?O=i.DEPTH32F_STENCIL8:M===gs&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Gi||M===_s?O=i.DEPTH_COMPONENT24:M===Gn?O=i.DEPTH_COMPONENT32F:M===gs&&(O=i.DEPTH_COMPONENT16),O}function T(P,M){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==pn&&P.minFilter!==en?Math.log2(Math.max(M.width,M.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?M.mipmaps.length:1}function b(P){const M=P.target;M.removeEventListener("dispose",b),C(M),M.isVideoTexture&&u.delete(M)}function E(P){const M=P.target;M.removeEventListener("dispose",E),w(M)}function C(P){const M=n.get(P);if(M.__webglInit===void 0)return;const O=P.source,Y=d.get(O);if(Y){const rt=Y[M.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&S(P),Object.keys(Y).length===0&&d.delete(O)}n.remove(P)}function S(P){const M=n.get(P);i.deleteTexture(M.__webglTexture);const O=P.source,Y=d.get(O);delete Y[M.__cacheKey],r.memory.textures--}function w(P){const M=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let rt=0;rt<M.__webglFramebuffer[Y].length;rt++)i.deleteFramebuffer(M.__webglFramebuffer[Y][rt]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const O=P.textures;for(let Y=0,rt=O.length;Y<rt;Y++){const $=n.get(O[Y]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),r.memory.textures--),n.remove(O[Y])}n.remove(P)}let D=0;function U(){D=0}function B(){const P=D;return P>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+a.maxTextures),D+=1,P}function Z(P){const M=[];return M.push(P.wrapS),M.push(P.wrapT),M.push(P.wrapR||0),M.push(P.magFilter),M.push(P.minFilter),M.push(P.anisotropy),M.push(P.internalFormat),M.push(P.format),M.push(P.type),M.push(P.generateMipmaps),M.push(P.premultiplyAlpha),M.push(P.flipY),M.push(P.unpackAlignment),M.push(P.colorSpace),M.join()}function W(P,M){const O=n.get(P);if(P.isVideoTexture&&gt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&O.__version!==P.version){const Y=P.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(O,P,M);return}}else P.isExternalTexture&&(O.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function X(P,M){const O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){tt(O,P,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function J(P,M){const O=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){tt(O,P,M);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function j(P,M){const O=n.get(P);if(P.version>0&&O.__version!==P.version){lt(O,P,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}const vt={[si]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[yl]:i.MIRRORED_REPEAT},wt={[pn]:i.NEAREST,[yp]:i.NEAREST_MIPMAP_NEAREST,[Fs]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[co]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},Ct={[Sp]:i.NEVER,[Cp]:i.ALWAYS,[wp]:i.LESS,[xd]:i.LEQUAL,[Ep]:i.EQUAL,[Rp]:i.GEQUAL,[Tp]:i.GREATER,[Ap]:i.NOTEQUAL};function Yt(P,M){if(M.type===Gn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===en||M.magFilter===co||M.magFilter===Fs||M.magFilter===Hn||M.minFilter===en||M.minFilter===co||M.minFilter===Fs||M.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,vt[M.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,vt[M.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,vt[M.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,wt[M.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,wt[M.minFilter]),M.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Ct[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===pn||M.minFilter!==Fs&&M.minFilter!==Hn||M.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,a.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function ee(P,M){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,M.addEventListener("dispose",b));const Y=M.source;let rt=d.get(Y);rt===void 0&&(rt={},d.set(Y,rt));const $=Z(M);if($!==P.__cacheKey){rt[$]===void 0&&(rt[$]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),rt[$].usedTimes++;const Pt=rt[P.__cacheKey];Pt!==void 0&&(rt[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(M)),P.__cacheKey=$,P.__webglTexture=rt[$].texture}return O}function oe(P,M,O){return Math.floor(Math.floor(P/O)/M)}function se(P,M,O,Y){const $=P.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,O,Y,M.data);else{$.sort((ht,bt)=>ht.start-bt.start);let Pt=0;for(let ht=1;ht<$.length;ht++){const bt=$[Pt],H=$[ht],G=bt.start+bt.count,K=oe(H.start,M.width,4),_t=oe(bt.start,M.width,4);H.start<=G+1&&K===_t&&oe(H.start+H.count-1,M.width,4)===K?bt.count=Math.max(bt.count,H.start+H.count-bt.start):(++Pt,$[Pt]=H)}$.length=Pt+1;const ft=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),kt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,M.width);for(let ht=0,bt=$.length;ht<bt;ht++){const H=$[ht],G=Math.floor(H.start/4),K=Math.ceil(H.count/4),_t=G%M.width,I=Math.floor(G/M.width),ot=K,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_t),i.pixelStorei(i.UNPACK_SKIP_ROWS,I),e.texSubImage2D(i.TEXTURE_2D,0,_t,I,ot,pt,O,Y,M.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ft),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function tt(P,M,O){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);const rt=ee(P,M),$=M.source;e.bindTexture(Y,P.__webglTexture,i.TEXTURE0+O);const Pt=n.get($);if($.version!==Pt.__version||rt===!0){e.activeTexture(i.TEXTURE0+O);const ft=ce.getPrimaries(ce.workingColorSpace),Lt=M.colorSpace===ni?null:ce.getPrimaries(M.colorSpace),kt=M.colorSpace===ni||ft===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let ht=_(M.image,!1,a.maxTextureSize);ht=Ht(M,ht);const bt=s.convert(M.format,M.colorSpace),H=s.convert(M.type);let G=x(M.internalFormat,bt,H,M.colorSpace,M.isVideoTexture);Yt(Y,M);let K;const _t=M.mipmaps,I=M.isVideoTexture!==!0,ot=Pt.__version===void 0||rt===!0,pt=$.dataReady,St=T(M,ht);if(M.isDepthTexture)G=v(M.format===xs,M.type),ot&&(I?e.texStorage2D(i.TEXTURE_2D,1,G,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,G,ht.width,ht.height,0,bt,H,null));else if(M.isDataTexture)if(_t.length>0){I&&ot&&e.texStorage2D(i.TEXTURE_2D,St,G,_t[0].width,_t[0].height);for(let ut=0,it=_t.length;ut<it;ut++)K=_t[ut],I?pt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,K.width,K.height,bt,H,K.data):e.texImage2D(i.TEXTURE_2D,ut,G,K.width,K.height,0,bt,H,K.data);M.generateMipmaps=!1}else I?(ot&&e.texStorage2D(i.TEXTURE_2D,St,G,ht.width,ht.height),pt&&se(M,ht,bt,H)):e.texImage2D(i.TEXTURE_2D,0,G,ht.width,ht.height,0,bt,H,ht.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){I&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,G,_t[0].width,_t[0].height,ht.depth);for(let ut=0,it=_t.length;ut<it;ut++)if(K=_t[ut],M.format!==nn)if(bt!==null)if(I){if(pt)if(M.layerUpdates.size>0){const Ut=Zu(K.width,K.height,M.format,M.type);for(const Xt of M.layerUpdates){const he=K.data.subarray(Xt*Ut/K.data.BYTES_PER_ELEMENT,(Xt+1)*Ut/K.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Xt,K.width,K.height,1,bt,he)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,K.width,K.height,ht.depth,bt,K.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,G,K.width,K.height,ht.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,K.width,K.height,ht.depth,bt,H,K.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,G,K.width,K.height,ht.depth,0,bt,H,K.data)}else{I&&ot&&e.texStorage2D(i.TEXTURE_2D,St,G,_t[0].width,_t[0].height);for(let ut=0,it=_t.length;ut<it;ut++)K=_t[ut],M.format!==nn?bt!==null?I?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,K.width,K.height,bt,K.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,G,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?pt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,K.width,K.height,bt,H,K.data):e.texImage2D(i.TEXTURE_2D,ut,G,K.width,K.height,0,bt,H,K.data)}else if(M.isDataArrayTexture)if(I){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,G,ht.width,ht.height,ht.depth),pt)if(M.layerUpdates.size>0){const ut=Zu(ht.width,ht.height,M.format,M.type);for(const it of M.layerUpdates){const Ut=ht.data.subarray(it*ut/ht.data.BYTES_PER_ELEMENT,(it+1)*ut/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ht.width,ht.height,1,bt,H,Ut)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,bt,H,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,G,ht.width,ht.height,ht.depth,0,bt,H,ht.data);else if(M.isData3DTexture)I?(ot&&e.texStorage3D(i.TEXTURE_3D,St,G,ht.width,ht.height,ht.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,bt,H,ht.data)):e.texImage3D(i.TEXTURE_3D,0,G,ht.width,ht.height,ht.depth,0,bt,H,ht.data);else if(M.isFramebufferTexture){if(ot)if(I)e.texStorage2D(i.TEXTURE_2D,St,G,ht.width,ht.height);else{let ut=ht.width,it=ht.height;for(let Ut=0;Ut<St;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,G,ut,it,0,bt,H,null),ut>>=1,it>>=1}}else if(_t.length>0){if(I&&ot){const ut=Gt(_t[0]);e.texStorage2D(i.TEXTURE_2D,St,G,ut.width,ut.height)}for(let ut=0,it=_t.length;ut<it;ut++)K=_t[ut],I?pt&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,bt,H,K):e.texImage2D(i.TEXTURE_2D,ut,G,bt,H,K);M.generateMipmaps=!1}else if(I){if(ot){const ut=Gt(ht);e.texStorage2D(i.TEXTURE_2D,St,G,ut.width,ut.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,H,ht)}else e.texImage2D(i.TEXTURE_2D,0,G,bt,H,ht);p(M)&&m(Y),Pt.__version=$.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function lt(P,M,O){if(M.image.length!==6)return;const Y=ee(P,M),rt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+O);const $=n.get(rt);if(rt.version!==$.__version||Y===!0){e.activeTexture(i.TEXTURE0+O);const Pt=ce.getPrimaries(ce.workingColorSpace),ft=M.colorSpace===ni?null:ce.getPrimaries(M.colorSpace),Lt=M.colorSpace===ni||Pt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);const kt=M.isCompressedTexture||M.image[0].isCompressedTexture,ht=M.image[0]&&M.image[0].isDataTexture,bt=[];for(let it=0;it<6;it++)!kt&&!ht?bt[it]=_(M.image[it],!0,a.maxCubemapSize):bt[it]=ht?M.image[it].image:M.image[it],bt[it]=Ht(M,bt[it]);const H=bt[0],G=s.convert(M.format,M.colorSpace),K=s.convert(M.type),_t=x(M.internalFormat,G,K,M.colorSpace),I=M.isVideoTexture!==!0,ot=$.__version===void 0||Y===!0,pt=rt.dataReady;let St=T(M,H);Yt(i.TEXTURE_CUBE_MAP,M);let ut;if(kt){I&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,_t,H.width,H.height);for(let it=0;it<6;it++){ut=bt[it].mipmaps;for(let Ut=0;Ut<ut.length;Ut++){const Xt=ut[Ut];M.format!==nn?G!==null?I?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,Xt.width,Xt.height,G,Xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,_t,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,0,0,Xt.width,Xt.height,G,K,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut,_t,Xt.width,Xt.height,0,G,K,Xt.data)}}}else{if(ut=M.mipmaps,I&&ot){ut.length>0&&St++;const it=Gt(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,_t,it.width,it.height)}for(let it=0;it<6;it++)if(ht){I?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,bt[it].width,bt[it].height,G,K,bt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,_t,bt[it].width,bt[it].height,0,G,K,bt[it].data);for(let Ut=0;Ut<ut.length;Ut++){const he=ut[Ut].image[it].image;I?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,he.width,he.height,G,K,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,_t,he.width,he.height,0,G,K,he.data)}}else{I?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,G,K,bt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,_t,G,K,bt[it]);for(let Ut=0;Ut<ut.length;Ut++){const Xt=ut[Ut];I?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,0,0,G,K,Xt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ut+1,_t,G,K,Xt.image[it])}}}p(M)&&m(i.TEXTURE_CUBE_MAP),$.__version=rt.version,M.onUpdate&&M.onUpdate(M)}P.__version=M.version}function At(P,M,O,Y,rt,$){const Pt=s.convert(O.format,O.colorSpace),ft=s.convert(O.type),Lt=x(O.internalFormat,Pt,ft,O.colorSpace),kt=n.get(M),ht=n.get(O);if(ht.__renderTarget=M,!kt.__hasExternalTextures){const bt=Math.max(1,M.width>>$),H=Math.max(1,M.height>>$);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,$,Lt,bt,H,M.depth,0,Pt,ft,null):e.texImage2D(rt,$,Lt,bt,H,0,Pt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),ct(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,rt,ht.__webglTexture,0,xt(M)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,rt,ht.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(P,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,P),M.depthBuffer){const Y=M.depthTexture,rt=Y&&Y.isDepthTexture?Y.type:null,$=v(M.stencilBuffer,rt),Pt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=xt(M);ct(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,$,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,$,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,$,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,P)}else{const Y=M.textures;for(let rt=0;rt<Y.length;rt++){const $=Y[rt],Pt=s.convert($.format,$.colorSpace),ft=s.convert($.type),Lt=x($.internalFormat,Pt,ft,$.colorSpace),kt=xt(M);O&&ct(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Lt,M.width,M.height):ct(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,Lt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(P,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),W(M.depthTexture,0);const rt=Y.__webglTexture,$=xt(M);if(M.depthTexture.format===vs)ct(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(M.depthTexture.format===xs)ct(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Kt(P){const M=n.get(P),O=P.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==P.depthTexture){const Y=P.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const rt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",rt)};Y.addEventListener("dispose",rt),M.__depthDisposeCallback=rt}M.__boundDepthTexture=Y}if(P.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");const Y=P.texture.mipmaps;Y&&Y.length>0?It(M.__webglFramebuffer[0],P):It(M.__webglFramebuffer,P)}else if(O){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),Ft(M.__webglDepthbuffer[Y],P,!1);else{const rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,$)}}else{const Y=P.texture.mipmaps;if(Y&&Y.length>0?e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Ft(M.__webglDepthbuffer,P,!1);else{const rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ue(P,M,O){const Y=n.get(P);M!==void 0&&At(Y.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Kt(P)}function L(P){const M=P.texture,O=n.get(P),Y=n.get(M);P.addEventListener("dispose",E);const rt=P.textures,$=P.isWebGLCubeRenderTarget===!0,Pt=rt.length>1;if(Pt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,r.memory.textures++),$){O.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ft]=[];for(let Lt=0;Lt<M.mipmaps.length;Lt++)O.__webglFramebuffer[ft][Lt]=i.createFramebuffer()}else O.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ft=0;ft<M.mipmaps.length;ft++)O.__webglFramebuffer[ft]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ft=0,Lt=rt.length;ft<Lt;ft++){const kt=n.get(rt[ft]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),r.memory.textures++)}if(P.samples>0&&ct(P)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ft=0;ft<rt.length;ft++){const Lt=rt[ft];O.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ft]);const kt=s.convert(Lt.format,Lt.colorSpace),ht=s.convert(Lt.type),bt=x(Lt.internalFormat,kt,ht,Lt.colorSpace,P.isXRRenderTarget===!0),H=xt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,H,bt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,O.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(O.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Yt(i.TEXTURE_CUBE_MAP,M);for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)At(O.__webglFramebuffer[ft][Lt],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Lt);else At(O.__webglFramebuffer[ft],P,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);p(M)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ft=0,Lt=rt.length;ft<Lt;ft++){const kt=rt[ft],ht=n.get(kt);let bt=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ht.__webglTexture),Yt(bt,kt),At(O.__webglFramebuffer,P,kt,i.COLOR_ATTACHMENT0+ft,bt,0),p(kt)&&m(bt)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ft=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Y.__webglTexture),Yt(ft,M),M.mipmaps&&M.mipmaps.length>0)for(let Lt=0;Lt<M.mipmaps.length;Lt++)At(O.__webglFramebuffer[Lt],P,M,i.COLOR_ATTACHMENT0,ft,Lt);else At(O.__webglFramebuffer,P,M,i.COLOR_ATTACHMENT0,ft,0);p(M)&&m(ft),e.unbindTexture()}P.depthBuffer&&Kt(P)}function at(P){const M=P.textures;for(let O=0,Y=M.length;O<Y;O++){const rt=M[O];if(p(rt)){const $=y(P),Pt=n.get(rt).__webglTexture;e.bindTexture($,Pt),m($),e.unbindTexture()}}}const et=[],Q=[];function nt(P){if(P.samples>0){if(ct(P)===!1){const M=P.textures,O=P.width,Y=P.height;let rt=i.COLOR_BUFFER_BIT;const $=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(P),ft=M.length>1;if(ft)for(let kt=0;kt<M.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const Lt=P.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let kt=0;kt<M.length;kt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[kt]);const ht=n.get(M[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,O,Y,0,0,O,Y,rt,i.NEAREST),l===!0&&(et.length=0,Q.length=0,et.push(i.COLOR_ATTACHMENT0+kt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(et.push($),Q.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Q)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let kt=0;kt<M.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[kt]);const ht=n.get(M[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const M=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function xt(P){return Math.min(a.maxSamples,P.samples)}function ct(P){const M=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function gt(P){const M=r.render.frame;u.get(P)!==M&&(u.set(P,M),P.update())}function Ht(P,M){const O=P.colorSpace,Y=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==Ca&&O!==ni&&(ce.getTransfer(O)===ye?(Y!==nn||rt!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function Gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=X,this.setTexture3D=J,this.setTextureCube=j,this.rebindTextures=ue,this.setupRenderTarget=L,this.updateRenderTargetMipmap=at,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=Kt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ct}function F1(i,t){function e(n,a=ni){let s;const r=ce.getTransfer(a);if(n===Xn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===md)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===dd)return i.BYTE;if(n===fd)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===_c)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Ba)return i.HALF_FLOAT;if(n===gd)return i.ALPHA;if(n===_d)return i.RGB;if(n===nn)return i.RGBA;if(n===vs)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===jr)return i.RED;if(n===yc)return i.RED_INTEGER;if(n===vd)return i.RG;if(n===bc)return i.RG_INTEGER;if(n===Mc)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===wr||n===Er)if(r===ye)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Mr)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Mr)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bl||n===Ml||n===Sl||n===wl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===bl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===El||n===Tl||n===Al)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===El||n===Tl)return r===ye?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Al)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===kl||n===Dl||n===Ll||n===Il||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===Hl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Rl)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kl)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return r===ye?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Wl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Gl)return r===ye?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===jl||n===ql||n===Yl)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Xl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ql)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const O1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B1=`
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

}`;class z1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Dd(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ri({vertexShader:O1,fragmentShader:B1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H1 extends ji{constructor(t,e){super();const n=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",p=new z1,m={},y=e.getContextAttributes();let x=null,v=null;const T=[],b=[],E=new st;let C=null;const S=new Je;S.viewport=new fe;const w=new Je;w.viewport=new fe;const D=[S,w],U=new og;let B=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let lt=T[tt];return lt===void 0&&(lt=new ko,T[tt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(tt){let lt=T[tt];return lt===void 0&&(lt=new ko,T[tt]=lt),lt.getGripSpace()},this.getHand=function(tt){let lt=T[tt];return lt===void 0&&(lt=new ko,T[tt]=lt),lt.getHandSpace()};function W(tt){const lt=b.indexOf(tt.inputSource);if(lt===-1)return;const At=T[lt];At!==void 0&&(At.update(tt.inputSource,tt.frame,c||r),At.dispatchEvent({type:tt.type,data:tt.inputSource}))}function X(){a.removeEventListener("select",W),a.removeEventListener("selectstart",W),a.removeEventListener("selectend",W),a.removeEventListener("squeeze",W),a.removeEventListener("squeezestart",W),a.removeEventListener("squeezeend",W),a.removeEventListener("end",X),a.removeEventListener("inputsourceschange",J);for(let tt=0;tt<T.length;tt++){const lt=b[tt];lt!==null&&(b[tt]=null,T[tt].disconnect(lt))}B=null,Z=null,p.reset();for(const tt in m)delete m[tt];t.setRenderTarget(x),f=null,d=null,h=null,a=null,v=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){s=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(a,e)),h},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(tt){if(a=tt,a!==null){if(x=t.getRenderTarget(),a.addEventListener("select",W),a.addEventListener("selectstart",W),a.addEventListener("selectend",W),a.addEventListener("squeeze",W),a.addEventListener("squeezestart",W),a.addEventListener("squeezeend",W),a.addEventListener("end",X),a.addEventListener("inputsourceschange",J),y.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Ft=null,It=null;y.depth&&(It=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=y.stencil?xs:vs,Ft=y.stencil?_s:Gi);const Kt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:s};h=this.getBinding(),d=h.createProjectionLayer(Kt),a.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new wi(d.textureWidth,d.textureHeight,{format:nn,type:Xn,depthTexture:new kd(d.textureWidth,d.textureHeight,Ft,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const At={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(a,e,At),a.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new wi(f.framebufferWidth,f.framebufferHeight,{format:nn,type:Xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),se.setContext(a),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(tt){for(let lt=0;lt<tt.removed.length;lt++){const At=tt.removed[lt],Ft=b.indexOf(At);Ft>=0&&(b[Ft]=null,T[Ft].disconnect(At))}for(let lt=0;lt<tt.added.length;lt++){const At=tt.added[lt];let Ft=b.indexOf(At);if(Ft===-1){for(let Kt=0;Kt<T.length;Kt++)if(Kt>=b.length){b.push(At),Ft=Kt;break}else if(b[Kt]===null){b[Kt]=At,Ft=Kt;break}if(Ft===-1)break}const It=T[Ft];It&&It.connect(At)}}const j=new k,vt=new k;function wt(tt,lt,At){j.setFromMatrixPosition(lt.matrixWorld),vt.setFromMatrixPosition(At.matrixWorld);const Ft=j.distanceTo(vt),It=lt.projectionMatrix.elements,Kt=At.projectionMatrix.elements,ue=It[14]/(It[10]-1),L=It[14]/(It[10]+1),at=(It[9]+1)/It[5],et=(It[9]-1)/It[5],Q=(It[8]-1)/It[0],nt=(Kt[8]+1)/Kt[0],xt=ue*Q,ct=ue*nt,gt=Ft/(-Q+nt),Ht=gt*-Q;if(lt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Ht),tt.translateZ(gt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),It[10]===-1)tt.projectionMatrix.copy(lt.projectionMatrix),tt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Gt=ue+gt,P=L+gt,M=xt-Ht,O=ct+(Ft-Ht),Y=at*L/P*Gt,rt=et*L/P*Gt;tt.projectionMatrix.makePerspective(M,O,Y,rt,Gt,P),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function Ct(tt,lt){lt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(lt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(a===null)return;let lt=tt.near,At=tt.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(At=p.depthFar)),U.near=w.near=S.near=lt,U.far=w.far=S.far=At,(B!==U.near||Z!==U.far)&&(a.updateRenderState({depthNear:U.near,depthFar:U.far}),B=U.near,Z=U.far),U.layers.mask=tt.layers.mask|6,S.layers.mask=U.layers.mask&3,w.layers.mask=U.layers.mask&5;const Ft=tt.parent,It=U.cameras;Ct(U,Ft);for(let Kt=0;Kt<It.length;Kt++)Ct(It[Kt],Ft);It.length===2?wt(U,S,w):U.projectionMatrix.copy(S.projectionMatrix),Yt(tt,U,Ft)};function Yt(tt,lt,At){At===null?tt.matrix.copy(lt.matrixWorld):(tt.matrix.copy(At.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(lt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(lt.projectionMatrix),tt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ys*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(tt){l=tt,d!==null&&(d.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(tt){return m[tt]};let ee=null;function oe(tt,lt){if(u=lt.getViewerPose(c||r),g=lt,u!==null){const At=u.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Ft=!1;At.length!==U.cameras.length&&(U.cameras.length=0,Ft=!0);for(let L=0;L<At.length;L++){const at=At[L];let et=null;if(f!==null)et=f.getViewport(at);else{const nt=h.getViewSubImage(d,at);et=nt.viewport,L===0&&(t.setRenderTargetTextures(v,nt.colorTexture,nt.depthStencilTexture),t.setRenderTarget(v))}let Q=D[L];Q===void 0&&(Q=new Je,Q.layers.enable(L),Q.viewport=new fe,D[L]=Q),Q.matrix.fromArray(at.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(at.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(et.x,et.y,et.width,et.height),L===0&&(U.matrix.copy(Q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Ft===!0&&U.cameras.push(Q)}const It=a.enabledFeatures;if(It&&It.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&_){h=n.getBinding();const L=h.getDepthInformation(At[0]);L&&L.isValid&&L.texture&&p.init(L,a.renderState)}if(It&&It.includes("camera-access")&&_){t.state.unbindTexture(),h=n.getBinding();for(let L=0;L<At.length;L++){const at=At[L].camera;if(at){let et=m[at];et||(et=new Dd,m[at]=et);const Q=h.getCameraImage(at);et.sourceTexture=Q}}}}for(let At=0;At<T.length;At++){const Ft=b[At],It=T[At];Ft!==null&&It!==void 0&&It.update(Ft,lt,c||r)}ee&&ee(tt,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const se=new Yd;se.setAnimationLoop(oe),this.setAnimationLoop=function(tt){ee=tt},this.dispose=function(){}}}const Ni=new mn,G1=new me;function V1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Ed(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function a(p,m,y,x,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),h(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(s(p,m),g(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),_(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),x=y.envMap,v=y.envMapRotation;x&&(p.envMap.value=x,Ni.copy(v),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),p.envMapRotation.value.setFromMatrix4(G1.makeRotationFromEuler(Ni)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=x*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===sn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function W1(i,t,e,n){let a={},s={},r=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function c(y,x){let v=a[y.id];v===void 0&&(g(y),v=u(y),a[y.id]=v,y.addEventListener("dispose",p));const T=x.program;n.updateUBOMapping(y,T);const b=t.render.frame;s[y.id]!==b&&(d(y),s[y.id]=b)}function u(y){const x=h();y.__bindingPointIndex=x;const v=i.createBuffer(),T=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function h(){for(let y=0;y<o;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=a[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let b=0,E=v.length;b<E;b++){const C=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,w=C.length;S<w;S++){const D=C[S];if(f(D,b,S,T)===!0){const U=D.__offset,B=Array.isArray(D.value)?D.value:[D.value];let Z=0;for(let W=0;W<B.length;W++){const X=B[W],J=_(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+Z,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,Z),Z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,v,T){const b=y.value,E=x+"_"+v;if(T[E]===void 0)return typeof b=="number"||typeof b=="boolean"?T[E]=b:T[E]=b.clone(),!0;{const C=T[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return T[E]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(y){const x=y.uniforms;let v=0;const T=16;for(let E=0,C=x.length;E<C;E++){const S=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,D=S.length;w<D;w++){const U=S[w],B=Array.isArray(U.value)?U.value:[U.value];for(let Z=0,W=B.length;Z<W;Z++){const X=B[Z],J=_(X),j=v%T,vt=j%J.boundary,wt=j+vt;v+=vt,wt!==0&&T-wt<J.storage&&(v+=T-wt),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=J.storage}}}const b=v%T;return b>0&&(v+=T-b),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function p(y){const x=y.target;x.removeEventListener("dispose",p);const v=r.indexOf(x.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(a[x.id]),delete a[x.id],delete s[x.id]}function m(){for(const y in a)i.deleteBuffer(a[y]);r=[],a={},s={}}return{bind:l,update:c,dispose:m}}class X1{constructor(t={}){const{canvas:e=jp(),context:n=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let T=!1;this._outputColorSpace=He;let b=0,E=0,C=null,S=-1,w=null;const D=new fe,U=new fe;let B=null;const Z=new Tt(0);let W=0,X=e.width,J=e.height,j=1,vt=null,wt=null;const Ct=new fe(0,0,X,J),Yt=new fe(0,0,X,J);let ee=!1;const oe=new Pc;let se=!1,tt=!1;const lt=new me,At=new k,Ft=new fe,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kt=!1;function ue(){return C===null?j:1}let L=n;function at(R,N){return e.getContext(R,N)}try{const R={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${gc}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",ut,!1),L===null){const N="webgl2";if(L=at(N,R),L===null)throw at(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let et,Q,nt,xt,ct,gt,Ht,Gt,P,M,O,Y,rt,$,Pt,ft,Lt,kt,ht,bt,H,G,K,_t;function I(){et=new ex(L),et.init(),G=new F1(L,et),Q=new Yv(L,et,t,G),nt=new U1(L,et),Q.reversedDepthBuffer&&d&&nt.buffers.depth.setReversed(!0),xt=new ax(L),ct=new M1,gt=new N1(L,et,nt,ct,Q,G,xt),Ht=new $v(v),Gt=new tx(v),P=new ug(L),K=new jv(L,P),M=new nx(L,P,xt,K),O=new rx(L,M,P,xt),ht=new sx(L,Q,gt),ft=new Kv(ct),Y=new b1(v,Ht,Gt,et,Q,K,ft),rt=new V1(v,ct),$=new w1,Pt=new P1(et),kt=new Xv(v,Ht,Gt,nt,O,f,l),Lt=new L1(v,O,Q),_t=new W1(L,xt,Q,nt),bt=new qv(L,et,xt),H=new ix(L,et,xt),xt.programs=Y.programs,v.capabilities=Q,v.extensions=et,v.properties=ct,v.renderLists=$,v.shadowMap=Lt,v.state=nt,v.info=xt}I();const ot=new H1(v,L);this.xr=ot,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=et.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=et.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(R){R!==void 0&&(j=R,this.setSize(X,J,!1))},this.getSize=function(R){return R.set(X,J)},this.setSize=function(R,N,V=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=R,J=N,e.width=Math.floor(R*j),e.height=Math.floor(N*j),V===!0&&(e.style.width=R+"px",e.style.height=N+"px"),this.setViewport(0,0,R,N)},this.getDrawingBufferSize=function(R){return R.set(X*j,J*j).floor()},this.setDrawingBufferSize=function(R,N,V){X=R,J=N,j=V,e.width=Math.floor(R*V),e.height=Math.floor(N*V),this.setViewport(0,0,R,N)},this.getCurrentViewport=function(R){return R.copy(D)},this.getViewport=function(R){return R.copy(Ct)},this.setViewport=function(R,N,V,q){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,N,V,q),nt.viewport(D.copy(Ct).multiplyScalar(j).round())},this.getScissor=function(R){return R.copy(Yt)},this.setScissor=function(R,N,V,q){R.isVector4?Yt.set(R.x,R.y,R.z,R.w):Yt.set(R,N,V,q),nt.scissor(U.copy(Yt).multiplyScalar(j).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(R){nt.setScissorTest(ee=R)},this.setOpaqueSort=function(R){vt=R},this.setTransparentSort=function(R){wt=R},this.getClearColor=function(R){return R.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(R=!0,N=!0,V=!0){let q=0;if(R){let F=!1;if(C!==null){const dt=C.texture.format;F=dt===Mc||dt===bc||dt===yc}if(F){const dt=C.texture.type,Et=dt===Xn||dt===Gi||dt===gs||dt===_s||dt===vc||dt===xc,Nt=kt.getClearColor(),Dt=kt.getClearAlpha(),Vt=Nt.r,qt=Nt.g,Bt=Nt.b;Et?(g[0]=Vt,g[1]=qt,g[2]=Bt,g[3]=Dt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Vt,_[1]=qt,_[2]=Bt,_[3]=Dt,L.clearBufferiv(L.COLOR,0,_))}else q|=L.COLOR_BUFFER_BIT}N&&(q|=L.DEPTH_BUFFER_BIT),V&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),kt.dispose(),$.dispose(),Pt.dispose(),ct.dispose(),Ht.dispose(),Gt.dispose(),O.dispose(),K.dispose(),_t.dispose(),Y.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",on),ot.removeEventListener("sessionend",qe),Tn.stop()};function pt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=xt.autoReset,N=Lt.enabled,V=Lt.autoUpdate,q=Lt.needsUpdate,F=Lt.type;I(),xt.autoReset=R,Lt.enabled=N,Lt.autoUpdate=V,Lt.needsUpdate=q,Lt.type=F}function ut(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function it(R){const N=R.target;N.removeEventListener("dispose",it),Ut(N)}function Ut(R){Xt(R),ct.remove(R)}function Xt(R){const N=ct.get(R).programs;N!==void 0&&(N.forEach(function(V){Y.releaseProgram(V)}),R.isShaderMaterial&&Y.releaseShaderCache(R))}this.renderBufferDirect=function(R,N,V,q,F,dt){N===null&&(N=It);const Et=F.isMesh&&F.matrixWorld.determinant()<0,Nt=B0(R,N,V,q,F);nt.setMaterial(q,Et);let Dt=V.index,Vt=1;if(q.wireframe===!0){if(Dt=M.getWireframeAttribute(V),Dt===void 0)return;Vt=2}const qt=V.drawRange,Bt=V.attributes.position;let ae=qt.start*Vt,ve=(qt.start+qt.count)*Vt;dt!==null&&(ae=Math.max(ae,dt.start*Vt),ve=Math.min(ve,(dt.start+dt.count)*Vt)),Dt!==null?(ae=Math.max(ae,0),ve=Math.min(ve,Dt.count)):Bt!=null&&(ae=Math.max(ae,0),ve=Math.min(ve,Bt.count));const Pe=ve-ae;if(Pe<0||Pe===1/0)return;K.setup(F,q,Nt,V,Dt);let Ee,Se=bt;if(Dt!==null&&(Ee=P.get(Dt),Se=H,Se.setIndex(Ee)),F.isMesh)q.wireframe===!0?(nt.setLineWidth(q.wireframeLinewidth*ue()),Se.setMode(L.LINES)):Se.setMode(L.TRIANGLES);else if(F.isLine){let zt=q.linewidth;zt===void 0&&(zt=1),nt.setLineWidth(zt*ue()),F.isLineSegments?Se.setMode(L.LINES):F.isLineLoop?Se.setMode(L.LINE_LOOP):Se.setMode(L.LINE_STRIP)}else F.isPoints?Se.setMode(L.POINTS):F.isSprite&&Se.setMode(L.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Ms("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Se.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Se.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const zt=F._multiDrawStarts,Ae=F._multiDrawCounts,le=F._multiDrawCount,ln=Dt?P.get(Dt).bytesPerElement:1,Ki=ct.get(q).currentProgram.getUniforms();for(let cn=0;cn<le;cn++)Ki.setValue(L,"_gl_DrawID",cn),Se.render(zt[cn]/ln,Ae[cn])}else if(F.isInstancedMesh)Se.renderInstances(ae,Pe,F.count);else if(V.isInstancedBufferGeometry){const zt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ae=Math.min(V.instanceCount,zt);Se.renderInstances(ae,Pe,Ae)}else Se.render(ae,Pe)};function he(R,N,V){R.transparent===!0&&R.side===ke&&R.forceSinglePass===!1?(R.side=sn,R.needsUpdate=!0,Ns(R,N,V),R.side=Si,R.needsUpdate=!0,Ns(R,N,V),R.side=ke):Ns(R,N,V)}this.compile=function(R,N,V=null){V===null&&(V=R),m=Pt.get(V),m.init(N),x.push(m),V.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),R!==V&&R.traverseVisible(function(F){F.isLight&&F.layers.test(N.layers)&&(m.pushLight(F),F.castShadow&&m.pushShadow(F))}),m.setupLights();const q=new Set;return R.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const dt=F.material;if(dt)if(Array.isArray(dt))for(let Et=0;Et<dt.length;Et++){const Nt=dt[Et];he(Nt,V,F),q.add(Nt)}else he(dt,V,F),q.add(dt)}),m=x.pop(),q},this.compileAsync=function(R,N,V=null){const q=this.compile(R,N,V);return new Promise(F=>{function dt(){if(q.forEach(function(Et){ct.get(Et).currentProgram.isReady()&&q.delete(Et)}),q.size===0){F(R);return}setTimeout(dt,10)}et.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let te=null;function De(R){te&&te(R)}function on(){Tn.stop()}function qe(){Tn.start()}const Tn=new Yd;Tn.setAnimationLoop(De),typeof self<"u"&&Tn.setContext(self),this.setAnimationLoop=function(R){te=R,ot.setAnimationLoop(R),R===null?Tn.stop():Tn.start()},ot.addEventListener("sessionstart",on),ot.addEventListener("sessionend",qe),this.render=function(R,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),R.isScene===!0&&R.onBeforeRender(v,R,N,C),m=Pt.get(R,x.length),m.init(N),x.push(m),lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),oe.setFromProjectionMatrix(lt,Vn,N.reversedDepth),tt=this.localClippingEnabled,se=ft.init(this.clippingPlanes,tt),p=$.get(R,y.length),p.init(),y.push(p),ot.enabled===!0&&ot.isPresenting===!0){const dt=v.xr.getDepthSensingMesh();dt!==null&&oo(dt,N,-1/0,v.sortObjects)}oo(R,N,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(vt,wt),Kt=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Kt&&kt.addToRenderList(p,R),this.info.render.frame++,se===!0&&ft.beginShadows();const V=m.state.shadowsArray;Lt.render(V,R,N),se===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,F=p.transmissive;if(m.setupLights(),N.isArrayCamera){const dt=N.cameras;if(F.length>0)for(let Et=0,Nt=dt.length;Et<Nt;Et++){const Dt=dt[Et];au(q,F,R,Dt)}Kt&&kt.render(R);for(let Et=0,Nt=dt.length;Et<Nt;Et++){const Dt=dt[Et];iu(p,R,Dt,Dt.viewport)}}else F.length>0&&au(q,F,R,N),Kt&&kt.render(R),iu(p,R,N);C!==null&&E===0&&(gt.updateMultisampleRenderTarget(C),gt.updateRenderTargetMipmap(C)),R.isScene===!0&&R.onAfterRender(v,R,N),K.resetDefaultState(),S=-1,w=null,x.pop(),x.length>0?(m=x[x.length-1],se===!0&&ft.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function oo(R,N,V,q){if(R.visible===!1)return;if(R.layers.test(N.layers)){if(R.isGroup)V=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(N);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||oe.intersectsSprite(R)){q&&Ft.setFromMatrixPosition(R.matrixWorld).applyMatrix4(lt);const Et=O.update(R),Nt=R.material;Nt.visible&&p.push(R,Et,Nt,V,Ft.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||oe.intersectsObject(R))){const Et=O.update(R),Nt=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ft.copy(R.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Ft.copy(Et.boundingSphere.center)),Ft.applyMatrix4(R.matrixWorld).applyMatrix4(lt)),Array.isArray(Nt)){const Dt=Et.groups;for(let Vt=0,qt=Dt.length;Vt<qt;Vt++){const Bt=Dt[Vt],ae=Nt[Bt.materialIndex];ae&&ae.visible&&p.push(R,Et,ae,V,Ft.z,Bt)}}else Nt.visible&&p.push(R,Et,Nt,V,Ft.z,null)}}const dt=R.children;for(let Et=0,Nt=dt.length;Et<Nt;Et++)oo(dt[Et],N,V,q)}function iu(R,N,V,q){const F=R.opaque,dt=R.transmissive,Et=R.transparent;m.setupLightsView(V),se===!0&&ft.setGlobalState(v.clippingPlanes,V),q&&nt.viewport(D.copy(q)),F.length>0&&Us(F,N,V),dt.length>0&&Us(dt,N,V),Et.length>0&&Us(Et,N,V),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function au(R,N,V,q){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new wi(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Ba:Xn,minFilter:Hn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const dt=m.state.transmissionRenderTarget[q.id],Et=q.viewport||D;dt.setSize(Et.z*v.transmissionResolutionScale,Et.w*v.transmissionResolutionScale);const Nt=v.getRenderTarget(),Dt=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(dt),v.getClearColor(Z),W=v.getClearAlpha(),W<1&&v.setClearColor(16777215,.5),v.clear(),Kt&&kt.render(V);const qt=v.toneMapping;v.toneMapping=xi;const Bt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),se===!0&&ft.setGlobalState(v.clippingPlanes,q),Us(R,V,q),gt.updateMultisampleRenderTarget(dt),gt.updateRenderTargetMipmap(dt),et.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let ve=0,Pe=N.length;ve<Pe;ve++){const Ee=N[ve],Se=Ee.object,zt=Ee.geometry,Ae=Ee.material,le=Ee.group;if(Ae.side===ke&&Se.layers.test(q.layers)){const ln=Ae.side;Ae.side=sn,Ae.needsUpdate=!0,su(Se,V,q,zt,Ae,le),Ae.side=ln,Ae.needsUpdate=!0,ae=!0}}ae===!0&&(gt.updateMultisampleRenderTarget(dt),gt.updateRenderTargetMipmap(dt))}v.setRenderTarget(Nt,Dt,Vt),v.setClearColor(Z,W),Bt!==void 0&&(q.viewport=Bt),v.toneMapping=qt}function Us(R,N,V){const q=N.isScene===!0?N.overrideMaterial:null;for(let F=0,dt=R.length;F<dt;F++){const Et=R[F],Nt=Et.object,Dt=Et.geometry,Vt=Et.group;let qt=Et.material;qt.allowOverride===!0&&q!==null&&(qt=q),Nt.layers.test(V.layers)&&su(Nt,N,V,Dt,qt,Vt)}}function su(R,N,V,q,F,dt){R.onBeforeRender(v,N,V,q,F,dt),R.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),F.onBeforeRender(v,N,V,q,R,dt),F.transparent===!0&&F.side===ke&&F.forceSinglePass===!1?(F.side=sn,F.needsUpdate=!0,v.renderBufferDirect(V,N,q,F,R,dt),F.side=Si,F.needsUpdate=!0,v.renderBufferDirect(V,N,q,F,R,dt),F.side=ke):v.renderBufferDirect(V,N,q,F,R,dt),R.onAfterRender(v,N,V,q,F,dt)}function Ns(R,N,V){N.isScene!==!0&&(N=It);const q=ct.get(R),F=m.state.lights,dt=m.state.shadowsArray,Et=F.state.version,Nt=Y.getParameters(R,F.state,dt,N,V),Dt=Y.getProgramCacheKey(Nt);let Vt=q.programs;q.environment=R.isMeshStandardMaterial?N.environment:null,q.fog=N.fog,q.envMap=(R.isMeshStandardMaterial?Gt:Ht).get(R.envMap||q.environment),q.envMapRotation=q.environment!==null&&R.envMap===null?N.environmentRotation:R.envMapRotation,Vt===void 0&&(R.addEventListener("dispose",it),Vt=new Map,q.programs=Vt);let qt=Vt.get(Dt);if(qt!==void 0){if(q.currentProgram===qt&&q.lightsStateVersion===Et)return ou(R,Nt),qt}else Nt.uniforms=Y.getUniforms(R),R.onBeforeCompile(Nt,v),qt=Y.acquireProgram(Nt,Dt),Vt.set(Dt,qt),q.uniforms=Nt.uniforms;const Bt=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Bt.clippingPlanes=ft.uniform),ou(R,Nt),q.needsLights=H0(R),q.lightsStateVersion=Et,q.needsLights&&(Bt.ambientLightColor.value=F.state.ambient,Bt.lightProbe.value=F.state.probe,Bt.directionalLights.value=F.state.directional,Bt.directionalLightShadows.value=F.state.directionalShadow,Bt.spotLights.value=F.state.spot,Bt.spotLightShadows.value=F.state.spotShadow,Bt.rectAreaLights.value=F.state.rectArea,Bt.ltc_1.value=F.state.rectAreaLTC1,Bt.ltc_2.value=F.state.rectAreaLTC2,Bt.pointLights.value=F.state.point,Bt.pointLightShadows.value=F.state.pointShadow,Bt.hemisphereLights.value=F.state.hemi,Bt.directionalShadowMap.value=F.state.directionalShadowMap,Bt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Bt.spotShadowMap.value=F.state.spotShadowMap,Bt.spotLightMatrix.value=F.state.spotLightMatrix,Bt.spotLightMap.value=F.state.spotLightMap,Bt.pointShadowMap.value=F.state.pointShadowMap,Bt.pointShadowMatrix.value=F.state.pointShadowMatrix),q.currentProgram=qt,q.uniformsList=null,qt}function ru(R){if(R.uniformsList===null){const N=R.currentProgram.getUniforms();R.uniformsList=Tr.seqWithValue(N.seq,R.uniforms)}return R.uniformsList}function ou(R,N){const V=ct.get(R);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.batchingColor=N.batchingColor,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function B0(R,N,V,q,F){N.isScene!==!0&&(N=It),gt.resetTextureUnits();const dt=N.fog,Et=q.isMeshStandardMaterial?N.environment:null,Nt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ca,Dt=(q.isMeshStandardMaterial?Gt:Ht).get(q.envMap||Et),Vt=q.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,qt=!!V.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Bt=!!V.morphAttributes.position,ae=!!V.morphAttributes.normal,ve=!!V.morphAttributes.color;let Pe=xi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Pe=v.toneMapping);const Ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Se=Ee!==void 0?Ee.length:0,zt=ct.get(q),Ae=m.state.lights;if(se===!0&&(tt===!0||R!==w)){const Ye=R===w&&q.id===S;ft.setState(q,R,Ye)}let le=!1;q.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Ae.state.version||zt.outputColorSpace!==Nt||F.isBatchedMesh&&zt.batching===!1||!F.isBatchedMesh&&zt.batching===!0||F.isBatchedMesh&&zt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&zt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&zt.instancing===!1||!F.isInstancedMesh&&zt.instancing===!0||F.isSkinnedMesh&&zt.skinning===!1||!F.isSkinnedMesh&&zt.skinning===!0||F.isInstancedMesh&&zt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&zt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&zt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&zt.instancingMorph===!1&&F.morphTexture!==null||zt.envMap!==Dt||q.fog===!0&&zt.fog!==dt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ft.numPlanes||zt.numIntersection!==ft.numIntersection)||zt.vertexAlphas!==Vt||zt.vertexTangents!==qt||zt.morphTargets!==Bt||zt.morphNormals!==ae||zt.morphColors!==ve||zt.toneMapping!==Pe||zt.morphTargetsCount!==Se)&&(le=!0):(le=!0,zt.__version=q.version);let ln=zt.currentProgram;le===!0&&(ln=Ns(q,N,F));let Ki=!1,cn=!1,Va=!1;const Re=ln.getUniforms(),vn=zt.uniforms;if(nt.useProgram(ln.program)&&(Ki=!0,cn=!0,Va=!0),q.id!==S&&(S=q.id,cn=!0),Ki||w!==R){nt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Re.setValue(L,"projectionMatrix",R.projectionMatrix),Re.setValue(L,"viewMatrix",R.matrixWorldInverse);const Ze=Re.map.cameraPosition;Ze!==void 0&&Ze.setValue(L,At.setFromMatrixPosition(R.matrixWorld)),Q.logarithmicDepthBuffer&&Re.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Re.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),w!==R&&(w=R,cn=!0,Va=!0)}if(F.isSkinnedMesh){Re.setOptional(L,F,"bindMatrix"),Re.setOptional(L,F,"bindMatrixInverse");const Ye=F.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Re.setValue(L,"boneTexture",Ye.boneTexture,gt))}F.isBatchedMesh&&(Re.setOptional(L,F,"batchingTexture"),Re.setValue(L,"batchingTexture",F._matricesTexture,gt),Re.setOptional(L,F,"batchingIdTexture"),Re.setValue(L,"batchingIdTexture",F._indirectTexture,gt),Re.setOptional(L,F,"batchingColorTexture"),F._colorsTexture!==null&&Re.setValue(L,"batchingColorTexture",F._colorsTexture,gt));const xn=V.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ht.update(F,V,ln),(cn||zt.receiveShadow!==F.receiveShadow)&&(zt.receiveShadow=F.receiveShadow,Re.setValue(L,"receiveShadow",F.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(vn.envMap.value=Dt,vn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&N.environment!==null&&(vn.envMapIntensity.value=N.environmentIntensity),cn&&(Re.setValue(L,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&z0(vn,Va),dt&&q.fog===!0&&rt.refreshFogUniforms(vn,dt),rt.refreshMaterialUniforms(vn,q,j,J,m.state.transmissionRenderTarget[R.id]),Tr.upload(L,ru(zt),vn,gt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Tr.upload(L,ru(zt),vn,gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Re.setValue(L,"center",F.center),Re.setValue(L,"modelViewMatrix",F.modelViewMatrix),Re.setValue(L,"normalMatrix",F.normalMatrix),Re.setValue(L,"modelMatrix",F.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ye=q.uniformsGroups;for(let Ze=0,lo=Ye.length;Ze<lo;Ze++){const Pi=Ye[Ze];_t.update(Pi,ln),_t.bind(Pi,ln)}}return ln}function z0(R,N){R.ambientLightColor.needsUpdate=N,R.lightProbe.needsUpdate=N,R.directionalLights.needsUpdate=N,R.directionalLightShadows.needsUpdate=N,R.pointLights.needsUpdate=N,R.pointLightShadows.needsUpdate=N,R.spotLights.needsUpdate=N,R.spotLightShadows.needsUpdate=N,R.rectAreaLights.needsUpdate=N,R.hemisphereLights.needsUpdate=N}function H0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(R,N,V){const q=ct.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ct.get(R.texture).__webglTexture=N,ct.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:V,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,N){const V=ct.get(R);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0};const G0=L.createFramebuffer();this.setRenderTarget=function(R,N=0,V=0){C=R,b=N,E=V;let q=!0,F=null,dt=!1,Et=!1;if(R){const Dt=ct.get(R);if(Dt.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(Dt.__webglFramebuffer===void 0)gt.setupRenderTarget(R);else if(Dt.__hasExternalTextures)gt.rebindTextures(R,ct.get(R.texture).__webglTexture,ct.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Bt=R.depthTexture;if(Dt.__boundDepthTexture!==Bt){if(Bt!==null&&ct.has(Bt)&&(R.width!==Bt.image.width||R.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(R)}}const Vt=R.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Et=!0);const qt=ct.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qt[N])?F=qt[N][V]:F=qt[N],dt=!0):R.samples>0&&gt.useMultisampledRTT(R)===!1?F=ct.get(R).__webglMultisampledFramebuffer:Array.isArray(qt)?F=qt[V]:F=qt,D.copy(R.viewport),U.copy(R.scissor),B=R.scissorTest}else D.copy(Ct).multiplyScalar(j).floor(),U.copy(Yt).multiplyScalar(j).floor(),B=ee;if(V!==0&&(F=G0),nt.bindFramebuffer(L.FRAMEBUFFER,F)&&q&&nt.drawBuffers(R,F),nt.viewport(D),nt.scissor(U),nt.setScissorTest(B),dt){const Dt=ct.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Dt.__webglTexture,V)}else if(Et){const Dt=N;for(let Vt=0;Vt<R.textures.length;Vt++){const qt=ct.get(R.textures[Vt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Vt,qt.__webglTexture,V,Dt)}}else if(R!==null&&V!==0){const Dt=ct.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Dt.__webglTexture,V)}S=-1},this.readRenderTargetPixels=function(R,N,V,q,F,dt,Et,Nt=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt){nt.bindFramebuffer(L.FRAMEBUFFER,Dt);try{const Vt=R.textures[Nt],qt=Vt.format,Bt=Vt.type;if(!Q.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=R.width-q&&V>=0&&V<=R.height-F&&(R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Nt),L.readPixels(N,V,q,F,G.convert(qt),G.convert(Bt),dt))}finally{const Vt=C!==null?ct.get(C).__webglFramebuffer:null;nt.bindFramebuffer(L.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(R,N,V,q,F,dt,Et,Nt=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=ct.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt)if(N>=0&&N<=R.width-q&&V>=0&&V<=R.height-F){nt.bindFramebuffer(L.FRAMEBUFFER,Dt);const Vt=R.textures[Nt],qt=Vt.format,Bt=Vt.type;if(!Q.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ae=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),R.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Nt),L.readPixels(N,V,q,F,G.convert(qt),G.convert(Bt),0);const ve=C!==null?ct.get(C).__webglFramebuffer:null;nt.bindFramebuffer(L.FRAMEBUFFER,ve);const Pe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await qp(L,Pe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ae),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.deleteBuffer(ae),L.deleteSync(Pe),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,N=null,V=0){const q=Math.pow(2,-V),F=Math.floor(R.image.width*q),dt=Math.floor(R.image.height*q),Et=N!==null?N.x:0,Nt=N!==null?N.y:0;gt.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,Et,Nt,F,dt),nt.unbindTexture()};const V0=L.createFramebuffer(),W0=L.createFramebuffer();this.copyTextureToTexture=function(R,N,V=null,q=null,F=0,dt=null){dt===null&&(F!==0?(Ms("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),dt=F,F=0):dt=0);let Et,Nt,Dt,Vt,qt,Bt,ae,ve,Pe;const Ee=R.isCompressedTexture?R.mipmaps[dt]:R.image;if(V!==null)Et=V.max.x-V.min.x,Nt=V.max.y-V.min.y,Dt=V.isBox3?V.max.z-V.min.z:1,Vt=V.min.x,qt=V.min.y,Bt=V.isBox3?V.min.z:0;else{const xn=Math.pow(2,-F);Et=Math.floor(Ee.width*xn),Nt=Math.floor(Ee.height*xn),R.isDataArrayTexture?Dt=Ee.depth:R.isData3DTexture?Dt=Math.floor(Ee.depth*xn):Dt=1,Vt=0,qt=0,Bt=0}q!==null?(ae=q.x,ve=q.y,Pe=q.z):(ae=0,ve=0,Pe=0);const Se=G.convert(N.format),zt=G.convert(N.type);let Ae;N.isData3DTexture?(gt.setTexture3D(N,0),Ae=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(gt.setTexture2DArray(N,0),Ae=L.TEXTURE_2D_ARRAY):(gt.setTexture2D(N,0),Ae=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const le=L.getParameter(L.UNPACK_ROW_LENGTH),ln=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ki=L.getParameter(L.UNPACK_SKIP_PIXELS),cn=L.getParameter(L.UNPACK_SKIP_ROWS),Va=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ee.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ee.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Vt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Bt);const Re=R.isDataArrayTexture||R.isData3DTexture,vn=N.isDataArrayTexture||N.isData3DTexture;if(R.isDepthTexture){const xn=ct.get(R),Ye=ct.get(N),Ze=ct.get(xn.__renderTarget),lo=ct.get(Ye.__renderTarget);nt.bindFramebuffer(L.READ_FRAMEBUFFER,Ze.__webglFramebuffer),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,lo.__webglFramebuffer);for(let Pi=0;Pi<Dt;Pi++)Re&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(R).__webglTexture,F,Bt+Pi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ct.get(N).__webglTexture,dt,Pe+Pi)),L.blitFramebuffer(Vt,qt,Et,Nt,ae,ve,Et,Nt,L.DEPTH_BUFFER_BIT,L.NEAREST);nt.bindFramebuffer(L.READ_FRAMEBUFFER,null),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(F!==0||R.isRenderTargetTexture||ct.has(R)){const xn=ct.get(R),Ye=ct.get(N);nt.bindFramebuffer(L.READ_FRAMEBUFFER,V0),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,W0);for(let Ze=0;Ze<Dt;Ze++)Re?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,xn.__webglTexture,F,Bt+Ze):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xn.__webglTexture,F),vn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ye.__webglTexture,dt,Pe+Ze):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ye.__webglTexture,dt),F!==0?L.blitFramebuffer(Vt,qt,Et,Nt,ae,ve,Et,Nt,L.COLOR_BUFFER_BIT,L.NEAREST):vn?L.copyTexSubImage3D(Ae,dt,ae,ve,Pe+Ze,Vt,qt,Et,Nt):L.copyTexSubImage2D(Ae,dt,ae,ve,Vt,qt,Et,Nt);nt.bindFramebuffer(L.READ_FRAMEBUFFER,null),nt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else vn?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Ae,dt,ae,ve,Pe,Et,Nt,Dt,Se,zt,Ee.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Ae,dt,ae,ve,Pe,Et,Nt,Dt,Se,Ee.data):L.texSubImage3D(Ae,dt,ae,ve,Pe,Et,Nt,Dt,Se,zt,Ee):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,dt,ae,ve,Et,Nt,Se,zt,Ee.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,dt,ae,ve,Ee.width,Ee.height,Se,Ee.data):L.texSubImage2D(L.TEXTURE_2D,dt,ae,ve,Et,Nt,Se,zt,Ee);L.pixelStorei(L.UNPACK_ROW_LENGTH,le),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ln),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ki),L.pixelStorei(L.UNPACK_SKIP_ROWS,cn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Va),dt===0&&N.generateMipmaps&&L.generateMipmap(Ae),nt.unbindTexture()},this.initRenderTarget=function(R){ct.get(R).__webglFramebuffer===void 0&&gt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?gt.setTextureCube(R,0):R.isData3DTexture?gt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?gt.setTexture2DArray(R,0):gt.setTexture2D(R,0),nt.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,nt.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}var fs=function(){var i=0,t=document.createElement("div");t.style.cssText="position:fixed;top:0;left:0;cursor:pointer;opacity:0.9;z-index:10000",t.addEventListener("click",function(u){u.preventDefault(),n(++i%t.children.length)},!1);function e(u){return t.appendChild(u.dom),u}function n(u){for(var h=0;h<t.children.length;h++)t.children[h].style.display=h===u?"block":"none";i=u}var a=(performance||Date).now(),s=a,r=0,o=e(new fs.Panel("FPS","#0ff","#002")),l=e(new fs.Panel("MS","#0f0","#020"));if(self.performance&&self.performance.memory)var c=e(new fs.Panel("MB","#f08","#201"));return n(0),{REVISION:16,dom:t,addPanel:e,showPanel:n,begin:function(){a=(performance||Date).now()},end:function(){r++;var u=(performance||Date).now();if(l.update(u-a,200),u>=s+1e3&&(o.update(r*1e3/(u-s),100),s=u,r=0,c)){var h=performance.memory;c.update(h.usedJSHeapSize/1048576,h.jsHeapSizeLimit/1048576)}return u},update:function(){a=this.end()},domElement:t,setMode:n}};fs.Panel=function(i,t,e){var n=1/0,a=0,s=Math.round,r=s(window.devicePixelRatio||1),o=80*r,l=48*r,c=3*r,u=2*r,h=3*r,d=15*r,f=74*r,g=30*r,_=document.createElement("canvas");_.width=o,_.height=l,_.style.cssText="width:80px;height:48px";var p=_.getContext("2d");return p.font="bold "+9*r+"px Helvetica,Arial,sans-serif",p.textBaseline="top",p.fillStyle=e,p.fillRect(0,0,o,l),p.fillStyle=t,p.fillText(i,c,u),p.fillRect(h,d,f,g),p.fillStyle=e,p.globalAlpha=.9,p.fillRect(h,d,f,g),{dom:_,update:function(m,y){n=Math.min(n,m),a=Math.max(a,m),p.fillStyle=e,p.globalAlpha=1,p.fillRect(0,0,o,d),p.fillStyle=t,p.fillText(s(m)+" "+i+" ("+s(n)+"-"+s(a)+")",c,u),p.drawImage(_,h+r,d,f-r,g,h,d,f-r,g),p.fillRect(h+f-r,d,r,g),p.fillStyle=e,p.globalAlpha=.9,p.fillRect(h+f-r,d,r,s((1-m/y)*g))}}};function _e(i){let t=i>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function En(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function gn(i){const t=new Pd(i);return t.wrapS=si,t.wrapT=si,t.colorSpace=He,t.anisotropy=8,t}function j1(){const[e,n]=En(256,512),a=_e(11);n.fillStyle="#f4f4f4",n.fillRect(0,0,256,512);for(let s=0;s<70;s++){const r=a()*256,o=.8+a()*3,l=1+Math.floor(a()*3),c=a()*Math.PI*2,u=70+Math.floor(a()*90);n.strokeStyle=`rgba(${u},${u},${u},${.06+a()*.16})`,n.lineWidth=.8+a()*3;for(const h of[-256,0,256]){n.beginPath();for(let d=0;d<=512;d+=8){const f=r+h+Math.sin(d/512*Math.PI*2*l+c)*o;d===0?n.moveTo(f,d):n.lineTo(f,d)}n.stroke()}}for(let s=0;s<3;s++){const r=30+a()*196,o=40+a()*432;for(let l=3;l<16;l+=3)n.strokeStyle=`rgba(90,90,90,${.22-l*.01})`,n.lineWidth=1.2,n.beginPath(),n.ellipse(r,o,l*.6,l*1.8,0,0,Math.PI*2),n.stroke()}for(let s=0;s<2500;s++){const r=a()<.5?255:90;n.fillStyle=`rgba(${r},${r},${r},0.06)`,n.fillRect(a()*256,a()*512,1+a()*2,2+a()*6)}return gn(e)}function q1(){const[n,a]=En(256,256),s=_e(5);a.fillStyle="#3b160d",a.fillRect(0,0,256,256);for(let r=0;r<4;r++)for(let o=0;o<4;o++){const l=o*64,c=r*64,u=.85+s()*.25;a.fillStyle=`rgb(${Math.round(168*u)},${Math.round(74*u)},${Math.round(50*u)})`,a.fillRect(l+1,c,62,61),a.fillStyle="rgba(255,215,180,0.16)",a.fillRect(l+64*.22,c,64*.26,61),a.fillStyle="rgba(60,20,10,0.22)",a.fillRect(l+64*.68,c,64*.22,61),a.fillStyle="rgba(35,10,5,0.6)",a.fillRect(l,c+64-9,64,9),a.fillStyle="rgba(255,210,170,0.18)",a.fillRect(l+1,c+64-12,62,3)}for(let r=0;r<1800;r++)a.fillStyle=s()<.5?"rgba(255,230,200,0.07)":"rgba(30,10,5,0.1)",a.fillRect(s()*256,s()*256,1+s()*3,1+s()*3);return gn(n)}function Qd(i=!1){const[e,n]=En(256,256),a=_e(i?41:17);if(n.fillStyle=i?"#8e7863":"#6d5540",n.fillRect(0,0,256,256),n.lineCap="round",i)for(let s=9;s<256;s+=23){const r=3+a()*5;n.beginPath(),n.moveTo(0,s),n.bezierCurveTo(256*.25,s+r,256*.75,s-r,256,s),n.lineWidth=1.5+a()*2,n.strokeStyle="rgba(53,38,26,0.55)",n.stroke()}else for(let s=0;s<150;s++){const r=a()*256,o=a()*256-25,l=17+a()*112;n.lineWidth=.8+a()*4,n.strokeStyle=s%3?"rgba(42,26,17,0.34)":"rgba(180,144,105,0.31)",n.beginPath(),n.moveTo(r,o),n.bezierCurveTo(r+a()*9,o+l*.3,r-a()*8,o+l*.7,r+3,o+l),n.stroke()}for(let s=0;s<2e3;s++)n.fillStyle=s%2?"rgba(44,29,20,0.17)":"rgba(214,174,126,0.16)",n.fillRect(a()*256,a()*256,1+a()*2,1+a()*(i?3:7));return gn(e)}function Y1(i,t,e,n,a,s,r,o,l){i.save(),i.translate(t,e),i.rotate(n);const c=i.createLinearGradient(-s/2,0,s/2,0);c.addColorStop(0,`hsl(${r}, 40%, ${o-7}%)`),c.addColorStop(.54,`hsl(${r}, 49%, ${o+6}%)`),c.addColorStop(1,`hsl(${r}, 40%, ${o}%)`),i.fillStyle=c,i.beginPath(),i.moveTo(0,0),i.bezierCurveTo(-s*.72,-a*.36,-s*.44,-a*.82,0,-a),i.bezierCurveTo(s*.54,-a*.73,s*.65,-a*.25,0,0),i.fill(),l||(i.beginPath(),i.moveTo(0,-1),i.lineTo(0,-a*.84),i.lineWidth=.9,i.strokeStyle="rgba(185,197,116,0.52)",i.stroke()),i.restore()}function K1(i=!1){const[t,e]=En(256,256),n=_e(i?57:28),a=[[129,227,126,33],[129,195,46,148],[129,174,212,116],[128,139,62,79],[127,114,188,56],[126,83,90,45]];e.lineCap="round";for(const[r,o,l,c]of a){const u=Math.atan2(l-r,o-c);e.strokeStyle=i?"#665337":"#58663a",e.lineWidth=i?2.1:2.8,e.beginPath(),e.moveTo(r,o),e.lineTo(l,c),e.stroke();const h=i?15:5;for(let d=1;d<=h;d++)for(const f of[-1,1]){const g=(d-n()*.55)/(h+.3),_=pe.lerp(r,l,g),p=pe.lerp(o,c,g),m=u+f*(.52+n()*.63),y=(i?22:27)+n()*18,x=y*(i?.16:.55+n()*.13),v=(i?100:82)+n()*24;Y1(e,_,p,m,y,x,v,28+n()*21,i)}}const s=gn(t);return s.wrapS=s.wrapT=zn,s}function $1(){const[t,e]=En(256,256),n=_e(63);for(let s=0;s<15;s++){const r=(s-7)/7,o=128+r*84+(n()-.5)*11,l=pe.clamp(o+r*28+(n()-.5)*74,6,250),c=256,u=c-(110+104*n()+28*(1-Math.abs(r))),h=pe.lerp(o,l,.24),d=pe.lerp(c,u,.48),f=6+n()*8,g=Math.round(196+n()*59);e.fillStyle=`rgb(${g}, ${g}, ${g})`,e.beginPath(),e.moveTo(o-f/2,c),e.quadraticCurveTo(h-f*.62,d,l,u),e.quadraticCurveTo(h+f*.24,d,o+f/2,c),e.fill(),e.beginPath(),e.moveTo(o-.4,c),e.quadraticCurveTo(h-f*.2,d,l,u+5),e.lineWidth=.95,e.strokeStyle="rgba(255,255,255,0.26)",e.stroke()}const a=gn(t);return a.wrapS=a.wrapT=zn,a}function J1(){const[t,e]=En(128,128),n=_e(64);e.fillStyle="#ededed",e.fillRect(0,0,128,128);for(let s=0;s<2200;s++)e.fillStyle=s%3?"rgba(90,90,90,0.09)":"rgba(255,255,255,0.22)",e.fillRect(n()*128,n()*128,1+n()*3,1+n()*5);const a=gn(t);return a.anisotropy=2,a}const jo=["x","y","z"];function Z1(i,t){i.computeBoundingBox();const e=new k;i.boundingBox.getSize(e);const n=jo.reduce((u,h)=>e[h]>e[u]?h:u),a=i.attributes.position,s=i.attributes.normal,r=i.attributes.uv,o=Math.random()*10,l=new k,c=new k;for(let u=0;u<a.count;u++){l.fromBufferAttribute(a,u),c.fromBufferAttribute(s,u);const h=jo.reduce((_,p)=>Math.abs(c[p])>Math.abs(c[_])?p:_),d=jo.filter(_=>_!==h);let f,g;d.includes(n)?(g=n,f=d.find(_=>_!==n)):[f,g]=d,r.setXY(u,l[f]*t+o,l[g]*t+o)}r.needsUpdate=!0}const Sh={u:.9,v:.5};function Q1(){const[n,a]=En(256,256),s=_e(23);a.fillStyle="#8e6a55",a.fillRect(0,0,256,256);for(let r=0;r<8;r++){const o=r%2?32:0;for(let l=-1;l<4;l++){const c=l*64+o,u=r*32,h=.82+s()*.3,d=s()*18;a.fillStyle=`rgb(${Math.round(182*h+d)},${Math.round(92*h)},${Math.round(60*h)})`,a.fillRect(c+2,u+2,60,28),a.fillStyle="rgba(255,200,160,0.14)",a.fillRect(c+2,u+2,60,3),a.fillStyle="rgba(50,20,10,0.18)",a.fillRect(c+2,u+32-5,60,3)}}for(let r=0;r<2600;r++)a.fillStyle=s()<.5?"rgba(255,220,190,0.08)":"rgba(40,15,5,0.12)",a.fillRect(s()*256,s()*256,1+s()*2,1+s()*2);return gn(n)}function ty(i,t=0,e=0,n=0){const a=i.attributes.position,s=i.attributes.normal,r=i.attributes.uv,o=1/Sh.u,l=1/Sh.v;for(let c=0;c<a.count;c++){const u=a.getX(c)+t,h=a.getY(c)+e,d=a.getZ(c)+n,f=Math.abs(s.getX(c)),g=Math.abs(s.getY(c)),_=Math.abs(s.getZ(c));g>f&&g>_?r.setXY(c,u*o,d*o):f>_?r.setXY(c,d*o,h*l):r.setXY(c,u*o,h*l)}r.needsUpdate=!0}const ne=(i,t={})=>new Fe({color:i,...t}),ey=j1(),ny=1/1.5,hr=i=>{const t=ne(i,{map:ey});return t.userData.woodUV=ny,t},A={wood:hr(10118456),woodDark:hr(6964261),woodLight:hr(12157001),gebyok:hr(9065773),umpak:ne(7828847),plinth:ne(9407618),floor:ne(11823434),wall:ne(15524294),roof:ne(16777215,{map:q1(),side:ke}),roofDark:ne(7220255),cloth:ne(11743274),white:ne(15854816),mat:ne(14073722),brass:ne(13213756),black:ne(2762274),skin:ne(13212262),bulb:new Ss({color:16770979}),bulbOff:ne(5919302),flame:new Ss({color:16754240}),puppet:ne(3810324,{side:ke}),grass:ne(6653769,{map:J1()}),yard:ne(13482125),banana:ne(10203994),stone:ne(10328720),stoneDark:ne(7697259),brick:ne(10769722),brickWall:ne(16777215,{map:Q1()}),sandstone:ne(14271126),terracotta:ne(10242606),trunk:ne(6111271),palm:ne(9073752),leaf:ne(4161584,{flatShading:!0}),leafDark:ne(3040548,{flatShading:!0}),leafLight:ne(5937720,{flatShading:!0}),water:ne(5214133),lotus:ne(15044528),instanceFlat:ne(16777215,{flatShading:!0}),velvet:ne(6951968),velvetGreen:ne(2050610),gold:new ss({color:14200133,specular:9071136,shininess:60}),silver:new ss({color:12170926,specular:7829367,shininess:70}),ebony:ne(2824720),ivory:ne(15391928),milkGlass:ne(15986402,{transparent:!0,opacity:.92,side:ke}),glass:new ss({color:14675688,specular:16777215,shininess:90,transparent:!0,opacity:.28,depthWrite:!1,side:ke}),mirror:new ss({color:10465462,specular:16777215,shininess:120})};function Hc(i,t,e,n,a,s){return i.position.set(e,n,a),i.castShadow=s.cast??!0,i.receiveShadow=!0,s.solid&&(i.userData.solid=!0),t.add(i),i}function jt(i,t){return i.userData.info=t,i}function mt(i,t,e=0,n=0,a=0,s=0){return t.position.set(e,n,a),t.rotation.y=s,i.add(t),t}function z(i,t,e,n,a,s=0,r=0,o=0,l={}){const c=new Ri(t,e,n);return a.userData?.woodUV&&Z1(c,a.userData.woodUV),a===A.brickWall&&ty(c,s,r,o),Hc(new re(c,a),i,s,r,o,l)}function Rt(i,t,e,n,a,s=0,r=0,o=0,l=12,c={}){const u=new $r(t,e,n,l);return Hc(new re(u,a),i,s,r,o,c)}function Me(i,t,e,n=0,a=0,s=0,r={}){const o=new Jr(t,r.detail??0);return Hc(new re(o,e),i,n,a,s,r)}const iy=new k(0,0,1);function Ar(i,t,e,n,a,s={}){const r=new k().subVectors(e,t),o=z(i,n,n,r.length(),a,(t.x+e.x)/2,(t.y+e.y)/2,(t.z+e.z)/2,s);return o.quaternion.setFromUnitVectors(iy,r.normalize()),o}function Ds(i,t,e,n,a,s,r,o={}){z(i,2*t+n,a,n,r,0,s,e,o),z(i,2*t+n,a,n,r,0,s,-e,o),z(i,n,a,2*e-n,r,t,s,0,o),z(i,n,a,2*e-n,r,-t,s,0,o)}const an=200;let Ot=an*4;const Za=an/256,wh=1.625,Eh=3,tf=11.2,ef=.04,ay=.3;function Nr(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d",{willReadFrequently:!0});return n.fillStyle="#000",n.fillRect(0,0,i,t),n}const dn=i=>{const t=Math.round(pe.clamp(i,0,1)*255);return`rgb(${t},${t},${t})`};function Th(i,t=14){const e=[],n=a=>i[Math.max(0,Math.min(i.length-1,a))];for(let a=0;a<i.length-1;a++){const[s,r,o,l]=[n(a-1),n(a),n(a+1),n(a+2)];for(let c=0;c<t;c++){const u=c/t,h=u*u,d=h*u,f=(g,_,p,m)=>.5*(2*_+(-g+p)*u+(2*g-5*_+4*p-m)*h+(-g+3*_-3*p+m)*d);e.push([f(s[0],r[0],o[0],l[0]),f(s[1],r[1],o[1],l[1])])}}return e.push(i[i.length-1].slice()),e}function Ah(i,t,e=1,n=1,a=40){const s=i.length,[r,o]=i[s-2],[l,c]=i[s-1];let u=Math.atan2(c-o,l-r);const h=i.slice();let[d,f]=[l,c];const g=e*Math.PI*2;for(let _=1;_<=a;_++){const p=_/a,m=t*(1-.75*p),y=g/a*n;u+=y,d+=Math.cos(u)*m*Math.abs(y),f+=Math.sin(u)*m*Math.abs(y),h.push([d,f])}return h}function Fr(i,t,e,n,a,s=1,r=70){const o=[];for(let l=0;l<=r;l++){const c=l/r,u=a+s*c*n*Math.PI*2,h=e*(1-.78*Math.pow(c,.9));o.push([i+Math.cos(u)*h,t+Math.sin(u)*h])}return o}function qo(i){const t=[0];for(let e=1;e<i.length;e++)t.push(t[e-1]+Math.hypot(i[e][0]-i[e-1][0],i[e][1]-i[e-1][1]));return t}function Rh(i,t){const e=i[Math.max(0,t-1)],n=i[Math.min(i.length-1,t+1)],a=n[0]-e[0],s=n[1]-e[1],r=Math.hypot(a,s)||1;return[-s/r,a/r]}const nf=[{R:7*Za},{R:9*Za},{R:9*Za},{R:7*Za},{R:6*Za}];class sy{constructor(t){this.H=t,this.layers=nf.map(()=>Nr(Ot,t)),this.groove=Nr(Ot,t)}paint(t){const e=[...this.layers,this.groove],n=Ot/an;for(let a=0;a<n;a++)for(const s of n>1?[-Ot,0,Ot]:[0]){for(const r of e)r.setTransform(an,0,0,an,s+a*an,0),r.lineCap="round",r.lineJoin="round";t(this)}for(const a of e)a.setTransform(1,0,0,1,0,0)}region(t,e,n){const a=[...this.layers,this.groove];for(const s of a)s.save(),s.translate(0,t),e&&s.scale(1,-1);n(this);for(const s of a)s.restore()}band(t,e,n,a,s){const r=this.layers[t];r.strokeStyle=dn(s);const o=e.length-1;for(let l=0;l<o;l++)r.lineWidth=pe.lerp(n,a,l/o),r.beginPath(),r.moveTo(...e[l]),r.lineTo(...e[l+1]),r.stroke()}line(t,e,n=.5){const a=this.groove;a.strokeStyle=dn(n),a.lineWidth=e,a.beginPath(),t.forEach((s,r)=>r?a.lineTo(...s):a.moveTo(...s)),a.stroke()}disc(t,e,n,a,s){const r=this.layers[t];r.fillStyle=dn(s),r.beginPath(),r.arc(e,n,a,0,Math.PI*2),r.fill()}stem(t,e,{w1:n=e,level:a=.55,curl:s=0,curlDir:r=1,knob:o=!0}={}){let l=Th(t);if(s&&(l=Ah(l,s,.9,r)),this.band(0,l,e,n,a),s&&o){const[d,f]=l[l.length-1];this.disc(0,d,f,n*.85,a+.1)}const c=qo(l),u=c[c.length-1],h=l.filter((d,f)=>c[f]>u*.06&&c[f]<u*.94);return h.length>2&&this.line(h,e*.12,.45),l}leaf(t,e,{lobes:n=5,level:a=.75,curl:s=0,curlDir:r=1,layer:o=1,flip:l=!1}={}){let c=Th(t,12);s&&(c=Ah(c,s,.8,r,30));const u=qo(c),h=u[u.length-1],d=this.layers[o],f=(_,p)=>{const m=u[_]/h,y=Math.pow(Math.sin(Math.PI*Math.min(1,m*1.02)),.7),x=m*n%1,v=m>.08?.5+.5*Math.pow(Math.sin(Math.PI*Math.pow(x,.65)),.55):1,T=p*(l?-1:1)>0?1:.72,b=e*.5*y*v*T,[E,C]=Rh(c,_);return[c[_][0]+E*b*p,c[_][1]+C*b*p]};for(let _=0;_<c.length-1;_++){const p=u[_]/h;d.fillStyle=dn(a*(.72+.28*Math.sin(Math.PI*p))+.1*p);const m=[f(_,1),f(_+1,1),f(_+1,-1),f(_,-1)];d.beginPath(),d.moveTo(...m[0]);for(const y of m.slice(1))d.lineTo(...y);d.closePath(),d.fill(),d.strokeStyle=d.fillStyle,d.lineWidth=.004,d.stroke()}const g=c.filter((_,p)=>u[p]>h*.04&&u[p]<h*.9);this.line(g,e*.07,.55);for(const _ of[-.42,-.22,.22,.42]){const p=[];for(let m=0;m<c.length;m++){const y=u[m]/h;if(y<.1||y>.85)continue;const x=Math.pow(Math.sin(Math.PI*y),.7),[v,T]=Rh(c,m),b=e*.5*x*_*(_*(l?-1:1)>0?1:.72);p.push([c[m][0]+v*b,c[m][1]+T*b])}p.length>2&&this.line(p,e*.022,.32)}for(let _=1;_<n;_++){const p=_/n,m=u.findIndex(x=>x>=p*h);if(m<1)continue;const y=Math.min(c.length-1,m+3);for(const x of[1,-1]){const v=f(m,x),T=c[Math.max(0,m-4)],b=c[y];this.line([T,[b[0]*.4+v[0]*.6,b[1]*.4+v[1]*.6],v],e*.035,.4)}}return c}flower(t,e,n,{n:a=5,rot:s=0,level:r=.85}={}){const o=this.layers[2];for(let l=0;l<a;l++){const c=s+l/a*Math.PI*2,u=o.createRadialGradient(t,e,n*.15,t,e,n);u.addColorStop(0,dn(r*.7)),u.addColorStop(.75,dn(r)),u.addColorStop(1,dn(r*.92)),o.fillStyle=u,o.save(),o.translate(t,e),o.rotate(c),o.beginPath(),o.moveTo(0,0),o.bezierCurveTo(n*.55,-n*.55,n*1.05,-n*.42,n*.98,-n*.08),o.quadraticCurveTo(n*.9,0,n*.98,n*.08),o.bezierCurveTo(n*1.05,n*.42,n*.55,n*.55,0,0),o.fill(),o.restore();const h=c+Math.PI/a;this.line([[t+Math.cos(h)*n*.25,e+Math.sin(h)*n*.25],[t+Math.cos(h)*n*.95,e+Math.sin(h)*n*.95]],n*.07,.75);for(const d of[-.22,0,.22]){const f=c+d;this.line([[t+Math.cos(f)*n*.38,e+Math.sin(f)*n*.38],[t+Math.cos(f)*n*.82,e+Math.sin(f)*n*.82]],n*.03,.3)}}this.disc(3,t,e,n*.3,r+.08),this.disc(4,t,e,n*.16,r+.15);for(let l=0;l<8;l++){const c=l/8*Math.PI*2;this.line([[t+Math.cos(c)*n*.2,e+Math.sin(c)*n*.2],[t+Math.cos(c)*n*.27,e+Math.sin(c)*n*.27]],n*.045,.5)}}lotus(t,e,n){const a=(r,o,l,c,u,h,d)=>{const f=this.layers[r];for(let g=0;g<o;g++){const _=d+g/o*Math.PI*2,p=f.createRadialGradient(t,e,l,t,e,c);p.addColorStop(0,dn(h*.75)),p.addColorStop(.8,dn(h)),p.addColorStop(1,dn(h*.95)),f.fillStyle=p,f.save(),f.translate(t,e),f.rotate(_),f.beginPath(),f.moveTo(l,-u*.35),f.bezierCurveTo(l+(c-l)*.5,-u,c,-u*.75,c,0),f.bezierCurveTo(c,u*.75,l+(c-l)*.5,u,l,u*.35),f.closePath(),f.fill(),f.restore();const m=_+Math.PI/o;this.line([[t+Math.cos(m)*l,e+Math.sin(m)*l],[t+Math.cos(m)*c*.97,e+Math.sin(m)*c*.97]],n*.03,.8);for(const y of[-.3,.3]){const x=_+y*u/((l+c)*.5);this.line([[t+Math.cos(x)*(l+(c-l)*.25),e+Math.sin(x)*(l+(c-l)*.25)],[t+Math.cos(x)*(c-(c-l)*.15),e+Math.sin(x)*(c-(c-l)*.15)]],n*.018,.35)}}};a(1,12,n*.3,n,n*.27,.7,0),a(2,9,n*.22,n*.7,n*.25,.86,Math.PI/9),this.disc(3,t,e,n*.34,.95),this.disc(4,t,e,n*.22,1);for(let r=-3;r<=3;r++){const o=r*n*.07;this.line([[t-n*.2+o,e-n*.25],[t+n*.2+o,e+n*.25]],n*.018,.4),this.line([[t+n*.2+o,e-n*.25],[t-n*.2+o,e+n*.25]],n*.018,.4)}const s=this.groove;s.strokeStyle=dn(.7),s.lineWidth=n*.035,s.beginPath(),s.arc(t,e,n*.345,0,Math.PI*2),s.stroke()}bud(t,e,n,a){const s=this.layers[2];s.save(),s.translate(t,e),s.rotate(n);const r=s.createLinearGradient(0,0,a,0);r.addColorStop(0,dn(.65)),r.addColorStop(1,dn(.85)),s.fillStyle=r,s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(a*.3,-a*.5,a*.9,-a*.35,a,0),s.bezierCurveTo(a*.9,a*.35,a*.3,a*.5,0,0),s.fill();for(const l of[-1,1])s.beginPath(),s.moveTo(a*.05,0),s.bezierCurveTo(a*.2,l*a*.55,a*.65,l*a*.55,a*.75,l*a*.42),s.bezierCurveTo(a*.5,l*a*.3,a*.3,l*a*.15,a*.05,0),s.fill();s.restore();const o=(l,c)=>[t+Math.cos(n)*l-Math.sin(n)*c,e+Math.sin(n)*l+Math.cos(n)*c];this.line([o(a*.15,0),o(a*.92,0)],a*.05,.4);for(const l of[-1,1])this.line([o(a*.15,l*a*.12),o(a*.7,l*a*.3)],a*.05,.6)}beads(t,e,n,a,s=.05,r=.7){const o=qo(t),l=o[o.length-1];for(let c=0;c<a;c++){const u=s+(r-s)*c/(a-1),h=o.findIndex(d=>d>=u*l);h<0||this.disc(3,t[h][0],t[h][1],pe.lerp(e,n,c/(a-1)),.8)}}}function Ch(i){i.stem([[.5,.66],[.38,.8],[.44,.95],[.6,1.02],[.8,1.06]],.065,{w1:.05}),i.stem([[.55,.62],[.62,.76],[.52,.9],[.36,.98],[.3,1.12]],.055,{w1:.04,level:.5});const t=Fr(.6,1.24,.2,1.15,-.35,1);i.band(0,t,.08,.045,.62),i.disc(0,t[t.length-1][0],t[t.length-1][1],.04,.7);const e=Fr(.6,1.24,.135,.8,-.2,1,50);i.beads(e,.024,.015,9,.05,.9),i.line(t.slice(4,-8),.008,.45),i.leaf([[.46,.74],[.27,.6],[.14,.38],[.18,.18],[.3,.1]],.3,{lobes:6,curl:.05,curlDir:1}),i.leaf([[.56,.6],[.76,.48],[.88,.28],[.84,.12]],.24,{lobes:5,curl:.04,curlDir:-1,flip:!0}),i.leaf([[.44,1.02],[.24,1.12],[.12,1.32],[.2,1.5]],.27,{lobes:5,curl:.05,curlDir:-1}),i.leaf([[.62,1.44],[.78,1.52],[.92,1.48]],.14,{lobes:3,curl:.025,curlDir:-1,flip:!0}),i.leaf([[.36,.62],[.22,.72],[.12,.88]],.12,{lobes:3,curl:.02,curlDir:1,layer:1}),i.leaf([[.74,1.08],[.88,.92],[.9,.74],[.8,.64]],.18,{lobes:4,curl:.03,curlDir:-1,flip:!0}),i.leaf([[.5,1.44],[.34,1.52],[.2,1.56]],.13,{lobes:3,curl:.02,curlDir:1}),i.leaf([[.3,.8],[.18,1],[.1,1.12]],.11,{lobes:3,curl:.02,curlDir:-1}),i.flower(.54,.3,.16,{rot:-.3}),i.flower(.38,.52,.125,{rot:.4}),i.flower(.7,.5,.135,{rot:.1}),i.stem([[.78,1.07],[.92,.98],[1,.95],[1.1,.97],[1.22,1.04],[1.3,1.12]],.035,{w1:.03,level:.5}),i.leaf([[1.1,.97],[1.14,.86],[1.1,.78]],.06,{lobes:2,curl:.015,curlDir:-1,layer:1,level:.6}),i.stem([[.9,.24],[.97,.16],[1.03,.16],[1.1,.22]],.025,{level:.5,curl:.03,curlDir:1})}function ry(i){const t=n=>{n(1),n(-1)},e=(n,a)=>.5+n*(a-.5);i.stem([[.5,1.2],[.42,.95],[.56,.72],[.5,.5]],.065,{w1:.045}),i.stem([[.5,1.8],[.58,2.05],[.44,2.3],[.5,2.55]],.065,{w1:.045}),i.bud(.5,.52,-Math.PI/2,.18),i.bud(.5,2.5,Math.PI/2,.18),t(n=>{i.leaf([[e(n,.5),1.22],[e(n,.32),1.08],[e(n,.2),.86],[e(n,.26),.66]],.26,{lobes:5,curl:.045,curlDir:n>0?1:-1,flip:n<0}),i.leaf([[e(n,.5),1.78],[e(n,.3),1.94],[e(n,.18),2.16],[e(n,.26),2.36]],.26,{lobes:5,curl:.045,curlDir:n>0?-1:1,flip:n>0}),i.leaf([[e(n,.5),.46],[e(n,.34),.34],[e(n,.2),.2],[e(n,.28),.1]],.2,{lobes:4,curl:.035,curlDir:n>0?1:-1}),i.leaf([[e(n,.5),2.58],[e(n,.34),2.7],[e(n,.22),2.84],[e(n,.3),2.92]],.19,{lobes:4,curl:.03,curlDir:n>0?-1:1}),i.leaf([[e(n,.47),.82],[e(n,.36),.74],[e(n,.34),.62]],.11,{lobes:2,level:.6,curl:.015,curlDir:n>0?1:-1}),i.leaf([[e(n,.53),2.18],[e(n,.64),2.26],[e(n,.66),2.38]],.11,{lobes:2,level:.6,curl:.015,curlDir:n>0?1:-1})}),t(n=>{i.leaf([[e(n,.42),1.02],[e(n,.28),1.22],[e(n,.14),1.3],[e(n,.08),1.18]],.16,{lobes:3,curl:.025,curlDir:n>0?1:-1,level:.62}),i.leaf([[e(n,.42),1.98],[e(n,.28),1.78],[e(n,.14),1.7],[e(n,.08),1.82]],.16,{lobes:3,curl:.025,curlDir:n>0?-1:1,level:.62}),i.bud(e(n,.36),.58,n>0?-2.2:-.94,.1),i.bud(e(n,.36),2.42,n>0?2.2:.94,.1)});for(const[n,a]of[[.78,-.08],[1.5,-.1],[2.24,.08]])i.stem([[.82,n+.04],[.92,n+a*.6],[1,n+a],[1.08,n+a*.6],[1.18,n+.04]],.05,{w1:.05,level:.5}),i.disc(3,1,n+a,.025,.7);i.lotus(.5,1.5,.42)}function Ph(i,t,e){const n=(o,l)=>.5+o*(l-.5),a=Math.max(2,Math.round((e-t)/.62)),s=(e-t)/a,r=[[.5,t-.3]];for(let o=0;o<=a;o++)r.push([.5+(o%2?.09:-.09),t+o*s]);r.push([.5,e+.3]),i.stem(r,.06,{w1:.06});for(let o=0;o<a;o++){const l=o%2?-1:1,c=t+(o+.5)*s;i.leaf([[.5,c-s*.35],[n(l,.3),c-s*.32],[n(l,.14),c-s*.05],[n(l,.18),c+s*.25]],.3,{lobes:5,curl:.04,curlDir:l>0?-1:1,flip:l<0}),i.leaf([[.5,c+s*.05],[n(-l,.36),c+s*.15],[n(-l,.2),c+s*.42]],.2,{lobes:3,curl:.022,curlDir:l>0?-1:1,level:.62}),o%2===0&&i.flower(n(-l,.25),c-s*.2,.12,{rot:o});const u=c+s*.42;i.stem([[.84,u+.03],[.93,u-.04],[1,u-.06],[1.07,u-.04],[1.16,u+.03]],.045,{level:.5}),i.disc(3,1,u-.06,.022,.65)}}function oy(i){const t=tf,e=t/2-Eh/2;i.region(0,!1,Ch),Ph(i,wh-.05,e+.12),i.region(e,!1,ry),Ph(i,e+Eh-.12,t-wh+.05),i.region(t,!0,Ch)}const ly=.52;function cy(i){const t=(e,n)=>.5+e*(n-.5);for(const e of[1,-1]){const n=e>0?1:-1;i.stem([[t(e,.56),.36],[t(e,.68),.41],[t(e,.8),.35],[t(e,.9),.27],[t(e,1),.25]],.04,{w1:.035}),i.leaf([[t(e,.6),.31],[t(e,.65),.18],[t(e,.76),.11],[t(e,.85),.16]],.12,{lobes:4,curl:.028,curlDir:n,flip:e<0}),i.leaf([[t(e,.7),.4],[t(e,.8),.46],[t(e,.9),.42]],.09,{lobes:3,curl:.02,curlDir:-n}),i.leaf([[t(e,.86),.3],[t(e,.92),.38],[t(e,.98),.4]],.06,{lobes:2,curl:.012,curlDir:-n,level:.6}),i.flower(t(e,.88),.16,.055,{rot:e}),i.leaf([[t(e,.54),.12],[t(e,.6),.08],[t(e,.68),.09]],.05,{lobes:2,level:.6})}i.lotus(.5,.27,.16)}function uy(i,t,e){const n=new Float32Array(Ot*t);for(let r=0;r<n.length;r++)n[r]=i[r]?e:0;const a=Math.SQRT2,s=(r,o)=>n[o*Ot+(r+Ot)%Ot];for(let r=0;r<2;r++){for(let o=0;o<t;o++)for(let l=0;l<Ot;l++){const c=o*Ot+l;if(!n[c])continue;let u=n[c];u=Math.min(u,s(l-1,o)+1),o>0?u=Math.min(u,s(l,o-1)+1,s(l-1,o-1)+a,s(l+1,o-1)+a):u=Math.min(u,1),n[c]=u}for(let o=t-1;o>=0;o--)for(let l=Ot-1;l>=0;l--){const c=o*Ot+l;if(!n[c])continue;let u=n[c];u=Math.min(u,s(l+1,o)+1),o<t-1?u=Math.min(u,s(l,o+1)+1,s(l+1,o+1)+a,s(l-1,o+1)+a):u=Math.min(u,1),n[c]=u}}return n}function Ma(i,t,e){const n=new Float32Array(i.length),a=new Float32Array(i.length),s=2*e+1;for(let r=0;r<t;r++){let o=0;for(let l=-e;l<=e;l++)o+=i[r*Ot+(l+Ot)%Ot];for(let l=0;l<Ot;l++)n[r*Ot+l]=o/s,o+=i[r*Ot+(l+e+1)%Ot]-i[r*Ot+(l-e+Ot)%Ot]}for(let r=0;r<Ot;r++)for(let o=0;o<t;o++){let l=0;for(let c=-e;c<=e;c++)l+=n[Math.min(t-1,Math.max(0,o+c))*Ot+r];a[o*Ot+r]=l/s}return a}function kh(i,t){const e=i.getImageData(0,0,Ot,t).data,n=new Float32Array(Ot*t);for(let a=0;a<n.length;a++)n[a]=e[a*4]/255;return n}function hy(i,t){const e=Math.round(an*t),n=new sy(e);n.paint(i);const a=new Float32Array(Ot*e),s=new Float32Array(Ot*e);n.layers.forEach((l,c)=>{const u=kh(l,e),h=u.map(g=>g>.03?1:0),d=nf[c].R,f=uy(h,e,d);for(let g=0;g<a.length;g++){if(!h[g])continue;const _=Math.min(f[g]/d,1),p=Math.sqrt(1-(1-_)*(1-_));a[g]=Math.max(a[g],u[g]*p),s[g]=1}});const r=Ma(kh(n.groove,e),e,1);for(let l=0;l<a.length;l++)s[l]&&(a[l]=Math.max(.04,a[l]-r[l]*.26));const o=Math.round(an*.06);for(let l=0;l<e;l++){const c=Math.min(1,Math.min(l,e-1-l)/o);if(!(c>=1))for(let u=0;u<Ot;u++)a[l*Ot+u]*=c}return{H:e,h:Ma(Ma(a,e,1),e,1),cover:s,groove:r}}function Dh(i,t,e){const n=new ka(i,Ot,t,nn);return n.wrapS=si,n.wrapT=zn,n.magFilter=en,n.minFilter=Hn,n.generateMipmaps=!0,n.anisotropy=8,n.colorSpace=e?He:ni,n.needsUpdate=!0,n}function Gc(i,t,e,{depthRatio:n=ef,tile:a=ay/an/1.5,aoK:s=1.8,aoMin:r=.6,bg:o=.8,grooveDark:l=.3}={}){const c=e,{H:u,h,cover:d,groove:f}=hy(i,t),g=n*an,_=new Uint8Array(Ot*u*4),p=new Uint8Array(Ot*u*4),m=Ma(h,u,6),y=Ma(d,u,2);for(let x=0;x<u;x++)for(let v=0;v<Ot;v++){const T=x*Ot+v,b=h[x*Ot+(v+1)%Ot]-h[x*Ot+(v-1+Ot)%Ot],E=h[Math.min(u-1,x+1)*Ot+v]-h[Math.max(0,x-1)*Ot+v];let C=-b*.5*g,S=-E*.5*g;const w=Math.hypot(C,S,1);_[T*4]=(C/w*.5+.5)*255,_[T*4+1]=(S/w*.5+.5)*255,_[T*4+2]=(1/w*.5+.5)*255,_[T*4+3]=255;const D=a,U=Math.floor(v*D*c.width)%c.width,Z=(Math.floor(x*D*c.height)%c.height*c.width+U)*4,W=pe.clamp(1-Math.max(0,m[T]-h[T])*s,r,1),X=pe.smoothstep(y[T],.15,.85),J=(o+(1-o)*X)*W*(1-l*Math.min(1,f[T]*1.5)*d[T]);for(let j=0;j<3;j++)p[T*4+j]=pe.clamp(c.data[Z+j]*J,0,255);p[T*4+3]=255}return{H:u,height:Ma(h,u,3),normalMap:Dh(_,u,!1),map:Dh(p,u,!0)}}let Yo=null;function af(i){if(!Yo){const t=Nr(i.width,i.height);t.drawImage(i,0,0);const e=t.getImageData(0,0,i.width,i.height);Yo={pillar:Gc(oy,tf,e)}}return Yo}function sf(i,t,e){const{height:n,H:a}=i,s=(t%1+1)%1*Ot,r=pe.clamp(e*(a-1),0,a-1),o=Math.floor(s),l=Math.floor(r),c=s-o,u=r-l,h=Math.min(a-1,l+1),d=n[l*Ot+o%Ot],f=n[l*Ot+(o+1)%Ot],g=n[h*Ot+o%Ot],_=n[h*Ot+(o+1)%Ot];return(d*(1-c)+f*c)*(1-u)+(g*(1-c)+_*c)*u}const dy=[[[0,0,1],[1,0,0]],[[1,0,0],[0,0,-1]],[[0,0,-1],[-1,0,0]],[[-1,0,0],[0,0,1]]];function Lh(i,t,e,n){const a=2*i-2*t,s=Math.PI*t/2,r=a+s,o=[];return dy.forEach(([l,c],u)=>{const h=f=>{let g=1,_=0,p=f,m,y;if(Math.abs(f)<=a/2)m=l[0]*i+c[0]*f,y=l[2]*i+c[2]*f;else{const x=Math.sign(f),v=(Math.abs(f)-a/2)/t;g=Math.cos(v),_=Math.sin(v)*x,p=x*a/2,m=l[0]*(i-t)+c[0]*p+t*(l[0]*g+c[0]*_),y=l[2]*(i-t)+c[2]*p+t*(l[2]*g+c[2]*_)}return[m,y,l[0]*g+c[0]*_,l[2]*g+c[2]*_,(u+(f+r/2)/r)/4]},d=[];for(let f=0;f<n;f++)d.push(-r/2+s/2*(f/n));for(let f=0;f<e;f++)d.push(-a/2+a*(f/e));for(let f=0;f<n;f++)d.push(a/2+s/2*(f/n));for(const f of d)o.push(h(f))}),o.push([...o[0].slice(0,4),1]),o}function tc(i,t,e,n,{straightSeg:a,arcSeg:s,rows:r,half:o,radius:l}){o??=()=>i/2+.002;const c=l??Math.min(.012,i*.04),h=Lh(o(0),c,a,s).length,d=new Float32Array(h*(r+1)*3),f=new Float32Array(h*(r+1)*3),g=new Float32Array(h*(r+1)*2);let _=0;for(let y=0;y<=r;y++){const x=y/r,v=t/2-x*t,T=.001,b=(o(Math.min(1,x+T))-o(Math.max(0,x-T)))/(2*T)/t,E=Math.hypot(1,b);for(const[C,S,w,D,U]of Lh(o(x),c,a,s)){const B=n>0?sf(e,U,x)*n:0;d.set([C+w*B,v,S+D*B],_*3),f.set([w/E,b/E,D/E],_*3),g.set([U,x],_*2),_++}}const p=[];for(let y=0;y<r;y++)for(let x=0;x<h-1;x++){const v=y*h+x,T=v+h;p.push(v,T,v+1,v+1,T,T+1)}const m=new we;return m.setAttribute("position",new Ne(d,3)),m.setAttribute("normal",new Ne(f,3)),m.setAttribute("uv",new Ne(g,2)),m.setIndex(p),m.computeBoundingSphere(),{geo:m}}const Ko=new Map,$o=new Map;function fy(i){if(!$o.has(i.uuid)){const t=af(i.map.image).pillar;$o.set(i.uuid,new Fe({color:i.color,map:t.map,normalMap:t.normalMap}))}return $o.get(i.uuid)}function ec(){const t=new ImageData(128,128),e=(a,s)=>{const r=Math.sin((a+128)%128*12.9898+(s+128)%128*78.233)*43758.5453;return r-Math.floor(r)},n=(a,s,r)=>{const o=a/r|0,l=s/r|0,c=a%r/r,u=s%r/r,h=128/r,d=(f,g)=>e((o+f)%h*7,(l+g)%h*7);return pe.lerp(pe.lerp(d(0,0),d(1,0),c),pe.lerp(d(0,1),d(1,1),c),u)};for(let a=0;a<128;a++)for(let s=0;s<128;s++){const r=.55*n(s,a,32)+.3*n(s,a,8)+.15*e(s,a),o=e(s+5,a+9)>.97?-40:0,l=190+r*55+o,c=(a*128+s)*4;t.data[c]=l,t.data[c+1]=l+2,t.data[c+2]=l-4,t.data[c+3]=255}return t}let dr=null;function py(){if(dr)return dr;const i=.015,t=.215,e=l=>.19+.036*Math.sin(l*Math.PI/2),n=2*e(.5),a=Gc(cy,ly,ec(),{depthRatio:i/n,tile:n/an/.16,aoK:2.6,aoMin:.42,bg:.82,grooveDark:.4}),s=11447196,r=ec(),o=new ka(new Uint8Array(r.data.buffer),r.width,r.height);return o.wrapS=o.wrapT=si,o.magFilter=en,o.minFilter=Hn,o.generateMipmaps=!0,o.colorSpace=He,o.repeat.set(3,3),o.needsUpdate=!0,dr={H:t,body:tc(n,t,a,i,{straightSeg:50,arcSeg:2,rows:32,half:e,radius:.01}).geo,bodyMat:new Fe({color:s,map:a.map,normalMap:a.normalMap}),slabMat:new Fe({color:new Tt(s).multiplyScalar(.82),map:o})},dr}function my(){const{H:i,body:t,bodyMat:e,slabMat:n}=py(),a=new yt,s=(o,l,c)=>{const u=new re(new Ri(2*o,c-l,2*o),n);return u.position.y=(l+c)/2,u.castShadow=!0,u.receiveShadow=!0,a.add(u),u};s(.265,0,.035).userData.solid=!0,s(.245,.035,.055);const r=new re(t,e);return r.position.y=.055+i/2,r.castShadow=!0,r.receiveShadow=!0,r.userData.solid=!0,a.add(r),s(.205,.27,.3),s(.19,.3,.35),a}function gy(i,t,e){const n=fy(e),a=af(e.map.image).pillar,s=`${i}:${t.toFixed(3)}`;if(!Ko.has(s)){const h=Math.round(t/i*40);Ko.set(s,{hi:tc(i,t,a,i*ef,{straightSeg:40,arcSeg:2,rows:h}).geo,lo:tc(i,t,a,0,{straightSeg:1,arcSeg:2,rows:1}).geo})}const{hi:r,lo:o}=Ko.get(s),l=new Cc,c=()=>{};for(const[u,h]of[[r,0],[o,12]]){const d=new re(u,n);d.receiveShadow=!0,d.castShadow=!1,d.raycast=c,l.addLevel(d,h)}return l}function _y(i){const t=Ot;Ot=an;try{return i()}finally{Ot=t}}function rf(i,t){i.band(0,[[.07,.07],[1-.07,.07],[1-.07,t-.07],[.07,t-.07],[.07,.07]],.05,.05,.5)}function vy(i,t,e){const n=Math.max(2,Math.round((e-t)/.85)),a=(e-t)/n,s=[[.5,t-.05]];for(let r=0;r<=n;r++)s.push([.5+(r%2?.13:-.13),t+r*a]);s.push([.5,e+.05]),i.stem(s,.07,{w1:.06});for(let r=0;r<n;r++){const o=r%2?-1:1,l=t+(r+.5)*a,c=.5+o*.17,u=Fr(c,l,.15,1.1,o>0?Math.PI:0,o);i.band(0,u,.065,.03,.62);const h=u[u.length-1];i.disc(0,h[0],h[1],.035,.72),i.beads(Fr(c,l,.1,.75,o>0?Math.PI:0,o,50),.022,.014,7,.08,.9),i.line(u.slice(4,-8),.008,.45),i.leaf([[.5,l-a*.32],[.5-o*.2,l-a*.26],[.5-o*.33,l-a*.02],[.5-o*.27,l+a*.26]],.24,{lobes:5,curl:.04,curlDir:o>0?-1:1,flip:o>0}),i.leaf([[.5,l+a*.3],[.5+o*.16,l+a*.42],[.5+o*.3,l+a*.44]],.12,{lobes:3,curl:.02,curlDir:o>0?1:-1,level:.62}),r%2===0&&i.flower(.5-o*.24,l+a*.36,.08,{rot:r})}}function nc(i,t,e,n){for(let a=0;a<4;a++){const s=Math.PI/4+a*Math.PI/2,r=Math.cos(s),o=Math.sin(s),l=(u,h)=>[t+r*u-o*h,e+o*u+r*h];i.leaf([l(n*.5,0),l(n*.85,n*.12),l(n*1.15,n*.05),l(n*1.28,-n*.12)],n*.5,{lobes:4,curl:n*.12,curlDir:1});const c=s+Math.PI/4;i.bud(t+Math.cos(c)*n*.62,e+Math.sin(c)*n*.62,c,n*.45)}i.flower(t,e,n*.62,{n:8,rot:Math.PI/8})}function Ih(i){return t=>{rf(t,i);for(const e of[1,i-1])t.band(0,[[.07,e],[.93,e]],.045,.045,.5);nc(t,.5,.53,.32),nc(t,.5,i-.53,.32),vy(t,1.12,i-1.12)}}function xy(i){rf(i,1),nc(i,.5,.5,.33)}const yy={pilaster:{aspect:3.4,stone:!0,design:Ih(3.4)},rosette:{aspect:1,stone:!0,design:xy},frieze:{aspect:7.2,stone:!1,design:Ih(7.2)}},Jo=new Map;function by(i,t,e){const n=`${i}:${t}`;return Jo.has(n)||Jo.set(n,_y(()=>My(i,t,e))),Jo.get(n)}function My(i,t,e){const{aspect:n,stone:a,design:s}=yy[i],r=t*.05,o=a?ec():(()=>{const h=e.map.image,d=Nr(h.width,h.height);return d.drawImage(h,0,0),d.getImageData(0,0,h.width,h.height)})(),l=Gc(s,n,o,a?{depthRatio:.05,tile:t/an/.3,aoK:2.4,aoMin:.45,bg:.8,grooveDark:.4}:{depthRatio:.05,tile:t/an/1.5}),c=t*n,u=(h,d,f)=>{const g=new _n(t,c,h,d),_=g.attributes.position,p=g.attributes.uv;for(let m=0;m<_.count;m++){const y=p.getX(m),x=1-p.getY(m);_.setZ(m,f?sf(l,y,x)*f:0),p.setXY(m,y,x)}return g.computeBoundingSphere(),g};return{hi:u(64,Math.round(64*n),r),lo:u(1,1,0),mat:new Fe({color:a?Sy:e.color,map:l.map,normalMap:l.normalMap})}}const Sy=15913100;function Rr(i,t,e=null){const{hi:n,lo:a,mat:s}=by(i,t,e),r=new Cc,o=()=>{};for(const[l,c]of[[n,0],[a,18]]){const u=new re(l,s);u.receiveShadow=!0,u.castShadow=!1,u.raycast=o,r.addLevel(u,c)}return r}const wy="/fp-grafkom/assets/arjuna-O9htF_lr.png",Ey="/fp-grafkom/assets/arjuna2-BWDKp_jy.png",Ty="/fp-grafkom/assets/bima-C_EkEiM_.png",Ay="/fp-grafkom/assets/rahwana-BYi0G_us.png",Ry="/fp-grafkom/assets/raksasa-Bncm7oxV.png",Cy="/fp-grafkom/assets/semar-F_W1JsvL.png",Py="/fp-grafkom/assets/gunungan-DBia1vZV.png";function of(i=1.6,t=.9,e=.75){const n=new yt;z(n,i,.06,t,A.wood,0,e-.03,0);for(const a of[-1,1])for(const s of[-1,1])z(n,.07,e-.06,.07,A.woodDark,a*(i/2-.08),(e-.06)/2,s*(t/2-.08));return n}function ic(){const i=new yt;z(i,.46,.05,.46,A.wood,0,.45,0);for(const t of[-1,1])for(const e of[-1,1])z(i,.05,.43,.05,A.woodDark,t*.19,.215,e*.19);return z(i,.46,.5,.05,A.wood,0,.73,-.2),i}function lf(){const i=new yt;i.add(of());for(const t of[-.4,.4])mt(i,ic(),t,0,.75,Math.PI),mt(i,ic(),t,0,-.75);return i}function Or(i=1.9,t=1.3,e=!1){const n=new yt;if(z(n,i,.4,t,A.wood,0,.2,0),z(n,i-.1,.14,t-.1,A.white,0,.47,0),z(n,.35,.1,t*.6,A.white,-i/2+.3,.59,0),!e)return n;const a=2.1;for(const s of[-1,1])for(const r of[-1,1])z(n,.07,a,.07,A.woodDark,s*(i/2-.03),a/2,r*(t/2-.03));Ds(n,i/2-.03,t/2-.03,.08,.12,a,A.woodDark),z(n,i-.1,a-.5,.02,A.cloth,0,a/2+.2,-t/2+.04),z(n,i,.3,.03,A.cloth,0,a-.2,t/2),z(n,i+.02,.03,.035,A.gold,0,a-.34,t/2,{cast:!1});for(const s of[-1,1])z(n,.03,a-.3,.3,A.cloth,s*(i/2-.03),a/2+.1,t/2-.2);z(n,i-.18,.1,t-.18,A.velvet,0,.59,0),z(n,i-.26,.08,t-.26,A.white,0,.68,0);for(let s=0;s<3;s++){const r=.765+s*.09;z(n,.34-s*.03,.085,.7-s*.06,s%2?A.velvetGreen:A.velvet,-i/2+.33,r,0);for(const o of[-1,1])z(n,.35-s*.03,.09,.02,A.gold,-i/2+.33,r,o*(.35-s*.03),{cast:!1})}for(const s of[-1,1]){const r=Rt(n,.065,.065,.8,A.velvetGreen,.25,.785,s*.32,12);r.rotation.z=Math.PI/2;for(const o of[-1,1]){const l=Rt(n,.068,.068,.02,A.gold,.25+o*.4,.785,s*.32,12,{cast:!1});l.rotation.z=Math.PI/2}}return n}function ac(){const i=new yt,t=1.2,e=.55,n=e/2;z(i,t,1.85,e,A.woodDark,0,.1+.925,0,{solid:!0});for(const r of[-1,1])for(const o of[-1,1])z(i,.1,.1,.1,A.wood,r*(t/2-.06),.05,o*(e/2-.06));z(i,t+.1,.08,e+.08,A.wood,0,1.99,0),z(i,t+.04,.06,e+.04,A.wood,0,.13,0);const a=new wn;a.moveTo(-.45,0),a.lineTo(.45,0),a.quadraticCurveTo(.3,.06,.18,.1),a.quadraticCurveTo(.06,.24,0,.26),a.quadraticCurveTo(-.06,.24,-.18,.1),a.quadraticCurveTo(-.3,.06,-.45,0);const s=new re(new Yi(a,{depth:.04,bevelEnabled:!1}),A.woodDark);s.position.set(0,2.03,n-.02),s.castShadow=!0,i.add(s),Me(i,.035,A.gold,0,2.2,n+.03,{detail:1,cast:!1});for(const r of[-1,1]){const o=r*.29;z(i,.54,1.72,.02,A.wood,o,1.04,n+.01,{cast:!1}),z(i,.4,.86,.012,A.milkGlass,o,1.38,n+.024,{cast:!1});for(const l of[-1,0,1])z(i,.4,.015,.016,A.woodDark,o,1.38+l*.22,n+.028,{cast:!1});z(i,.015,.86,.016,A.woodDark,o,1.38,n+.028,{cast:!1}),z(i,.4,.5,.03,A.woodDark,o,.56,n+.025,{cast:!1}),z(i,.3,.38,.02,A.wood,o,.56,n+.045,{cast:!1}),z(i,.03,.12,.03,A.brass,-r*.06,1,n+.04,{cast:!1})}return z(i,.02,1.72,.02,A.black,0,1.04,n+.022,{cast:!1}),i}function ky(i=1.8){const t=new yt;z(t,i,.06,.55,A.woodLight,0,.45,0);for(const e of[-1,1])for(const n of[-1,1])z(t,.06,.42,.06,A.woodDark,e*(i/2-.1),.21,n*.2);return t}function cf(){const i=new yt;z(i,2.8,.02,3.2,A.mat,0,.01,0,{cast:!1}),z(i,1.2,.05,.8,A.wood,0,.38,0);for(const t of[-1,1])for(const e of[-1,1])z(i,.06,.36,.06,A.woodDark,t*.5,.18,e*.3);for(const[t,e]of[[0,.85],[0,-.85],[.95,0],[-.95,0]])z(i,.5,.08,.5,A.cloth,t,.06,e);Rt(i,.07,.09,.16,A.white,-.2,.49,0,10);for(const t of[.1,.3])Rt(i,.04,.035,.07,A.white,t,.445,.1,8);return jt(i,"lesehan")}const uf=[-1,0,1,2,3,4,5];function hf(){const i=new yt;z(i,.5,.1,2.3,A.woodDark,-1.1,.05,0);for(const a of[-1,1])z(i,.12,1.9,.12,A.cloth,-1.1,.95,a*1.05);z(i,.16,.16,2.3,A.cloth,-1.1,1.9,0);const t=[];for(const a of[-1,1]){const s=a>0?.38:.46,r=mt(i,new yt,-1.1,1.9,a*.5),o=Rt(r,s,s,.1,A.brass,0,-.72,0,20);o.rotation.z=Math.PI/2,Me(o,.09,A.brass,0,-.08,0,{detail:1}),Rt(r,.01,.01,.3,A.black,0,-.15,0,4,{cast:!1}),r.userData.kind=a>0?"kempul":"gong",t.push(jt(r,"gong"))}const e=[];for(const a of[-.2,.55])for(const s of[-.65,.65]){z(i,.42,.28,1,A.cloth,a,.14,s);const r=[];for(let o=0;o<7;o++){const l=z(i,.3,.03,.09,A.brass,a,.3,s-.4+o*.133,{cast:!1});l.userData.step=uf[o],l.userData.restY=l.position.y,r.push(jt(l,"saron"))}e.push(r)}z(i,.3,.15,.5,A.woodDark,1.15,.075,0);const n=Rt(i,.17,.22,.65,A.woodLight,1.15,.36,0,12);return n.rotation.x=Math.PI/2,jt(n,"kendang"),i.userData.gongs=t,i.userData.bars=e,i.userData.kendang=n,jt(i,"gamelan")}function sc(i=A.cloth,t=!1){const e=new yt;z(e,.42,.08,.38,A.woodDark,0,.04,0),z(e,.44,.02,.4,A.gold,0,.085,0,{cast:!1}),z(e,.32,.12,.28,i,0,.15,.02);const n=Rt(e,.14,.16,.1,i,0,.25,-.02,12);n.scale.z=.8;const a=Rt(e,.085,.11,.22,t?i:A.skin,0,.41,-.02,12);a.scale.z=.75,Rt(e,.11,.115,.04,A.gold,0,.31,-.02,12,{cast:!1}),t&&Rt(e,.087,.09,.06,A.skin,0,.51,-.02,12);const s=new re(new Ei(.07,.01,6,16),A.gold);s.position.set(0,.5,-.005),s.rotation.x=Math.PI/2-.35,e.add(s);for(const o of[-1,1]){const l=Rt(e,.025,.022,.16,A.skin,o*.11,.44,0,8);l.rotation.z=o*.15;const c=Rt(e,.022,.02,.15,A.skin,o*.08,.33,.08,8);c.rotation.x=1.2,Rt(e,.026,.026,.02,A.gold,o*.105,.37,.03,8,{cast:!1})}if(Rt(e,.03,.035,.05,A.skin,0,.555,-.02,8),Me(e,.075,A.skin,0,.63,-.01,{detail:1}).scale.set(.9,1.08,.95),t){Me(e,.075,A.black,0,.66,-.03,{detail:1}).scale.set(.95,.85,.95),Me(e,.055,A.black,0,.64,-.1,{detail:1});for(let o=-2;o<=2;o++)Me(e,.012,A.gold,o*.025,.72+(2-Math.abs(o))*.012,-.02,{cast:!1})}else Rt(e,.072,.078,.12,A.black,0,.71,-.015,12),Rt(e,.079,.079,.02,A.gold,0,.66,-.015,12,{cast:!1}),Me(e,.014,A.gold,0,.7,.06,{cast:!1});return jt(e,"loro-blonyo")}const df={arjuna:[wy,700/566],arjuna2:[Ey,482/504],bima:[Ty,652/720],rahwana:[Ay,510/720],raksasa:[Ry,611/566],semar:[Cy,556/565],gunungan:[Py,363/720]},Dy=new Gd,Zo=new Map;function Ly(i){if(!Zo.has(i)){const t=Dy.load(df[i][0]);t.colorSpace=He,t.anisotropy=8,Zo.set(i,{mat:new Fe({map:t,alphaTest:.5,side:ke}),distance:new Hd({map:t,alphaTest:.5,side:ke}),depth:new Fc({map:t,alphaTest:.5,depthPacking:Sc,side:ke})})}return Zo.get(i)}function fr(i,t,e=!1){const n=new yt,{mat:a,distance:s,depth:r}=Ly(i),o=new re(new _n(t*df[i][1],t),a);return o.position.y=t/2,e&&(o.scale.x=-1),o.castShadow=!0,o.customDistanceMaterial=s,o.customDepthMaterial=r,n.add(o),n}const Vc=new Fe({color:15128244});Vc.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
	objectNormal = -objectNormal;`)};Vc.customProgramCacheKey=()=>"kelir-back";function ff(){const i=new yt,t=2.4,e=1.95,n=.45,a=(e+n)/2;for(const[d,f,g]of[[A.white,.002,0],[Vc,-.002,Math.PI]]){const _=new re(new _n(t,e-n),d);_.position.set(0,a,f),_.rotation.y=g,_.receiveShadow=!0,i.add(_)}z(i,t,.13,.026,A.black,0,e-.065,0,{cast:!1});for(const d of[-1,1])z(i,.04,e-n,.026,A.cloth,d*(t/2-.02),a,0,{cast:!1});z(i,t+.26,.09,.09,A.woodDark,0,e+.06,0);for(const d of[-1,1])z(i,.09,e+.1,.09,A.woodDark,d*(t/2+.1),(e+.1)/2,0),Me(i,.05,A.gold,d*(t/2+.1),e+.15,0,{detail:1});for(const[d,f]of[[.33,.08],[.15,.2]]){const g=Rt(i,.12,.12,t+.1,A.banana,0,d,f,12);g.rotation.z=Math.PI/2}const s=[["bima",.98,.84,.095,!1],["arjuna2",.74,.6,.105,!1],["semar",.5,.36,.115,!1],["rahwana",.98,-.86,.095,!0],["raksasa",.66,-.6,.105,!0]];for(const[d,f,g,_,p]of s)mt(i,fr(d,f,p),g,.4,_);const r=[mt(i,fr("raksasa",.74,!0),-.42,.4,.2),mt(i,fr("arjuna",.8,!1),.48,.4,.21),mt(i,fr("gunungan",1,!1),0,.4,.16)];for(const d of r)d.userData.rest=d.position.clone();const o=mt(i,new yt,-.95,0,.85);z(o,.95,.42,.5,A.woodDark,0,.21,0),z(o,.97,.05,.52,A.wood,0,.445,0),z(o,.95,.02,.012,A.gold,0,.36,.256,{cast:!1});for(let d=0;d<3;d++)z(o,.12,.16,.006,A.brass,.47,.25,-.12+d*.12,{cast:!1});const l=Rt(o,.025,.03,.14,A.woodDark,-.2,.495,.05,8);l.rotation.z=Math.PI/2,z(i,.04,.04,.8,A.woodDark,0,2,.4,{cast:!1}),Rt(i,.006,.006,.5,A.black,0,1.75,.8,4,{cast:!1});const c=Rt(i,.08,.05,.1,A.brass,0,1.45,.8,8,{cast:!1});z(c,.03,.03,.1,A.brass,0,.03,.06,{cast:!1});const u=Rt(i,0,.022,.06,A.flame,0,1.53,.86,6,{cast:!1});u.visible=!1;const h=new ks(16757596,0,6,2);return h.position.set(0,1.55,.86),h.shadow.mapSize.set(1024,1024),h.shadow.camera.near=.05,h.shadow.camera.far=4,h.shadow.bias=-.002,i.add(h),jt(c,"blencong"),i.userData.puppets=r,i.userData.blencong=h,i.userData.flame=u,jt(i,"wayang")}const Iy="/fp-grafkom/assets/suriosubroto-pemandangan-3iaPKvWm.jpg",Uy="/fp-grafkom/assets/raden-saleh-merapi-C9kYzknj.jpg",Ny="/fp-grafkom/assets/wayang-beber-remeng-D3hdunNM.jpg",Fy="/fp-grafkom/assets/pakubuwana-x-B1reiJM8.jpg",Oy="/fp-grafkom/assets/ratu-pakubuwana-BaHEzd-C.jpg",By="/fp-grafkom/assets/keluarga-pakubuwana-x-DQarvN8I.jpg",Bn=(i,t)=>new st(i,t),zy=new k(0,1,0);function We(i,t,e,n,a,s,r=!0){const o=new re(t,e);return o.position.set(n,a,s),o.castShadow=r,o.receiveShadow=!0,i.add(o),o}function Ge(i,t,e,n=0,a=0,s=0,r=18,o=!0){return We(i,new Uc(t.map(([l,c])=>Bn(l,c)),r),e,n,a,s,o)}function In(i,t,e,n,a=0,s=0,r=0,o=!0){const l=new Yi(t,{depth:e,bevelEnabled:!1,curveSegments:10});return We(i,l,n,a,s,r,o)}function Uh(i,t,e,n,a,s=8,r=!0){const o=new k().subVectors(e,t),l=Rt(i,n,n,o.length(),a,(t.x+e.x)/2,(t.y+e.y)/2,(t.z+e.z)/2,s,{cast:r});return l.quaternion.setFromUnitVectors(zy,o.normalize()),l}const Hy=i=>new wn(i.map(([t,e])=>Bn(t,e)));function Ga(i,t){const e=new wn;return e.moveTo(-i/2,0),e.lineTo(i/2,0),e.quadraticCurveTo(i*.42,t*.35,i*.22,t*.45),e.quadraticCurveTo(i*.12,t*.95,0,t),e.quadraticCurveTo(-i*.12,t*.95,-i*.22,t*.45),e.quadraticCurveTo(-i*.42,t*.35,-i/2,0),e}const Qo=new Map,Ia=(i,t)=>(Qo.has(i)||Qo.set(i,t()),Qo.get(i));function Gy(i,t,e,n,a,s){const r=_e(n);for(let o=0;o<a;o++){const l=r()<.5?255:0;i.fillStyle=`rgba(${l},${l},${l},${s})`,i.fillRect(r()*t,r()*e,1+r()*2,1+r()*2)}}function pf(i){const[e,n]=En(256,256);if(n.fillStyle="#ead8b0",n.fillRect(0,0,256,256),i==="kawung"){n.fillStyle="#4a2a14",n.fillRect(0,0,256,256);for(let o=0;o<=4;o++)for(let l=0;l<=4;l++){const c=o*64,u=l*64;n.fillStyle="#d9b77e";for(let h=0;h<4;h++)n.beginPath(),n.ellipse(c+Math.cos(h*Math.PI/2)*64*.26,u+Math.sin(h*Math.PI/2)*64*.26,64*.22,64*.12,h*Math.PI/2,0,Math.PI*2),n.fill();n.fillStyle="#8a4a1e",n.beginPath(),n.arc(c,u,64*.06,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(c+64/2,u+64/2,64*.05,0,Math.PI*2),n.fill()}return gn(e)}const a=256/2;n.save();for(let s=-2*256;s<2*256;s+=a){n.fillStyle="#5c3418",n.beginPath(),n.moveTo(s,0),n.lineTo(s+a*.55,0),n.lineTo(s+a*.55+256,256),n.lineTo(s+256,256),n.fill(),n.strokeStyle="#ead8b0",n.lineWidth=5;for(let r=-2;r<6;r++){const o=s+a*.27+r*64,l=r*(256/4);n.beginPath(),n.moveTo(o-14,l-14),n.bezierCurveTo(o+18,l-18,o-18,l+18,o+14,l+14),n.stroke()}n.fillStyle="#8a4a1e";for(let r=-2;r<6;r++){const o=s+a*.78+r*64,l=r*(256/4)+256/8;n.beginPath(),n.moveTo(o,l-7),n.lineTo(o+7,l),n.lineTo(o,l+7),n.lineTo(o-7,l),n.fill()}}return n.restore(),gn(e)}function mf(){const[n,a]=En(256,256),s=_e(23);for(let r=0;r<16;r++)for(let o=0;o<16;o++){const l=(r+o)%2===0,c=.9+s()*.15,u=l?[214,190,128]:[186,158,98];a.fillStyle=`rgb(${u.map(h=>Math.round(h*c)).join(",")})`,a.fillRect(r*16,o*16,16,16),a.fillStyle="rgba(80,55,20,0.25)",l?a.fillRect(r*16,o*16,16,1.5):a.fillRect(r*16,o*16,1.5,16)}a.fillStyle="rgba(150,40,30,0.35)";for(let r=0;r<16;r+=6)a.fillRect(0,r*16,256,16);return gn(n)}function Vy(){const[e,n]=En(512,256);n.fillStyle="#f4f2ea",n.fillRect(0,0,512,256);const a="#24448f";n.fillStyle=a;for(const[s,r]of[[8,10],[26,4],[234,10],[222,3]])n.fillRect(0,s,512,r);for(let s=0;s<512;s+=32)n.beginPath(),n.moveTo(s,222),n.lineTo(s+16,192),n.lineTo(s+32,222),n.fill();n.strokeStyle=a,n.lineWidth=3,n.beginPath();for(let s=0;s<=512;s+=8)n.lineTo(s,120+Math.sin(s/512*Math.PI*6)*30);n.stroke();for(let s=0;s<6;s++){const r=(s+.5)*85.33333333333333,o=120+Math.sin((s+.5)/6*Math.PI*6)*30;for(let l=0;l<6;l++){const c=l/6*Math.PI*2;n.beginPath(),n.ellipse(r+Math.cos(c)*12,o+Math.sin(c)*12,10,6,c,0,Math.PI*2),n.fill()}n.fillStyle="#f4f2ea",n.beginPath(),n.arc(r,o,5,0,Math.PI*2),n.fill(),n.fillStyle=a}return gn(e)}function Wy(){const[t,e]=En(256,256);e.fillStyle="#efe6cf",e.fillRect(0,0,256,256),e.translate(256/2,256/2),e.fillStyle="#2a2018",e.font="bold 26px serif",e.textAlign="center",e.textBaseline="middle",["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"].forEach((s,r)=>{const o=r/12*Math.PI*2;e.save(),e.translate(Math.sin(o)*96,-Math.cos(o)*96),e.rotate(o),e.fillText(s,0,0),e.restore()});for(let s=0;s<60;s++){const r=s/60*Math.PI*2,o=s%5?118:112;e.lineWidth=s%5?1:3,e.strokeStyle="#2a2018",e.beginPath(),e.moveTo(Math.sin(r)*o,-Math.cos(r)*o),e.lineTo(Math.sin(r)*124,-Math.cos(r)*124),e.stroke()}const a=(s,r,o)=>{e.lineWidth=o,e.beginPath(),e.moveTo(0,0),e.lineTo(Math.sin(s)*r,-Math.cos(s)*r),e.stroke()};return a(10.17/12*Math.PI*2,55,6),a(10/60*Math.PI*2,85,4),e.beginPath(),e.arc(0,0,7,0,Math.PI*2),e.fill(),gn(t)}const Xy=new Gd,eo=i=>Ia(`img:${i}`,()=>{const t=Xy.load(i);return t.colorSpace=He,t.anisotropy=8,new Fe({map:t,color:16777215})}),gf=(i,t,e={})=>Ia(`mat:${i}`,()=>new Fe({map:Ia(i,t),...e}));function Br(i,t,e,n,a={}){const s=Ia(i,t).clone();return s.repeat.set(e,n),s.needsUpdate=!0,new Fe({map:s,...a})}function no(i,t,e,{frame:n=.07,crown:a=!1}={}){const s=new yt,r=.045,o=n;for(const l of[-1,1])z(s,i+2*o,o,r,A.woodDark,0,l*(t/2+o/2),r/2),z(s,o,t,r,A.woodDark,l*(i/2+o/2),0,r/2),z(s,i+.02,.012,.012,A.gold,0,l*(t/2+.002),r-.006,{cast:!1}),z(s,.012,t,.012,A.gold,l*(i/2+.002),0,r-.006,{cast:!1}),z(s,i+2*o+.02,.018,r+.012,A.wood,0,l*(t/2+o),r/2,{cast:!1});return We(s,new _n(i,t),e,0,0,r-.015,!1),z(s,i,t,.01,A.woodDark,0,0,.005,{cast:!1}),a&&(In(s,Ga(i*.55,.16),.03,A.woodDark,0,t/2+o,.008),Me(s,.025,A.gold,0,t/2+o+.1,.045,{detail:1,cast:!1})),s}function _f(){return jt(no(1.4,.962,eo(Iy),{frame:.09,crown:!0}),"lukisan-pemandangan")}function vf(){return jt(no(.72,.489,eo(Uy),{frame:.07}),"lukisan-raden-saleh")}function xf(){return jt(no(.8,.721,eo(Ny),{frame:.08,crown:!0}),"lukisan-wayang")}const jy={pria:{url:Fy,size:[.42,.52]},wanita:{url:Oy,size:[.42,.52]},keluarga:{url:By,size:[.44,.64]}};function Sa(i="pria"){const{url:t,size:e}=jy[i];return jt(no(...e,eo(t),{frame:.06,crown:!0}),"foto-sepia")}function qy(){const[e,n]=En(128,512),a=_e(13);n.fillStyle="#4a4c52",n.fillRect(0,0,128,512);for(let s=0;s<26;s++){const r=a()*128,o=3+a()*9,l=2+Math.floor(a()*5),c=a()*Math.PI*2,u=150+Math.floor(a()*90);n.strokeStyle=`rgba(${u},${u},${u+8},${.35+a()*.45})`,n.lineWidth=.8+a()*2.2;for(const h of[-128,0,128]){n.beginPath();for(let d=0;d<=512;d+=4){const f=r+h+Math.sin(d/512*Math.PI*2*l+c)*o+Math.sin(d/512*Math.PI*2*(l*3)+c)*o*.25;d===0?n.moveTo(f,d):n.lineTo(f,d)}n.stroke()}}return Gy(n,128,512,4,3e3,.08),gn(e)}const rc=(i,t,e)=>Ia(`pamor:${i}`,()=>{const n=Ia("pamor",qy).clone();return n.repeat.set(t,e),n.offset.set(.5,0),n.needsUpdate=!0,new ss({map:n,specular:10132122,shininess:70})});function yf(i,t,e,n){const s=[],r=[];for(let u=0;u<=80;u++){const h=u/80,d=h*i,g=n*Math.min(1,h*6)*(1-h*.6)*Math.sin(e*Math.PI*Math.min(h/.92,1)),_=t/2*Math.pow(1-h,.7)*(1+.25*Math.exp(-h*18)),p=h<.12?t*.18*(1-h/.12):0,m=h<.1?Math.abs(Math.sin(h*90))*t*.12:0;s.push(Bn(g-_-m,d)),r.push(Bn(g+_+p,d))}const o=new wn([...s,...r.reverse()]),l=.0035,c=new Yi(o,{depth:l,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0012,bevelSegments:1,curveSegments:4});return c.translate(0,0,-l/2),c}function bf(i=13){const t=jt(new yt,"keris"),e=.34,n=.04,a=Ge(t,[[0,0],[.016,.004],[.02,.03],[.017,.06],[.021,.08],[.014,.095],[0,.098]],A.ebony,0,0,0,10);a.scale.z=.75,a.rotation.z=.12,Rt(t,.021,.02,.014,A.gold,.006,.104,0,10,{cast:!1});for(let l=0;l<8;l++){const c=l/8*Math.PI*2;Me(t,.004,A.cloth,.006+Math.cos(c)*.02,.104,Math.sin(c)*.02,{cast:!1})}const s=new wn([Bn(-.022,0),Bn(.03,0),Bn(.034,.006),Bn(.026,.011),Bn(-.024,.011),Bn(-.03,.004)]),r=new Yi(s,{depth:.008,bevelEnabled:!1});r.translate(0,0,-.004),We(t,r,rc("ganja",20,6),.006,.111,0);const o=We(t,yf(e,n,i,.009),rc("bilah",20,2.6),.006,.122,0);return o.castShadow=!0,t}function oc(i=A.gold){const t=new yt,e=Rt(t,.013,.017,.085,A.ebony,.01,-.045,0,8);e.rotation.z=-.28,Rt(t,.02,.02,.014,A.gold,0,-.092,0,10);const n=new wn;n.moveTo(-.11,0),n.quadraticCurveTo(-.09,.035,-.03,.03),n.quadraticCurveTo(.01,.048,.05,.034),n.quadraticCurveTo(.1,.028,.12,.046),n.quadraticCurveTo(.11,-.012,.05,-.03),n.lineTo(-.04,-.03),n.quadraticCurveTo(-.1,-.026,-.11,0),In(t,n,.034,A.woodLight,-.005,-.13,-.017),z(t,.032,.34,.022,A.woodLight,0,-.33,0),z(t,.038,.28,.028,i,0,-.33,0);for(let a=0;a<4;a++)z(t,.04,.006,.03,A.woodDark,0,-.22-a*.07,0,{cast:!1});return Rt(t,.019,.004,.05,i,0,-.5,0,8),t}function Mf(){const i=jt(new yt,"keris"),t=.9,e=new wn;e.moveTo(-t/2,0),e.lineTo(t/2,0),e.lineTo(t/2,.3),e.quadraticCurveTo(t*.48,.5,t*.3,.5),e.quadraticCurveTo(t*.2,.52,t*.15,.62),e.quadraticCurveTo(t*.08,.8,0,.82),e.quadraticCurveTo(-t*.08,.8,-t*.15,.62),e.quadraticCurveTo(-t*.2,.52,-t*.3,.5),e.quadraticCurveTo(-t*.48,.5,-t/2,.3),e.closePath(),In(i,e,.035,A.woodDark,0,0,0);const n=(a,s=.035)=>In(i,a,.008,A.gold,0,0,s,!1);n(Ga(.18,.24)).position.y=.55;for(const a of[-1,1]){const s=Hy([[0,0],[a*.2,.08],[a*.3,.02],[a*.22,-.01],[a*.12,.02]]);n(s).position.y=.58}return Me(i,.03,A.gold,0,.6,.05,{detail:1,cast:!1}),z(i,.84,.05,.14,A.wood,0,.04,.07),z(i,.84,.02,.012,A.gold,0,.06,.142,{cast:!1}),z(i,.7,.03,.06,A.wood,0,.4,.05),mt(i,oc(A.gold),-.25,.62,.1),mt(i,oc(A.silver),.25,.62,.1),z(i,.08,.05,.06,A.wood,0,.09,.1),mt(i,bf(13),0,.115,.1),i}function Sf(){const i=jt(new yt,"tombak");z(i,.92,.1,.36,A.woodDark,0,.05,0,{solid:!0});for(const t of[-1,1])z(i,.07,1.32,.07,A.woodDark,t*.42,.71,0);z(i,.98,.09,.13,A.wood,0,1.36,0),z(i,.9,.06,.1,A.wood,0,.72,0);for(const t of[-1,1])Me(i,.045,A.gold,t*.46,1.44,0,{detail:1});In(i,Ga(.5,.22),.03,A.woodDark,0,1.4,-.015),Me(i,.03,A.gold,0,1.52,.03,{detail:1,cast:!1});for(let t=0;t<5;t++){const e=-.3+t*.15,n=2.35+t%2*.08;Rt(i,.014,.016,n-.1,t===2?A.cloth:A.wood,e,.1+(n-.1)/2,0,6),Rt(i,.024,.02,.05,A.gold,e,n,0,8),t===2?We(i,yf(.28,.045,7,.006),rc("tombak",18,3),e,n+.02,0):(Ge(i,[[.02,0],[.034,.06],[.028,.16],[.012,.24],[0,.27]],A.ebony,e,n+.025,0,10),Rt(i,0,.03,.07,A.cloth,e,n-.06,0,8,{cast:!1}))}return i}function wf(){const i=jt(new yt,"jam-bandul"),t=.42,e=.16;z(i,t,1.05,.02,A.ebony,0,.525,.01);for(const l of[-1,1])z(i,.035,1.05,e,A.woodDark,l*(t/2-.0175),.525,e/2);z(i,t,.44,e,A.woodDark,0,.83,e/2),z(i,t,.08,e,A.woodDark,0,.04,e/2),z(i,t+.06,.04,e+.04,A.wood,0,1.07,e/2),z(i,t+.06,.04,e+.04,A.wood,0,0,e/2),In(i,Ga(.4,.22),.05,A.woodDark,0,1.09,e/2-.025);for(const l of[-1,0,1])Me(i,l?.022:.03,A.gold,l*.2,l?1.12:1.33,e/2,{detail:1});We(i,new Kr(.145,32),gf("clock",Wy),0,.84,e+.002,!1),We(i,new Ei(.152,.012,6,32),A.gold,0,.84,e+.004,!1),z(i,.3,.025,.02,A.wood,0,.6,e+.005,{cast:!1}),z(i,.3,.025,.02,A.wood,0,.09,e+.005,{cast:!1}),We(i,new _n(.33,.5),A.glass,0,.345,e+.003,!1);const n=.38,a=mt(i,new yt,0,.6,e/2);z(a,.012,n,.006,A.gold,0,-n/2,0,{cast:!1});const s=Rt(a,.055,.055,.012,A.gold,0,-n,0,20,{cast:!1});s.rotation.x=Math.PI/2;const r=Math.sqrt(9.81/n);let o=0;return i.userData.tick=l=>{o+=l,a.rotation.z=.12*Math.sin(r*o)},i}function Ef(){const i=jt(new yt,"pangilon"),t=(e,n)=>{const a=new wn;return a.moveTo(-e/2,0),a.lineTo(e/2,0),a.lineTo(e/2,n-e/2),a.absarc(0,n-e/2,e/2,0,Math.PI,!1),a.closePath(),a};In(i,t(.56,.86),.035,A.woodDark,0,0,0),In(i,t(.48,.79),.006,A.gold,0,.035,.035,!1),We(i,new Nc(t(.44,.75),16),A.mirror,0,.055,.043,!1),In(i,Ga(.42,.2),.03,A.woodDark,0,.8,.005),Me(i,.028,A.gold,0,.93,.04,{detail:1,cast:!1});for(const e of[-1,1])Me(i,.022,A.gold,e*.28,.02,.03,{detail:1,cast:!1});return i}function Tf(){const i=jt(new yt,"kinangan");Ge(i,[[0,0],[.07,0],[.08,.01],[.13,.04],[.15,.06],[.14,.065],[0,.03]],A.gold,0,0,0,24);const t=_e(31);for(let e=0;e<4;e++){const n=e/4*Math.PI*2+.4,a=Math.cos(n)*.07,s=Math.sin(n)*.07;Ge(i,[[0,0],[.025,0],[.03,.02],[.026,.045],[0,.045]],A.gold,a,.03,s,12),Ge(i,[[.028,0],[.024,.012],[.008,.02],[.006,.032],[0,.034]],A.gold,a,.075,s,12)}for(let e=0;e<5;e++){const n=Me(i,.04,A.leafDark,-.02+t()*.04,.05+e*.006,-.01+t()*.02,{cast:!1});n.scale.set(1,.12,.6),n.rotation.y=t()*Math.PI}return i}function Yy(){const i=jt(new yt,"kinangan");return Ge(i,[[0,0],[.06,0],[.055,.02],[.03,.08],[.045,.12],[.1,.17],[.095,.175],[.03,.13],[0,.13]],A.gold,0,0,0,20),i}function Af(i=2.4,t=1.2){const e=jt(new yt,"klasa");return z(e,i,.012,t,Br("klasa",mf,i/.6,t/.6),0,.006,0,{cast:!1}),e}function Rf(i=1.9,t=.95){const e=jt(new yt,"amben"),n=.45;z(e,i,.06,t,A.wood,0,n-.03,0);for(const s of[-1,1])z(e,i,.1,.05,A.woodDark,0,n-.1,s*(t/2-.025)),z(e,.05,.1,t,A.woodDark,s*(i/2-.025),n-.1,0);for(const s of[-1,0,1])for(const r of[-1,1])z(e,.08,n-.06,.08,A.woodDark,s*(i/2-.06),(n-.06)/2,r*(t/2-.06));z(e,i-.08,.012,t-.08,Br("klasa",mf,i/.6,t/.6),0,n+.006,0,{cast:!1});const a=z(e,.55,.1,.32,Br("kawung",()=>pf("kawung"),1,.6),-i/2+.35,n+.06,-.15);return a.rotation.y=.08,mt(e,Tf(),i/2-.35,n+.012,.05),mt(e,Yy(),i/2-.25,0,t/2+.25),e}function Cf(){const i=jt(new yt,"gawangan"),t=1.3,e=1.5;for(const l of[-1,1])z(i,.08,.06,.46,A.woodDark,l*t/2,.03,0),z(i,.055,e,.055,A.wood,l*t/2,e/2,0),In(i,Ga(.16,.18),.03,A.woodDark,l*t/2,e-.02,-.015),Me(i,.02,A.gold,l*t/2,e+.1,.02,{detail:1,cast:!1});const n=Rt(i,.022,.022,t,A.woodDark,0,e-.08,0,10);n.rotation.z=Math.PI/2;const a=Rt(i,.018,.018,t,A.woodDark,0,.32,0,8);a.rotation.z=Math.PI/2;const s=1.1,r=Br("parang",()=>pf("parang"),2.2,2,{side:ke});for(const[l,c]of[[1,.95],[-1,1.05]]){const u=We(i,new _n(s,c),r,0,e-.08-c/2,l*.03);u.rotation.x=l*.07}const o=We(i,new $r(.03,.03,s,10,1,!0,0,Math.PI),r,0,e-.08,0,!1);return o.rotation.z=Math.PI/2,i}function Cr(i=.45){const t=jt(new yt,"guci"),e=i/.45;return Ge(t,[[0,0],[.08,0],[.09,.02],[.15,.12],[.17,.2],[.15,.3],[.08,.37],[.06,.4],[.075,.44],[.07,.45],[.05,.43]].map(([a,s])=>[a*e,s*e]),gf("porselen",Vy),0,0,0,28),Rt(t,.05*e,.05*e,.005,A.ebony,0,.425*e,0,16,{cast:!1}),t}function Pf(){const i=new yt,t=1.1,e=.38,n=.8;z(i,t+.06,.04,e+.04,A.wood,0,n-.02,0),z(i,t-.04,.12,.025,A.woodDark,0,n-.1,e/2-.02);for(let r=-2;r<=2;r++)Me(i,.015,A.gold,r*.2,n-.1,e/2-.005,{detail:0,cast:!1});for(const r of[-1,1])for(const o of[-1,1]){const l=Rt(i,.028,.02,n-.04,A.woodDark,r*(t/2-.05),(n-.04)/2,o*(e/2-.05),8);l.rotation.z=r*.03}z(i,t-.1,.03,e-.08,A.wood,0,.16,0),mt(i,Cr(.45),-.32,n,0),mt(i,Cr(.28),.34,n,.02),mt(i,Cr(.36),.25,.175,0);const a=mt(i,new yt,0,n,.05);Ge(a,[[0,0],[.05,0],[.045,.03],[.1,.06],[.11,.08],[0,.07]],A.gold,0,0,0,20);const s=_e(5);for(let r=0;r<18;r++){const o=s()*Math.PI*2,l=s()*.08;Me(a,.012+s()*.008,r%4?A.white:A.cloth,Math.cos(o)*l,.08+s()*.02,Math.sin(o)*l,{cast:!1})}return i}function kf(){const i=jt(new yt,"peti"),t=.95,e=.55;z(i,t,.42,e,A.woodDark,0,.27,0,{solid:!0}),z(i,t+.04,.06,e+.04,A.wood,0,.03,0),z(i,t+.04,.1,e+.04,A.wood,0,.53,0),z(i,t-.04,.05,e-.04,A.woodDark,0,.6,0);for(const n of[-.3,.3])z(i,.05,.56,e+.05,A.gold,n,.3,0,{cast:!1});z(i,.1,.14,.012,A.gold,0,.42,e/2+.02,{cast:!1}),z(i,.02,.05,.016,A.black,0,.4,e/2+.024,{cast:!1});for(const n of[-1,1])We(i,new Ei(.045,.008,6,12,Math.PI),A.gold,n*(t/2+.02),.36,0,!1).rotation.set(Math.PI,n*Math.PI/2,0);return i}function Df(){const i=jt(new yt,"sesaji");z(i,.56,.035,.34,A.wood,0,.3,0);for(const a of[-1,1])for(const s of[-1,1])z(i,.04,.28,.04,A.woodDark,a*.24,.14,s*.13);const t=mt(i,new yt,-.12,.318,0);Ge(t,[[0,0],[.04,0],[.035,.025],[.09,.05],[.095,.065],[0,.055]],A.gold,0,0,0,20);const e=_e(77);for(let a=0;a<16;a++){const s=e()*Math.PI*2,r=e()*.07;Me(t,.011+e()*.006,a%3?A.white:A.cloth,Math.cos(s)*r,.065+e()*.015,Math.sin(s)*r,{cast:!1})}const n=mt(i,new yt,.14,.318,0);Ge(n,[[0,.03],[.05,.03],[.06,.06],[.055,.09],[.04,.1],[0,.1]],A.gold,0,0,0,16);for(let a=0;a<3;a++){const s=a/3*Math.PI*2;Rt(n,.006,.008,.03,A.gold,Math.cos(s)*.04,.015,Math.sin(s)*.04,6,{cast:!1})}Ge(n,[[.045,0],[.04,.03],[.015,.06],[.008,.08],[0,.085]],A.gold,0,.1,0,12);for(let a=0;a<3;a++)Rt(n,.002,.002,.12,A.cloth,-.02+a*.02,.24,.03,4,{cast:!1});return i}function Lf(i=1.5,t=.46){const e=jt(new yt,"tebeng");z(e,i,t,.025,A.ebony,0,t/2,.0125);for(const r of[-1,1])z(e,i,.03,.035,A.gold,0,r>0?t-.015:.015,.02,{cast:!1}),z(e,.03,t,.035,A.gold,r*(i/2-.015),t/2,.02,{cast:!1});const n=(r,o,l,c,u,h)=>{const d=[];for(let f=0;f<=40;f++){const g=f/40,_=h+c*g*u*Math.PI*2,p=l*(1-.75*g);d.push(new k(r+Math.cos(_)*p,o+Math.sin(_)*p,.03))}return d},a=(r,o)=>We(e,new Qr(new Da(r),48,o,5),A.gold,0,0,0,!1);for(const r of[-1,1])for(const[o,l,c]of[[.25,.12,1.1],[.52,.09,1]]){const u=t/2,h=n(r*o,u,l,r,c,r>0?Math.PI:0);a(h,.01),a([new k(0,.08,.03),new k(r*o*.5,u-.12,.03),h[0]],.009);const d=Me(e,.03,A.gold,r*(o+l*.8),u+.1,.03,{cast:!1});d.scale.set(1.4,.5,.4),d.rotation.z=r*.6}const s=new wn;return s.moveTo(0,.04),s.quadraticCurveTo(.09,.14,0,.36),s.quadraticCurveTo(-.09,.14,0,.04),In(e,s,.02,A.gold,0,0,.025,!1),Me(e,.035,A.cloth,0,.17,.05,{detail:1,cast:!1}),e}const Nh=new Ss({color:16773320,side:ke});function Fh(i){return i.material=Nh,i.userData.onMat=Nh,i.userData.offMat=A.milkGlass,i}function If(i=1.3){const t=jt(new yt,"robyong");Rt(t,.012,.012,i,A.black,0,-i/2,0,4,{cast:!1});const e=-i;Ge(t,[[0,.1],[.08,.1],[.06,.06],[.035,0],[.06,-.08],[.11,-.16],[.06,-.2],[.03,-.3],[0,-.32]],A.gold,0,e,0,16);const n=[],a=Ge(t,[[.04,0],[.12,-.04],[.2,-.14],[.22,-.2],[0,-.17]],A.milkGlass,0,e-.22,0,20,!1);n.push(Fh(a));const s=.42,r=e-.12,o=We(t,new Ei(s,.012,6,36),A.gold,0,r,0,!1);o.rotation.x=Math.PI/2;for(let l=0;l<6;l++){const c=l/6*Math.PI*2,u=Math.cos(c)*s,h=Math.sin(c)*s;Uh(t,new k(0,e-.1,0),new k(u,r+.02,h),.01,A.gold,6,!1),Uh(t,new k(0,e+.08,0),new k(u,r,h),.004,A.gold,4,!1),Ge(t,[[0,0],[.025,0],[.04,.03],[0,.03]],A.gold,u,r,h,10,!1),n.push(Fh(Ge(t,[[.02,0],[.05,.04],[.07,.1],[.075,.13]],A.milkGlass,u,r+.03,h,12,!1))),Me(t,.012,A.gold,u,r-.03,h,{cast:!1})}return t.userData.bulb=n,t.userData.light=mt(t,new ks(16763255,0,16,2),0,e-.15),t.userData.off=!1,t}function Uf(){const i=jt(new yt,"teplok"),t=Rt(i,.085,.085,.008,A.silver,0,.12,.006,20,{cast:!1});t.rotation.x=Math.PI/2,We(i,new Ei(.085,.006,6,20),A.gold,0,.12,.01,!1),z(i,.04,.05,.01,A.gold,0,-.02,.005,{cast:!1}),z(i,.015,.015,.11,A.gold,0,-.02,.06,{cast:!1});const e=We(i,new Ei(.05,.005,6,16),A.gold,0,-.015,.12,!1);e.rotation.x=Math.PI/2,Ge(i,[[0,0],[.03,0],[.05,.02],[.052,.045],[.03,.06],[.015,.07],[0,.07]],A.gold,0,-.05,.12,14),Ge(i,[[.022,0],[.04,.04],[.042,.07],[.02,.13],[.018,.19]],A.glass,0,.02,.12,14,!1);const n=Rt(i,0,.011,.04,A.bulb,0,.055,.12,6,{cast:!1});return i.userData.bulb=[n],i.userData.light=mt(i,new ks(16757596,0,6,2),0,.08,.16),i.userData.power=.3,i.userData.off=!1,i}function Ky(i,{F:t,partitionZ:e,frontZ:n,sideX:a,guruTop:s}){const r=e+.1,o=n-.1,l=a-.07;mt(i,Lf(),0,t+2.4,r+.01),mt(i,Sa("pria"),-1.35,t+1.9,r),mt(i,Sa("wanita"),1.35,t+1.9,r),mt(i,Mf(),-3,t+1.1,r),mt(i,xf(),3,t+1.7,r),mt(i,Af(3,1.1),0,t,e+.85),mt(i,Df(),0,t+.012,e+.95),mt(i,_f(),-l,t+1.85,3.4,Math.PI/2),mt(i,Sf(),-a+.45,t,-1.25,Math.PI/2),mt(i,Rf(),a-.62,t,1,-Math.PI/2),mt(i,Ef(),l,t+1.15,1.35,-Math.PI/2);const c=mt(i,wf(),l,t+1.15,3.1,-Math.PI/2);mt(i,Pf(),-5.5,t,o-.23,Math.PI),mt(i,Sa("keluarga"),-5.5,t+1.85,o,Math.PI),mt(i,Cf(),5.45,t,o-.55),mt(i,vf(),2.65,t+1.75,o,Math.PI);const u=mt(i,If(1.35),0,s+.85);for(const h of[-1,1])mt(i,Uf(),h*2,t+1.95,-1.8);return{robyong:u,update(h){c.userData.tick(h)}}}const As=.6,$y=8,Jy=-6,Wc={hx:5.5,hz:5.5},jn={hx:6.5,hz:5},Nf=4.3,Rs=2.7,zr=2.2,Xc=2.5,lc=2.6,Pn=(i,t,e)=>new k(i,t,e),pr=pe.lerp;function Ff({bx:i,bz:t,by:e,tx:n,tz:a,ty:s}){const r=[[-i,e,t],[i,e,t],[i,e,-t],[-i,e,-t]],o=[[-n,s,a],[n,s,a],[n,s,-a],[-n,s,-a]],l=[],c=[],u=1/1.2;for(let d=0;d<4;d++){const f=(d+1)%4,g=[r[d],r[f],o[f],r[d],o[f],o[d]].map(x=>Pn(...x)),_=g[0],p=g[1].clone().sub(_).normalize(),y=g[1].clone().sub(_).cross(g[2].clone().sub(_)).normalize().clone().cross(p);y.y<0&&y.negate();for(const x of g){l.push(x.x,x.y,x.z);const v=x.clone().sub(_);c.push(v.dot(p)*u,v.dot(y)*u)}}const h=new we;return h.setAttribute("position",new Wt(l,3)),h.setAttribute("uv",new Wt(c,2)),h.computeVertexNormals(),h}function Oh(i,t){const e=new re(Ff(t),A.roof);e.castShadow=!0,e.receiveShadow=!0,i.add(e),Ds(i,t.bx,t.bz,.1,.22,t.by-.06,A.woodDark,{cast:!1});const n=(s,r)=>Ar(i,s,r,.07,A.woodDark,{cast:!1}),a=.09;for(const s of[1,-1]){const r=Math.round(2*t.bx/.6);for(let l=0;l<=r;l++){const c=l/r;n(Pn(pr(-t.tx,t.tx,c),t.ty-a,s*t.tz),Pn(pr(-t.bx,t.bx,c),t.by-a,s*t.bz))}const o=Math.round(2*t.bz/.6);for(let l=1;l<o;l++){const c=l/o;n(Pn(s*t.tx,t.ty-a,pr(-t.tz,t.tz,c)),Pn(s*t.bx,t.by-a,pr(-t.bz,t.bz,c)))}}}function Of({hx:i,hz:t,gx:e=2,gz:n=2,ov:a=1.5}){return{bx:i+a,bz:t+a,by:0,tx:e+1.2,tz:n+1.2,ty:4.8-Rs}}function cc(i=Wc){const{gx:t=2,gz:e=2}=i,n=new yt,a={bx:t+1.6,bz:e+1.6,by:4.45-Rs,tx:t-.6,tz:.02,ty:8.2-Rs};jt(n,"atap-joglo"),Oh(n,Of(i)),Oh(n,a),z(n,2*a.tx+.5,.18,.26,A.roofDark,0,a.ty+.06,0);for(const s of[-1,1])Rt(n,0,.16,.6,A.roofDark,s*(a.tx+.25),a.ty+.45,0,6);return n}function jc(i=Nf,t=.34,e=A.wood,n="soko-guru"){const a=jt(new yt,n);a.add(jt(my(),"umpak"));const s=i-.35;z(a,t,s,t,e,0,.35+s/2,0,{solid:!0});const r=gy(t,s,e);return r.position.y=.35+s/2,a.add(r),a}function Bf(i=2,t=2){const e=jt(new yt,"tumpang-sari");for(let n=0;n<5;n++)Ds(e,i+n*.18,t+n*.18,.22,.16,.08+n*.16,n%2?A.woodDark:A.wood);return z(e,2*i+.8,.24,.22,A.woodDark,0,.95,0),e}function Ls(i){const{hx:t,hz:e}=i,n=Of(i),a=(s,r,o)=>Rs+(r-s)/(r-o)*n.ty;return Math.min(a(t,n.bx,n.tx),a(e,n.bz,n.tz))-.25}function zf(i=Wc){return jc(Ls(i),.26,A.woodLight,"soko-pengarak")}function Bh(i,t){const{hx:e,hz:n,gx:a=2,gz:s=2}=t,r=As,o=r+Ls(t),l=r+Nf;for(const h of[-1,1])for(const d of[-1,1])mt(i,jc(),h*a,r,d*s);const c=[];for(const h of[-e,-a,a,e])c.push([h,-n],[h,n]);for(const h of[-s,s])c.push([-e,h],[e,h]);for(const[h,d]of c)mt(i,zf(t),h,r,d);Ds(i,e,n,.24,.24,o+.12,A.woodDark),mt(i,Bf(a,s),0,l);const u=o+.12;for(const h of[-1,1])for(const d of[-1,1])Ar(i,Pn(h*a,u,d*s),Pn(h*e,u,d*s),.16,A.woodDark),Ar(i,Pn(h*a,u,d*s),Pn(h*a,u,d*n),.16,A.woodDark),Ar(i,Pn(h*a,l,d*s),Pn(h*e,u,d*n),.16,A.woodDark);return mt(i,cc(t),0,r+Rs),{guruTop:l,pengarakTop:o}}function Zy(i,t,e,n,a){const s=Math.max(1,Math.round((e-t)/.7));for(const r of[-1,1]){const o=r*(a/2+.015);for(let l=0;l<=s;l++)z(i,.06,n,.03,A.woodDark,t+(e-t)*l/s,n/2,o,{cast:!1});for(const l of[.9,n-.45])z(i,e-t,.06,.03,A.woodDark,(t+e)/2,l,o,{cast:!1})}}function Hf(i=zr,t=Xc,e=!1){const n=new yt,a=i/2;for(const s of[-1,1]){const r=new yt;r.position.x=s*a,r.userData.openAngle=-s*1.6,r.rotation.y=e?r.userData.openAngle:0,n.add(r);const o=-s*a/2;z(r,a-.03,t-.04,.06,A.gebyok,o,t/2,0);for(const l of[.3,.7])z(r,a-.3,t*.28,.09,A.woodDark,o,t*l,0,{cast:!1});z(r,.05,.12,.12,A.brass,-s*(a-.12),t*.5,0,{cast:!1})}return jt(n,"pintu"),n.userData.open=e,n.traverse(s=>{s.isMesh&&(s.userData.door=n)}),n}function Cs({L:i,H:t,T:e=.14,mat:n,openings:a=[],panels:s=!1}){const r=new yt,o={solid:!0},l=(u,h)=>{h-u<.01||(z(r,h-u,t,e,n,(u+h)/2,t/2,0,o),s&&Zy(r,u,h,t,e))};let c=-i/2;for(const u of[...a].sort((h,d)=>h.x0-d.x0)){l(c,u.x0);const h=u.x1-u.x0,d=(u.x0+u.x1)/2;u.y0>0&&z(r,h,u.y0,e,n,d,u.y0/2,0,o),u.y1<t&&z(r,h,t-u.y1,e,n,d,(u.y1+t)/2,0,o);const f=e+.06;z(r,h+.16,.08,f,A.woodDark,d,u.y1+.04,0),z(r,.08,u.y1-u.y0,f,A.woodDark,u.x0-.04,(u.y0+u.y1)/2,0),z(r,.08,u.y1-u.y0,f,A.woodDark,u.x1+.04,(u.y0+u.y1)/2,0),u.y0>0&&z(r,h+.16,.06,f+.04,A.woodDark,d,u.y0-.03,0);for(let g=1;g<=(u.bars||0);g++)z(r,.04,u.y1-u.y0,.04,A.woodDark,u.x0+h*g/(u.bars+1),(u.y0+u.y1)/2,0,{cast:!1});c=u.x1}return l(c,i/2),r}function Gf(){return jt(Cs({L:2*jn.hx,H:Ls(jn),mat:A.gebyok,panels:!0,openings:[{x0:-zr/2,x1:zr/2,y0:0,y1:Xc},{x0:-4.6,x1:-3.2,y0:1,y1:2.1,bars:5},{x0:3.2,x1:4.6,y0:1,y1:2.1,bars:5}]}),"gebyok")}function Vf(i=Ls(jn)){return Cs({L:2*jn.hx,H:i,mat:A.wall})}function Wf(i=Ls(jn)){return Cs({L:2*jn.hz,H:i,mat:A.wall,openings:[{x0:-.7,x1:.7,y0:1,y1:2.1,bars:4}]})}function Xf(){const i=jt(new yt,"senthong"),t={H:2.9,T:.12,mat:A.gebyok};i.add(Cs({...t,L:2*jn.hx,panels:!0,openings:[{x0:-4.85,x1:-3.85,y0:0,y1:2.2},{x0:-.75,x1:.75,y0:0,y1:2.3},{x0:3.85,x1:4.85,y0:0,y1:2.2}]}));for(const e of[-1,1])mt(i,Cs({...t,L:lc}),e*2.2,0,-lc/2,Math.PI/2);return i}function jf(){const i=jt(new yt,"langse"),t=2.2,e=1.05,n=.08,a=Rt(i,.018,.018,1.8,A.gold,0,t+.12,n,8,{cast:!1});a.rotation.z=Math.PI/2;for(const r of[-1,1])Me(i,.035,A.gold,r*.92,t+.12,n,{detail:1,cast:!1});z(i,1.76,.22,.03,A.velvet,0,t+.03,n+.03),z(i,1.76,.025,.035,A.gold,0,t+.13,n+.03,{cast:!1});for(let r=0;r<7;r++){const o=-.75+r*.25,l=Rt(i,.125,.125,.03,A.velvet,o,t-.08,n+.03,14,{cast:!1});l.rotation.x=Math.PI/2,Me(i,.018,A.gold,o,t-.21,n+.04,{cast:!1})}const s=(r,o)=>{const l=new k().subVectors(o,r),c=Rt(i,.04,.04,l.length(),A.velvet,(r.x+o.x)/2,(r.y+o.y)/2,(r.z+o.z)/2,8,{cast:!1});c.scale.z=.55,c.quaternion.setFromUnitVectors(new k(0,1,0),l.normalize())};for(const r of[-1,1]){for(let l=0;l<5;l++){const c=new k(r*(.42+l*.09),t,n),u=new k(r*(.8+l*.015),e,n+.02),h=new k(r*(.7+l*.06),.02,n+l%2*.03);s(c,u),s(u,h)}const o=Rt(i,.075,.075,.04,A.gold,r*.83,e,n+.02,12,{cast:!1});o.scale.z=.6,Me(i,.03,A.gold,r*.78,e-.03,n+.07,{detail:1,cast:!1}),Rt(i,.012,.035,.14,A.gold,r*.78,e-.13,n+.07,8,{cast:!1})}return i}function qf(){const i=new yt;return z(i,14.4,.06,1,A.roofDark),i}function Pr(i=1.2){const t=jt(new yt,"lampu");Rt(t,.015,.015,i,A.black,0,-i/2,0,4,{cast:!1});const e=-i;return Rt(t,.1,.22,.12,A.brass,0,e-.06,0,8),t.userData.bulb=Rt(t,.16,.16,.32,A.bulb,0,e-.28,0,8,{cast:!1}),Rt(t,.2,.08,.08,A.brass,0,e-.48,0,8),t.userData.light=mt(t,new ks(16763255,0,16,2),0,e-.3),t.userData.off=!1,t}const Qy=[A.plinth,A.plinth,A.floor,A.plinth,A.plinth,A.plinth];function zh(i,t,e,n,a){const s=new re(new Ri(e-t,As,a-n),Qy);s.position.set((t+e)/2,As/2,(n+a)/2),s.receiveShadow=!0,s.castShadow=!0,s.userData.solid=!0,i.add(s)}function Hh(i,t,e,n,a,s){for(let r=1;r<=2;r++){const o=As-.2*r,l=.36*(r-.5);n==="z"?z(i,s,o,.36,A.plinth,t,o/2,e+a*l,{solid:!0}):z(i,.36,o,s,A.plinth,t+a*l,o/2,e,{solid:!0})}}function Yf(){const i=jt(new yt,"bebatur");return zh(i,-6.6,6.6,1.4,14.6),zh(i,-7.4,7.4,-11.9,1.4),Hh(i,0,14.6,"z",1,4),Hh(i,7.4,.2,"x",1,2),i}const tb=["lampu","robyong","teplok"];function eb(){const i=new yt;i.name="joglo",i.add(Yf());const t=As,e=mt(i,new yt,0,0,$y);e.name="pendopo",jt(e,"pendopo");const n=Bh(e,Wc),a=mt(e,hf(),-3.5,t);mt(e,cf(),3.4,t),mt(e,Pr(),0,n.guruTop+.85);const s=mt(i,new yt,0,0,Jy);s.name="dalem",jt(s,"dalem");const{hx:r,hz:o}=jn,l=Bh(s,jn),c=l.pengarakTop-t,u=mt(s,Gf(),0,t,o),h=Hf(zr,Xc,!0);u.add(h),mt(s,Vf(c),0,t,-o);for(const y of[-1,1])mt(s,Wf(c),y*r,t,0,Math.PI/2);mt(s,lf(),0,t,.6),jt(mt(s,ac(),-5.9,t,1.2,Math.PI/2),"lemari");const d=-o+lc;mt(s,Xf(),0,t,d),mt(s,jf(),0,t,d+.1),z(s,2*r,.12,.12,A.woodDark,0,t+2.96,-3.7),jt(mt(s,Or(1.8,1.3,!0),0,t,-4.15),"krobongan"),mt(s,Or(),-4.35,t,-4.2),jt(mt(s,ac(),4,t,-4.65),"lemari"),mt(s,kf(),5.6,t,-4.4),mt(s,sc(A.cloth,!1),-.95,t+.012,d+.5),mt(s,sc(A.velvetGreen,!0),.95,t+.012,d+.5);const f=Ky(s,{F:t,partitionZ:d,frontZ:o,sideX:r,guruTop:l.guruTop});mt(s,Pr(.35),0,t+2.9,-3.7),mt(i,qf(),0,t+2.62,.75);const g=mt(i,ff(),-6,t,.42,Math.PI/2);mt(i,Pr(.3),-3,t+2.59,.75);const _=[];i.traverse(y=>{tb.includes(y.userData.info)&&_.push(y)});const p=_.map(y=>y.userData.light),m=[h];return{group:i,lights:p,lamps:_,doors:m,gamelan:a,kelir:g,toggleDoor(y){return y.userData.open=!y.userData.open,y.userData.open},toggleDoors(){const y=!m.some(x=>x.userData.open);for(const x of m)x.userData.open=y;return y},update(y){f.update(y);const x=Math.min(1,y*3);for(const v of m)for(const T of v.children){const b=v.userData.open?T.userData.openAngle:0;T.rotation.y+=(b-T.rotation.y)*x}}}}function li(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),a=new Set(Object.keys(i[0].morphAttributes)),s={},r={},o=i[0].morphTargetsRelative,l=new we;let c=0;for(let u=0;u<i.length;++u){const h=i[u];let d=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(h.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!a.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,u),c+=f}}if(e){let u=0;const h=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=i[d].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Gh(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in r){const h=r[u][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<h;++d){const f=[];for(let _=0;_<r[u].length;++_)f.push(r[u][_][d]);const g=Gh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Gh(i){let t,e,n,a=-1,s=0;for(let c=0;c<i.length;++c){const u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=u.gpuType),a!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}const r=new t(s),o=new Ne(r,e,n);let l=0;for(let c=0;c<i.length;++c){const u=i[c];if(u.isInterleavedBufferAttribute){const h=l/e;for(let d=0,f=u.count;d<f;d++)for(let g=0;g<e;g++){const _=u.getComponent(d,g);o.setComponent(d+h,g,_)}}else r.set(u.array,l);l+=u.count*e}return a!==void 0&&(o.gpuType=a),o}function nb(i,t=1e-4){t=Math.max(t,Number.EPSILON);const e={},n=i.getIndex(),a=i.getAttribute("position"),s=n?n.count:a.count;let r=0;const o=Object.keys(i.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,x=o.length;y<x;y++){const v=o[y],T=i.attributes[v];l[v]=new T.constructor(new T.array.constructor(T.count*T.itemSize),T.itemSize,T.normalized);const b=i.morphAttributes[v];b&&(c[v]||(c[v]=[]),b.forEach((E,C)=>{const S=new E.array.constructor(E.count*E.itemSize);c[v][C]=new E.constructor(S,E.itemSize,E.normalized)}))}const f=t*.5,g=Math.log10(1/t),_=Math.pow(10,g),p=f*_;for(let y=0;y<s;y++){const x=n?n.getX(y):y;let v="";for(let T=0,b=o.length;T<b;T++){const E=o[T],C=i.getAttribute(E),S=C.itemSize;for(let w=0;w<S;w++)v+=`${~~(C[h[w]](x)*_+p)},`}if(v in e)u.push(e[v]);else{for(let T=0,b=o.length;T<b;T++){const E=o[T],C=i.getAttribute(E),S=i.morphAttributes[E],w=C.itemSize,D=l[E],U=c[E];for(let B=0;B<w;B++){const Z=h[B],W=d[B];if(D[W](r,C[Z](x)),S)for(let X=0,J=S.length;X<J;X++)U[X][W](r,S[X][Z](x))}}e[v]=r,u.push(r),r++}}const m=i.clone();for(const y in i.attributes){const x=l[y];if(m.setAttribute(y,new x.constructor(x.array.slice(0,r*x.itemSize),x.itemSize,x.normalized)),y in c)for(let v=0;v<c[y].length;v++){const T=c[y][v];m.morphAttributes[y][v]=new T.constructor(T.array.slice(0,r*T.itemSize),T.itemSize,T.normalized)}}return m.setIndex(u),m}const ib=5,mr=8,ab=24,Kf={value:0},Qa=(i,t,e)=>pe.lerp(t,e,i());function sb(){const t=_e(781),e=Uint8Array.from({length:1024},()=>Math.floor(t()*256)),n=new ka(e,32,32,jr);return n.wrapS=n.wrapT=si,n.minFilter=n.magFilter=en,n.needsUpdate=!0,n}const rb={value:sb()},ob={value:new Tt(4940588)},lb={value:new Tt(6589756)},cb={value:new Tt(9677669)},qc=new Fe({map:$1(),side:ke,alphaTest:.36,alphaToCoverage:!0});qc.onBeforeCompile=i=>{Object.assign(i.uniforms,{uGrassTime:Kf,uGrassNoise:rb,uRootColor:ob,uGreenTip:lb,uWarmTip:cb}),i.vertexShader=`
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
normal *= faceDirection;`)};function ub(i){Kf.value=i}function $f(i,t){const e=[],n=[],a=[],s=[];for(const o of i){const l=Math.cos(o),c=Math.sin(o);for(let u=0;u<=t;u++){const h=u/t,d=.44-.08*h,f=.16*h*(.26+.74*h),g=e.length/3;for(const _ of[0,1]){const p=(_-.5)*d;e.push(p*l-f*c,.33*h,p*c+f*l),n.push(-.13*c,1,.13*l),a.push(_,h)}u<t&&s.push(g,g+1,g+2,g+1,g+3,g+2)}}const r=new we;return r.setAttribute("position",new Wt(e,3)),r.setAttribute("normal",new Wt(n,3)),r.setAttribute("uv",new Wt(a,2)),r.setIndex(s),r}const hb=$f([0,Math.PI/3,Math.PI*2/3],2),db=$f([0,Math.PI/2],1);function Jf(i,t,e){const n=[];for(;n.length<i;){const[a,s]=e();for(let r=0;r<ib&&n.length<i;r++)n.push({x:a+Qa(t,-.32,.32),z:s+Qa(t,-.32,.32),yaw:t()*Math.PI*2,width:Qa(t,.75,1.25),height:Qa(t,.6,1.36),shade:Qa(t,.78,1.18)})}return n}function Zf(i){return i.receiveShadow=!0,i.computeBoundingBox(),i.boundingBox.expandByScalar(.13),i.boundingSphere=i.boundingBox.getBoundingSphere(new oi),i}function Qf(i,t=0,e=0){const n=new za(hb,qc,i.length),a=new Te,s=new Tt;return i.forEach((r,o)=>{a.position.set(r.x-t,0,r.z-e),a.rotation.y=r.yaw,a.scale.set(r.width,r.height,r.width),a.updateMatrix(),n.setMatrixAt(o,a.matrix),n.setColorAt(o,s.setRGB(r.shade,r.shade,r.shade))}),Zf(n)}function fb(i=12,t=_e(2026),e=()=>[0,0]){return Qf(Jf(i,t,e))}function pb(i,t,e){const n=new yt;n.name="rumput-halaman";const a=new Map;for(const s of Jf(i,t,e)){const r=Math.floor(s.x/mr),o=Math.floor(s.z/mr),l=`${r},${o}`;a.has(l)||a.set(l,{col:r,row:o,tufts:[]}),a.get(l).tufts.push(s)}for(const{col:s,row:r,tufts:o}of a.values()){const l=new Cc,c=(s+.5)*mr,u=(r+.5)*mr;l.position.set(c,0,u);const h=Qf(o,c,u),d=new za(db,qc,0);d.count=h.count,d.instanceMatrix=h.instanceMatrix,d.instanceColor=h.instanceColor,d.visible=!1,l.addLevel(h,0),l.addLevel(Zf(d),ab,.12),n.add(l)}return n}const Ti=Math.PI*2,Ps=Math.PI*(3-Math.sqrt(5)),de=(i,t,e)=>new k(i,t,e),Wn=(i,t,e=0)=>de(Math.sin(i)*t,e,Math.cos(i)*t),uc=[2904366,7509840],tl=[2704945,6324292],Hr=new Fe({vertexColors:!0,side:ke});function t0(i,t){i.deleteAttribute("uv");const e=i.getAttribute("position").count,n=new Float32Array(e*3),a=new Tt(t);for(let s=0;s<e;s++)a.toArray(n,s*3);return i.setAttribute("color",new Ne(n,3)),i}function Ua(i,t,e,n,a){const s=new Da(t),r=t.length>2?6:2,o=5,l=new Qr(s,r,1,o,!1),c=l.getAttribute("position"),u=new k;for(let h=0;h<=r;h++){const d=h/r,f=s.getPointAt(d),g=pe.lerp(e,n,d);for(let _=0;_<=o;_++){const p=h*(o+1)+_;u.fromBufferAttribute(c,p).sub(f).multiplyScalar(g).add(f),c.setXYZ(p,u.x,u.y,u.z)}}return l.computeVertexNormals(),i.push(t0(l,a)),s}function mb({length:i,width:t,lift:e=0,cup:n=0,curl:a=0,sweep:s=0,round:r=!1,teeth:o=!1,vein:l=!1},c){const u=[],h=[],d=[],f=o?8:r?6:5,g=o?3:5,[_,p]=c.map(x=>new Tt(x)),m=new Tt;for(let x=0;x<=f;x++){const v=x/f,T=Math.sin(Math.PI*v*(r?.8:1)),b=t*(.07+.93*T**.8)/2,E=o&&x%2?.84:1,C=e*Math.sin(Math.PI*v/2)-a*v**6,S=n*Math.sin(Math.PI*v*(r?.96:.78));for(let w=0;w<g;w++){const D=2*w/(g-1)-1,U=D*D;if(u.push(D*b*E+s*v*v,C+S*(U-.18),i*(v-(r?.14*U*v**4:0))),m.lerpColors(_,p,Math.min(1,v*1.35)).multiplyScalar(1-.1*U),l&&D===0&&m.multiplyScalar(1.24-v*.13),h.push(m.r,m.g,m.b),x<f&&w<g-1){const B=x*g+w;d.push(B,B+g,B+1,B+1,B+g,B+g+1)}}}const y=new we;return y.setAttribute("position",new Wt(u,3)),y.setAttribute("color",new Wt(h,3)),y.setIndex(d),y.computeVertexNormals(),y}function Dn(i,t,e,n,a){i.push(mb(n,a).rotateY(e).translate(...t))}function yi(i,t,e,n,a=9,s=5){const r=new Zr(1,a,s).scale(...e).translate(...t);i.push(t0(r,n))}function Yc(i,t,e,n,a){i.push(li(t).rotateX(n).rotateZ(a).translate(...e))}function gb(){const i=[],t=de(.062,.49,.034),e=Ua(i,[de(0,0,0),de(-.025,.18,-.018),de(.008,.36,.014),t],.012,.006,5471288);for(let s=0;s<6;s++){const r=.42+Ps*s,o=e.getPointAt(.12+.104*s),l=o.clone().add(Wn(r,.032,.014));Ua(i,[o,l],.004,.002,6127678),Dn(i,l,r,{length:.14-.011*s,width:.044-.003*s,lift:.042,cup:.013,curl:.018,round:s<3,vein:!0},uc)}const n=[];yi(n,de(0,-.005,0),de(.033,.015,.033),5274414);const a=_e(303);for(let s=0;s<16;s++){const r=Ti*s/16+(a()-.5)*.084;Dn(n,Wn(r,.022,.003),r,{length:.079+a()*.017,width:.026+a()*.007,lift:.012,cup:.007,curl:.023,round:!0},[14670770,16710126])}yi(n,de(0,.01,0),de(.037,.019,.037),15183145,14);for(let s=0;s<30;s++){const r=Math.sqrt((s+.5)/30),o=Wn(s*Ps,.034*r,.011+.018*Math.sqrt(1-r*r));yi(n,o,de(.004,.0048,.004),s%3?16042054:14389789,4,3)}return Yc(i,n,t,.33,-.18),li(i)}function _b(){const i=[],t=de(.041,.51,.034),e=Ua(i,[de(0,0,0),de(-.032,.19,.018),de(.015,.37,.026),t],.013,.008,6443826);for(let r=0;r<4;r++){const o=.72+Ps*r,l=e.getPointAt(.19+r*.17),c=l.clone().add(Wn(o,.128-r*.01,.05)),u=l.clone().lerp(c,.54).add(de(0,.014,0)),h=Ua(i,[l,u,c],.006,.0028,6124606);for(const d of[.39,.68]){const f=h.getPointAt(d);for(const g of[-1,1])Dn(i,f,o+g*.86,{length:.072-r*.006,width:.041-r*.003,lift:.029,cup:.013,curl:.009,teeth:!0,vein:!0},tl)}Dn(i,c,o,{length:.085,width:.042,lift:.026,cup:.012,teeth:!0,vein:!0},tl)}const n=[];yi(n,de(0,0,0),de(.032,.023,.032),4809783);for(let r=0;r<5;r++){const o=Ti*r/5+.4;Dn(n,Wn(o,.015,-.012),o,{length:.067,width:.026,lift:.023,cup:.009},tl)}const a=[{count:8,radius:.032,length:.099,width:.087,lift:.063,cup:.017,curl:.038,colors:[8131626,13381961]},{count:7,radius:.024,length:.077,width:.075,lift:.088,cup:.027,curl:.024,colors:[7082029,13713235]},{count:6,radius:.014,length:.057,width:.063,lift:.103,cup:.024,curl:.014,colors:[7409711,14897510]},{count:5,radius:.006,length:.034,width:.048,lift:.112,cup:.014,curl:.005,colors:[8066873,12134217]}],s=_e(304);return a.forEach(({count:r,radius:o,colors:l,...c},u)=>{for(let h=0;h<r;h++){const d=Ti*h/r+u*.49+(s()-.5)*.15;Dn(n,Wn(d,o,.006),d,{...c,round:!0,length:c.length*(.92+s()*.16),lift:c.lift*(.91+s()*.18),sweep:c.width*.22},l)}}),Yc(i,n,t,.24,-.17),li(i)}function vb(){const i=[],t=Ua(i,[de(0,0,0),de(-.024,.15,.02),de(.01,.3,-.016),de(.02,.45,.023)],.0085,.004,5536064),e=[[-.18,.325,.075],[.151,.38,.081],[-.09,.429,-.12],[.096,.475,-.068],[.02,.45,.023],[-.08,.458,.143],[.007,.519,-.071]],n=_e(305);e.forEach(([a,s,r],o)=>{const l=de(a,s,r),c=t.getPointAt(.43+o*.067),u=c.clone().lerp(l,.56).add(de(0,-.031,0));Ua(i,[c,u,l],.005,.0028,6194248),Dn(i,c,Math.atan2(a,r)+.59,{length:.096,width:.032,lift:.039,cup:.009,vein:!0},uc);const h=[],d=.84+n()*.33;yi(h,de(0,-.004,0),de(.014,.008,.014),7178570,6,3);const f=[o%3===0?7892921:5798587,o%3===0?10202618:7846640];for(let g=0;g<5;g++){const _=Ti*g/5+o*.53;Dn(h,Wn(_,.004,0),_,{length:.044*d,width:.034*d,lift:.008*d,cup:.006,round:!0},f)}yi(h,de(0,.006,0),de(.01,.0046,.01),16766547,8,4),Yc(i,h,l,.27+n()*.27,(n()-.5)*.62)});for(let a=0;a<5;a++){const s=t.getPointAt(.1+a*.068);Dn(i,s,Ps*a,{length:.144-.008*a,width:.039,lift:.052,cup:.013,vein:!0},uc)}return li(i)}const os=[{id:"daisy",label:"Daisy",geometry:gb()},{id:"rose",label:"Mawar (Rose)",geometry:_b()},{id:"forget-me-not",label:"Forget-me-not",geometry:vb()}],xb=os.map(({id:i,label:t,geometry:e})=>({id:i,label:t,create(){const n=new re(e,Hr);return n.receiveShadow=!0,n}}));function yb(i=[[0,0]],t=_e(2026)){const e=new yt;e.name="bunga-halaman";const n=new Map(os.map(({id:s})=>[s,[]]));for(const[s,r,o]of i){const l=.8+t()*.5,c=t(),u=os[Math.floor(c*os.length)].id;(n.get(o)??n.get(u)).push({x:s,z:r,scale:l,yaw:Ti*c})}const a=new Te;for(const{id:s,geometry:r}of os){const o=n.get(s);if(!o.length)continue;const l=new za(r,Hr,o.length);l.name=s,l.receiveShadow=!0,o.forEach(({x:c,z:u,scale:h,yaw:d},f)=>{a.position.set(c,0,u),a.rotation.y=d,a.scale.setScalar(h),a.updateMatrix(),l.setMatrixAt(f,a.matrix)}),e.add(l)}return e}function bb(i=.34){const a=new Tt(5081654),s=new Tt(3104294),r=new Tt(8015660),o=new Tt,l=[0,.004,0],c=[...a.toArray()],u=[];for(let f=1;f<=6;f++){const g=f/6;for(let _=0;_<=40;_++){const p=.08+(Ti-.16)*_/40,m=i*g*(1-.03*Math.sin(p*7)*g),y=.004+.014*g**5+.003*Math.sin(p*5)*g**3;l.push(Math.sin(p)*m,y,Math.cos(p)*m);const x=Math.max(0,Math.cos(p*22))**10*.18*(1-g*.6);o.lerpColors(a,s,g*.8).multiplyScalar(1+x),f===6&&o.lerp(r,.45),c.push(o.r,o.g,o.b)}}const h=41;for(let f=0;f<40;f++)u.push(0,1+f,2+f);for(let f=1;f<6;f++){const g=1+(f-1)*h,_=g+h;for(let p=0;p<40;p++)u.push(g+p,_+p,g+p+1,g+p+1,_+p,_+p+1)}const d=new we;return d.setAttribute("position",new Wt(l,3)),d.setAttribute("color",new Wt(c,3)),d.setIndex(u),d.computeVertexNormals(),d}function Mb(){const i=[],t=_e(306);for(let n=0;n<4;n++){const a=Ti*n/4+.3;Dn(i,Wn(a,.012,0),a,{length:.1,width:.04,lift:.012,cup:.006},[5205556,9067082])}[{count:9,radius:.016,length:.115,width:.042,lift:.03,cup:.012,curl:-.004,colors:[16049386,15235485]},{count:9,radius:.013,length:.1,width:.038,lift:.055,cup:.014,curl:.002,colors:[16314096,15500968]},{count:7,radius:.009,length:.078,width:.032,lift:.07,cup:.012,curl:.006,colors:[16511986,15768245]}].forEach(({count:n,radius:a,colors:s,...r},o)=>{for(let l=0;l<n;l++){const c=Ti*l/n+o*.35+(t()-.5)*.12;Dn(i,Wn(c,a,.004+o*.004),c,{...r,length:r.length*(.92+t()*.16),lift:r.lift*(.9+t()*.2)},s)}}),yi(i,de(0,.016,0),de(.017,.009,.017),14268730,12,5);for(let n=0;n<22;n++){const a=n*Ps,s=.016+.006*(n%3/2);yi(i,Wn(a,s,.026+.004*(n%2)),de(.0035,.009,.0035),n%2?15909436:15182122,4,3)}return li(i)}const Sb=bb(),wb=Mb();function Eb(i=!0){const t=new yt,e=new re(Sb,Hr);if(e.receiveShadow=!0,t.add(e),i){const n=new re(wb,Hr);n.position.set(.06,.008,-.05),n.castShadow=!0,n.receiveShadow=!0,t.add(n)}return t}class io extends re{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Je;const n=this,a=e.color!==void 0?new Tt(e.color):new Tt(8355711),s=e.textureWidth||512,r=e.textureHeight||512,o=e.clipBias||0,l=e.shader||io.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,u=new Fn,h=new k,d=new k,f=new k,g=new me,_=new k(0,0,-1),p=new fe,m=new k,y=new k,x=new fe,v=new me,T=this.camera,b=new wi(s,r,{samples:c,type:Ba}),E=new ri({name:l.name!==void 0?l.name:"unspecified",uniforms:Ac.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=b.texture,E.uniforms.color.value=a,E.uniforms.textureMatrix.value=v,this.material=E,this.onBeforeRender=function(C,S,w){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(d,f),m.dot(h)>0===!0&&this.forceUpdate===!1)return;m.reflect(h).negate(),m.add(d),g.extractRotation(w.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(f),y.subVectors(d,_),y.reflect(h).negate(),y.add(d),T.position.copy(m),T.up.set(0,1,0),T.up.applyMatrix4(g),T.up.reflect(h),T.lookAt(y),T.far=w.far,T.updateMatrixWorld(),T.projectionMatrix.copy(w.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(T.projectionMatrix),v.multiply(T.matrixWorldInverse),v.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(T.matrixWorldInverse),p.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const U=T.projectionMatrix;x.x=(Math.sign(p.x)+U.elements[8])/U.elements[0],x.y=(Math.sign(p.y)+U.elements[9])/U.elements[5],x.z=-1,x.w=(1+U.elements[10])/U.elements[14],p.multiplyScalar(2/p.dot(x)),U.elements[2]=p.x,U.elements[6]=p.y,U.elements[10]=p.z+1-o,U.elements[14]=p.w,n.visible=!1;const B=C.getRenderTarget(),Z=C.xr.enabled,W=C.shadowMap.autoUpdate;C.xr.enabled=!1,C.shadowMap.autoUpdate=!1,C.setRenderTarget(b),C.state.buffers.depth.setMask(!0),C.autoClear===!1&&C.clear(),C.render(S,T),C.xr.enabled=Z,C.shadowMap.autoUpdate=W,C.setRenderTarget(B);const X=w.viewport;X!==void 0&&C.state.viewport(X),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()}}}io.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const e0=[{dir:[1,.3],k:2.1,amp:.004,speed:.6},{dir:[-.6,1],k:3.7,amp:.0025,speed:.9},{dir:[.2,-1],k:6.3,amp:.0012,speed:1.3},{dir:[-1,-.45],k:9.1,amp:7e-4,speed:1.7}].map(i=>{const t=Math.hypot(...i.dir);return{...i,dir:[i.dir[0]/t,i.dir[1]/t]}}),ts=i=>i.toFixed(5),Tb=e0.map(({dir:[i,t],k:e,amp:n,speed:a})=>{const s=`vec2(${ts(i)}, ${ts(t)})`;return`g += ${s} * ${ts(e*n)} * cos(dot(${s}, p) * ${ts(e)} + t * ${ts(a)});`}).join(`
      `);function Ab(i,t,e,n){n.h=0,n.gx=0,n.gz=0;for(const{dir:[a,s],k:r,amp:o,speed:l}of e0){const c=(a*i+s*t)*r+e*l;n.h+=o*Math.sin(c);const u=o*r*Math.cos(c);n.gx+=a*u,n.gz+=s*u}return n}const Rb=i=>Math.sin(i*(Math.PI/2)),Cb=i=>i*(2-i);class Pb{constructor(t=128){this.size=t,this.radius=t*.08,this.maxAge=64,this.points=[],this.last=null,this.forceScale=.5;const e=document.createElement("canvas");e.width=e.height=t,this.ctx=e.getContext("2d"),this.texture=new Pd(e),this.clear()}clear(){this.ctx.fillStyle="black",this.ctx.fillRect(0,0,this.size,this.size)}addPoint(t,e,n=null,a=0,s=0){if(n===null){if(n=0,this.last){const r=t-this.last.x,o=e-this.last.y,l=r*r+o*o,c=Math.sqrt(l)||1;a=r/c,s=o/c,n=Math.min(l*1e4,1)*this.forceScale}this.last={x:t,y:e}}this.points.push({x:t,y:e,age:0,force:n,vx:a,vy:s})}update(t){this.clear();const e=1/this.maxAge;for(const n of this.points){const a=1-n.age/this.maxAge,s=n.force*e*a*t;n.x+=n.vx*s,n.y+=n.vy*s,n.age+=t}this.points=this.points.filter(n=>n.age<=this.maxAge);for(const n of this.points)this.drawPoint(n);this.texture.needsUpdate=!0}drawPoint(t){const e=this.ctx,n=this.maxAge*.3;let a=t.age<n?Rb(t.age/n):Cb(1-(t.age-n)/(this.maxAge*.7));a*=t.force;const s=(t.vx+1)/2*255,r=(t.vy+1)/2*255,o=a*255,l=this.size*5;e.shadowOffsetX=l,e.shadowOffsetY=l,e.shadowBlur=this.radius,e.shadowColor=`rgba(${s},${r},${o},${.2*a})`,e.beginPath(),e.fillStyle="rgba(255,0,0,1)",e.arc(t.x*this.size-l,t.y*this.size-l,this.radius,0,Math.PI*2),e.fill()}}const kb={name:"PondWaterShader",uniforms:Ac.merge([Mt.fog,{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tRipple:{value:null},uTime:{value:0},uLight:{value:1},uDeep:{value:new Tt(866880)},uShallow:{value:new Tt(4160106)},uSunDir:{value:new k(.5,.8,.4)},uSunColor:{value:new Tt(16777215)}}]),vertexShader:`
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
      ${Tb}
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
    }`},Vh=new WeakMap;function Db(i){let t=Vh.get(i);return t||(t={ndc:new st,inside:!1},i.addEventListener("pointermove",e=>{const n=i.getBoundingClientRect();t.ndc.set((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1),t.inside=!0}),i.addEventListener("pointerleave",()=>t.inside=!1),Vh.set(i,t),t)}const el=new WeakMap;function Lb(i){if(!el.has(i)){let t=null;i.traverse(e=>{e.isDirectionalLight&&(!t||e.intensity>t.intensity)&&(t=e)}),el.set(i,t)}return el.get(i)}const Wh=new jd,Xh=new Fn,da=new k,jh=new k,qh=new k,Ib=new k,Ub=new Tt,Nb=new st(0,0),gr={h:0,gx:0,gz:0},nl=new k;function Fb(i,t=[]){const e=new Kr(i,64),n=new io(e,{shader:kb,textureWidth:512,textureHeight:512,clipBias:.003,color:16777215});n.material.fog=!0,n.rotation.x=-Math.PI/2;const a=new Pb(128),s=n.material.uniforms;s.tRipple.value=a.texture;let r=performance.now(),o=0,l=0;const c=n.onBeforeRender;n.onBeforeRender=function(h,d,f,...g){const _=performance.now(),p=Math.min((_-r)/1e3,.1);if(r=_,p>0){l+=p;const m=h.domElement,y=Db(m),x=document.pointerLockElement===m;let v=!1;if((y.inside||x)&&(Wh.setFromCamera(x?Nb:y.ndc,f),jh.set(0,1,0),Xh.setFromNormalAndCoplanarPoint(jh,n.getWorldPosition(qh)),Wh.ray.intersectPlane(Xh,da)&&(n.worldToLocal(da),Math.hypot(da.x,da.y)<i&&(v=!0,a.addPoint(da.x/(2*i)+.5,1-(da.y/(2*i)+.5))))),v||(a.last=null),l>o){o=l+2+Math.random()*3;const b=Math.random()*Math.PI*2,E=Math.sqrt(Math.random())*.42,C=Math.random()*Math.PI*2;a.addPoint(.5+Math.cos(b)*E,.5+Math.sin(b)*E,.1+Math.random()*.12,Math.cos(C),Math.sin(C))}for(const b of t){const E=b.userData.float??={y:b.position.y,yaw:b.rotation.y,seed:Math.random()*10};b.getWorldPosition(nl),Ab(nl.x,nl.z,l,gr),b.position.y=E.y+gr.h*2,b.rotation.set(gr.gz*2,E.yaw+Math.sin(l*.15+E.seed)*.04,-gr.gx*2)}if(a.update(p*60),s.uTime.value=l,d.background?.isColor){const b=Ub.copy(d.background);s.uLight.value=pe.clamp((.2126*b.r+.7152*b.g+.0722*b.b)*1.8,.06,1)}const T=Lb(d);T&&(s.uSunDir.value.subVectors(T.getWorldPosition(qh),T.target.getWorldPosition(Ib)).normalize(),s.uSunColor.value.copy(T.color).multiplyScalar(T.intensity/2.6))}c.call(this,h,d,f,...g)};const u=new yt;return u.add(n),u}const Ob=i=>i-Math.floor(i),_r=(i,t,e)=>i+(t-i)*e,vr=(i,t,e)=>Ob(Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453);function Bb(i,t,e){const n=Math.floor(i),a=Math.floor(t),s=Math.floor(e),r=i-n,o=t-a,l=e-s,c=r*r*(3-2*r),u=o*o*(3-2*o),h=l*l*(3-2*l),d=f=>_r(_r(vr(n,a,f),vr(n+1,a,f),c),_r(vr(n,a+1,f),vr(n+1,a+1,f),c),u);return _r(d(s),d(s+1),h)}function Yh(i,t,e,n){let a=0,s=.5,r=1;for(let o=0;o<n;o++)a+=(Bb(i*r,t*r,e*r)-.5)*s,r*=2.03,s*=.5;return a}const zb=(i,t,e)=>{const n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25};function Hb(i){const t=_e(900+i),e=i*17.3,n=[],a=5+Math.floor(t()*4);for(let l=0;l<a;l++){const c=new k(t()*2-1,t()*1.6-.6,t()*2-1).normalize();n.push({n:c,d:.55+t()*.25})}n.push({n:new k(0,-1,0),d:.45});let s=new Jr(1,5);s.deleteAttribute("normal"),s.deleteAttribute("uv"),s=nb(s);const r=s.getAttribute("position"),o=new k;for(let l=0;l<r.count;l++){o.fromBufferAttribute(r,l).normalize();let c=1+Yh(o.x*1.3+e,o.y*1.3,o.z*1.3,3)*.55;for(const{n:u,d:h}of n){const d=u.dot(o);d>.05&&(c=zb(c,h/d,.07))}c+=Yh(o.x*6+e,o.y*6,o.z*6,3)*.06,r.setXYZ(l,o.x*c,o.y*c,o.z*c)}return s.computeVertexNormals(),s.computeBoundingSphere(),s}const Kh=[0,1,2,3,4,5].map(Hb),Gb=`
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
`,n0=new eg({color:9407104,roughness:.88,metalness:0});n0.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vStonePos;
varying vec3 vStoneNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vStonePos = position;
      vStoneNormal = normal;
      #ifdef USE_INSTANCING
        vStonePos += instanceMatrix[3].xyz * 0.731;
      #endif`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
${Gb}`).replace("#include <color_fragment>",`#include <color_fragment>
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
      }`)};const $h=4,Vb=512,Jh=Math.PI*.25;class ao{constructor(t){const e=Array.from({length:256},(a,s)=>s);let n=t>>>0;for(let a=255;a>0;a--){n=Math.imul(n,1664525)+1013904223>>>0;const s=n%(a+1);[e[a],e[s]]=[e[s],e[a]]}this.perm=[...e,...e]}fade(t){return t*t*t*(t*(t*6-15)+10)}grad(t,e,n){const a=t&7,s=a<4?e:n,r=a<4?n:e;return(a&1?-s:s)+(a&2?-2*r:2*r)*.5}noise(t,e,n=256){const a=Math.floor(t),s=Math.floor(e),r=t-a,o=e-s,l=(a%n+n)%n,c=(s%n+n)%n,u=(l+1)%n,h=(c+1)%n,d=this.perm,f=(v,T)=>d[d[v&255]+(T&255)],g=this.fade(r),_=this.fade(o),p=this.grad(f(l,c),r,o),m=this.grad(f(u,c),r-1,o),y=this.grad(f(l,h),r,o-1),x=this.grad(f(u,h),r-1,o-1);return p+(m-p)*g+(y+(x-y)*g-(p+(m-p)*g))*_}fbm(t,e,n,a=4){let s=0,r=.5,o=1;for(let l=0;l<a;l++)s+=this.noise(t*o,e*o,n*o)*r,o*=2,r*=.5;return s}}const i0=new ao(400),a0=new ao(500),hc=new ao(200),Wb=new ao(300);function Xb(i,t){const e=i0.fbm(i*3,t*3,3,3)*2.2,n=i*14+t*6+e,a=n-Math.floor(n),s=Math.pow(a,1.6)-.4,r=.55+.45*hc.fbm(i*2,t*2,2,2),o=a0.noise(i*128,t*128,128)*.25,l=hc.fbm(i*8,t*8,8,3)*.6;return{h:s*.9*r+o+l,ripple:s*r}}function jb(){const i=Vb,t=new Float32Array(i*i),e=new Float32Array(i*i);for(let u=0;u<i;u++)for(let h=0;h<i;h++){const{h:d,ripple:f}=Xb(h/i,u/i);t[u*i+h]=d,e[u*i+h]=f}const n=new Uint8Array(i*i*4),a=new Uint8Array(i*i*4),s=6;let r=12345;const o=()=>(r=Math.imul(r,1103515245)+12345>>>0)/4294967296;for(let u=0;u<i;u++)for(let h=0;h<i;h++){const d=(v,T)=>t[(T+i)%i*i+(v+i)%i],f=(d(h+1,u)-d(h-1,u))*s,g=(d(h,u+1)-d(h,u-1))*s,_=Math.hypot(f,g,1),p=(u*i+h)*4;n[p]=(-f/_*.5+.5)*255,n[p+1]=(-g/_*.5+.5)*255,n[p+2]=(1/_*.5+.5)*255,n[p+3]=255;let m=.92+e[u*i+h]*.12+a0.noise(h/i*256,u/i*256,256)*.06;const y=o();y<.04?m*=.72:y>.97&&(m*=1.12),y>.9993&&(m*=.55);const x=Math.max(0,Math.min(255,m*235));a[p]=x,a[p+1]=x*.985,a[p+2]=x*.96,a[p+3]=255}const l=u=>(u.wrapS=u.wrapT=si,u.generateMipmaps=!0,u.minFilter=Hn,u.magFilter=en,u.anisotropy=8,u.needsUpdate=!0,u),c=l(new ka(a,i,i,nn));return c.colorSpace=He,{map:c,normalMap:l(new ka(n,i,i,nn))}}const fa=[new Tt(13482125),new Tt(12297594),new Tt(14337952),new Tt(10718824),new Tt(14996656)];let il=null;function qb(i=27,t=37){il??=jb();const e=1,n=i+2*e,a=t+2*e,s=new _n(n,a,Math.round(n*4),Math.round(a*4));s.rotateX(-Math.PI/2);const r=s.getAttribute("position"),o=new Float32Array(r.count*3),l=new Float32Array(r.count),c=new Tt,u=Math.cos(Jh),h=Math.sin(Jh);for(let p=0;p<r.count;p++){const m=r.getX(p),y=r.getZ(p);c.copy(fa[0]);const x=Wb.fbm(m*.12,y*.12,256,4);x>0?c.lerp(fa[2],Math.min(1,x*1.6)):c.lerp(fa[1],Math.min(1,-x*1.6));const v=m*u+y*h,T=-m*h+y*u,b=i0.noise(v*.25,T*1.2);b>.25?c.lerp(fa[4],(b-.25)*.5):b<-.25&&c.lerp(fa[3],(-b-.25)*.4);const E=Math.min(i/2-Math.abs(m),t/2-Math.abs(y)),C=.55+hc.fbm(m*.6,y*.6,256,3)*1.1;c.lerp(fa[3],Math.max(0,1-E/1.2)*.5),l[p]=E+.55-C,c.toArray(o,p*3)}s.setAttribute("color",new Ne(o,3)),s.setAttribute("sandEdge",new Ne(l,1));const d=s.getAttribute("uv");for(let p=0;p<d.count;p++)d.setXY(p,d.getX(p)*n/$h,d.getY(p)*a/$h);const f=new Fe({vertexColors:!0,map:il.map,normalMap:il.normalMap,normalScale:new st(.9,.9)});f.onBeforeCompile=p=>{p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
attribute float sandEdge;
varying float vSandEdge;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSandEdge = sandEdge;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vSandEdge;`).replace("void main() {",`void main() {
if (vSandEdge < 0.0) discard;`)};const g=new re(s,f);g.receiveShadow=!0;const _=new yt;return _.add(g),_}const Na=Math.PI*2,so=Math.PI*(3-Math.sqrt(5)),Qt=(i,t,e)=>new k(i,t,e),ie=(i,t,e)=>pe.lerp(t,e,i()),dc=new Tt(16777215),s0=new Fe({map:Qd()}),Yb=new Fe({map:Qd(!0)}),Kb=new Fe({color:7831880}),$b=new Fe({vertexColors:!0,side:ke}),Jb=new Fe({color:7430203}),Zb=new Zr(.15,10,7),Qb=new _n(1,1);function Zh(i){i.vertexShader=i.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    mat3 cardToView = mat3(modelViewMatrix * instanceMatrix);
    vec2 sizeInView = vec2(length(cardToView[0]), length(cardToView[1]));
    vec3 facingOffset = inverse(cardToView) * vec3(position.xy * sizeInView, 0.0);
    transformed = mix(transformed, facingOffset, 0.73);
  `)}function r0(i){const e={map:K1(i),alphaTest:.42,side:ke},n=new Fe(e),a=new Fc({...e,depthPacking:Sc});return n.onBeforeCompile=Zh,a.onBeforeCompile=Zh,{surface:n,depth:a}}const o0=r0(!1),tM=r0(!0);class eM extends za{copy(t,e){return super.copy(t,e),this.customDepthMaterial=t.customDepthMaterial,this}}function gi(i,t,e,n=8,a=0){const s=new Da(i),r=s.getLength(),o=Math.max(4,Math.ceil(r*5)),{normals:l,binormals:c}=s.computeFrenetFrames(o,!1),u=n+1,h=[],d=[],f=[],g=new k;for(let y=0;y<=o;y++){const x=y/o,v=s.getPointAt(x),T=pe.lerp(t,e,x)*(1+a*(1-x)**7);for(let b=0;b<=n;b++){const E=Na*b/n,C=1+Math.cos(E*4+x*2)*.07+Math.sin(E*3-x*4)*.045;if(g.copy(v).addScaledVector(l[y],T*C*Math.cos(E)).addScaledVector(c[y],T*C*Math.sin(E)),h.push(...g),d.push(b/n,x*r/1.9),y<o&&b<n){const S=y*u+b;f.push(S,S+1,S+u,S+1,S+u+1,S+u)}}}const _=h.length/3,p=o*u;h.push(...i[0],...i.at(-1)),d.push(.5,0,.5,r/1.9);for(let y=0;y<n;y++)f.push(_,y+1,y,_+1,p+y,p+y+1);const m=new we;return m.setAttribute("position",new Wt(h,3)),m.setAttribute("uv",new Wt(d,2)),m.setIndex(f),m.computeVertexNormals(),m}function ps(i,t,e){const n=new re(t,e);n.castShadow=!0,n.receiveShadow=!0,i.add(n)}function Kc(i,{top:t,base:e,height:n,x:a=0,y:s=n/2,tilt:r=0,sides:o=7}){const l=Rt(i,t,e,n,A.trunk,a,s,0,o,{solid:!0,cast:!1});l.rotation.z=r,l.visible=!1}function bi(i,t,e,n,a,s){for(let r=0;r<a;r++){const o=ie(t,-1,1),l=t()*Na,c=Math.cbrt(t()),u=Math.sqrt(1-o*o),h=e.clone().add(Qt(Math.cos(l)*n.x*c*u,o*n.y*c,Math.sin(l)*n.z*c*u)),d=s*ie(t,.67,1.32);i.push({position:h,width:d,height:d*ie(t,.76,1.12),tilt:ie(t,-.82,.86),yaw:t()*Na,roll:ie(t,-1.4,1.4),shade:ie(t,.74,1.12)})}}function $c(i,t,{surface:e,depth:n},a=dc){const s=new eM(Qb,e,t.length),r=new Te,o=new Tt,l=new rn,c=new k;t.forEach(({position:u,width:h,height:d,tilt:f,yaw:g,roll:_,shade:p},m)=>{r.position.copy(u),r.rotation.set(f,g,_),r.scale.set(h,d,1),r.updateMatrix(),s.setMatrixAt(m,r.matrix),s.setColorAt(m,o.copy(a).multiplyScalar(p));const y=Math.hypot(h,d)/2;l.expandByPoint(c.copy(u).addScalar(-y)),l.expandByPoint(c.copy(u).addScalar(y))}),s.boundingBox=l,s.boundingSphere=l.getBoundingSphere(new oi),s.customDepthMaterial=n,s.castShadow=!0,s.receiveShadow=!0,i.add(s)}function l0(i=1,t=A.leaf,e=2201){const n=new yt,a=_e(e),s=[];for(let l=0;l<7;l++){const c=l*so+ie(a,-.23,.23),u=ie(a,.23,.4),h=Qt(Math.cos(c)*u,ie(a,.3,.5),Math.sin(c)*u).multiplyScalar(i),d=Qt(h.x*.72,.15*i,h.z*.72);bi(s,a,h,Qt(.14,.095,.14).multiplyScalar(i),6,.31*i),bi(s,a,d,Qt(.12,.055,.12).multiplyScalar(i),3,.3*i)}const r=Qt(0,.49*i,0);bi(s,a,r,Qt(.24,.105,.23).multiplyScalar(i),13,.32*i);const o=dc.clone().lerp(t.color??dc,.35);return $c(n,s,o0,o),n}function c0(i=1201){const t=new yt,e=_e(i),n=[],a=Qt(-.18,4.1,.08),s=[gi([Qt(0,0,0),Qt(.11,1.16,-.04),Qt(.03,2.6,.06),a],.23,.03,12,.44)];for(let r=0;r<5;r++){const o=Na*r/5+ie(e,-.24,.24),l=ie(e,.37,.55),c=Qt(Math.cos(o)*l,.015,Math.sin(o)*l);s.push(gi([Qt(0,.24,0),c.clone().multiplyScalar(.62).setY(.085),c],.082,.012,6))}for(let r=0;r<7;r++){const o=r*so+ie(e,-.32,.32),l=Qt(.06,1.58+r*.22,.02),c=ie(e,.95,1.4)*(1-.04*r),u=Qt(Math.cos(o)*c,l.y+ie(e,.8,1.13),Math.sin(o)*c),h=l.clone().lerp(u,.5).add(Qt(0,-.16,0));s.push(gi([l,h,u],ie(e,.066,.104),.018)),bi(n,e,u,Qt(.45,.43,.43),31,.95);for(const d of[-1,1]){const f=h.clone().lerp(u,.26),g=d*ie(e,.34,.59),_=u.clone().add(Qt(-Math.sin(o)*g,ie(e,-.24,.25),Math.cos(o)*g));s.push(gi([f,f.clone().lerp(_,.55).add(Qt(0,-.09,0)),_],.038,.009,6)),bi(n,e,_,Qt(.3,.29,.3),14,.74)}}return bi(n,e,a,Qt(.5,.54,.49),42,.85),ps(t,li(s),s0),$c(t,n,o0),Kc(t,{top:.18,base:.28,height:2.6}),t}function u0(i=1202){const t=new yt,e=_e(i),n=[],a=Qt(-.06,4.68,.08),s=[gi([Qt(0,0,0),Qt(.04,1.6,-.02),Qt(.01,3.15,.035),a],.17,.018,10,.3)];for(let r=0;r<7;r++){const o=.95+r*.5,l=r<4?7:5,c=1.42-r*.173;for(let u=0;u<l;u++){const h=Na*u/l+r*so+ie(e,-.21,.21),d=c*ie(e,.78,1.14),f=Qt(.02,o+ie(e,-.11,.12),0),g=Qt(Math.cos(h)*d,f.y+ie(e,.17,.39),Math.sin(h)*d),_=f.clone().lerp(g,.58).add(Qt(0,-.13,0));s.push(gi([f,_,g],.047-r*.004,.006,6));for(const p of[.26,.55,.81,1]){const m=f.clone().lerp(g,p);m.y-=Math.sin(Math.PI*p)*.11,bi(n,e,m,Qt(.14,.13,.14),4,.62-r*.041)}}}return bi(n,e,Qt(-.055,4.44,.075),Qt(.15,.29,.15),21,.43),ps(t,li(s),s0),$c(t,n,tM),Kc(t,{top:.14,base:.2,height:1.6,sides:6}),t}function nM(i,t,e,n,a,s){const r=e.clone().lerp(n,.48),o=Qt(e.z-n.z,0,n.x-e.x).normalize().multiplyScalar(a/2),l=r.clone().add(o),c=r.clone().sub(o),u=r.clone().add(Qt(0,a*.22,0));[[e,l,u],[l,n,u],[n,c,u],[c,e,u]].forEach((d,f)=>{const g=f<2?.85:1;for(const _ of d)i.push(..._),t.push(s.r*g,s.g*g,s.b*g)})}function iM(i,t,e){const n=new za(Zb,Jb,5),a=new Te;for(let s=0;s<n.count;s++){const r=s*Na/n.count;a.position.copy(t).add(Qt(Math.cos(r)*.2,ie(e,-.38,-.19),Math.sin(r)*.2)),a.rotation.set(ie(e,-.45,.45),r,ie(e,-.4,.4)),a.scale.set(ie(e,.81,1.08),ie(e,1.08,1.39),ie(e,.8,1.02)),a.updateMatrix(),n.setMatrixAt(s,a.matrix)}n.castShadow=!0,n.receiveShadow=!0,i.add(n)}function h0(i=.085,t=1203){const e=new yt,n=_e(t),a=Qt(i*14,6.3,0),s=[0,.22,.5,.76,1].map(u=>Qt(a.x*u*u,a.y*u,0));ps(e,gi(s,.165,.104,12,.34),Yb),Kc(e,{top:.13,base:.16,height:.95,x:i*.25,y:.45,tilt:-Math.atan2(i*.5,.9)});const r=[],o=[],l=[];for(let u=0;u<12;u++){const h=u>=8,d=u*so+ie(n,-.16,.16),f=Qt(Math.cos(d),0,Math.sin(d)),g=Qt(-f.z,0,f.x),_=h?ie(n,1.54,2.04):ie(n,2.28,2.72),p=ie(n,.53,.8),m=h?ie(n,-1.38,-.83):ie(n,.38,1.03),y=x=>a.clone().addScaledVector(f,x*_).add(Qt(0,Math.sin(Math.PI*x)*p-x*x*m,0));r.push(gi([0,.23,.48,.72,1].map(y),.037,.004,6));for(let x=0;x<15;x++)for(const v of[-1,1]){const T=.12+(x+n()*.6)*.054,b=y(T),E=Math.sin(Math.PI*T)**.76,C=(h?.49:.68)*E*ie(n,.79,1.11),S=b.clone().addScaledVector(g,v*C).addScaledVector(f,C*(.42+T*.58)).add(Qt(0,-C*ie(n,.36,.78),0)),w=new Tt(h?8951866:5732147).multiplyScalar(ie(n,.78,1.18));nM(o,l,b,S,ie(n,.087,.132)*E,w)}}ps(e,li(r),Kb);const c=new we;return c.setAttribute("position",new Wt(o,3)),c.setAttribute("color",new Wt(l,3)),c.computeVertexNormals(),ps(e,c,$b),iM(e,a,n),e}const Jc=3.2,aM=[16777215,15000284,16052196,13817040],wa=(i,t,e)=>t+(e-t)*i(),sM=(i,t)=>t[Math.floor(i()*t.length)];function rM(i,t){const e=new yt,n=new re(i,t);return n.rotation.x=-Math.PI/2,n.receiveShadow=!0,e.add(n),e}function d0(i=10,t=10){const e=new _n(i,t),n=e.getAttribute("uv");for(let a=0;a<n.count;a++)n.setXY(a,n.getX(a)*i/3.5,n.getY(a)*t/3.5);return rM(e,A.grass)}function f0(){return qb(27,37)}function p0(){const i=new yt;return Rt(i,.42,.46,.08,A.stone,0,.04,0,7,{cast:!1}),i}function m0(i=_e(2026),t=20.1){const e=new yt;for(let n=0;n<t;n+=.72){const a=wa(i,-.12,.12);mt(e,p0(),a,0,n-t/2,i()*3)}return e}function g0(i=Jc,t=[]){return Fb(i,t)}function _0(i=!0){return Eb(i)}function v0(i=_e(2026),t=Jc){const e=new yt,n=[];mt(e,g0(t,n),0,.03);for(let a=0;a<6;a++){const s=wa(i,0,Math.PI*2),r=wa(i,.4,t-.6),o=_0(a%2===0);o.scale.setScalar(wa(i,.85,1.15)),n.push(mt(e,o,Math.cos(s)*r,.034,Math.sin(s)*r,i()*Math.PI*2))}return e}function x0(i=[{x:0,z:0,s:1,flatness:.6}],t=_e(2026)){const e=new yt,n=Kh.map(()=>[]);i.forEach((r,o)=>n[o%n.length].push(r));const a=new Te,s=new Tt;return n.forEach((r,o)=>{if(!r.length)return;const l=new za(Kh[o],n0,r.length);r.forEach(({x:c,z:u,s:h,flatness:d},f)=>{a.position.set(c,h*d*.3,u),a.rotation.set((t()-.5)*.6,t()*6,(t()-.5)*.6),a.scale.set(h*wa(t,.9,1.35),h*d,h*wa(t,.9,1.25)),a.updateMatrix(),l.setMatrixAt(f,a.matrix),l.setColorAt(f,s.setHex(sM(t,aM)))}),l.castShadow=!0,l.receiveShadow=!0,e.add(l)}),e}const Nn=22,es=-22,Qn=36,Gr=3.2,Qe={x:-13,z:29,r:Jc},xr={x:17,z:-8},mi=1.75,oM=3.6;let ns=null;function lM(){if(ns)return ns;const i=[[-.42,0],[-.5,.12],[-.44,.25],[-.31,.24],[-.35,.38],[-.29,.51],[-.17,.52],[-.2,.67],[-.12,.82],[-.05,.95],[0,1.06]].map(([a,s])=>new st(a,s)),t=new Ic(i).getPoints(60),e=t.slice(0,-1).reverse().map(a=>new st(-a.x,a.y)),n=new wn([...t,...e]);return ns=new Yi(n,{depth:.08,bevelEnabled:!0,bevelThickness:.02,bevelSize:.02,bevelSegments:2,curveSegments:4}),ns.translate(0,0,-.04),ns}function al(i,t,e,n,a,s=0){const r=mt(i,new yt,e,n,a,s);r.scale.setScalar(t);const o=new re(lM(),A.terracotta);o.castShadow=!0,o.receiveShadow=!0,r.add(o);const l=Rt(r,.09,.09,.16,A.brass,0,.42,0,10);return l.rotation.x=Math.PI/2,r}function cM(i,t,e){z(i,.72+.14,.32,.72+.14,A.stoneDark,t,.16,0,{solid:!0}),z(i,.72,mi+.15-.32,.72,A.brickWall,t,(mi+.15+.32)/2,0,{solid:!0});let a=mi+.15;for(const[r,o,l]of[[.72+.12,.08,A.sandstone],[.72+.2,.1,A.brickWall],[.72+.06,.14,A.brickWall],[.72-.12,.1,A.sandstone]])z(i,r,o,r,l,t,a+o/2,0),a+=o;if(Rt(i,.02,.2,.32,A.terracotta,t,a+.16,0,4).rotation.y=Math.PI/4,!e)return;const s=.46;for(const r of[-1,1]){z(i,s+.1,.05,.04,A.sandstone,t,1.05+s/2+.025,r*(.72/2+.02)),z(i,s+.1,.05,.04,A.sandstone,t,1.05-s/2-.025,r*(.72/2+.02));for(const o of[-1,1])z(i,.05,s,.04,A.sandstone,t+o*(s/2+.025),1.05,r*(.72/2+.02));mt(i,Rr("rosette",s),t,1.05,r*(.72/2+.004),r>0?0:Math.PI)}}function y0(i,t=!0){const e=new Map;for(const n of i.children.filter(a=>a.isMesh&&(t||!a.userData.solid))){const a=`${n.material.uuid}:${!!n.userData.solid}`;e.has(a)||e.set(a,[]),n.updateMatrix(),e.get(a).push(n),i.remove(n)}for(const n of e.values()){const a=li(n.map(r=>r.geometry.applyMatrix4(r.matrix))),s=new re(a,n[0].material);s.castShadow=!0,s.receiveShadow=!0,n[0].userData.solid&&(s.userData.solid=!0),i.add(s)}return i}function b0(i=Nn-Gr,{ornate:t=!1}={}){const e=new yt;z(e,i,.32,.62,A.stoneDark,0,.16,0,{solid:!0}),z(e,i,mi-.32,.44,A.brickWall,0,(mi+.32)/2,0,{solid:!0}),z(e,i,.07,.56,A.sandstone,0,mi+.035,0),z(e,i,.08,.5,A.brickWall,0,mi+.11,0),z(e,i,.06,.38,A.sandstone,0,mi+.18,0);const n=Math.max(1,Math.round(i/oM));for(let a=0;a<=n;a++)cM(e,i*(a/n-.5),t&&a>0&&a<n);return y0(e)}function uM(i=.4){const t=jt(new yt,"lampu");Rt(t,.012,.012,i,A.black,0,-i/2,0,4,{cast:!1});let e=-i;Me(t,.035,A.brass,0,e-.02,0,{detail:1}),Rt(t,.03,.2,.16,A.black,0,e-.11,0,6),Rt(t,.2,.2,.03,A.brass,0,e-.2,0,6);const n=e-.215,a=.34;t.userData.bulb=Rt(t,.14,.11,a,A.bulb,0,n-a/2,0,6,{cast:!1});for(let s=0;s<6;s++){const r=s/6*Math.PI*2,o=z(t,.022,a,.022,A.black,Math.cos(r)*.13,n-a/2,Math.sin(r)*.13);o.rotation.y=-r}return e=n-a,Rt(t,.13,.13,.03,A.black,0,e-.015,0,6),Rt(t,.12,.04,.1,A.black,0,e-.08,0,6),Rt(t,.025,0,.08,A.brass,0,e-.17,0,6),t.userData.light=mt(t,new ks(16763255,0,12,2),0,n-a/2),t.userData.off=!1,t}const hM={w:1.3,d:1.4,x:Gr-.65,top:2.95};function M0(){const i=jt(new yt,"gapura"),{w:t,d:e,x:n,top:a}=hM,s=n-t/2;for(const _ of[-1,1]){const p=_*n;z(i,t+.24,.18,e+.24,A.stoneDark,p,.09,0,{solid:!0}),z(i,t+.12,.2,e+.12,A.stone,p,.28,0,{solid:!0}),z(i,t,a-.38,e,A.brickWall,p,(a+.38)/2,0,{solid:!0}),z(i,t+.06,.08,e+.06,A.sandstone,p,.62,0);const m=.56,y=m*3.4,x=.75+y/2+.08;for(const b of[-1,1]){const E=b*(e/2);z(i,m+.16,.08,.06,A.sandstone,p,x+y/2+.04,E+b*.03),z(i,m+.16,.08,.06,A.sandstone,p,x-y/2-.04,E+b*.03);for(const C of[-1,1])z(i,.08,y,.06,A.sandstone,p+C*(m/2+.04),x,E+b*.03);mt(i,Rr("pilaster",m),p,x,E+b*.006,b>0?0:Math.PI)}const v=.5;for(const b of[-1,1]){const E=p-_*(t/2+.03);z(i,.06,.06,v+.12,A.sandstone,E,1.6+b*(v/2+.03),0),z(i,.06,v,.06,A.sandstone,E,1.6,b*(v/2+.03))}mt(i,Rr("rosette",v),p-_*(t/2+.006),1.6,0,-_*Math.PI/2);let T=a;for(const[b,E,C]of[[.08,.08,A.sandstone],[.18,.1,A.brickWall],[.26,.08,A.sandstone]])z(i,t+b,E,e+b,C,p,T+E/2,0),T+=E}const r=a+.26;z(i,2*(n+t/2)+.3,.22,.5,A.woodDark,0,r+.11,0);const o=.5,l=2*s,c=new yt;z(c,l,o,.06,A.gebyok,0,0,0);for(const _ of[-1,1]){const p=mt(c,Rr("frieze",o,A.gebyok),0,0,_*.032,_>0?0:Math.PI);p.rotateZ(Math.PI/2),p.scale.y=l/(o*7.2)}z(c,l,.06,.12,A.woodDark,0,-o/2-.03,0),Rt(c,.07,0,.26,A.woodDark,0,-o/2-.19,0,8),mt(i,c,0,r-o/2);const u=r+.22,h=mt(i,new yt,0,u),d=n+t/2,f={bx:d+.75,bz:e/2+.85,by:0,tx:d+.15,tz:e/2+.25,ty:.4},g={bx:d+.3,bz:e/2+.4,by:.36,tx:d-.85,tz:.02,ty:1.45};for(const _ of[f,g]){const p=new re(Ff(_),A.roof);p.castShadow=!0,p.receiveShadow=!0,h.add(p)}Ds(h,f.bx,f.bz,.1,.2,-.06,A.woodDark,{cast:!1}),z(h,2*f.bx,.12,2*f.bz,A.woodDark,0,-.1,0,{cast:!1}),z(h,2*g.tx+.35,.16,.22,A.terracotta,0,g.ty+.05,0),al(h,.95,0,g.ty+.12,0);for(const _ of[-1,1]){al(h,.42,_*(g.tx+.2),g.ty+.1,0);for(const p of[-1,1])al(h,.3,_*f.bx,.02,p*f.bz,Math.atan2(_,p))}i.userData.lamps=[];for(const _ of[-1,1]){const p=mt(i,uM(.42),_*(s-.35),u-.12,f.bz-.35);i.userData.lamps.push(p)}return y0(i,!1)}const Qh=1.85;function S0(){const i=jt(new yt,"sumur");Rt(i,.95,1,.85,A.stone,0,.425,0,16,{solid:!0}),Rt(i,.78,.78,.02,A.black,0,.86,0,16,{cast:!1});for(const t of[-1,1])z(i,.12,2.2,.12,A.woodDark,t*.85,1.1,0);z(i,1.9,.1,.1,A.wood,0,1.9,0);for(const t of[-1,1]){const e=z(i,2.2,.05,.95,A.roofDark,0,2.33,t*.35);e.rotation.x=t*.55}return i.userData.rope=Rt(i,.01,.01,.5,A.black,0,1.6,0,4,{cast:!1}),i.userData.bucket=Rt(i,.14,.11,.22,A.woodLight,0,1.25,0,10),i.userData.bucketRest=1.25,i}function dM(i){const t=new yt;t.name="lingkungan";const e=(b,E)=>b+(E-b)*i(),n=b=>b[Math.floor(i()*b.length)],a=(b,E,C=0)=>Math.abs(b)<Nn+C&&E>es-C&&E<Qn+C,s=(b,E)=>a(b,E,1)&&!a(b,E,-1),r=(b,E,C=0)=>Math.abs(b)<13.5+C&&E>-15.5-C&&E<21.5+C||Math.abs(b)<2+C&&E>20||Math.hypot(b-Qe.x,E-Qe.z)<Qe.r+.6+C||Math.hypot(b-xr.x,E-xr.z)<1.6+C||s(b,E);t.add(d0(600,600)),mt(t,f0(),0,.015,3);const o=15.7,l=35.8;mt(t,m0(i,l-o),0,0,(o+l)/2);const c=(b,E,C,S,w=!1)=>{const D=Math.hypot(C-b,S-E),U=-Math.atan2(S-E,C-b);mt(t,b0(D,{ornate:w}),(b+C)/2,0,(E+S)/2,U)};c(-Nn,es,Nn,es),c(-Nn,es,-Nn,Qn),c(Nn,es,Nn,Qn),c(-Nn,Qn,-Gr,Qn,!0),c(Gr,Qn,Nn,Qn,!0);const u=[],h=mt(t,M0(),0,0,Qn);u.push(h);const d={round:c0,pine:u0,coco:b=>h0(e(.05,.12),b)};[[-18,-18,"round",1.2],[-9,-19,"pine",1],[0,-19.5,"round",1.1],[9,-19,"pine",1.1],[18,-17.5,"round",1.2],[-18.5,-4,"coco",1],[-18,6,"round",1],[18.5,4,"coco",1.05],[18,13,"round",1.1],[-17.5,14.5,"coco",.95],[-7.5,31.5,"round",.9],[9,30,"coco",1],[17,22,"round",1],[19,32,"pine",.9],[-19,33,"pine",1],[-19.5,23,"round",.8]].forEach(([b,E,C,S],w)=>{const D=C==="pine"?0:i()*Math.PI*2,U=d[C](1201+w);U.scale.setScalar(S),mt(t,U,b,0,E,D),C==="coco"&&u.push(jt(U,"kelapa"))});let f=2201;const g=(b,E,C)=>{const S=l0(C,n([A.leaf,A.leafDark,A.leafLight]),f++);mt(t,S,b,0,E,i()*3)},_=(b,E)=>b>0&&Math.abs(E-.2)<1.8;for(let b=-10;b<=14;b+=2.4)for(const E of[-1,1])_(E,b)||g(E*e(8.6,9.4),b+e(-.4,.4),e(.8,1.2));for(let b=-20;b<=20;b+=2.5)Math.abs(b)>4&&g(b+e(-.3,.3),Qn-1.3,e(.7,1.1));for(let b=0;b<30;){const E=e(-21,21),C=e(-21,35);r(E,C,.8)||(g(E,C,e(.6,1.3)),b++)}const p=[],m=22,y=.45;for(let b=m;b<34.5;b+=y)for(const E of[-1,1])p.push([E*e(2.3,3.4),b+e(-.15,.15),"daisy"]);for(let b=0;b<40;b++){const E=e(0,Math.PI*2),C=e(Qe.r+.9,Qe.r+1.8);p.push([Qe.x+Math.cos(E)*C,Qe.z+Math.sin(E)*C,"forget-me-not"])}for(let b=0;b<30;b++){const E=m+(b-.5)*y;for(const C of[-1,1]){const S=e(-.065,.065);p.push([C*(e(2.3,3.4)+S),E+e(-.06,.06)-S,"rose"])}}t.add(yb(p,i)),u.push(jt(mt(t,v0(i,Qe.r),Qe.x,0,Qe.z),"kolam"));const x=mt(t,S0(),xr.x,0,xr.z);u.push(x);const v=[],T=(b,E,C,S=.6)=>v.push({x:b,z:E,s:C,flatness:S});for(let b=21;b<35.5;b+=.9)for(const E of[-1,1])T(E*e(1.4,1.7),b+e(-.2,.2),e(.15,.28));for(let b=0;b<24;b++){const E=b/24*Math.PI*2;T(Qe.x+Math.cos(E)*(Qe.r+.25),Qe.z+Math.sin(E)*(Qe.r+.25),e(.3,.5),.7)}for(let b=-11;b<=14;b+=1.3)for(const E of[-1,1])i()<.6&&!_(E,b)&&T(E*e(7.7,8.2),b,e(.15,.3));[[-18,19,1.2],[18,26,1],[-19,-13,1.4],[15,33,.9],[19.5,-20,1.1],[-4,-20,.9],[11,34,.7]].forEach(([b,E,C])=>T(b,E,C,.75));for(let b=0;b<110;){const E=e(-21,21),C=e(-21,35);r(E,C,.5)||(T(E,C,e(.12,.7)),b++)}return t.add(x0(v,i)),t.add(pb(14e3,i,()=>{let b,E;do b=e(-21.5,21.5),E=e(-21.5,35.5);while(r(b,E,.55));return[b,E]})),{group:t,interactables:u,well:x,lamps:h.userData.lamps}}const td={type:"change"},Zc={type:"start"},w0={type:"end"},yr=new Yr,ed=new Fn,fM=Math.cos(70*pe.DEG2RAD),Ue=new k,tn=2*Math.PI,be={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},sl=1e-6;class E0 extends qd{constructor(t,e=null){super(t,e),this.state=be.NONE,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xa.ROTATE,MIDDLE:xa.DOLLY,RIGHT:xa.PAN},this.touches={ONE:_a.ROTATE,TWO:_a.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new k,this._lastQuaternion=new Vi,this._lastTargetPosition=new k,this._quat=new Vi().setFromUnitVectors(t.up,new k(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ju,this._sphericalDelta=new Ju,this._scale=1,this._panOffset=new k,this._rotateStart=new st,this._rotateEnd=new st,this._rotateDelta=new st,this._panStart=new st,this._panEnd=new st,this._panDelta=new st,this._dollyStart=new st,this._dollyEnd=new st,this._dollyDelta=new st,this._dollyDirection=new k,this._mouse=new st,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=mM.bind(this),this._onPointerDown=pM.bind(this),this._onPointerUp=gM.bind(this),this._onContextMenu=SM.bind(this),this._onMouseWheel=xM.bind(this),this._onKeyDown=yM.bind(this),this._onTouchStart=bM.bind(this),this._onTouchMove=MM.bind(this),this._onMouseDown=_M.bind(this),this._onMouseMove=vM.bind(this),this._interceptControlDown=wM.bind(this),this._interceptControlUp=EM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(td),this.update(),this.state=be.NONE}update(t=null){const e=this.object.position;Ue.copy(e).sub(this.target),Ue.applyQuaternion(this._quat),this._spherical.setFromVector3(Ue),this.autoRotate&&this.state===be.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(n)&&isFinite(a)&&(n<-Math.PI?n+=tn:n>Math.PI&&(n-=tn),a<-Math.PI?a+=tn:a>Math.PI&&(a-=tn),n<=a?this._spherical.theta=Math.max(n,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+a)/2?Math.max(n,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=r!=this._spherical.radius}if(Ue.setFromSpherical(this._spherical),Ue.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ue),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=Ue.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new k(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new k(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=Ue.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(yr.origin.copy(this.object.position),yr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(yr.direction))<fM?this.object.lookAt(this.target):(ed.setFromNormalAndCoplanarPoint(this.object.up,this.target),yr.intersectPlane(ed,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>sl||8*(1-this._lastQuaternion.dot(this.object.quaternion))>sl||this._lastTargetPosition.distanceToSquared(this.target)>sl?(this.dispatchEvent(td),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?tn/60*this.autoRotateSpeed*t:tn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ue.setFromMatrixColumn(e,0),Ue.multiplyScalar(-t),this._panOffset.add(Ue)}_panUp(t,e){this.screenSpacePanning===!0?Ue.setFromMatrixColumn(e,1):(Ue.setFromMatrixColumn(e,0),Ue.crossVectors(this.object.up,Ue)),Ue.multiplyScalar(t),this._panOffset.add(Ue)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;Ue.copy(a).sub(this.target);let s=Ue.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*s/n.clientHeight,this.object.matrix),this._panUp(2*e*s/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),a=t-n.left,s=e-n.top,r=n.width,o=n.height;this._mouse.x=a/r*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._rotateStart.set(n,a)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panStart.set(n,a)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,s=Math.sqrt(n*n+a*a);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),a=.5*(t.pageX+n.x),s=.5*(t.pageY+n.y);this._rotateEnd.set(a,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),a=.5*(t.pageY+e.y);this._panEnd.set(n,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,a=t.pageY-e.y,s=Math.sqrt(n*n+a*a);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new st,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function pM(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function mM(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function gM(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(w0),this.state=be.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function _M(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case xa.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=be.DOLLY;break;case xa.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}break;case xa.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=be.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=be.PAN}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Zc)}function vM(i){switch(this.state){case be.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case be.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case be.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function xM(i){this.enabled===!1||this.enableZoom===!1||this.state!==be.NONE||(i.preventDefault(),this.dispatchEvent(Zc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(w0))}function yM(i){this.enabled!==!1&&this._handleKeyDown(i)}function bM(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case _a.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=be.TOUCH_ROTATE;break;case _a.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=be.TOUCH_PAN;break;default:this.state=be.NONE}break;case 2:switch(this.touches.TWO){case _a.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=be.TOUCH_DOLLY_PAN;break;case _a.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=be.TOUCH_DOLLY_ROTATE;break;default:this.state=be.NONE}break;default:this.state=be.NONE}this.state!==be.NONE&&this.dispatchEvent(Zc)}function MM(i){switch(this._trackPointer(i),this.state){case be.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case be.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case be.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case be.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=be.NONE}}function SM(i){this.enabled!==!1&&i.preventDefault()}function wM(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function EM(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const pa=new mn(0,0,0,"YXZ"),ma=new k,TM={type:"change"},AM={type:"lock"},RM={type:"unlock"},nd=.002,id=Math.PI/2;class CM extends qd{constructor(t,e=null){super(t,e),this.isLocked=!1,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.pointerSpeed=1,this._onMouseMove=PM.bind(this),this._onPointerlockChange=kM.bind(this),this._onPointerlockError=DM.bind(this),this.domElement!==null&&this.connect(this.domElement)}connect(t){super.connect(t),this.domElement.ownerDocument.addEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.addEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.addEventListener("pointerlockerror",this._onPointerlockError)}disconnect(){this.domElement.ownerDocument.removeEventListener("mousemove",this._onMouseMove),this.domElement.ownerDocument.removeEventListener("pointerlockchange",this._onPointerlockChange),this.domElement.ownerDocument.removeEventListener("pointerlockerror",this._onPointerlockError)}dispose(){this.disconnect()}getDirection(t){return t.set(0,0,-1).applyQuaternion(this.object.quaternion)}moveForward(t){if(this.enabled===!1)return;const e=this.object;ma.setFromMatrixColumn(e.matrix,0),ma.crossVectors(e.up,ma),e.position.addScaledVector(ma,t)}moveRight(t){if(this.enabled===!1)return;const e=this.object;ma.setFromMatrixColumn(e.matrix,0),e.position.addScaledVector(ma,t)}lock(t=!1){this.domElement.requestPointerLock({unadjustedMovement:t})}unlock(){this.domElement.ownerDocument.exitPointerLock()}}function PM(i){if(this.enabled===!1||this.isLocked===!1)return;const t=this.object;pa.setFromQuaternion(t.quaternion),pa.y-=i.movementX*nd*this.pointerSpeed,pa.x-=i.movementY*nd*this.pointerSpeed,pa.x=Math.max(id-this.maxPolarAngle,Math.min(id-this.minPolarAngle,pa.x)),t.quaternion.setFromEuler(pa),this.dispatchEvent(TM)}function kM(){this.domElement.ownerDocument.pointerLockElement===this.domElement?(this.dispatchEvent(AM),this.isLocked=!0):(this.dispatchEvent(RM),this.isLocked=!1)}function DM(){console.error("THREE.PointerLockControls: Unable to use Pointer Lock API")}const is=1.6,LM=1,IM=24,UM=7,br=.28,ad=.45,NM=1.6,ti=i=>new k(...i),Ea=[{key:"eksterior",label:"Eksterior",pos:[30,16,44],look:[0,3,2]},{key:"gerbang",label:"Gerbang",pos:[0,1.7,41],look:[0,3,10]},{key:"pendopo",label:"Pendopo",pos:[4.2,2.3,13],look:[-1,3.2,6],inside:!0},{key:"pringgitan",label:"Pringgitan",pos:[5.6,2.1,.4],look:[-6,1.5,.2],inside:!0},{key:"dalem",label:"Dalem",pos:[.6,2.2,-1.5],look:[-.4,1.4,-9],inside:!0},{key:"senthong",label:"Senthong",pos:[0,2,-5.6],look:[0,1.2,-10.5],inside:!0},{key:"atas",label:"Atas",pos:[.01,60,8],look:[0,0,6]}],rl=[[[34,18,48],[0,3,4]],[[12,6,44],[0,3,8]],[[0,1.8,42],[0,3,10]],[[0,1.8,30],[0,3,8]],[[0,1.9,19],[0,3.5,8]],[[0,2.3,13],[0,4.5,7]],[[0,2.4,9],[0,6,6.5]],[[0,2.3,4.5],[-3.5,1.2,8]],[[0,2.2,1],[0,2,-3]],[[0,2.2,-1.8],[0,2.4,-6]],[[-1,2.2,-4.8],[-5,1.5,-5.5]],[[0,2,-7],[0,1.3,-10]],[[1,2.2,-5],[5,1.5,-4]],[[0,2.3,-1.5],[0,2.5,3]],[[0,2.3,5],[0,2.5,14]],[[0,2.2,16],[-4,1.5,26]],[[-7,3.5,24],[-13,0,29]],[[26,14,36],[0,3,2]]],FM=65;class OM{constructor(t,e,n,a=()=>{}){this.camera=t,this.colliders=n,this.onChange=a,this.mode="orbit",this.near=null,this.tween=null,this.tour=null,this.feetY=0,this.vy=0,this.eye=is,this.keys={},this.orbit=new E0(t,e),this.orbit.enableDamping=!0,this.orbit.dampingFactor=.08,this.orbit.minDistance=.5,this.orbit.maxDistance=80,this.walk=new CM(t,e),this.walk.addEventListener("lock",()=>this.onChange()),this.walk.addEventListener("unlock",()=>this.onChange()),e.addEventListener("click",()=>{this.mode==="walk"&&!this.walk.isLocked&&this.walk.lock()}),e.addEventListener("wheel",s=>this.onWheel(s),{passive:!1}),addEventListener("keydown",s=>{s.target.closest?.("input, select, textarea, [contenteditable]")||(this.keys[s.code]=!0),this.mode==="walk"&&this.walk.isLocked&&(s.code==="Space"||s.ctrlKey)&&s.preventDefault()}),addEventListener("keyup",s=>this.keys[s.code]=!1),addEventListener("blur",()=>this.keys={}),this.tourPos=new Da(rl.map(([s])=>ti(s))),this.tourLook=new Da(rl.map(([,s])=>ti(s))),this.goTo("eksterior",!0)}get locked(){return this.walk.isLocked}blocked(t,e,n){for(const a of this.colliders)if(!(a.max.y<=n+ad||a.min.y>=n+this.eye+.15)&&t+br>a.min.x&&t-br<a.max.x&&e+br>a.min.z&&e-br<a.max.z)return!0;return!1}groundAt(t,e,n){let a=0;for(const s of this.colliders)t<s.min.x||t>s.max.x||e<s.min.z||e>s.max.z||s.max.y<=n+ad&&s.max.y>a&&(a=s.max.y);return a}placeWalker(t,e){this.feetY=this.groundAt(t.x,t.z,t.y-is+.3),this.vy=0,this.eye=is,this.camera.position.set(t.x,this.feetY+is,t.z),this.camera.lookAt(e)}goTo(t,e=!1){const n=Ea.find(o=>o.key===t);if(!n)return;this.stopTour(!1);const a=ti(n.pos),s=ti(n.look);if(this.mode==="walk"){const o=Ea[1];a.y>4.5?this.placeWalker(ti(o.pos),ti(o.look)):this.placeWalker(a,s);return}const r=n.inside?a.clone().add(s.clone().sub(a).normalize()):s;e?(this.camera.position.copy(a),this.orbit.target.copy(r),this.orbit.update()):this.tween={p0:this.camera.position.clone(),p1:a,t0:this.orbit.target.clone(),t1:r,k:0}}setMode(t){if(t===this.mode)return;this.stopTour(!1),this.tween=null,this.mode=t;const e=this.camera.getWorldDirection(new k);if(t==="walk"){this.orbit.enabled=!1;const n=this.camera.position.clone(),a=Ea[1];n.y>4.5?this.placeWalker(ti(a.pos),ti(a.look)):this.placeWalker(n,n.clone().add(e)),this.walk.lock()}else this.walk.unlock(),this.orbit.enabled=!0,this.orbit.target.copy(this.camera.position).add(e),this.near=null;this.onChange()}startTour(){this.tween=null,this.mode==="walk"&&(this.mode="orbit",this.walk.unlock()),this.orbit.enabled=!1,this.tour={k:0},this.onChange()}stopTour(t=!0,e=null){if(!this.tour)return;this.tour=null,this.orbit.enabled=this.mode==="orbit";const n=this.camera.getWorldDirection(new k);this.orbit.target.copy(e??this.camera.position.clone().add(n)),this.near=null,t&&this.onChange()}onWheel(t){if(this.mode!=="orbit"||!this.near||this.tour)return;t.preventDefault();const e=this.camera.getWorldDirection(new k),n=-Math.sign(t.deltaY)*.7;this.camera.position.addScaledVector(e,n),this.orbit.target.addScaledVector(e,n)}input(){const t=this.keys,e=(t.KeyW||t.ArrowUp?1:0)-(t.KeyS||t.ArrowDown?1:0),n=(t.KeyD||t.ArrowRight?1:0)-(t.KeyA||t.ArrowLeft?1:0),a=!!(t.ControlLeft||t.ControlRight),s=(t.ShiftLeft||t.ShiftRight)&&!a,r=!!t.Space;return{f:e,r:n,run:s,crouch:a,jump:r}}moveVector(t,e){const{f:n,r:a,run:s}=this.input(),r=this.camera.getWorldDirection(new k);r.y=0,r.normalize();const o=new k().crossVectors(r,this.camera.up).normalize(),l=new k().addScaledVector(r,n).addScaledVector(o,a);return l.lengthSq()>0&&l.normalize().multiplyScalar(t*(s?2.2:1)*e),l}update(t){if(this.tour)return this.updateTour(t);if(this.mode==="walk")return this.updateWalk(t);this.updateOrbit(t)}updateTour(t){if(this.tour.k+=t/FM,this.tour.k>=1){this.stopTour(!0,ti(rl.at(-1)[1]));return}this.camera.position.copy(this.tourPos.getPoint(this.tour.k)),this.camera.lookAt(this.tourLook.getPoint(this.tour.k))}updateWalk(t){if(!this.walk.isLocked)return;const e=this.camera.position,{crouch:n,jump:a}=this.input();this.eye+=((n?LM:is)-this.eye)*Math.min(1,t*12);const s=this.moveVector(n?1.3:3,t),r=this.blocked(e.x,e.z,this.feetY);(r||!this.blocked(e.x+s.x,e.z,this.feetY))&&(e.x+=s.x),(r||!this.blocked(e.x,e.z+s.z,this.feetY))&&(e.z+=s.z),e.x=pe.clamp(e.x,-60,60),e.z=pe.clamp(e.z,-60,80);const o=this.groundAt(e.x,e.z,this.feetY);this.vy<=0&&this.feetY<=o+.02&&a&&(this.vy=UM),this.vy>0||this.feetY>o+.02?(this.vy-=IM*t,this.feetY+=this.vy*t,this.feetY<=o&&(this.feetY=o,this.vy=0)):(this.vy=0,this.feetY+=(o-this.feetY)*Math.min(1,t*14)),e.y=this.feetY+this.eye}updateOrbit(t){const e=this.orbit;if(this.tween){const a=this.tween;a.k=Math.min(1,a.k+t/1.6);const s=a.k<.5?2*a.k*a.k:1-(-2*a.k+2)**2/2;this.camera.position.lerpVectors(a.p0,a.p1,s),e.target.lerpVectors(a.t0,a.t1,s),a.k>=1&&(this.tween=null)}else{const a=this.moveVector(this.near?3:8,t);this.camera.position.add(a),e.target.add(a)}const n=this.camera.position.distanceTo(e.target)<NM;if(n!==this.near){if(this.near=n,e.rotateSpeed=n?-.35:.7,e.maxPolarAngle=n?Math.PI-.05:Math.PI*.49,e.minPolarAngle=n?.05:0,e.enableZoom=!n,n&&!this.tween){const a=this.camera.getWorldDirection(new k);e.target.copy(this.camera.position).add(a)}this.onChange()}e.update(),this.camera.position.y<.3&&(this.camera.position.y=.3)}}const T0=[{label:"Bangunan",items:[{id:"bebatur",label:"Bebatur dan anak tangga",create:Yf},{id:"atap-pendopo",label:"Atap pendopo",create:cc},{id:"atap-dalem",label:"Atap dalem",create:()=>cc(jn)},{id:"soko-guru",label:"Soko guru",create:jc},{id:"soko-pengarak",label:"Soko pengarak",create:zf},{id:"tumpang-sari",label:"Tumpang sari",create:Bf},{id:"dinding-gebyok",label:"Dinding gebyok",create:Gf},{id:"pintu-gebyok",label:"Pintu gebyok",create:Hf},{id:"dinding-samping",label:"Dinding samping dalem",create:Wf},{id:"dinding-belakang",label:"Dinding belakang dalem",create:Vf},{id:"sekat-senthong",label:"Sekat senthong",create:Xf},{id:"tirai-senthong",label:"Tirai senthong",create:jf},{id:"talang-atap",label:"Talang penghubung atap",create:qf}]},{label:"Perabot",items:[{id:"meja",label:"Meja",create:of},{id:"kursi",label:"Kursi",create:ic},{id:"meja-makan",label:"Set meja makan",create:lf},{id:"dipan",label:"Dipan",create:Or},{id:"dipan-berkelambu",label:"Dipan berkelambu",create:()=>Or(1.8,1.3,!0)},{id:"lemari",label:"Lemari",create:ac},{id:"bangku",label:"Bangku",create:ky},{id:"lesehan",label:"Set lesehan",create:cf},{id:"gamelan",label:"Gamelan",create:hf},{id:"loro-blonyo",label:"Patung Loro Blonyo",create:sc},{id:"kelir",label:"Kelir wayang",create:ff},{id:"lampu",label:"Lampu gantung",create:Pr}]},{label:"Pusaka & Hiasan",items:[{id:"keris",label:"Keris tersarung",create:oc},{id:"keris-luk",label:"Keris luk 13 (dihunus)",create:bf},{id:"blawong",label:"Blawong dengan keris",create:Mf},{id:"ploncon",label:"Ploncon tombak",create:Sf},{id:"lukisan-pemandangan",label:"Lukisan Abdullah Suriosubroto",create:_f},{id:"lukisan-raden-saleh",label:"Lukisan Raden Saleh",create:vf},{id:"lukisan-wayang",label:"Lukisan wayang beber",create:xf},{id:"foto-pria",label:"Foto leluhur (pria)",create:()=>Sa("pria")},{id:"foto-wanita",label:"Foto leluhur (wanita)",create:()=>Sa("wanita")},{id:"foto-keluarga",label:"Foto keluarga",create:()=>Sa("keluarga")},{id:"jam-bandul",label:"Jam dinding bandul",create:wf},{id:"pangilon",label:"Pangilon (cermin)",create:Ef},{id:"amben",label:"Amben dan kinangan",create:Rf},{id:"kinangan",label:"Kinangan",create:Tf},{id:"gawangan",label:"Gawangan batik",create:Cf},{id:"guci",label:"Guci biru-putih",create:Cr},{id:"konsol",label:"Meja konsol",create:Pf},{id:"klasa",label:"Klasa (tikar pandan)",create:Af},{id:"peti",label:"Peti kayu",create:kf},{id:"sesaji",label:"Bokor dan pedupaan",create:Df},{id:"tebeng",label:"Tebeng lung-lungan",create:Lf},{id:"robyong",label:"Lampu robyong",create:If},{id:"teplok",label:"Lampu teplok",create:Uf}]},{label:"Halaman",items:[{id:"rumput",label:"Rumput",create:fb},{id:"air",label:"Air kolam",create:g0},{id:"pohon",label:"Pohon berkanopi bulat",create:c0},{id:"cemara",label:"Pohon cemara",create:u0},{id:"kelapa",label:"Pohon kelapa",create:h0},{id:"batu",label:"Batu alam",create:x0},{id:"batu-pijakan",label:"Batu pijakan",create:p0},{id:"jalan-setapak",label:"Jalan setapak",create:m0},{id:"semak",label:"Semak",create:l0},...xb,{id:"teratai",label:"Teratai",create:_0},{id:"kolam",label:"Kolam teratai",create:v0},{id:"tanah",label:"Tanah dasar",create:d0},{id:"halaman",label:"Permukaan halaman",create:f0},{id:"pagar",label:"Segmen pagar bata",create:b0},{id:"gapura",label:"Gapura paduraksa",create:M0},{id:"sumur",label:"Sumur",create:S0}]}],BM=T0.flatMap(({items:i})=>i);class zM{constructor(t){this.viewport=t.querySelector("#component-viewport"),this.title=t.querySelector("#component-title"),this.instanceSelect=t.querySelector("#component-instance"),this.visibility=t.querySelector("#component-visible"),this.fields=t.querySelectorAll("[data-transform]"),this.models=new Map,this.model=null,this.scene=new Rd,this.scene.background=new Tt(2368802),this.scene.add(new Vd(16772570,9870766,1.55));const e=new Jl(16770758,2.1);e.position.set(5,7,6);const n=new Jl(13294079,1.3);n.position.set(-4,2,-5),this.scene.add(e,n),this.camera=new Je(42,1,.01,200),this.camera.position.set(1,.65,1.6),this.controls=new E0(this.camera,this.viewport),this.controls.enableDamping=!0,this.instanceSelect.addEventListener("change",()=>{this.model.selectedIndex=this.instanceSelect.selectedIndex,this.syncFields()}),this.visibility.addEventListener("change",()=>{this.selected.visible=this.visibility.checked});for(const a of this.fields)a.addEventListener("input",()=>this.updateTransform(a)),a.addEventListener("change",()=>this.syncFields());t.querySelector("#duplicate-component").addEventListener("click",()=>this.duplicate()),t.querySelector("#frame-components").addEventListener("click",()=>this.frame())}get selected(){return this.model.group.children[this.model.selectedIndex]}show(t){let e=this.models.get(t.id);if(!e){const n=new yt;n.add(t.create()),e={group:n,selectedIndex:0},this.models.set(t.id,e)}this.model!==e&&(this.model?.group.removeFromParent(),this.model=e,this.scene.add(e.group),this.title.textContent=t.label,this.syncInstances()),this.frame()}syncInstances(){const t=this.model.group.children.map((e,n)=>new Option(n===0?"Asli":`Salinan ${n}`,String(n)));this.instanceSelect.replaceChildren(...t),this.instanceSelect.selectedIndex=this.model.selectedIndex,this.syncFields()}syncFields(){this.visibility.checked=this.selected.visible;for(const t of this.fields){const{transform:e,axis:n}=t.dataset;let a=this.selected[e][n];e==="rotation"&&(a=pe.radToDeg(a)),t.value=Number(a.toFixed(3))}}updateTransform(t){const e=t.valueAsNumber;if(!Number.isFinite(e)||!t.validity.valid)return;const{transform:n,axis:a}=t.dataset;n==="scale"?this.selected.scale.setScalar(e):n==="rotation"?this.selected.rotation[a]=pe.degToRad(e):this.selected.position[a]=e}duplicate(){const{group:t}=this.model,e=this.selected,n=e.clone(),a=new rn().setFromObject(t,!0),s=new rn().setFromObject(e,!0),r=s.getSize(new k).length()*.12;n.position.x+=a.max.x-s.min.x+r,t.add(n),this.model.selectedIndex=t.children.length-1,this.syncInstances(),this.frame()}frame(){const t=new rn;for(const l of this.model.group.children)l.visible&&t.expandByObject(l,!0);t.isEmpty()&&t.setFromObject(this.selected,!0);const{center:e,radius:n}=t.getBoundingSphere(new oi),a=pe.degToRad(this.camera.fov/2),s=Math.atan(Math.tan(a)*this.camera.aspect),r=n*1.13/Math.sin(Math.min(a,s)),o=this.camera.position.clone().sub(this.controls.target).normalize();this.camera.near=Math.max(.001,n/150),this.camera.far=Math.max(100,r*8+n),this.camera.updateProjectionMatrix(),this.controls.minDistance=Math.max(this.camera.near*2,n*.08),this.controls.maxDistance=r*8,this.controls.target.copy(e),this.camera.position.copy(e).addScaledVector(o,r),this.controls.update()}}const HM=240,GM=520,VM={"-1":"6 (rendah)",0:"1",1:"2",2:"3",3:"5",4:"6",5:"1 (tinggi)"},WM=i=>VM[i]??String(i),ls=(i,t=0)=>GM*2**(i*HM/1200+t),XM={1:0,2:1,3:2,5:3,6:4},jM=[0,200,400,500,700,900,1100],qM=392,Oi=[{id:"lancaran",title:"Lancaran (balungan slendro)",laras:"slendro",beat:.55,notes:"5 3 5 2 5 3 5 2 6 5 3 2 3 5 6 5"},{id:"gundul-pacul",title:"Gundul-Gundul Pacul",laras:"diatonis",beat:.42,notes:`1 3 1 3 4 5 5 .  7 1' 7 1' 7 5 . .
            1 3 1 3 4 5 5 .  7 1' 7 1' 7 5 . .
            1 3 5 4 4 5 4 3 1 4 3 1 . . . .
            1 3 5 4 4 5 4 3 1 4 3 1 . . . .`},{id:"gambang-suling",title:"Gambang Suling (Ki Nartosabdho)",laras:"diatonis",beat:.4,notes:`7 1' 7 3' . . . .  7 1' 7 6 5 4 . .
            3' 5' 3' 4' 7 1' 7 5 4 3 . . . . . .
            3' 5' 4' 5' 3' 1' 7 6 6 7 1' 7 5 5 7 5 4 6 . . . . . .
            6 7 1' 7 3' 1' 7 5 4 3 . . . . . .`}];function YM(i){const t=i.notes.trim().split(/\s+/).map(e=>{if(e===".")return null;const n=Number(e[0]),a=(e.match(/'/g)||[]).length;if(i.laras==="slendro"){const r=XM[n]+a*5;return{step:r,freq:ls(r),bar:KM(r)}}return{freq:qM*2**(jM[n-1]/1200+a),bar:Math.min(6,n-1+a*7)}});for(;t.length%16;)t.push(null);return t}const KM=i=>Math.max(0,Math.min(6,i+1));class $M{constructor(){this.ctx=null,this.muted=!1,this.playing=!1,this.setSong(Oi[0].id),this.events=[],this.timer=null}ensure(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;const n=e.createDynamicsCompressor();this.master.connect(n).connect(e.destination),this.reverb=e.createConvolver(),this.reverb.buffer=this.impulse(2.4,3);const a=e.createGain();a.gain.value=.28,this.reverb.connect(a).connect(this.master),this.noise=this.noiseBuffer(),this.newBus()}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}newBus(){this.bus=this.ctx.createGain(),this.bus.connect(this.master),this.bus.connect(this.reverb)}impulse(t,e){const{sampleRate:n}=this.ctx,a=Math.floor(t*n),s=this.ctx.createBuffer(2,a,n);for(let r=0;r<2;r++){const o=s.getChannelData(r);for(let l=0;l<a;l++)o[l]=(Math.random()*2-1)*(1-l/a)**e}return s}noiseBuffer(){const t=this.ctx.createBuffer(1,this.ctx.sampleRate,this.ctx.sampleRate),e=t.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1;return t}tone(t,e,n,a,s=.003){const r=this.ctx.createOscillator(),o=this.ctx.createGain();return r.frequency.value=t,o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(n,e+s),o.gain.exponentialRampToValueAtTime(1e-4,e+a),r.connect(o).connect(this.bus),r.start(e),r.stop(e+a+.05),r}burst(t,{type:e="bandpass",freq:n=1e3,q:a=1,gain:s=.3,decay:r=.08,sweepTo:o}){const l=this.ctx.createBufferSource();l.buffer=this.noise,l.loop=!0;const c=this.ctx.createBiquadFilter();c.type=e,c.frequency.setValueAtTime(n,t),o&&c.frequency.exponentialRampToValueAtTime(o,t+r),c.Q.value=a;const u=this.ctx.createGain();u.gain.setValueAtTime(s,t),u.gain.exponentialRampToValueAtTime(1e-4,t+r),l.connect(c).connect(u).connect(this.bus),l.start(t,Math.random()*.5),l.stop(t+r+.05)}metal(t,e,{partials:n,gain:a,decay:s,ombak:r=0,attack:o}){for(const[l,c,u]of n)this.tone(t*l,e,a*c,s*u,o),r&&this.tone(t*l+r,e,a*c*.8,s*u,o)}saron(t,e,n=ls(t)){this.metal(n,e,{partials:[[1,1,1],[2.76,.22,.35],[5.4,.08,.15]],gain:.22,decay:1.6,ombak:1.5}),this.burst(e,{freq:3e3,q:1.5,gain:.05,decay:.03})}peking(t,e){this.metal(t*2,e,{partials:[[1,1,1],[2.76,.18,.3]],gain:.09,decay:.7,ombak:2})}gong(t){this.metal(62,t,{partials:[[1,1,1],[2,.55,.8],[3,.3,.55],[4.2,.12,.3]],gain:.32,decay:7,ombak:.9,attack:.02}),this.burst(t,{type:"lowpass",freq:300,gain:.15,decay:.25})}kempul(t,e,n=ls(t,-2)){this.metal(n,e,{partials:[[1,1,1],[2,.4,.6],[3.02,.15,.35]],gain:.26,decay:3.5,ombak:2.2,attack:.01})}kenong(t,e,n=ls(t,-1)){this.metal(n,e,{partials:[[1,1,1],[2.01,.3,.5],[3.1,.1,.3]],gain:.2,decay:2.4,ombak:3})}kethuk(t){this.metal(ls(1,-1),t,{partials:[[1,1,1],[2.3,.3,.6]],gain:.14,decay:.18}),this.burst(t,{type:"lowpass",freq:900,gain:.08,decay:.05})}kendang(t,e){if(t==="tak"){this.burst(e,{freq:2400,q:2,gain:.35,decay:.07}),this.tone(420,e,.12,.06);return}const n=this.ctx.createOscillator(),a=this.ctx.createGain();n.frequency.setValueAtTime(150,e),n.frequency.exponentialRampToValueAtTime(78,e+.25),a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.5,e+.005),a.gain.exponentialRampToValueAtTime(1e-4,e+.6),n.connect(a).connect(this.bus),n.start(e),n.stop(e+.65),this.burst(e,{type:"lowpass",freq:600,gain:.12,decay:.05})}cempala(t){this.burst(t,{freq:1700,q:9,gain:.6,decay:.06}),this.tone(1150,t,.1,.07,.001)}splash(t){this.burst(t,{type:"lowpass",freq:4e3,sweepTo:400,q:.7,gain:.45,decay:.7}),this.burst(t+.05,{freq:1200,q:.8,gain:.15,decay:.4})}get songTitle(){return this.song.title}strike(t,{step:e=0,row:n,stroke:a,delay:s=0,when:r,freq:o,bar:l}={}){if(!this.ensure())return;const c=r??this.ctx.currentTime+.01+s;switch(t){case"saron":this.saron(e,c,o);break;case"peking":this.peking(o,c);break;case"gong":this.gong(c);break;case"kempul":this.kempul(e,c,o);break;case"kenong":this.kenong(e,c,o);break;case"kethuk":this.kethuk(c);break;case"kendang":this.kendang(a,c);break;case"cempala":this.cempala(c);break;case"splash":this.splash(c);break;default:return}this.events.push({time:c,kind:t,step:e,row:n,stroke:a,bar:l})}setSong(t){return this.song=Oi.find(e=>e.id===t)??Oi[0],this.beats=YM(this.song),this.playing&&(this.beat=0,this.nextTime=this.ctx.currentTime+.15),this.song}nextSong(){const t=Oi.indexOf(this.song);return this.setSong(Oi[(t+1)%Oi.length].id)}startGendhing(){!this.ensure()||this.playing||(this.playing=!0,this.beat=0,this.nextTime=this.ctx.currentTime+.15,this.timer=setInterval(()=>this.schedule(),25),this.schedule())}stopGendhing(){this.playing&&(this.playing=!1,clearInterval(this.timer),this.timer=null)}toggleGendhing(){return this.playing?this.stopGendhing():this.startGendhing(),this.playing}schedule(){for(;this.nextTime<this.ctx.currentTime+.12;)this.playBeat(this.beat%this.beats.length,this.nextTime),this.beat++,this.nextTime+=this.song.beat}playBeat(t,e){const n=t%16+1,a=this.song.beat;let s=t;for(;s>0&&!this.beats[s];)s--;const r=this.beats[t],o=this.beats[s]??this.beats.find(Boolean),l=o.step??3,c=h=>o.step===void 0?o.freq/2**h:void 0;r&&(this.strike("saron",{step:r.step??0,freq:r.freq,bar:r.bar,when:e}),this.song.laras!=="slendro"&&this.strike("peking",{freq:r.freq,when:e+a/2})),n%2===1&&this.strike("kethuk",{when:e}),n%4===0&&this.strike("kenong",{step:l,freq:c(1),when:e}),(n===6||n===10||n===14)&&this.strike("kempul",{step:l,freq:c(2),when:e}),n===16&&t===this.beats.length-1?this.strike("gong",{when:e}):n===16&&this.strike("kempul",{step:0,freq:c(2),when:e});const u=n%4;u===1||u===0?this.strike("kendang",{stroke:"dhung",when:e}):u===3&&(this.strike("kendang",{stroke:"tak",when:e}),this.strike("kendang",{stroke:"tak",when:e+a/2}))}drainEvents(){if(!this.ctx||!this.events.length)return[];const t=this.ctx.currentTime,e=this.events.filter(n=>n.time<=t);return e.length&&(this.events=this.events.filter(n=>n.time>t)),e}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.03)}stopAll(){if(this.stopGendhing(),!this.ctx)return;const t=this.bus;t.gain.setTargetAtTime(0,this.ctx.currentTime,.05),setTimeout(()=>t.disconnect(),400),this.newBus(),this.events=[]}}const JM=["Ruang","Struktur","Seni & Perabot","Pusaka & Hiasan","Halaman"],bn={halaman:{kategori:"Ruang",title:"Halaman",jawa:"plataran",ringkas:"Ruang terbuka di sekeliling rumah, dibatasi pagar dan gapura.",body:"Halaman luas di depan pendopo dibiarkan terbuka. Tempat ini dipakai untuk kegiatan bersama, menjemur hasil panen, atau menggelar hajatan. Rumah Jawa tradisional biasanya dikelilingi pagar dengan satu pintu masuk utama.",fakta:"Urutan regol (gerbang) → halaman → pendopo → pringgitan → dalem → senthong bergerak dari ruang yang paling umum menuju ruang yang paling pribadi.",petunjuk:"Berjalanlah di dalam pagar, di luar bangunan."},pendopo:{kategori:"Ruang",title:"Pendopo",jawa:"pendhapa",ringkas:"Bangunan terbuka tanpa dinding untuk menerima tamu dan pertunjukan.",body:"Pendopo adalah bangunan paling depan rumah Joglo, tanpa dinding sehingga angin bebas mengalir. Di sinilah tuan rumah menerima tamu, bermusyawarah, dan menggelar pertunjukan tari atau gamelan. Keterbukaannya melambangkan keramahan kepada siapa pun yang datang.",fakta:"Banyak rumah Joglo dibangun menghadap ke selatan. Replika ini juga: pendopo berada di sisi selatan rumah (tekan G untuk melihat arah kompas).",petunjuk:"Bangunan terbuka paling depan."},pringgitan:{kategori:"Ruang",title:"Pringgitan",jawa:"pringgitan",ringkas:"Ruang peralihan tempat pertunjukan wayang kulit digelar.",body:"Pringgitan menghubungkan pendopo dengan dalem. Namanya berasal dari kata ringgit, yang berarti wayang, karena di sinilah kelir wayang kulit dipasang saat ada pertunjukan. Ruang ini menjadi batas antara area tamu dan area keluarga.",fakta:"Pertunjukan wayang bisa ditonton dari dua sisi kelir: sisi dalang yang memperlihatkan wayang berwarna, dan sisi seberang yang hanya memperlihatkan bayangannya.",petunjuk:"Ruang di antara pendopo dan dinding gebyok dalem."},dalem:{kategori:"Ruang",title:"Dalem",jawa:"dalem / omah njero",ringkas:"Rumah inti yang pribadi, khusus untuk keluarga.",body:"Dalem adalah rumah inti tempat keluarga tinggal. Berbeda dengan pendopo, dalem tertutup dinding dan hanya dimasuki keluarga atau orang yang sangat dekat. Atapnya juga berbentuk Joglo dengan empat soko guru di tengah.",fakta:"Pintu dan jendela dalem di replika ini menghadap pendopo, sehingga dari dalam keluarga tetap bisa melihat tamu yang datang.",petunjuk:"Masuki rumah berdinding di belakang pendopo."},senthong:{kategori:"Ruang",title:"Senthong",jawa:"senthong kiwa, tengah, tengen",ringkas:"Tiga bilik di bagian belakang dalem.",body:"Senthong adalah tiga bilik berderet di belakang dalem: senthong kiwa (kiri), senthong tengah, dan senthong tengen (kanan). Senthong kiwa dan tengen dipakai untuk tidur atau menyimpan barang dan hasil panen, sedangkan senthong tengah dianggap paling sakral.",fakta:"Kata kiwa berarti kiri dan tengen berarti kanan dalam bahasa Jawa.",petunjuk:"Bagian paling belakang dalem."},"soko-guru":{kategori:"Struktur",title:"Soko Guru",jawa:"saka guru",body:"Empat tiang utama di tengah bangunan yang menopang atap tertinggi (brunjung). Soko guru biasanya dibuat dari kayu jati pilihan. Keempatnya sering dimaknai sebagai empat arah mata angin dengan pusat di tengah, konsep yang disebut keblat papat lima pancer.",fakta:'Istilah soko guru kini dipakai dalam bahasa Indonesia untuk arti "pilar utama", misalnya "koperasi sebagai soko guru perekonomian".',petunjuk:"Empat tiang paling tinggi di tengah pendopo atau dalem."},"soko-pengarak":{kategori:"Struktur",title:"Soko Pengarak",jawa:"saka pengarak / saka emper",body:"Tiang-tiang yang mengelilingi soko guru. Tiang ini lebih kecil dan lebih pendek, menopang atap bagian bawah yang lebih landai. Bersama balok blandar di atasnya, tiang-tiang ini membentuk batas luar bangunan.",fakta:"Pendopo di replika ini memiliki 4 soko guru dan 12 soko pengarak.",petunjuk:"Tiang-tiang di tepi luar pendopo."},umpak:{kategori:"Struktur",title:"Umpak",jawa:"umpak",body:"Batu alas tiang. Tiang kayu Joglo tidak ditanam ke tanah, melainkan diletakkan di atas umpak. Dengan begitu kayu terlindung dari kelembapan tanah dan rayap.",fakta:"Karena tiang hanya bertumpu dan sambungan kayu memakai pasak (bukan paku), rangka Joglo bisa sedikit bergeser saat gempa. Itulah sebabnya Joglo dikenal lentur dan relatif tahan gempa.",petunjuk:"Lihat bagian paling bawah sebuah tiang."},"tumpang-sari":{kategori:"Struktur",title:"Tumpang Sari",jawa:"tumpangsari",body:'Susunan balok bertingkat di atas soko guru yang makin ke atas makin melebar, seperti piramida terbalik. Tumpang sari menahan beban atap brunjung dan sering diukir indah. Balok besar yang melintang di tengahnya disebut dhadha peksi ("dada burung").',fakta:"Tumpang sari di replika ini tersusun dari 5 lapis balok yang warnanya berselang-seling.",petunjuk:"Lihat ke atas, tepat di atas soko guru."},"atap-joglo":{kategori:"Struktur",title:"Atap Joglo",jawa:"brunjung, penanggap",body:"Rumah tradisional Jawa dibedakan dari bentuk atapnya: panggang-pe, kampung, limasan, tajug, dan joglo. Atap Joglo paling rumit: bagian tengahnya tinggi dan curam (brunjung), dikelilingi atap yang lebih landai. Dahulu rumah Joglo identik dengan kaum bangsawan dan priyayi.",fakta:"Atap tajug yang berbentuk piramida dipakai untuk bangunan ibadah. Masjid Agung Demak, misalnya, beratap tajug bersusun tiga.",petunjuk:"Arahkan pandangan ke atap pendopo atau dalem."},gebyok:{kategori:"Struktur",title:"Gebyok",jawa:"gebyok",body:"Dinding sekat dari panel kayu jati yang dipasang di depan dalem, sering dihiasi ukiran. Gebyok dari daerah Kudus dan Jepara terkenal karena ukirannya yang halus.",fakta:"Karena tersusun dari panel-panel kayu, gebyok bisa dibongkar lalu dipasang kembali di tempat lain.",petunjuk:"Dinding kayu di depan dalem."},pintu:{kategori:"Struktur",title:"Pintu Kupu Tarung",jawa:"kupu tarung",body:"Pintu dua daun yang membuka ke arah berlawanan, seperti dua sayap kupu-kupu. Pintu ini menjadi jalan utama dari pringgitan menuju dalem.",fakta:"Di replika ini setiap daun pintu berputar pada engselnya sendiri: contoh transformasi hierarkis (pivot) dalam grafika komputer.",petunjuk:"Pintu di tengah dinding gebyok."},bebatur:{kategori:"Struktur",title:"Bebatur",jawa:"bebatur",body:"Lantai dasar yang ditinggikan dan menjadi alas seluruh bangunan. Bebatur menjaga lantai tetap kering saat hujan dan menegaskan batas antara bangunan dan halaman.",fakta:"Bebatur di replika ini setinggi 60 cm, dengan anak tangga di depan dan di samping.",petunjuk:"Lantai batu yang ditinggikan di bawah rumah."},gamelan:{kategori:"Seni & Perabot",title:"Gamelan",jawa:"gamelan",body:"Ansambel musik tradisional yang terdiri dari metalofon (saron, bonang, gender), gong, kendang, dan instrumen lain. Gamelan Jawa memakai dua sistem nada (laras): slendro dengan 5 nada dan pelog dengan 7 nada. Gamelan campursari diselaraskan ke tangga nada diatonis sehingga bisa membawakan lagu dolanan dan lagu populer. Di replika ini tersedia lancaran, Gundul-Gundul Pacul, dan Gambang Suling. UNESCO menetapkan gamelan sebagai Warisan Budaya Takbenda pada tahun 2021.",fakta:"Musik gamelan berputar dalam siklus. Gong ageng menandai akhir lagu, sementara kenong dan kempul membagi setiap gongan. Struktur ini disebut kolotomik. Tekan E untuk memainkan lagu dan Q untuk ganti lagu, atau pilih lagu di menu Lagu.",petunjuk:"Di sisi kiri pendopo."},gong:{kategori:"Seni & Perabot",title:"Gong Ageng & Kempul",jawa:"gong ageng, kempul",body:"Gong ageng adalah gong terbesar dengan nada paling rendah dan gaung yang panjang. Kempul adalah gong gantung yang lebih kecil. Gong ageng dipukul di akhir setiap gongan sebagai penanda selesainya satu putaran lagu.",fakta:"Gaung gong yang mengalun naik-turun disebut ombak. Efek ini terjadi karena dua frekuensi yang sangat berdekatan saling berinterferensi (beating), dan disimulasikan juga dalam suara replika ini.",petunjuk:"Dua gong yang tergantung pada gawangan gamelan."},saron:{kategori:"Seni & Perabot",title:"Saron",jawa:"saron",body:"Metalofon berbilah perunggu di atas rancakan (kotak resonator) kayu, dipukul dengan tabuh. Saron memainkan balungan, yaitu kerangka melodi gending. Pada laras slendro, tujuh bilahnya bernada 6 1 2 3 5 6 1. Nada 4 tidak dipakai dalam slendro.",fakta:"Setelah memukul satu bilah, pemain menahan bilah sebelumnya dengan tangan (dipathet) agar bunyinya tidak bertumpuk.",petunjuk:"Bilah-bilah logam di depan gong."},kendang:{kategori:"Seni & Perabot",title:"Kendang",jawa:"kendhang",body:"Gendang dua sisi dari kayu berlapis kulit. Pemain kendang memimpin tempo dan memberi tanda perubahan irama, mirip dirigen dalam orkestra.",fakta:"Bunyi dhung (rendah) dan tak (tajam) dihasilkan dari cara dan posisi pukulan tangan yang berbeda pada kulit kendang.",petunjuk:"Gendang di sisi kanan gamelan."},wayang:{kategori:"Seni & Perabot",title:"Wayang Kulit",jawa:"kelir, gedebog, simpingan, dalang",body:"Pertunjukan bayangan boneka kulit kerbau yang ditatah dan diwarnai. Dalang memainkan semua tokoh, bersuara, dan memimpin gamelan, sering semalam suntuk. Wayang ditancapkan pada gedebog (batang pisang) di depan kelir. Di kanan dan kiri kelir berderet simpingan: tokoh baik seperti Bima, Arjuna, dan Semar di kanan dalang, tokoh angkara seperti Rahwana dan para raksasa di kiri. Wayang di replika ini berasal dari foto wayang asli koleksi Tropenmuseum. UNESCO menetapkan wayang sebagai Mahakarya Warisan Budaya Lisan dan Takbenda pada tahun 2003.",fakta:"Pertunjukan dibuka dengan gunungan yang ditancapkan di tengah kelir. Tekan E untuk melihatnya: gunungan diputar lalu ditepikan, kemudian Arjuna berperang melawan raksasa (mirip adegan perang kembang). Bayangan di kelir dihitung secara real-time dari lampu blencong, dan bentuknya mengikuti siluet serta lubang tatahan wayang.",petunjuk:"Layar putih di pringgitan."},blencong:{kategori:"Seni & Perabot",title:"Blencong",jawa:"blencong",body:"Lampu minyak yang digantung di atas kepala dalang. Nyala apinya yang bergoyang membuat bayangan wayang di kelir seolah bernapas dan hidup. Bentuk blencong sering menyerupai burung Garuda.",fakta:"Semakin dekat wayang ke blencong, semakin besar bayangannya di kelir. Ini adalah prinsip proyeksi perspektif dari sumber cahaya titik.",petunjuk:"Lampu kecil yang tergantung di depan kelir."},"loro-blonyo":{kategori:"Seni & Perabot",title:"Loro Blonyo",jawa:"loro blonyo",body:"Sepasang patung pengantin pria dan wanita yang diletakkan di depan senthong tengah. Patung ini melambangkan kesuburan, kemakmuran, dan keharmonisan rumah tangga, dan sering dikaitkan dengan Dewi Sri dan Raden Sadana.",fakta:"Loro berarti dua, sedangkan blonyo berarti dirias atau dibaluri.",petunjuk:"Dua patung kecil di depan senthong tengah."},krobongan:{kategori:"Seni & Perabot",title:"Krobongan",jawa:"krobongan / pasren",body:"Senthong tengah berisi ranjang berkelambu yang tidak dipakai tidur sehari-hari. Ruang ini dipersembahkan untuk Dewi Sri, dewi padi dan kesuburan, dan dahulu juga dipakai untuk menyimpan benih padi serta benda pusaka.",fakta:"Dalam upacara pernikahan adat, pengantin dahulu dipertemukan di depan krobongan.",petunjuk:"Ranjang berkelambu di senthong tengah."},lesehan:{kategori:"Seni & Perabot",title:"Lesehan",jawa:"lesehan, tikar",body:"Tamu dijamu dengan duduk di atas tikar, mengelilingi meja rendah. Menurut tata krama Jawa, pria duduk bersila dan wanita duduk bersimpuh.",fakta:"Wedang (minuman hangat) seperti teh atau jahe hampir selalu disuguhkan untuk tamu, seperti teko dan cangkir di atas meja ini.",petunjuk:"Tikar dan meja rendah di sisi kanan pendopo."},lampu:{kategori:"Seni & Perabot",title:"Lampu Gantung",jawa:"lampu gantung",body:"Sebelum ada listrik, rumah Jawa diterangi sentir (pelita kecil), teplok (lampu minyak yang ditempel di dinding), dan lampu gantung berminyak. Lampu gantung biasanya dipasang di tengah ruang, di bawah tumpang sari.",fakta:"Lampu di replika ini adalah PointLight dengan peluruhan kuadrat (decay = 2), sesuai hukum kuadrat terbalik: dua kali lebih jauh berarti empat kali lebih redup. Efeknya paling jelas pada malam hari (tekan N).",petunjuk:"Lampu yang tergantung di pendopo, senthong, atau di bawah atap gapura."},keris:{kategori:"Pusaka & Hiasan",title:"Keris & Blawong",jawa:"keris, luk, pamor, warangka, blawong",body:"Keris adalah senjata tikam pusaka. Bilahnya (wilah) ada yang lurus (keris lurus) dan ada yang berlekuk (luk). Jumlah luk selalu ganjil, misalnya 3, 5, 7, 9, sampai 13 atau lebih. Bilah ditempa dari lapisan besi dan logam lain sehingga muncul pola keperakan yang disebut pamor. Di pangkal bilah terdapat ganja (palang melintang), gandhik di satu sisi, dan greneng bergerigi di sisi lain. Di rumah, keris disimpan pada blawong, papan kayu berukir yang dipasang tinggi di dinding. Keris di tengah blawong ini dihunus agar luk 13 dan pamornya terlihat.",fakta:"Sarung keris (warangka dan gandar) selalu lurus walaupun bilahnya ber-luk. Bilah yang berlekuk tetap bisa masuk karena lebar gandar sudah memberi ruang untuk kelokannya. UNESCO mengakui keris Indonesia sebagai Mahakarya Warisan Budaya Lisan dan Takbenda pada tahun 2005.",petunjuk:"Papan ukir dengan tiga keris di sekat senthong, sebelah kiri."},tombak:{kategori:"Pusaka & Hiasan",title:"Tombak Pusaka & Ploncon",jawa:"tombak, landeyan, ploncon",body:"Selain keris, keluarga Jawa juga menyimpan tombak sebagai pusaka. Tangkai panjangnya disebut landeyan, dan mata tombaknya disarungi warangka kayu. Tombak-tombak disimpan berdiri pada ploncon, rak kayu dengan palang berlubang. Pada replika ini satu tombak dibiarkan terhunus agar bilah ber-luk 7 dan pamornya terlihat.",fakta:"Tombak pusaka sering diberi nama kehormatan Kyai. Kyai Plered, misalnya, adalah tombak pusaka Kerajaan Mataram yang menurut babad dipakai Sutawijaya untuk mengalahkan Arya Penangsang.",petunjuk:"Rak tombak di sudut kiri dalem, dekat senthong."},"lukisan-pemandangan":{kategori:"Pusaka & Hiasan",title:"Lukisan Abdullah Suriosubroto",jawa:"Mooi Indie (Hindia Molek)",body:"Lukisan asli karya Abdullah Suriosubroto (1878–1941): gunung biru di kejauhan, lembah berkabut, dan rimbun nyiur. Inilah gaya Mooi Indie, artinya Hindia yang molek, yaitu pemandangan alam yang serba indah dan damai. Lukisan seperti ini banyak menghiasi rumah priyayi pada awal abad ke-20. Pelukis Mooi Indie lainnya antara lain Wakidi dan Basoeki Abdullah, putra Abdullah Suriosubroto sendiri.",fakta:"Istilah Mooi Indie dipopulerkan oleh pelukis S. Sudjojono sebagai kritik: menurutnya lukisan seperti ini hanya menampilkan keindahan untuk turis dan menyembunyikan kenyataan hidup rakyat di masa penjajahan.",petunjuk:"Lukisan besar di dinding kiri dalem."},"lukisan-wayang":{kategori:"Pusaka & Hiasan",title:"Wayang Beber",jawa:"wayang beber, sunggingan",body:"Gambar ini adalah adegan wayang beber Remeng Mangunjoyo dari Gunungkidul, dibuat sekitar abad ke-18. Wayang beber adalah gulungan kertas atau kain bergambar yang dibentangkan (dibeber) adegan demi adegan sambil diceritakan oleh dalang. Tokoh-tokohnya dilukis dengan teknik sungging, yaitu pewarnaan bertingkat dengan garis halus.",fakta:"Wayang beber termasuk bentuk wayang tertua di Jawa. Gulungan yang masih tersisa dirawat secara turun-temurun di Gelaran, Gunungkidul, dan di Pacitan, Jawa Timur.",petunjuk:"Lukisan berbingkai di sekat senthong, sebelah kanan."},"lukisan-raden-saleh":{kategori:"Pusaka & Hiasan",title:"Lukisan Raden Saleh",jawa:"Gunung Merapi",body:"Lukisan asli karya Raden Saleh (sekitar 1867): Gunung Merapi menjulang di atas dataran, dengan seorang penunggang kuda di jalan tanah. Raden Saleh lahir di Semarang, Jawa Tengah, sekitar tahun 1811. Ia belajar melukis di Belanda dan Jerman, dan kini dikenal sebagai pelopor seni lukis modern Indonesia.",fakta:"Karya Raden Saleh yang paling terkenal, Penangkapan Pangeran Diponegoro (1857), adalah jawaban atas lukisan Nicolaas Pieneman tentang peristiwa yang sama. Raden Saleh sengaja melukis Diponegoro dengan sikap tegak dan bermartabat.",petunjuk:"Lukisan kecil di dinding gebyok depan, di sisi kanan pintu."},"foto-sepia":{kategori:"Pusaka & Hiasan",title:"Foto Leluhur: Pakubuwana X",jawa:"potret, kuluk, beskap, kebaya",body:"Foto-foto ini adalah potret asli dari Kasunanan Surakarta: Sri Susuhunan Pakubuwana X, permaisurinya Kangjeng Ratu Pakubuwana, dan Pakubuwana X bersama permaisuri dan putrinya. Keluarga Jawa memajang foto orang tua dan leluhur dalam bingkai jati tebal sebagai tanda hormat. Foto raja sering dipajang juga oleh abdi dalem dan kawula sebagai wujud kesetiaan.",fakta:"Pakubuwana X bertakhta dari 1893 sampai 1939, salah satu masa pemerintahan terpanjang di Surakarta, dan ditetapkan sebagai Pahlawan Nasional pada tahun 2011. Warna cokelat sepia sengaja dipakai pada foto lama karena toning sepia membuat foto lebih awet.",petunjuk:"Foto berbingkai di atas loro blonyo dan di atas meja konsol."},"jam-bandul":{kategori:"Pusaka & Hiasan",title:"Jam Dinding Bandul",jawa:"jam bandhul",body:"Jam dinding berkotak kayu jati dengan bandul kuningan yang berayun di balik kaca sering ditemui di rumah-rumah lawas Jawa. Dentang jamnya menandai waktu bagi seisi rumah.",fakta:"Christiaan Huygens membuat jam bandul pertama pada tahun 1656. Periode ayunan T = 2π√(L/g) hanya bergantung pada panjang bandul. Bandul di replika ini (L = 38 cm) dianimasikan dengan rumus tersebut, sekitar 1,2 detik per ayunan bolak-balik.",petunjuk:"Di dinding kanan dalem."},pangilon:{kategori:"Pusaka & Hiasan",title:"Pangilon",jawa:"pangilon, ngilo",body:"Pangilon adalah cermin berbingkai kayu berukir. Kata ini berasal dari ngilo, yang berarti bercermin. Cermin rias biasanya diletakkan dekat senthong atau tempat beristirahat.",fakta:'Ungkapan Jawa "ora bisa ngilo githoke dhewe" (tidak bisa bercermin melihat tengkuk sendiri) menyindir orang yang mudah melihat kesalahan orang lain tetapi tidak melihat kesalahannya sendiri.',petunjuk:"Cermin di atas amben, dinding kanan."},amben:{kategori:"Pusaka & Hiasan",title:"Amben",jawa:"amben, bale-bale",body:"Dipan kayu sederhana tanpa sandaran yang dialasi tikar pandan. Amben dipakai untuk duduk santai, bercengkerama, atau tidur siang di sisi ruang.",fakta:"Amben dan bale-bale dibuat tinggi dari lantai agar penghuninya terhindar dari dinginnya lantai tanah atau tegel di malam hari.",petunjuk:"Dipan rendah di sisi kanan dalem."},kinangan:{kategori:"Pusaka & Hiasan",title:"Kinangan",jawa:"kinangan, nginang, kecohan",body:"Nginang adalah kebiasaan mengunyah sirih dengan kapur, gambir, dan pinang. Bahan-bahannya disimpan dalam cupu-cupu kecil di atas bokor kuningan. Kecohan adalah wadah ludah kuningan yang selalu menyertai kinangan.",fakta:"Mengunyah sirih membuat ludah dan gigi berwarna merah. Sesudahnya, sejumput tembakau (susur) digosokkan ke gigi.",petunjuk:"Bokor kecil di atas amben dan wadah kuningan di lantai depannya."},gawangan:{kategori:"Pusaka & Hiasan",title:"Gawangan & Kain Batik",jawa:"gawangan, jarik, parang",body:"Gawangan adalah penyangga kayu tempat kain dibentangkan saat membatik tulis dengan canting. Di rumah, gawangan juga dipakai untuk menyampirkan jarik agar tidak kusut. Kain di sini bermotif parang, pola diagonal yang berulang tanpa putus.",fakta:"Motif parang dahulu termasuk motif larangan yang hanya boleh dikenakan keluarga keraton. UNESCO menetapkan batik Indonesia sebagai Warisan Budaya Takbenda pada 2 Oktober 2009, yang kini diperingati sebagai Hari Batik Nasional.",petunjuk:"Penyangga kain di sudut depan kanan dalem."},guci:{kategori:"Pusaka & Hiasan",title:"Guci Porselen Biru-Putih",jawa:"guci",body:"Porselen biru-putih dari Tiongkok masuk ke Jawa melalui perdagangan laut selama berabad-abad dan menjadi barang pajangan bergengsi. Kehadirannya di rumah Jawa menunjukkan akulturasi budaya Jawa dan Tionghoa.",fakta:"Warna biru pada porselen ini berasal dari pigmen kobalt yang dilukis di bawah lapisan glasir, lalu dibakar pada suhu tinggi.",petunjuk:"Di atas meja konsol, sudut depan kiri dalem."},klasa:{kategori:"Pusaka & Hiasan",title:"Klasa",jawa:"klasa, tikar pandan",body:"Tikar dari anyaman daun pandan yang dikeringkan. Klasa digelar untuk duduk lesehan, alas tidur, atau alas di depan senthong tengah saat upacara.",fakta:"Daun pandan duri direbus, dijemur, lalu dibelah menjadi pita-pita tipis sebelum dianyam selang-seling atas-bawah.",petunjuk:"Tikar di depan senthong tengah dan di atas amben."},sesaji:{kategori:"Pusaka & Hiasan",title:"Bokor & Pedupaan",jawa:"bokor, pedupan",body:"Di depan senthong tengah sering diletakkan meja kecil berisi bokor kuningan dengan rangkaian bunga melati dan mawar, serta pedupaan tempat membakar dupa atau ratus. Wewangian ini menyertai doa dan menjaga suasana sakral krobongan.",fakta:"Ratus adalah campuran rempah dan kayu wangi yang dibakar. Asapnya juga dipakai untuk mengharumkan rambut dan kain.",petunjuk:"Meja kecil di antara loro blonyo."},langse:{kategori:"Pusaka & Hiasan",title:"Langse",jawa:"langse",body:"Tirai kain tebal, biasanya beludru merah marun atau kain batik, yang menutup pintu senthong tengah. Langse disibak ke kanan dan kiri lalu diikat tali berumbai, sehingga krobongan terlihat tetapi tetap terasa terjaga.",fakta:"Bagian atas tirai yang bertepi lengkung disebut lambrekin, dari kata Belanda lambrequin.",petunjuk:"Tirai merah di pintu senthong tengah."},tebeng:{kategori:"Pusaka & Hiasan",title:"Tebeng Ukir Lung-lungan",jawa:"tebeng, lung-lungan, prada",body:"Tebeng adalah panel di atas pintu. Panel ini diukir motif lung-lungan, yaitu sulur tanaman yang melingkar, lalu dilapisi prada (lapisan emas) agar berkilau di ruang yang remang.",fakta:"Ukiran Jawa jarang menggambarkan makhluk hidup secara utuh. Bentuk tumbuhan disamarkan menjadi sulur dan daun, sesuai pengaruh seni Islam di Jawa.",petunjuk:"Panel emas di atas pintu senthong tengah."},lemari:{kategori:"Pusaka & Hiasan",title:"Lemari Jati Lawasan",jawa:"lemari",body:"Lemari besar dari kayu jati berkaki pendek dengan pintu berpanel kaca es. Lemari ini menyimpan kain batik, pakaian, dan kadang pusaka keluarga.",fakta:"Akar wangi sering diselipkan di antara lipatan kain di dalam lemari agar kain harum dan tidak dimakan ngengat.",petunjuk:"Lemari di dinding kiri dalem dan di senthong tengen."},peti:{kategori:"Pusaka & Hiasan",title:"Peti Kayu",jawa:"kothak, peti",body:"Peti kayu jati bersabuk kuningan untuk menyimpan kain, perhiasan, dan barang berharga. Peti mudah dipindahkan sehingga juga dipakai untuk membawa seserahan dalam upacara pernikahan.",fakta:"Sabuk logam pada peti bukan sekadar hiasan: sabuk ini memperkuat sambungan papan kayu agar tidak merenggang.",petunjuk:"Di senthong tengen (kanan)."},robyong:{kategori:"Pusaka & Hiasan",title:"Lampu Robyong",jawa:"lampu robyong",body:"Lampu gantung bercabang banyak dengan rangka kuningan dan kap kaca susu, digantung di tengah ruang di bawah tumpang sari. Robyong menjadi penanda kemewahan rumah priyayi dan masih dapat dilihat di keraton-keraton penerus Mataram Islam.",fakta:"Mangkunegara IV dikenal memasang puluhan lampu robyong di Pendhapa Ageng Pura Mangkunegaran, Surakarta.",petunjuk:"Lampu bercabang di tengah dalem."},teplok:{kategori:"Pusaka & Hiasan",title:"Lampu Teplok",jawa:"lampu teplok, semprong",body:"Lampu minyak tanah yang ditempelkan (ditéplok) pada dinding atau tiang. Nyala sumbunya dilindungi semprong kaca, dan piringan logam di belakangnya memantulkan cahaya ke dalam ruang.",fakta:"Semprong yang menyempit di atas membuat udara panas naik dengan cepat dan menarik udara segar dari bawah (efek cerobong), sehingga api lebih stabil, terang, dan tidak berjelaga.",petunjuk:"Lampu kecil di dua soko guru belakang dalem."},gapura:{kategori:"Halaman",title:"Gapura Paduraksa",jawa:"regol, paduraksa",body:"Gerbang masuk dari bata merah yang kedua pilarnya disatukan balok kayu berukir dan atap genteng limasan. Gapura beratap seperti ini disebut paduraksa, berbeda dengan candi bentar yang terbelah tanpa atap. Pilarnya dihiasi panel ukiran sulur dan bunga dari batu paras, dan dua lentera digantung di bawah atapnya untuk menerangi jalan masuk.",fakta:"Gapura Bajang Ratu di Trowulan, Jawa Timur, peninggalan Majapahit, adalah contoh gapura paduraksa yang masih berdiri hingga kini.",petunjuk:"Gerbang di ujung jalan setapak."},sumur:{kategori:"Halaman",title:"Sumur",jawa:"sumur, timba",body:"Sumur menjadi sumber air utama rumah tradisional. Air diambil dengan timba (ember) yang diikat tali lalu ditarik ke atas. Kegiatan mengambil air disebut ngangsu.",fakta:"Sumur biasanya ditempatkan di samping atau belakang rumah, terpisah dari ruang utama, seperti pada replika ini.",petunjuk:"Di halaman samping kanan rumah."},kolam:{kategori:"Halaman",title:"Kolam Teratai",jawa:"blumbang, tunjung",body:"Teratai tumbuh di air berlumpur, tetapi bunganya tetap bersih. Karena itu teratai menjadi lambang kesucian dalam tradisi Hindu-Buddha dan banyak muncul pada relief Candi Borobudur dan Prambanan. Kolam juga membantu menyejukkan udara halaman.",fakta:"Permukaan daun teratai menolak air (efek lotus), sehingga butiran air menggelinding sambil membawa kotoran.",petunjuk:"Kolam bundar di halaman depan sebelah kiri."},kelapa:{kategori:"Halaman",title:"Pohon Kelapa",jawa:"glugu, janur",body:"Pohon kelapa dijuluki pohon seribu guna. Batangnya (glugu) dipakai untuk kayu bangunan, daun mudanya (janur) untuk hiasan upacara, lidinya untuk sapu, sabutnya untuk tali, dan buahnya untuk makanan dan minyak.",fakta:"Janur kuning yang dipasang melengkung di mulut jalan menandakan ada hajatan pernikahan.",petunjuk:"Pohon tinggi berbatang ramping di halaman."}},ol=Object.keys(bn),ZM=8,sd=3.5,A0="joglo-jurnal",fn=i=>document.getElementById(i);function xe(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function QM({x:i,y:t,z:e}){if(t>6)return null;const n=Math.abs(i);return n<=7.4&&e>=-11.9&&e<=-8.4?"senthong":n<=6.5&&e>-8.4&&e<=-1?"dalem":n<=7.4&&e>-1&&e<=2.5?"pringgitan":n<=6.6&&e>2.5&&e<=14.6?"pendopo":n<22&&e>-22&&e<36?"halaman":null}function tS(){try{const i=JSON.parse(localStorage.getItem(A0)??"[]");return new Set(i.filter(t=>bn[t]))}catch{return new Set}}function eS({scene:i,camera:t,dom:e,rig:n,house:a,env:s,audio:r,doorBoxes:o,onDoorsChanged:l,onLampsChanged:c,onSongChanged:u}){const h=[a.group,...s.interactables],d=new jd,f=new st,g=new st(0,0);let _=!1,p=!1;e.addEventListener("pointermove",H=>{const G=e.getBoundingClientRect();f.set((H.clientX-G.left)/G.width*2-1,-((H.clientY-G.top)/G.height)*2+1),_=!0,p=H.buttons!==0}),e.addEventListener("pointerleave",()=>_=!1),e.addEventListener("pointerup",()=>p=!1);const m=tS(),y=new Set;function x(){try{localStorage.setItem(A0,JSON.stringify([...m]))}catch{}}function v(H,G=!0){if(!bn[H]||m.has(H))return!1;m.add(H),G&&y.add(H),x(),T(),Pt&&kt();const K=fn("journal-btn");return K.classList.remove("pulse"),K.offsetWidth,K.classList.add("pulse"),!0}function T(){fn("journal-btn").textContent=`Jurnal ${m.size}/${ol.length}`}const b=a.gamelan.userData,E=b.gongs.map(H=>({pivot:H,angle:0,vel:0})),C=new Map;let S=0;function w(H){if(H.kind==="gong"||H.kind==="kempul"){const G=E.find(K=>K.pivot.userData.kind===H.kind);G&&(G.vel+=H.kind==="gong"?.5:.7)}else if(H.kind==="saron"){const G=H.bar??uf.indexOf(H.step),K=H.row!==void 0?[H.row]:[0,1];for(const _t of K)b.bars[_t]?.[G]&&C.set(b.bars[_t][G],1)}else H.kind==="kendang"&&(S=1)}function D(H){for(const G of E)G.vel+=(-13.6*G.angle-.9*G.vel)*H,G.angle+=G.vel*H,G.pivot.rotation.z=G.angle;for(const[G,K]of C){const _t=K*Math.exp(-H*12);G.position.y=G.userData.restY-.012*_t,_t<.01?(G.position.y=G.userData.restY,C.delete(G)):C.set(G,_t)}S*=Math.exp(-H*10),b.kendang.scale.setScalar(1+.05*S)}const U=a.kelir.userData,B={on:!1,t:0,nextKnock:0};function Z(){B.on=!B.on,B.t=0,B.nextKnock=.3,U.blencong.castShadow=B.on,U.flame.visible=B.on,B.on||(U.blencong.intensity=0)}function W(H){const G=Math.min(1,H*3);if(!B.on){for(const qe of U.puppets)qe.position.lerp(qe.userData.rest,G),qe.rotation.z+=(0-qe.rotation.z)*G;return}const K=B.t+=H,_t=.85+.08*Math.sin(K*13)+.05*Math.sin(K*29+1)+.04*Math.random();U.blencong.intensity=3*_t,U.flame.scale.set(1,.8+.4*_t,1);const[I,ot,pt]=U.puppets,St=I.userData.rest,ut=ot.userData.rest,it=pt.userData.rest,Ut=qe=>qe<=0?0:qe>=1?1:qe*qe*(3-2*qe),Xt=Ut((K-5)/1.5),he=1-Xt;pt.position.set(it.x+.55*Xt,it.y+.1*he*Math.abs(Math.sin(K*1.2)),it.z+he*.3*(.5-.5*Math.cos(K*1.1))-.04*Xt),pt.rotation.z=he*.3*Math.sin(K*1.6)-Xt*.12;const te=Ut((K-5.5)/1.5),De=Math.max(0,K-5.5),on=Math.max(0,Math.sin(De*2.4))**6;if(I.position.set(St.x+te*(.12+.15*Math.sin(De*.6)+.12*on),St.y+te*(.06+.03*Math.abs(Math.sin(De*3))),St.z+te*.2*(.5+.5*Math.sin(De*.7))),ot.position.set(ut.x-te*(.12+.15*Math.sin(De*.6+1)+.12*Math.max(0,Math.sin(De*2.4+Math.PI))**6),ut.y+te*(.06+.03*Math.abs(Math.sin(De*2.6+1))),ut.z+te*.2*(.5+.5*Math.sin(De*.5+2))),I.rotation.z=te*(.08*Math.sin(De*2.1)-.15*on),ot.rotation.z=-te*.08*Math.sin(De*1.8+.5),K>=B.nextKnock){const qe=2+Math.floor(Math.random()*3);for(let Tn=0;Tn<qe;Tn++)r.strike("cempala",{delay:Tn*.16});B.nextKnock=K+1.6+Math.random()*2.6}}const X=s.well.userData,J={phase:"idle",t:0},j=.3,vt=H=>H<.5?2*H*H:1-(-2*H+2)**2/2;function wt(){J.phase==="idle"&&(J.phase="down",J.t=0)}function Ct(H){if(J.phase==="idle")return;J.t+=H;let G=X.bucketRest;if(J.phase==="down"){const _t=Math.min(1,J.t/1.4);G=pe.lerp(X.bucketRest,j,vt(_t)),_t>=1&&(r.strike("splash"),Object.assign(J,{phase:"wait",t:0}))}else if(J.phase==="wait")G=j+.01*Math.sin(J.t*20),J.t>=.8&&Object.assign(J,{phase:"up",t:0});else{const _t=Math.min(1,J.t/1.8);G=pe.lerp(j,X.bucketRest,vt(_t)),_t>=1&&Object.assign(J,{phase:"idle",t:0})}X.bucket.position.y=G;const K=Qh-(G+.11);X.rope.scale.y=K/.5,X.rope.position.y=Qh-K/2}function Yt(H){const G=H.userData.off=!H.userData.off;for(const K of[].concat(H.userData.bulb))K.material=G?K.userData.offMat??A.bulbOff:K.userData.onMat??A.bulb;c()}let ee=0;const oe=()=>({label:r.playing?`Hentikan "${r.songTitle}"`:`Mainkan "${r.songTitle}"`,run:()=>r.toggleGendhing()}),se=()=>({label:"Ganti lagu",run:()=>u(r.nextSong())}),tt={e:H=>({label:H.userData.off?"Nyalakan lampu":"Matikan lampu",run:()=>Yt(H)})},lt={pintu:{e:H=>({label:`${H.userData.open?"Tutup":"Buka"} pintu`,run:()=>(a.toggleDoor(H),l())})},gamelan:{e:oe,q:se},gong:{e:H=>{const G=H.userData.kind;return{label:`Pukul ${G==="gong"?"gong ageng":"kempul"}`,run:()=>r.strike(G,{step:3})}},q:oe},saron:{e:H=>({label:`Pukul bilah nada ${WM(H.userData.step)}`,run:()=>r.strike("saron",{step:H.userData.step,row:b.bars.findIndex(G=>G.includes(H))})}),q:oe},kendang:{e:()=>{const H=ee%2?"tak":"dhung";return{label:`Pukul kendang (${H})`,run:()=>(r.strike("kendang",{stroke:H}),ee++)}},q:oe},wayang:{e:()=>({label:B.on?"Akhiri pertunjukan wayang":"Mulai pertunjukan wayang",run:Z})},blencong:{e:()=>({label:B.on?"Padamkan blencong":"Nyalakan blencong",run:Z})},sumur:{e:()=>({label:J.phase==="idle"?"Timba air":"Sedang menimba…",run:wt,busy:J.phase!=="idle"})},lampu:tt,robyong:tt,teplok:tt},At=new k;function Ft(H){for(let G=H;G;G=G.parent)if(G.userData.info)return G;return null}function It(){const H=n.mode==="walk";if(n.tour||H&&!n.locked||!H&&(!_||p))return null;d.setFromCamera(H?g:f,t),d.far=H?ZM:1/0;const G=d.intersectObjects(h,!0).find(I=>I.object.isMesh&&I.object.visible);let K=G?Ft(G.object):null,_t=G?.distance??1/0;if(K?.userData.info!=="pintu"){const I=Math.min(d.far,G?G.distance+.2:1/0);for(const[ot,pt]of o)if(d.ray.intersectBox(pt,At)){const St=At.distanceTo(d.ray.origin);St<=I&&St<=(H?sd:1/0)&&(K=ot,_t=St)}}return K?{object:K,id:K.userData.info,distance:_t,walking:H}:null}const Kt=fn("info-card"),ue=fn("interact-hint"),L=fn("crosshair"),at=new lg(new rn,16764779);at.visible=!1,at.material.transparent=!0,at.material.opacity=.85,i.add(at);let et=null,Q="";function nt(H){const G=lt[H.id];if(!G)return[];const K=!H.walking||H.distance<=sd;return["e","q"].filter(_t=>G[_t]).map(_t=>({key:_t.toUpperCase(),near:K,...G[_t](H.object)}))}function xt(H,G){const K=bn[H.id];Kt.replaceChildren();const _t=xe("div","info-meta");_t.append(xe("span","info-cat",K.kategori)),y.has(H.id)&&_t.append(xe("span","info-new","Baru ditemukan!")),Kt.append(_t,xe("h2","info-title",K.title),xe("p","info-jawa",K.jawa),xe("p","info-body",K.body));const I=xe("p","info-fakta");if(I.append(xe("strong","","Tahukah kamu? "),K.fakta),Kt.append(I),G.length){const ot=xe("div","info-keys");if(!G[0].near)ot.append(xe("span","far","Mendekatlah untuk berinteraksi"));else for(const pt of G){const St=xe("span",pt.busy?"busy":"");St.append(xe("kbd","",pt.key),` ${pt.label}`),ot.append(St)}Kt.append(ot)}Kt.hidden=!1}function ct(H){const G=H?.object!==et?.object;if(G&&et&&y.delete(et.id),et=H,!H){Kt.hidden=!0,ue.style.display="none",L.classList.remove("target"),at.visible=!1,Q="";return}G&&v(H.id);const K=nt(H),_t=K.length>0&&K[0].near,I=`${H.id}|${y.has(H.id)}|${K.map(ot=>`${ot.key}${ot.label}${ot.near}${ot.busy}`).join()}`;I!==Q&&(Q=I,xt(H,K)),Kt.classList.toggle("right",!H.walking&&f.x<0),L.classList.toggle("target",_t),H.walking?(ue.textContent=_t?`${bn[H.id].title} · E: ${K[0].label}`:bn[H.id].title,ue.style.display="block"):ue.style.display="none",at.visible=bn[H.id].kategori!=="Ruang",at.visible&&at.box.setFromObject(H.object)}const gt=fn("zone-toast");let Ht=null,Gt=null,P=0,M=0;function O(H){const G=QM(t.position);if(G!==Gt&&(Gt=G,P=0),P+=H,Gt!==Ht&&P>.4&&(Ht=Gt,Ht)){const K=bn[Ht],_t=v(Ht,!1);gt.replaceChildren(xe("strong","",K.title),xe("span","",K.ringkas)),_t&&gt.append(xe("em","","Ditambahkan ke jurnal")),gt.classList.add("show"),M=3.5}M>0&&(M-=H)<=0&&gt.classList.remove("show")}const Y=fn("journal"),rt=fn("journal-list"),$=fn("journal-detail");let Pt=!1,ft=null;function Lt(H){if(ft=H,$.replaceChildren(),!H){$.append(xe("h3","","Selamat menjelajah!"),xe("p","","Arahkan mouse (mode orbit) atau crosshair (mode jalan) ke bagian rumah untuk menemukan pengetahuan baru. Memasuki setiap ruang juga menambah jurnal."),xe("p","","Tekan E/Q pada gamelan, wayang, sumur, pintu, dan lampu untuk mencobanya. Q pada gamelan mengganti lagu."));return}const G=bn[H],K=xe("p","info-fakta");K.append(xe("strong","","Tahukah kamu? "),G.fakta),$.append(xe("span","info-cat",G.kategori),xe("h3","",G.title),xe("p","info-jawa",G.jawa),xe("p","",G.body),K)}function kt(){rt.replaceChildren(),fn("journal-count").textContent=`${m.size} dari ${ol.length} ditemukan`;for(const H of JM){const G=ol.filter(_t=>bn[_t].kategori===H),K=G.filter(_t=>m.has(_t)).length;rt.append(xe("h4","",`${H} (${K}/${G.length})`));for(const _t of G){const I=xe("button","journal-item");I.type="button",m.has(_t)?(I.textContent=bn[_t].title,I.classList.toggle("selected",_t===ft),I.onclick=()=>{Lt(_t),kt()}):(I.disabled=!0,I.append(xe("span","","???"),xe("small","",bn[_t].petunjuk))),rt.append(I)}}}function ht(){Pt=!0,n.locked&&n.walk.unlock(),kt(),Lt(ft),Y.hidden=!1,fn("journal-close").focus()}function bt(){Pt=!1,Y.hidden=!0}return fn("journal-close").onclick=bt,Y.addEventListener("click",H=>H.target===Y&&bt()),fn("journal-reset").onclick=()=>{m.clear(),y.clear(),x(),Ht=null,ft=null,T(),kt(),Lt(null)},T(),{get journalOpen(){return Pt},toggleJournal(){Pt?bt():ht()},closeJournal:bt,press(H){if(!et)return!1;const G=nt(et).find(K=>K.key===(H==="KeyQ"?"Q":"E"));return!G||!G.near||G.busy?!1:(G.run(),Q="",ct(et),!0)},refresh(){Q="",ct(It())},update(H){for(const G of r.drainEvents())w(G);D(H),W(H),Ct(H),O(H),ct(It())}}}const ge=i=>document.getElementById(i),Is=ge("house-viewport"),R0=ge("component-view"),Mi=new zM(R0),Mn=new X1({antialias:!0});Mn.setPixelRatio(Math.min(window.devicePixelRatio,2));Mn.shadowMap.enabled=!0;Mn.shadowMap.type=ud;Is.append(Mn.domElement);const Sn=new Rd;Sn.background=new Tt;Sn.fog=new Rc(16777215,60,190);const Xi=new Je(60,1,.05,400),fc=new Vd(14675967,7047754,1.6);Sn.add(fc);const Un=new Jl(16773590,2.6);Un.position.set(35,60,31);Un.target.position.set(0,0,6);Un.castShadow=!0;Un.shadow.mapSize.set(4096,4096);Object.assign(Un.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:1,far:180});Un.shadow.bias=-5e-4;Un.shadow.normalBias=.03;Sn.add(Un,Un.target);const Ci=eb(),ro=dM(_e(2026));Sn.add(Ci.group,ro.group);Sn.updateMatrixWorld(!0);const ms=[];Sn.traverse(i=>{i.isMesh&&i.userData.solid&&ms.push(new rn().setFromObject(i))});const Qc=new Map;for(const i of Ci.doors){const t=i.children.map(e=>e.rotation.y);for(const e of i.children)e.rotation.y=0;i.updateMatrixWorld(!0),Qc.set(i,new rn().setFromObject(i)),i.children.forEach((e,n)=>e.rotation.y=t[n]),i.updateMatrixWorld(!0)}function C0(){for(const[i,t]of Qc){const e=ms.indexOf(t);i.userData.open&&e>=0?ms.splice(e,1):!i.userData.open&&e<0&&ms.push(t)}}C0();const rd={day:{sky:11130096,hemiSky:14675967,hemi:1.6,sun:2.6,sunColor:16773590,lamp:1.5},night:{sky:857392,hemiSky:5925530,hemi:.35,sun:.3,sunColor:10466559,lamp:14}};let Vr=!1;function tu(){const i=Vr?rd.night:rd.day;Sn.background.setHex(i.sky),Sn.fog.color.setHex(i.sky),fc.color.setHex(i.hemiSky),fc.intensity=i.hemi,Un.intensity=i.sun,Un.color.setHex(i.sunColor);for(const t of[...Ci.lamps,...ro.lamps])t.userData.light.intensity=t.userData.off?0:i.lamp*(t.userData.power??1);ge("night").textContent=Vr?"Siang":"Malam"}tu();const od={orbit:"Drag kiri: putar · Drag kanan: geser · Scroll: zoom · WASD: geser.<br>Saat sudah dekat/di dalam: drag = menoleh, scroll = maju/mundur.<br>Arahkan mouse ke benda untuk info · E/Q: interaksi · J: jurnal · M: suara.",walk:"Klik layar lalu WASD: jalan · Shift: lari · Spasi: lompat · Ctrl: jongkok · Mouse: menoleh · Esc: lepas mouse.<br>Arahkan crosshair ke benda untuk info · E/Q: interaksi · J: jurnal · M: suara.",tour:"Tur otomatis berjalan. Klik tombol tur atau pilih preset untuk berhenti."},Ie=new OM(Xi,Is,ms,L0),_i=new $M,Ln=eS({scene:Sn,camera:Xi,rig:Ie,house:Ci,env:ro,audio:_i,doorBoxes:Qc,dom:Mn.domElement,onDoorsChanged:()=>N0(),onLampsChanged:()=>tu(),onSongChanged:i=>ge("song").value=i.id});for(const i of Oi)ge("song").append(new Option(i.title,i.id));ge("song").onchange=i=>{_i.setSong(i.target.value),Ln.refresh(),i.target.blur()};const nS=new Map(BM.map(i=>[i.id,i])),eu=ge("view-select");for(const{label:i,items:t}of T0){const e=document.createElement("optgroup");e.label=i,e.append(...t.map(({id:n,label:a})=>new Option(a,n))),eu.append(e)}let Hi=null;function P0(){const i=Hi?Mi.viewport:Is,t=Hi?Mi.camera:Xi,{clientWidth:e,clientHeight:n}=i;!e||!n||(t.aspect=e/n,t.updateProjectionMatrix(),Mn.setSize(e,n))}function k0(){Hi=nS.get(eu.value)??null,Ie.keys={},Ie.locked&&Ie.walk.unlock(),_i.stopAll(),Ln.closeJournal();const i=Hi!==null;ge("house-view").hidden=i,R0.hidden=!i,(i?Mi.viewport:Is).append(Mn.domElement),P0(),i&&Mi.show(Hi)}eu.addEventListener("change",k0);const D0=new ResizeObserver(P0);D0.observe(Is);D0.observe(Mi.viewport);Ea.forEach((i,t)=>{const e=document.createElement("button");e.type="button",e.textContent=`${t+1}. ${i.label}`,e.onclick=()=>Ie.goTo(i.key),ge("presets").append(e)});function L0(){const i=Ie.mode==="walk";ge("mode").textContent=i?"Mode: Jalan":"Mode: Orbit",ge("mode").classList.toggle("active",i),ge("tour").textContent=Ie.tour?"Hentikan tur":"Tur otomatis",ge("tour").classList.toggle("active",!!Ie.tour),ge("help").innerHTML=Ie.tour?od.tour:od[Ie.mode],ge("crosshair").style.display=i?"block":"none",Ln.refresh(),ge("lock-hint").style.display=i&&!Ie.locked?"block":"none"}const I0=()=>Ie.setMode(Ie.mode==="orbit"?"walk":"orbit"),U0=()=>Ie.tour?Ie.stopTour():Ie.startTour();function N0(){C0(),ge("door").textContent=Ci.doors.some(i=>i.userData.open)?"Tutup pintu":"Buka pintu",Ln.refresh()}const F0=()=>{Ci.toggleDoors(),N0()},nu=()=>{Vr=!Vr,tu()},iS=()=>{ge("hud").classList.toggle("hidden"),ge("house-view").classList.toggle("clean")},O0=()=>{_i.setMuted(!_i.muted),ge("sound").textContent=_i.muted?"Suara: mati":"Suara: nyala",ge("sound").classList.toggle("active",_i.muted)},Fa=new fs;Fa.dom.id="stats";Fa.dom.style.display="none";ge("house-view").append(Fa.dom);const Oa=document.createElement("div");Oa.id="coords";Oa.style.display="none";ge("house-view").append(Oa);const aS=()=>{const i=Fa.dom.style.display==="none";Fa.dom.style.display=i?"block":"none",Oa.style.display=i?"block":"none"},ll=new k,sS=["U","TL","T","TG","S","BD","B","BL"];function rS(){if(Oa.style.display==="none")return;const i=Xi.position;Xi.getWorldDirection(ll);const t=(pe.radToDeg(Math.atan2(ll.x,-ll.z))+360)%360;Oa.textContent=`X ${i.x.toFixed(2)}  Y ${i.y.toFixed(2)}  Z ${i.z.toFixed(2)}
Arah ${t.toFixed(0)}° ${sS[Math.round(t/45)%8]}`}let pc=!1;function oS(){Mn.domElement.toBlob(i=>{const t=document.createElement("a");t.href=URL.createObjectURL(i),t.download=`joglo-${new Date().toISOString().replace(/[:.]/g,"-")}.png`,t.click(),URL.revokeObjectURL(t.href)})}ge("mode").onclick=I0;ge("tour").onclick=U0;ge("door").onclick=F0;ge("night").onclick=nu;ge("sound").onclick=O0;ge("journal-btn").onclick=()=>Ln.toggleJournal();for(const i of document.querySelectorAll("#hud button"))i.addEventListener("click",()=>i.blur());addEventListener("keydown",i=>{if(Hi||i.target.closest?.("input, select, textarea, [contenteditable]")||i.repeat)return;if(Ln.journalOpen){(i.code==="KeyJ"||i.code==="Escape")&&Ln.closeJournal();return}if(i.code==="KeyE"||i.code==="KeyQ")return Ln.press(i.code);if(i.ctrlKey||i.metaKey||i.altKey)return;const t=Number(i.key);t>=1&&t<=Ea.length?Ie.goTo(Ea[t-1].key):i.code==="KeyF"?I0():i.code==="KeyT"?U0():i.code==="KeyP"?F0():i.code==="KeyN"?nu():i.code==="KeyH"?iS():i.code==="KeyG"?aS():i.code==="KeyC"?pc=!0:i.code==="KeyJ"?Ln.toggleJournal():i.code==="KeyM"&&O0()});let ld=performance.now();Mn.setAnimationLoop(i=>{const t=Math.min((i-ld)/1e3,.05);if(ld=i,ub(i/1e3),Hi){Mi.controls.update(),Mn.render(Mi.scene,Mi.camera);return}Ie.update(t),Ci.update(t),Ln.update(t),Mn.render(Sn,Xi),pc&&(pc=!1,oS()),Fa.update(),rS()});const mc=new URLSearchParams(location.search);mc.has("view")&&Ie.goTo(mc.get("view"),!0);mc.has("night")&&nu();L0();k0();window.__joglo={scene:Sn,camera:Xi,rig:Ie,renderer:Mn,house:Ci,env:ro,audio:_i,interactions:Ln};
