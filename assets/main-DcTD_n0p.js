(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sl="170",nd=0,Fl=1,id=2,ju=1,sd=2,Qn=3,ai=0,$t=1,Xt=2,Di=0,Ls=1,Ol=2,kl=3,Bl=4,rd=5,Yi=100,od=101,ad=102,cd=103,ld=104,hd=200,ud=201,fd=202,dd=203,cc=204,lc=205,pd=206,md=207,gd=208,_d=209,vd=210,xd=211,yd=212,Md=213,Sd=214,hc=0,uc=1,fc=2,Os=3,dc=4,pc=5,mc=6,gc=7,Ku=0,bd=1,Ed=2,Ui=0,wd=1,Td=2,Ad=3,Rd=4,Cd=5,Pd=6,Ld=7,zl="attached",Id="detached",$u=300,ks=301,Bs=302,_c=303,vc=304,Zo=306,$i=1e3,Li=1001,Go=1002,tn=1003,Zu=1004,xr=1005,mn=1006,Io=1007,ni=1008,ci=1009,Ju=1010,Qu=1011,Nr=1012,rl=1013,Zi=1014,In=1015,Vr=1016,ol=1017,al=1018,zs=1020,ef=35902,tf=1021,nf=1022,En=1023,sf=1024,rf=1025,Is=1026,Hs=1027,Gr=1028,cl=1029,of=1030,ll=1031,hl=1033,Do=33776,Uo=33777,No=33778,Fo=33779,xc=35840,yc=35841,Mc=35842,Sc=35843,bc=36196,Ec=37492,wc=37496,Tc=37808,Ac=37809,Rc=37810,Cc=37811,Pc=37812,Lc=37813,Ic=37814,Dc=37815,Uc=37816,Nc=37817,Fc=37818,Oc=37819,kc=37820,Bc=37821,Oo=36492,zc=36494,Hc=36495,af=36283,Vc=36284,Gc=36285,Wc=36286,Fr=2300,Or=2301,la=2302,Hl=2400,Vl=2401,Gl=2402,Dd=2500,Ud=0,cf=1,Xc=2,Nd=3200,Fd=3201,Jo=0,Od=1,Ti="",Ot="srgb",nn="srgb-linear",Qo="linear",St="srgb",is=7680,Wl=519,kd=512,Bd=513,zd=514,lf=515,Hd=516,Vd=517,Gd=518,Wd=519,qc=35044,Xl="300 es",ii=2e3,Wo=2001;class js{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ql=1234567;const Er=Math.PI/180,Vs=180/Math.PI;function Dn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Bt(i,e,t){return Math.max(e,Math.min(t,i))}function ul(i,e){return(i%e+e)%e}function Xd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function qd(i,e,t){return i!==e?(t-i)/(e-i):0}function wr(i,e,t){return(1-t)*i+t*e}function Yd(i,e,t,n){return wr(i,e,1-Math.exp(-t*n))}function jd(i,e=1){return e-Math.abs(ul(i,e*2)-e)}function Kd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function $d(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jd(i,e){return i+Math.random()*(e-i)}function Qd(i){return i*(.5-Math.random())}function ep(i){i!==void 0&&(ql=i);let e=ql+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function tp(i){return i*Er}function np(i){return i*Vs}function ip(i){return(i&i-1)===0&&i!==0}function sp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function op(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ln(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function _t(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const fl={DEG2RAD:Er,RAD2DEG:Vs,generateUUID:Dn,clamp:Bt,euclideanModulo:ul,mapLinear:Xd,inverseLerp:qd,lerp:wr,damp:Yd,pingpong:jd,smoothstep:Kd,smootherstep:$d,randInt:Zd,randFloat:Jd,randFloatSpread:Qd,seededRandom:ep,degToRad:tp,radToDeg:np,isPowerOfTwo:ip,ceilPowerOfTwo:sp,floorPowerOfTwo:rp,setQuaternionFromProperEuler:op,normalize:_t,denormalize:Ln};class Ce{constructor(e=0,t=0){Ce.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nt{constructor(e,t,n,s,r,o,a,c,l){nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],E=s[1],S=s[4],y=s[7],D=s[2],C=s[5],R=s[8];return r[0]=o*_+a*E+c*D,r[3]=o*m+a*S+c*C,r[6]=o*g+a*y+c*R,r[1]=l*_+h*E+u*D,r[4]=l*m+h*S+u*C,r[7]=l*g+h*y+u*R,r[2]=f*_+d*E+p*D,r[5]=f*m+d*S+p*C,r[8]=f*g+d*y+p*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ha.makeScale(e,t)),this}rotate(e){return this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ha=new nt;function hf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ap(){const i=kr("canvas");return i.style.display="block",i}const Yl={};function yr(i){i in Yl||(Yl[i]=!0,console.warn(i))}function cp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function lp(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function hp(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ft={enabled:!0,workingColorSpace:nn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===St&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===St&&(i.r=Ds(i.r),i.g=Ds(i.g),i.b=Ds(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ti?Qo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const jl=[.64,.33,.3,.6,.15,.06],Kl=[.2126,.7152,.0722],$l=[.3127,.329],Zl=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jl=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ft.define({[nn]:{primaries:jl,whitePoint:$l,transfer:Qo,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:Kl,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:jl,whitePoint:$l,transfer:St,toXYZ:Zl,fromXYZ:Jl,luminanceCoefficients:Kl,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}});let ss;class up{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ss===void 0&&(ss=kr("canvas")),ss.width=e.width,ss.height=e.height;const n=ss.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=kr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ri(t[n]/255)*255):t[n]=ri(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fp=0;class uf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Dn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ua(s[o].image)):r.push(ua(s[o]))}else r=ua(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?up.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let dp=0;class zt extends js{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,n=Li,s=Li,r=mn,o=ni,a=En,c=ci,l=zt.DEFAULT_ANISOTROPY,h=Ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Dn(),this.name="",this.source=new uf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=$u;zt.DEFAULT_ANISOTROPY=1;class pt{constructor(e=0,t=0,n=0,s=1){pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,y=(d+1)/2,D=(g+1)/2,C=(h+f)/4,R=(u+_)/4,A=(p+m)/4;return S>y&&S>D?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=C/n,r=R/n):y>D?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=A/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=A/r),this.set(n,s,r,t),this}let E=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-p)/E,this.y=(u-_)/E,this.z=(f-h)/E,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pp extends js{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new zt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new uf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends pp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ff extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class mp extends zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xt{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(u!==_||c!==f||l!==d||h!==p){let m=1-a;const g=c*f+l*d+h*p+u*_,E=g>=0?1:-1,S=1-g*g;if(S>Number.EPSILON){const D=Math.sqrt(S),C=Math.atan2(D,g*E);m=Math.sin(m*C)/D,a=Math.sin(a*C)/D}const y=a*E;if(c=c*m+f*y,l=l*m+d*y,h=h*m+p*y,u=u*m+_*y,m===1-a){const D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Bt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(e=0,t=0,n=0){k.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fa.copy(this).projectOnVector(e),this.sub(fa)}reflect(e){return this.sub(fa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Bt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fa=new k,Ql=new xt;class hi{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Kr.copy(n.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sr),$r.subVectors(this.max,sr),rs.subVectors(e.a,sr),os.subVectors(e.b,sr),as.subVectors(e.c,sr),mi.subVectors(os,rs),gi.subVectors(as,os),Fi.subVectors(rs,as);let t=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Fi.z,Fi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Fi.z,0,-Fi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Fi.y,Fi.x,0];return!da(t,rs,os,as,$r)||(t=[1,0,0,0,1,0,0,0,1],!da(t,rs,os,as,$r))?!1:(Zr.crossVectors(mi,gi),t=[Zr.x,Zr.y,Zr.z],da(t,rs,os,as,$r))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yn=[new k,new k,new k,new k,new k,new k,new k,new k],Rn=new k,Kr=new hi,rs=new k,os=new k,as=new k,mi=new k,gi=new k,Fi=new k,sr=new k,$r=new k,Zr=new k,Oi=new k;function da(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);const a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),c=e.dot(Oi),l=t.dot(Oi),h=n.dot(Oi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const gp=new hi,rr=new k,pa=new k;class Hn{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):gp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rr.subVectors(e,this.center);const t=rr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rr.copy(e.center).add(pa)),this.expandByPoint(rr.copy(e.center).sub(pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const jn=new k,ma=new k,Jr=new k,_i=new k,ga=new k,Qr=new k,_a=new k;class ea{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,jn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=jn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(jn.copy(this.origin).addScaledVector(this.direction,t),jn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ma.copy(e).add(t).multiplyScalar(.5),Jr.copy(t).sub(e).normalize(),_i.copy(this.origin).sub(ma);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Jr),a=_i.dot(this.direction),c=-_i.dot(Jr),l=_i.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ma).addScaledVector(Jr,f),d}intersectSphere(e,t){jn.subVectors(e.center,this.origin);const n=jn.dot(this.direction),s=jn.dot(jn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,jn)!==null}intersectTriangle(e,t,n,s,r){ga.subVectors(t,e),Qr.subVectors(n,e),_a.crossVectors(ga,Qr);let o=this.direction.dot(_a),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;_i.subVectors(this.origin,e);const c=a*this.direction.dot(Qr.crossVectors(_i,Qr));if(c<0)return null;const l=a*this.direction.dot(ga.cross(_i));if(l<0||c+l>o)return null;const h=-a*_i.dot(_a);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/cs.setFromMatrixColumn(e,0).length(),r=1/cs.setFromMatrixColumn(e,1).length(),o=1/cs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_p,e,vp)}lookAt(e,t,n){const s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),vi.crossVectors(n,hn),vi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),vi.crossVectors(n,hn)),vi.normalize(),eo.crossVectors(hn,vi),s[0]=vi.x,s[4]=eo.x,s[8]=hn.x,s[1]=vi.y,s[5]=eo.y,s[9]=hn.y,s[2]=vi.z,s[6]=eo.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],E=n[3],S=n[7],y=n[11],D=n[15],C=s[0],R=s[4],A=s[8],M=s[12],v=s[1],x=s[5],T=s[9],P=s[13],U=s[2],L=s[6],O=s[10],z=s[14],B=s[3],ce=s[7],le=s[11],ae=s[15];return r[0]=o*C+a*v+c*U+l*B,r[4]=o*R+a*x+c*L+l*ce,r[8]=o*A+a*T+c*O+l*le,r[12]=o*M+a*P+c*z+l*ae,r[1]=h*C+u*v+f*U+d*B,r[5]=h*R+u*x+f*L+d*ce,r[9]=h*A+u*T+f*O+d*le,r[13]=h*M+u*P+f*z+d*ae,r[2]=p*C+_*v+m*U+g*B,r[6]=p*R+_*x+m*L+g*ce,r[10]=p*A+_*T+m*O+g*le,r[14]=p*M+_*P+m*z+g*ae,r[3]=E*C+S*v+y*U+D*B,r[7]=E*R+S*x+y*L+D*ce,r[11]=E*A+S*T+y*O+D*le,r[15]=E*M+S*P+y*z+D*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15];return p*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+g*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],E=u*m*l-_*f*l+_*c*d-a*m*d-u*c*g+a*f*g,S=p*f*l-h*m*l-p*c*d+o*m*d+h*c*g-o*f*g,y=h*_*l-p*u*l+p*a*d-o*_*d-h*a*g+o*u*g,D=p*u*c-h*_*c-p*a*f+o*_*f+h*a*m-o*u*m,C=t*E+n*S+s*y+r*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return e[0]=E*R,e[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*g-n*f*g)*R,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*g+n*c*g)*R,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*R,e[4]=S*R,e[5]=(h*m*r-p*f*r+p*s*d-t*m*d-h*s*g+t*f*g)*R,e[6]=(p*c*r-o*m*r-p*s*l+t*m*l+o*s*g-t*c*g)*R,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*R,e[8]=y*R,e[9]=(p*u*r-h*_*r-p*n*d+t*_*d+h*n*g-t*u*g)*R,e[10]=(o*_*r-p*a*r+p*n*l-t*_*l-o*n*g+t*a*g)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*R,e[12]=D*R,e[13]=(h*_*s-p*u*s+p*n*f-t*_*f-h*n*m+t*u*m)*R,e[14]=(p*a*s-o*_*s-p*n*c+t*_*c+o*n*m-t*a*m)*R,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*R,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,_=o*h,m=o*u,g=a*u,E=c*l,S=c*h,y=c*u,D=n.x,C=n.y,R=n.z;return s[0]=(1-(_+g))*D,s[1]=(d+y)*D,s[2]=(p-S)*D,s[3]=0,s[4]=(d-y)*C,s[5]=(1-(f+g))*C,s[6]=(m+E)*C,s[7]=0,s[8]=(p+S)*R,s[9]=(m-E)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=cs.set(s[0],s[1],s[2]).length();const o=cs.set(s[4],s[5],s[6]).length(),a=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Cn.copy(this);const l=1/r,h=1/o,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=ii){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,p;if(a===ii)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Wo)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h;let p,_;if(a===ii)p=(o+r)*u,_=-2*u;else if(a===Wo)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const cs=new k,Cn=new Qe,_p=new k(0,0,0),vp=new k(1,1,1),vi=new k,eo=new k,hn=new k,eh=new Qe,th=new xt;class Tn{constructor(e=0,t=0,n=0,s=Tn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Bt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Bt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return th.setFromEuler(this),this.setFromQuaternion(th,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Tn.DEFAULT_ORDER="XYZ";class df{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xp=0;const nh=new k,ls=new xt,Kn=new Qe,to=new k,or=new k,yp=new k,Mp=new xt,ih=new k(1,0,0),sh=new k(0,1,0),rh=new k(0,0,1),oh={type:"added"},Sp={type:"removed"},hs={type:"childadded",child:null},va={type:"childremoved",child:null};class wt extends js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Dn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new k,t=new Tn,n=new xt,s=new k(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new nt}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new df,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.multiply(ls),this}rotateOnWorldAxis(e,t){return ls.setFromAxisAngle(e,t),this.quaternion.premultiply(ls),this}rotateX(e){return this.rotateOnAxis(ih,e)}rotateY(e){return this.rotateOnAxis(sh,e)}rotateZ(e){return this.rotateOnAxis(rh,e)}translateOnAxis(e,t){return nh.copy(e).applyQuaternion(this.quaternion),this.position.add(nh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ih,e)}translateY(e){return this.translateOnAxis(sh,e)}translateZ(e){return this.translateOnAxis(rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?to.copy(e):to.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kn.lookAt(or,to,this.up):Kn.lookAt(to,or,this.up),this.quaternion.setFromRotationMatrix(Kn),s&&(Kn.extractRotation(s.matrixWorld),ls.setFromRotationMatrix(Kn),this.quaternion.premultiply(ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oh),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sp),va.child=e,this.dispatchEvent(va),va.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oh),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(or,Mp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}wt.DEFAULT_UP=new k(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new k,$n=new k,xa=new k,Zn=new k,us=new k,fs=new k,ah=new k,ya=new k,Ma=new k,Sa=new k,ba=new pt,Ea=new pt,wa=new pt;class bn{constructor(e=new k,t=new k,n=new k){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Pn.subVectors(e,t),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Pn.subVectors(s,t),$n.subVectors(n,t),xa.subVectors(e,t);const o=Pn.dot(Pn),a=Pn.dot($n),c=Pn.dot(xa),l=$n.dot($n),h=$n.dot(xa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(o,Zn.y),c.addScaledVector(a,Zn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return ba.setScalar(0),Ea.setScalar(0),wa.setScalar(0),ba.fromBufferAttribute(e,t),Ea.fromBufferAttribute(e,n),wa.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(ba,r.x),o.addScaledVector(Ea,r.y),o.addScaledVector(wa,r.z),o}static isFrontFacing(e,t,n,s){return Pn.subVectors(n,t),$n.subVectors(e,t),Pn.cross($n).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Pn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;us.subVectors(s,n),fs.subVectors(r,n),ya.subVectors(e,n);const c=us.dot(ya),l=fs.dot(ya);if(c<=0&&l<=0)return t.copy(n);Ma.subVectors(e,s);const h=us.dot(Ma),u=fs.dot(Ma);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(us,o);Sa.subVectors(e,r);const d=us.dot(Sa),p=fs.dot(Sa);if(p>=0&&d<=p)return t.copy(r);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(fs,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return ah.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(ah,a);const g=1/(m+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(us,o).addScaledVector(fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},no={h:0,s:0,l:0};function Ta(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ft.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=ft.workingColorSpace){return this.r=e,this.g=t,this.b=n,ft.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=ft.workingColorSpace){if(e=ul(e,1),t=Bt(t,0,1),n=Bt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ta(o,r,e+1/3),this.g=Ta(o,r,e),this.b=Ta(o,r,e-1/3)}return ft.toWorkingColorSpace(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){const n=pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ri(e.r),this.g=ri(e.g),this.b=ri(e.b),this}copyLinearToSRGB(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return ft.fromWorkingColorSpace(jt.copy(this),e),Math.round(Bt(jt.r*255,0,255))*65536+Math.round(Bt(jt.g*255,0,255))*256+Math.round(Bt(jt.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ft.workingColorSpace){ft.fromWorkingColorSpace(jt.copy(this),t);const n=jt.r,s=jt.g,r=jt.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ft.workingColorSpace){return ft.fromWorkingColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=Ot){ft.fromWorkingColorSpace(jt.copy(this),e);const t=jt.r,n=jt.g,s=jt.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(no);const n=wr(xi.h,no.h,t),s=wr(xi.s,no.s,t),r=wr(xi.l,no.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const jt=new je;je.NAMES=pf;let bp=0;class gn extends js{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Dn(),this.name="",this.blending=Ls,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cc,this.blendDst=lc,this.blendEquation=Yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cc&&(n.blendSrc=this.blendSrc),this.blendDst!==lc&&(n.blendDst=this.blendDst),this.blendEquation!==Yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Dt extends gn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new k,io=new Ce;class Lt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qc,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)io.fromBufferAttribute(this,t),io.applyMatrix3(e),this.setXY(t,io.x,io.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ln(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ln(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ln(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ln(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==qc&&(e.usage=this.usage),e}}class mf extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class gf extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class dt extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ep=0;const xn=new Qe,Aa=new wt,ds=new k,un=new hi,ar=new hi,Gt=new k;class Rt extends js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Dn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hf(e)?gf:mf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Aa.lookAt(e),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new dt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Gt.addVectors(un.min,ar.min),un.expandByPoint(Gt),Gt.addVectors(un.max,ar.max),un.expandByPoint(Gt)):(un.expandByPoint(ar.min),un.expandByPoint(ar.max))}un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Gt.fromBufferAttribute(a,l),c&&(ds.fromBufferAttribute(e,l),Gt.add(ds)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new k,c[A]=new k;const l=new k,h=new k,u=new k,f=new Ce,d=new Ce,p=new Ce,_=new k,m=new k;function g(A,M,v){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const x=1/(d.x*p.y-p.x*d.y);isFinite(x)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(x),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(x),a[A].add(_),a[M].add(_),a[v].add(_),c[A].add(m),c[M].add(m),c[v].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let A=0,M=E.length;A<M;++A){const v=E[A],x=v.start,T=v.count;for(let P=x,U=x+T;P<U;P+=3)g(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const S=new k,y=new k,D=new k,C=new k;function R(A){D.fromBufferAttribute(s,A),C.copy(D);const M=a[A];S.copy(M),S.sub(D.multiplyScalar(D.dot(M))).normalize(),y.crossVectors(C,M);const x=y.dot(c[A])<0?-1:1;o.setXYZW(A,S.x,S.y,S.z,x)}for(let A=0,M=E.length;A<M;++A){const v=E[A],x=v.start,T=v.count;for(let P=x,U=x+T;P<U;P+=3)R(e.getX(P+0)),R(e.getX(P+1)),R(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new k,r=new k,o=new k,a=new k,c=new k,l=new k,h=new k,u=new k;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Lt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ch=new Qe,ki=new ea,so=new Hn,lh=new k,ro=new k,oo=new k,ao=new k,Ra=new k,co=new k,hh=new k,lo=new k;class mt extends wt{constructor(e=new Rt,t=new Dt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Ra.fromBufferAttribute(u,e),o?co.addScaledVector(Ra,h):co.addScaledVector(Ra.sub(t),h))}t.add(co)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),ki.copy(e.ray).recast(e.near),!(so.containsPoint(ki.origin)===!1&&(ki.intersectSphere(so,lh)===null||ki.origin.distanceToSquared(lh)>(e.far-e.near)**2))&&(ch.copy(r).invert(),ki.copy(e.ray).applyMatrix4(ch),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ki)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],E=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,D=S;y<D;y+=3){const C=a.getX(y),R=a.getX(y+1),A=a.getX(y+2);s=ho(this,g,e,n,l,h,u,C,R,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const E=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=ho(this,o,e,n,l,h,u,E,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],E=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let y=E,D=S;y<D;y+=3){const C=y,R=y+1,A=y+2;s=ho(this,g,e,n,l,h,u,C,R,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const E=m,S=m+1,y=m+2;s=ho(this,o,e,n,l,h,u,E,S,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function wp(i,e,t,n,s,r,o,a){let c;if(e.side===$t?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ai,a),c===null)return null;lo.copy(a),lo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(lo);return l<t.near||l>t.far?null:{distance:l,point:lo.clone(),object:i}}function ho(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ro),i.getVertexPosition(c,oo),i.getVertexPosition(l,ao);const h=wp(i,e,t,n,ro,oo,ao,hh);if(h){const u=new k;bn.getBarycoord(hh,ro,oo,ao,u),s&&(h.uv=bn.getInterpolatedAttribute(s,a,c,l,u,new Ce)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,c,l,u,new Ce)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,c,l,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new k,materialIndex:0};bn.getNormal(ro,oo,ao,f.normal),h.face=f,h.barycoord=u}return h}class ts extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new dt(l,3)),this.setAttribute("normal",new dt(h,3)),this.setAttribute("uv",new dt(u,2));function p(_,m,g,E,S,y,D,C,R,A,M){const v=y/R,x=D/A,T=y/2,P=D/2,U=C/2,L=R+1,O=A+1;let z=0,B=0;const ce=new k;for(let le=0;le<O;le++){const ae=le*x-P;for(let ge=0;ge<L;ge++){const Ae=ge*v-T;ce[_]=Ae*E,ce[m]=ae*S,ce[g]=U,l.push(ce.x,ce.y,ce.z),ce[_]=0,ce[m]=0,ce[g]=C>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(ge/R),u.push(1-le/A),z+=1}}for(let le=0;le<A;le++)for(let ae=0;ae<R;ae++){const ge=f+ae+L*le,Ae=f+ae+L*(le+1),ee=f+(ae+1)+L*(le+1),J=f+(ae+1)+L*le;c.push(ge,Ae,J),c.push(Ae,ee,J),B+=6}a.addGroup(d,B,M),d+=B,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Gs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Qt(i){const e={};for(let t=0;t<i.length;t++){const n=Gs(i[t]);for(const s in n)e[s]=n[s]}return e}function Tp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _f(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ft.workingColorSpace}const Ap={clone:Gs,merge:Qt};var Rp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class li extends gn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rp,this.fragmentShader=Cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Gs(e.uniforms),this.uniformsGroups=Tp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class vf extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=ii}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yi=new k,uh=new Ce,fh=new Ce;class en extends vf{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(yi.x,yi.y).multiplyScalar(-e/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-e/yi.z)}getViewSize(e,t){return this.getViewBounds(e,uh,fh),t.subVectors(fh,uh)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ps=-90,ms=1;class Pp extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new en(ps,ms,e,t);s.layers=this.layers,this.add(s);const r=new en(ps,ms,e,t);r.layers=this.layers,this.add(r);const o=new en(ps,ms,e,t);o.layers=this.layers,this.add(o);const a=new en(ps,ms,e,t);a.layers=this.layers,this.add(a);const c=new en(ps,ms,e,t);c.layers=this.layers,this.add(c);const l=new en(ps,ms,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class xf extends zt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Lp extends Ji{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new li({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Di});r.uniforms.tEquirect.value=t;const o=new mt(s,r),a=t.minFilter;return t.minFilter===ni&&(t.minFilter=mn),new Pp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ca=new k,Ip=new k,Dp=new nt;class Wi{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ca.subVectors(n,t).cross(Ip.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Dp.getNormalMatrix(e),s=this.coplanarPoint(Ca).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new Hn,uo=new k;class dl{constructor(e=new Wi,t=new Wi,n=new Wi,s=new Wi,r=new Wi,o=new Wi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],_=s[10],m=s[11],g=s[12],E=s[13],S=s[14],y=s[15];if(n[0].setComponents(c-r,f-l,m-d,y-g).normalize(),n[1].setComponents(c+r,f+l,m+d,y+g).normalize(),n[2].setComponents(c+o,f+h,m+p,y+E).normalize(),n[3].setComponents(c-o,f-h,m-p,y-E).normalize(),n[4].setComponents(c-a,f-u,m-_,y-S).normalize(),t===ii)n[5].setComponents(c+a,f+u,m+_,y+S).normalize();else if(t===Wo)n[5].setComponents(a,u,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(uo.x=s.normal.x>0?e.max.x:e.min.x,uo.y=s.normal.y>0?e.max.y:e.min.y,uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(uo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yf(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Up(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class An extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const E=g*f-o;for(let S=0;S<l;S++){const y=S*u-r;p.push(y,-E,0),_.push(0,0,1),m.push(S/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let E=0;E<a;E++){const S=E+l*g,y=E+l*(g+1),D=E+1+l*(g+1),C=E+1+l*g;d.push(S,y,C),d.push(y,D,C)}this.setIndex(d),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.widthSegments,e.heightSegments)}}var Np=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jp=`#ifdef USE_IRIDESCENCE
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
#endif`,Kp=`#ifdef USE_BUMPMAP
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sm=`#define PI 3.141592653589793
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
} // validated`,rm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,om=`vec3 transformedNormal = objectNormal;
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
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",fm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ym=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tm=`uniform bool receiveShadow;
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
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Dm=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,Nm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Om=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,km=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Km=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`#ifdef USE_MORPHTARGETS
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
#endif`,Zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,s0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x0=`float getShadowMask() {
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
}`,y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,V0=`#define DISTANCE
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
}`,G0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,j0=`#include <common>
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
}`,K0=`uniform vec3 diffuse;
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
}`,$0=`#define LAMBERT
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
}`,Z0=`#define LAMBERT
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
}`,J0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,sg=`#define STANDARD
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
}`,rg=`#define STANDARD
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
}`,og=`#define TOON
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
}`,ag=`#define TOON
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
}`,cg=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,hg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,fg=`uniform float rotation;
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
}`,dg=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Np,alphahash_pars_fragment:Fp,alphamap_fragment:Op,alphamap_pars_fragment:kp,alphatest_fragment:Bp,alphatest_pars_fragment:zp,aomap_fragment:Hp,aomap_pars_fragment:Vp,batching_pars_vertex:Gp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:qp,bsdfs:Yp,iridescence_fragment:jp,bumpmap_pars_fragment:Kp,clipping_planes_fragment:$p,clipping_planes_pars_fragment:Zp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:Qp,color_fragment:em,color_pars_fragment:tm,color_pars_vertex:nm,color_vertex:im,common:sm,cube_uv_reflection_fragment:rm,defaultnormal_vertex:om,displacementmap_pars_vertex:am,displacementmap_vertex:cm,emissivemap_fragment:lm,emissivemap_pars_fragment:hm,colorspace_fragment:um,colorspace_pars_fragment:fm,envmap_fragment:dm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Am,envmap_vertex:_m,fog_vertex:vm,fog_pars_vertex:xm,fog_fragment:ym,fog_pars_fragment:Mm,gradientmap_pars_fragment:Sm,lightmap_pars_fragment:bm,lights_lambert_fragment:Em,lights_lambert_pars_fragment:wm,lights_pars_begin:Tm,lights_toon_fragment:Rm,lights_toon_pars_fragment:Cm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Im,lights_physical_pars_fragment:Dm,lights_fragment_begin:Um,lights_fragment_maps:Nm,lights_fragment_end:Fm,logdepthbuf_fragment:Om,logdepthbuf_pars_fragment:km,logdepthbuf_pars_vertex:Bm,logdepthbuf_vertex:zm,map_fragment:Hm,map_pars_fragment:Vm,map_particle_fragment:Gm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:qm,morphinstance_vertex:Ym,morphcolor_vertex:jm,morphnormal_vertex:Km,morphtarget_pars_vertex:$m,morphtarget_vertex:Zm,normal_fragment_begin:Jm,normal_fragment_maps:Qm,normal_pars_fragment:e0,normal_pars_vertex:t0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:s0,clearcoat_normal_fragment_maps:r0,clearcoat_pars_fragment:o0,iridescence_pars_fragment:a0,opaque_fragment:c0,packing:l0,premultiplied_alpha_fragment:h0,project_vertex:u0,dithering_fragment:f0,dithering_pars_fragment:d0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:_0,shadowmap_vertex:v0,shadowmask_pars_fragment:x0,skinbase_vertex:y0,skinning_pars_vertex:M0,skinning_vertex:S0,skinnormal_vertex:b0,specularmap_fragment:E0,specularmap_pars_fragment:w0,tonemapping_fragment:T0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:I0,worldpos_vertex:D0,background_vert:U0,background_frag:N0,backgroundCube_vert:F0,backgroundCube_frag:O0,cube_vert:k0,cube_frag:B0,depth_vert:z0,depth_frag:H0,distanceRGBA_vert:V0,distanceRGBA_frag:G0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:q0,linedashed_frag:Y0,meshbasic_vert:j0,meshbasic_frag:K0,meshlambert_vert:$0,meshlambert_frag:Z0,meshmatcap_vert:J0,meshmatcap_frag:Q0,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:og,meshtoon_frag:ag,points_vert:cg,points_frag:lg,shadow_vert:hg,shadow_frag:ug,sprite_vert:fg,sprite_frag:dg},Ne={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},kn={basic:{uniforms:Qt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Qt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Qt([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Qt([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Qt([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new je(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Qt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Qt([Ne.points,Ne.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Qt([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Qt([Ne.common,Ne.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Qt([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Qt([Ne.sprite,Ne.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:Qt([Ne.common,Ne.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:Qt([Ne.lights,Ne.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};kn.physical={uniforms:Qt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const fo={r:0,b:0,g:0},zi=new Tn,pg=new Qe;function mg(i,e,t,n,s,r,o){const a=new je(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(E){let S=E.isScene===!0?E.background:null;return S&&S.isTexture&&(S=(E.backgroundBlurriness>0?t:e).get(S)),S}function _(E){let S=!1;const y=p(E);y===null?g(a,c):y&&y.isColor&&(g(y,1),S=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,S){const y=p(S);y&&(y.isCubeTexture||y.mapping===Zo)?(h===void 0&&(h=new mt(new ts(1,1,1),new li({name:"BackgroundCubeMaterial",uniforms:Gs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),zi.copy(S.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(zi)),h.material.toneMapped=ft.getTransfer(y.colorSpace)!==St,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new mt(new An(2,2),new li({name:"BackgroundMaterial",uniforms:Gs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ft.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function g(E,S){E.getRGB(fo,_f(i)),n.buffers.color.setClear(fo.r,fo.g,fo.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),c=S,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,g(a,c)},render:_,addToRenderList:m}}function gg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(v,x,T,P,U){let L=!1;const O=u(P,T,x);r!==O&&(r=O,l(r.object)),L=d(v,P,T,U),L&&p(v,P,T,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,y(v,x,T,P),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,x,T){const P=T.wireframe===!0;let U=n[v.id];U===void 0&&(U={},n[v.id]=U);let L=U[x.id];L===void 0&&(L={},U[x.id]=L);let O=L[P];return O===void 0&&(O=f(c()),L[P]=O),O}function f(v){const x=[],T=[],P=[];for(let U=0;U<t;U++)x[U]=0,T[U]=0,P[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:T,attributeDivisors:P,object:v,attributes:{},index:null}}function d(v,x,T,P){const U=r.attributes,L=x.attributes;let O=0;const z=T.getAttributes();for(const B in z)if(z[B].location>=0){const le=U[B];let ae=L[B];if(ae===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),le===void 0||le.attribute!==ae||ae&&le.data!==ae.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function p(v,x,T,P){const U={},L=x.attributes;let O=0;const z=T.getAttributes();for(const B in z)if(z[B].location>=0){let le=L[B];le===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(le=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(le=v.instanceColor));const ae={};ae.attribute=le,le&&le.data&&(ae.data=le.data),U[B]=ae,O++}r.attributes=U,r.attributesNum=O,r.index=P}function _(){const v=r.newAttributes;for(let x=0,T=v.length;x<T;x++)v[x]=0}function m(v){g(v,0)}function g(v,x){const T=r.newAttributes,P=r.enabledAttributes,U=r.attributeDivisors;T[v]=1,P[v]===0&&(i.enableVertexAttribArray(v),P[v]=1),U[v]!==x&&(i.vertexAttribDivisor(v,x),U[v]=x)}function E(){const v=r.newAttributes,x=r.enabledAttributes;for(let T=0,P=x.length;T<P;T++)x[T]!==v[T]&&(i.disableVertexAttribArray(T),x[T]=0)}function S(v,x,T,P,U,L,O){O===!0?i.vertexAttribIPointer(v,x,T,U,L):i.vertexAttribPointer(v,x,T,P,U,L)}function y(v,x,T,P){_();const U=P.attributes,L=T.getAttributes(),O=x.defaultAttributeValues;for(const z in L){const B=L[z];if(B.location>=0){let ce=U[z];if(ce===void 0&&(z==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),z==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor)),ce!==void 0){const le=ce.normalized,ae=ce.itemSize,ge=e.get(ce);if(ge===void 0)continue;const Ae=ge.buffer,ee=ge.type,J=ge.bytesPerElement,te=ee===i.INT||ee===i.UNSIGNED_INT||ce.gpuType===rl;if(ce.isInterleavedBufferAttribute){const Y=ce.data,K=Y.stride,ne=ce.offset;if(Y.isInstancedInterleavedBuffer){for(let me=0;me<B.locationSize;me++)g(B.location+me,Y.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let me=0;me<B.locationSize;me++)m(B.location+me);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let me=0;me<B.locationSize;me++)S(B.location+me,ae/B.locationSize,ee,le,K*J,(ne+ae/B.locationSize*me)*J,te)}else{if(ce.isInstancedBufferAttribute){for(let Y=0;Y<B.locationSize;Y++)g(B.location+Y,ce.meshPerAttribute);v.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Y=0;Y<B.locationSize;Y++)m(B.location+Y);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let Y=0;Y<B.locationSize;Y++)S(B.location+Y,ae/B.locationSize,ee,le,ae*J,ae/B.locationSize*Y*J,te)}}else if(O!==void 0){const le=O[z];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(B.location,le);break;case 3:i.vertexAttrib3fv(B.location,le);break;case 4:i.vertexAttrib4fv(B.location,le);break;default:i.vertexAttrib1fv(B.location,le)}}}}E()}function D(){A();for(const v in n){const x=n[v];for(const T in x){const P=x[T];for(const U in P)h(P[U].object),delete P[U];delete x[T]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;const x=n[v.id];for(const T in x){const P=x[T];for(const U in P)h(P[U].object),delete P[U];delete x[T]}delete n[v.id]}function R(v){for(const x in n){const T=n[x];if(T[v.id]===void 0)continue;const P=T[v.id];for(const U in P)h(P[U].object),delete P[U];delete T[v.id]}}function A(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:E}}function _g(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*f[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function vg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==En&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const A=R===Vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ci&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==In&&!A)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=p>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:E,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:D,maxSamples:C}}function xg(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Wi,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const E=r?0:n,S=E*4;let y=g.clippingState||null;c.value=y,y=h(p,f,S,d);for(let D=0;D!==S;++D)y[D]=t[D];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,p!==!0||m===null){const g=d+_*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=d;S!==_;++S,y+=4)o.copy(u[S]).applyMatrix4(E,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function yg(i){let e=new WeakMap;function t(o,a){return a===_c?o.mapping=ks:a===vc&&(o.mapping=Bs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===_c||a===vc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Lp(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class pl extends vf{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const As=4,dh=[.125,.215,.35,.446,.526,.582],ji=20,Pa=new pl,ph=new je;let La=null,Ia=0,Da=0,Ua=!1;const Xi=(1+Math.sqrt(5))/2,gs=1/Xi,mh=[new k(-Xi,gs,0),new k(Xi,gs,0),new k(-gs,0,Xi),new k(gs,0,Xi),new k(0,Xi,-gs),new k(0,Xi,gs),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class gh{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(La,Ia,Da),this._renderer.xr.enabled=Ua,e.scissorTest=!1,po(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),La=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Vr,format:En,colorSpace:nn,depthBuffer:!1},s=_h(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_h(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(r)),this._blurMaterial=Sg(r,e,t)}return s}_compileMaterial(e){const t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Pa)}_sceneToCubeUV(e,t,n,s){const a=new en(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(ph),h.toneMapping=Ui,h.autoClear=!1;const d=new Dt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),p=new mt(new ts,d);let _=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,_=!0):(d.color.copy(ph),_=!0);for(let g=0;g<6;g++){const E=g%3;E===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):E===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));const S=this._cubeSize;po(s,E*S,g>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===ks||e.mapping===Bs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;po(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Pa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=mh[(s-r-1)%mh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new mt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ji-1),_=r/p,m=isFinite(r)?1+Math.floor(h*_):ji;m>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ji}`);const g=[];let E=0;for(let R=0;R<ji;++R){const A=R/_,M=Math.exp(-A*A/2);g.push(M),R===0?E+=M:R<m&&(E+=2*M)}for(let R=0;R<g.length;R++)g[R]=g[R]/E;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=p,f.mipInt.value=S-n;const y=this._sizeLods[s],D=3*y*(s>S-As?s-S+As:0),C=4*(this._cubeSize-y);po(t,D,C,3*y,2*y),c.setRenderTarget(t),c.render(u,Pa)}}function Mg(i){const e=[],t=[],n=[];let s=i;const r=i-As+1+dh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-As?c=dh[o-i+As-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,_=3,m=2,g=1,E=new Float32Array(_*p*d),S=new Float32Array(m*p*d),y=new Float32Array(g*p*d);for(let C=0;C<d;C++){const R=C%3*2/3-1,A=C>2?0:-1,M=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];E.set(M,_*p*C),S.set(f,m*p*C);const v=[C,C,C,C,C,C];y.set(v,g*p*C)}const D=new Rt;D.setAttribute("position",new Lt(E,_)),D.setAttribute("uv",new Lt(S,m)),D.setAttribute("faceIndex",new Lt(y,g)),e.push(D),s>As&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function _h(i,e,t){const n=new Ji(i,e,t);return n.texture.mapping=Zo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function po(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Sg(i,e,t){const n=new Float32Array(ji),s=new k(0,1,0);return new li({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function vh(){return new li({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Di,depthTest:!1,depthWrite:!1})}function xh(){return new li({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Di,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function bg(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===_c||c===vc,h=c===ks||c===Bs;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new gh(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new gh(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Eg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function wg(i,e,t,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);for(const p in f.morphAttributes){const _=f.morphAttributes[p];for(let m=0,g=_.length;m<g;m++)e.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const _=d[p];for(let m=0,g=_.length;m<g;m++)e.update(_[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,p=u.attributes.position;let _=0;if(d!==null){const E=d.array;_=d.version;for(let S=0,y=E.length;S<y;S+=3){const D=E[S+0],C=E[S+1],R=E[S+2];f.push(D,C,C,R,R,D)}}else if(p!==void 0){const E=p.array;_=p.version;for(let S=0,y=E.length/3-1;S<y;S+=3){const D=S+0,C=S+1,R=S+2;f.push(D,C,C,R,R,D)}}else return;const m=new(hf(f)?gf:mf)(f,1);m.version=_;const g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Tg(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,n,1)}function u(f,d,p,_){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let g=0;for(let E=0;E<p;E++)g+=d[E]*_[E];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ag(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Rg(i,e,t){const n=new WeakMap,s=new pt;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let M=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,D=1;y>e.maxTextureSize&&(D=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const C=new Float32Array(y*D*4*u),R=new ff(C,y,D,u);R.type=In,R.needsUpdate=!0;const A=S*4;for(let v=0;v<u;v++){const x=m[v],T=g[v],P=E[v],U=y*D*4*v;for(let L=0;L<x.count;L++){const O=L*A;d===!0&&(s.fromBufferAttribute(x,L),C[U+O+0]=s.x,C[U+O+1]=s.y,C[U+O+2]=s.z,C[U+O+3]=0),p===!0&&(s.fromBufferAttribute(T,L),C[U+O+4]=s.x,C[U+O+5]=s.y,C[U+O+6]=s.z,C[U+O+7]=0),_===!0&&(s.fromBufferAttribute(P,L),C[U+O+8]=s.x,C[U+O+9]=s.y,C[U+O+10]=s.z,C[U+O+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Ce(y,D)},n.set(a,f),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Cg(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class Mf extends zt{constructor(e,t,n,s,r,o,a,c,l,h=Is){if(h!==Is&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Is&&(n=Zi),n===void 0&&h===Hs&&(n=zs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:tn,this.minFilter=c!==void 0?c:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Sf=new zt,yh=new Mf(1,1),bf=new ff,Ef=new mp,wf=new xf,Mh=[],Sh=[],bh=new Float32Array(16),Eh=new Float32Array(9),wh=new Float32Array(4);function Ks(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ta(i,e){let t=Sh[e];t===void 0&&(t=new Int32Array(e),Sh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Lg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function Ug(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),Vt(t,n)}}function Ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;Eh.set(n),i.uniformMatrix3fv(this.addr,!1,Eh),Vt(t,n)}}function Fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Ht(t,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),Vt(t,n)}}function Og(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Bg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Hg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Gg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Xg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yh.compareFunction=lf,r=yh):r=Sf,t.setTexture2D(e||r,s)}function qg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ef,s)}function Yg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||wf,s)}function jg(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bf,s)}function Kg(i){switch(i){case 5126:return Pg;case 35664:return Lg;case 35665:return Ig;case 35666:return Dg;case 35674:return Ug;case 35675:return Ng;case 35676:return Fg;case 5124:case 35670:return Og;case 35667:case 35671:return kg;case 35668:case 35672:return Bg;case 35669:case 35673:return zg;case 5125:return Hg;case 36294:return Vg;case 36295:return Gg;case 36296:return Wg;case 35678:case 36198:case 36298:case 36306:case 35682:return Xg;case 35679:case 36299:case 36307:return qg;case 35680:case 36300:case 36308:case 36293:return Yg;case 36289:case 36303:case 36311:case 36292:return jg}}function $g(i,e){i.uniform1fv(this.addr,e)}function Zg(i,e){const t=Ks(e,this.size,2);i.uniform2fv(this.addr,t)}function Jg(i,e){const t=Ks(e,this.size,3);i.uniform3fv(this.addr,t)}function Qg(i,e){const t=Ks(e,this.size,4);i.uniform4fv(this.addr,t)}function e_(i,e){const t=Ks(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function t_(i,e){const t=Ks(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function n_(i,e){const t=Ks(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function i_(i,e){i.uniform1iv(this.addr,e)}function s_(i,e){i.uniform2iv(this.addr,e)}function r_(i,e){i.uniform3iv(this.addr,e)}function o_(i,e){i.uniform4iv(this.addr,e)}function a_(i,e){i.uniform1uiv(this.addr,e)}function c_(i,e){i.uniform2uiv(this.addr,e)}function l_(i,e){i.uniform3uiv(this.addr,e)}function h_(i,e){i.uniform4uiv(this.addr,e)}function u_(i,e,t){const n=this.cache,s=e.length,r=ta(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Sf,r[o])}function f_(i,e,t){const n=this.cache,s=e.length,r=ta(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Ef,r[o])}function d_(i,e,t){const n=this.cache,s=e.length,r=ta(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||wf,r[o])}function p_(i,e,t){const n=this.cache,s=e.length,r=ta(t,s);Ht(n,r)||(i.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||bf,r[o])}function m_(i){switch(i){case 5126:return $g;case 35664:return Zg;case 35665:return Jg;case 35666:return Qg;case 35674:return e_;case 35675:return t_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return c_;case 36295:return l_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}class g_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kg(t.type)}}class __{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=m_(t.type)}}class v_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Na=/(\w+)(\])?(\[|\.)?/g;function Th(i,e){i.seq.push(e),i.map[e.id]=e}function x_(i,e,t){const n=i.name,s=n.length;for(Na.lastIndex=0;;){const r=Na.exec(n),o=Na.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Th(t,l===void 0?new g_(a,i,e):new __(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new v_(a),Th(t,u)),t=u}}}class ko{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);x_(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Ah(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const y_=37297;let M_=0;function S_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Rh=new nt;function b_(i){ft._getMatrix(Rh,ft.workingColorSpace,i);const e=`mat3( ${Rh.elements.map(t=>t.toFixed(4))} )`;switch(ft.getTransfer(i)){case Qo:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ch(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+S_(i.getShaderSource(e),o)}else return s}function E_(i,e){const t=b_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w_(i,e){let t;switch(e){case wd:t="Linear";break;case Td:t="Reinhard";break;case Ad:t="Cineon";break;case Rd:t="ACESFilmic";break;case Pd:t="AgX";break;case Ld:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const mo=new k;function T_(){ft.getLuminanceCoefficients(mo);const i=mo.x.toFixed(4),e=mo.y.toFixed(4),t=mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function A_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mr).join(`
`)}function R_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function C_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Mr(i){return i!==""}function Ph(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const P_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(P_,I_)}const L_=new Map;function I_(i,e){let t=it[e];if(t===void 0){const n=L_.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Yc(t)}const D_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ih(i){return i.replace(D_,U_)}function U_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function N_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===sd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(e="SHADOWMAP_TYPE_VSM"),e}function F_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Bs:e="ENVMAP_TYPE_CUBE";break;case Zo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function O_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function k_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ku:e="ENVMAP_BLENDING_MULTIPLY";break;case bd:e="ENVMAP_BLENDING_MIX";break;case Ed:e="ENVMAP_BLENDING_ADD";break}return e}function B_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function z_(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=N_(t),l=F_(t),h=O_(t),u=k_(t),f=B_(t),d=A_(t),p=R_(r),_=s.createProgram();let m,g,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Mr).join(`
`),g.length>0&&(g+=`
`)):(m=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mr).join(`
`),g=[Dh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ui?"#define TONE_MAPPING":"",t.toneMapping!==Ui?it.tonemapping_pars_fragment:"",t.toneMapping!==Ui?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,E_("linearToOutputTexel",t.outputColorSpace),T_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mr).join(`
`)),o=Yc(o),o=Ph(o,t),o=Lh(o,t),a=Yc(a),a=Ph(a,t),a=Lh(a,t),o=Ih(o),a=Ih(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=E+m+o,y=E+g+a,D=Ah(s,s.VERTEX_SHADER,S),C=Ah(s,s.FRAGMENT_SHADER,y);s.attachShader(_,D),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(x){if(i.debug.checkShaderErrors){const T=s.getProgramInfoLog(_).trim(),P=s.getShaderInfoLog(D).trim(),U=s.getShaderInfoLog(C).trim();let L=!0,O=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,D,C);else{const z=Ch(s,D,"vertex"),B=Ch(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+T+`
`+z+`
`+B)}else T!==""?console.warn("THREE.WebGLProgram: Program Info Log:",T):(P===""||U==="")&&(O=!1);O&&(x.diagnostics={runnable:L,programLog:T,vertexShader:{log:P,prefix:m},fragmentShader:{log:U,prefix:g}})}s.deleteShader(D),s.deleteShader(C),A=new ko(s,_),M=C_(s,_)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,y_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=C,this}let H_=0;class V_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new G_(e),t.set(e,n)),n}}class G_{constructor(e){this.id=H_++,this.code=e,this.usedTimes=0}}function W_(i,e,t,n,s,r,o){const a=new df,c=new V_,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,v,x,T,P){const U=T.fog,L=P.geometry,O=M.isMeshStandardMaterial?T.environment:null,z=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),B=z&&z.mapping===Zo?z.image.height:null,ce=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const le=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ae=le!==void 0?le.length:0;let ge=0;L.morphAttributes.position!==void 0&&(ge=1),L.morphAttributes.normal!==void 0&&(ge=2),L.morphAttributes.color!==void 0&&(ge=3);let Ae,ee,J,te;if(ce){const fe=kn[ce];Ae=fe.vertexShader,ee=fe.fragmentShader}else Ae=M.vertexShader,ee=M.fragmentShader,c.update(M),J=c.getVertexShaderID(M),te=c.getFragmentShaderID(M);const Y=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),ne=P.isInstancedMesh===!0,me=P.isBatchedMesh===!0,Te=!!M.map,Ee=!!M.matcap,ve=!!z,F=!!M.aoMap,Re=!!M.lightMap,Pe=!!M.bumpMap,Fe=!!M.normalMap,N=!!M.displacementMap,q=!!M.emissiveMap,V=!!M.metalnessMap,w=!!M.roughnessMap,b=M.anisotropy>0,H=M.clearcoat>0,W=M.dispersion>0,j=M.iridescence>0,ie=M.sheen>0,xe=M.transmission>0,ue=b&&!!M.anisotropyMap,_e=H&&!!M.clearcoatMap,We=H&&!!M.clearcoatNormalMap,he=H&&!!M.clearcoatRoughnessMap,ye=j&&!!M.iridescenceMap,De=j&&!!M.iridescenceThicknessMap,Be=ie&&!!M.sheenColorMap,Se=ie&&!!M.sheenRoughnessMap,ze=!!M.specularMap,ke=!!M.specularColorMap,et=!!M.specularIntensityMap,G=xe&&!!M.transmissionMap,Me=xe&&!!M.thicknessMap,oe=!!M.gradientMap,pe=!!M.alphaMap,be=M.alphaTest>0,Ue=!!M.alphaHash,X=!!M.extensions;let de=Ui;M.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(de=i.toneMapping);const Le={shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:Ae,fragmentShader:ee,defines:M.defines,customVertexShaderID:J,customFragmentShaderID:te,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:me,batchingColor:me&&P._colorsTexture!==null,instancing:ne,instancingColor:ne&&P.instanceColor!==null,instancingMorph:ne&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:nn,alphaToCoverage:!!M.alphaToCoverage,map:Te,matcap:Ee,envMap:ve,envMapMode:ve&&z.mapping,envMapCubeUVHeight:B,aoMap:F,lightMap:Re,bumpMap:Pe,normalMap:Fe,displacementMap:f&&N,emissiveMap:q,normalMapObjectSpace:Fe&&M.normalMapType===Od,normalMapTangentSpace:Fe&&M.normalMapType===Jo,metalnessMap:V,roughnessMap:w,anisotropy:b,anisotropyMap:ue,clearcoat:H,clearcoatMap:_e,clearcoatNormalMap:We,clearcoatRoughnessMap:he,dispersion:W,iridescence:j,iridescenceMap:ye,iridescenceThicknessMap:De,sheen:ie,sheenColorMap:Be,sheenRoughnessMap:Se,specularMap:ze,specularColorMap:ke,specularIntensityMap:et,transmission:xe,transmissionMap:G,thicknessMap:Me,gradientMap:oe,opaque:M.transparent===!1&&M.blending===Ls&&M.alphaToCoverage===!1,alphaMap:pe,alphaTest:be,alphaHash:Ue,combine:M.combine,mapUv:Te&&_(M.map.channel),aoMapUv:F&&_(M.aoMap.channel),lightMapUv:Re&&_(M.lightMap.channel),bumpMapUv:Pe&&_(M.bumpMap.channel),normalMapUv:Fe&&_(M.normalMap.channel),displacementMapUv:N&&_(M.displacementMap.channel),emissiveMapUv:q&&_(M.emissiveMap.channel),metalnessMapUv:V&&_(M.metalnessMap.channel),roughnessMapUv:w&&_(M.roughnessMap.channel),anisotropyMapUv:ue&&_(M.anisotropyMap.channel),clearcoatMapUv:_e&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:We&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:De&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Se&&_(M.sheenRoughnessMap.channel),specularMapUv:ze&&_(M.specularMap.channel),specularColorMapUv:ke&&_(M.specularColorMap.channel),specularIntensityMapUv:et&&_(M.specularIntensityMap.channel),transmissionMapUv:G&&_(M.transmissionMap.channel),thicknessMapUv:Me&&_(M.thicknessMap.channel),alphaMapUv:pe&&_(M.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Fe||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Te||pe),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:K,skinning:P.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ge,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&x.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Te&&M.map.isVideoTexture===!0&&ft.getTransfer(M.map.colorSpace)===St,decodeVideoTextureEmissive:q&&M.emissiveMap.isVideoTexture===!0&&ft.getTransfer(M.emissiveMap.colorSpace)===St,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Xt,flipSided:M.side===$t,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:X&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(X&&M.extensions.multiDraw===!0||me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function g(M){const v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(const x in M.defines)v.push(x),v.push(M.defines[x]);return M.isRawShaderMaterial===!1&&(E(v,M),S(v,M),v.push(i.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function E(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function S(M,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),M.push(a.mask)}function y(M){const v=p[M.type];let x;if(v){const T=kn[v];x=Ap.clone(T.uniforms)}else x=M.uniforms;return x}function D(M,v){let x;for(let T=0,P=h.length;T<P;T++){const U=h[T];if(U.cacheKey===v){x=U,++x.usedTimes;break}}return x===void 0&&(x=new z_(i,v,M,r),h.push(x)),x}function C(M){if(--M.usedTimes===0){const v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:y,acquireProgram:D,releaseProgram:C,releaseShaderCache:R,programs:h,dispose:A}}function X_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function q_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Uh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Nh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,p,_,m){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:m},i[e]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=_,g.group=m),e++,g}function a(u,f,d,p,_,m){const g=o(u,f,d,p,_,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(u,f,d,p,_,m){const g=o(u,f,d,p,_,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function l(u,f){t.length>1&&t.sort(u||q_),n.length>1&&n.sort(f||Uh),s.length>1&&s.sort(f||Uh)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function Y_(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Nh,i.set(n,[o])):s>=r.length?(o=new Nh,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function j_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new je};break;case"SpotLight":t={position:new k,direction:new k,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new k,halfWidth:new k,halfHeight:new k};break}return i[e.id]=t,t}}}function K_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let $_=0;function Z_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function J_(i){const e=new j_,t=K_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,r=new Qe,o=new Qe;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,E=0,S=0,y=0,D=0,C=0,R=0;l.sort(Z_);for(let M=0,v=l.length;M<v;M++){const x=l[M],T=x.color,P=x.intensity,U=x.distance,L=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=T.r*P,u+=T.g*P,f+=T.b*P;else if(x.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(x.sh.coefficients[O],P);R++}else if(x.isDirectionalLight){const O=e.get(x);if(O.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const z=x.shadow,B=t.get(x);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.directionalShadow[d]=B,n.directionalShadowMap[d]=L,n.directionalShadowMatrix[d]=x.shadow.matrix,E++}n.directional[d]=O,d++}else if(x.isSpotLight){const O=e.get(x);O.position.setFromMatrixPosition(x.matrixWorld),O.color.copy(T).multiplyScalar(P),O.distance=U,O.coneCos=Math.cos(x.angle),O.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),O.decay=x.decay,n.spot[_]=O;const z=x.shadow;if(x.map&&(n.spotLightMap[D]=x.map,D++,z.updateMatrices(x),x.castShadow&&C++),n.spotLightMatrix[_]=z.matrix,x.castShadow){const B=t.get(x);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=L,y++}_++}else if(x.isRectAreaLight){const O=e.get(x);O.color.copy(T).multiplyScalar(P),O.halfWidth.set(x.width*.5,0,0),O.halfHeight.set(0,x.height*.5,0),n.rectArea[m]=O,m++}else if(x.isPointLight){const O=e.get(x);if(O.color.copy(x.color).multiplyScalar(x.intensity),O.distance=x.distance,O.decay=x.decay,x.castShadow){const z=x.shadow,B=t.get(x);B.shadowIntensity=z.intensity,B.shadowBias=z.bias,B.shadowNormalBias=z.normalBias,B.shadowRadius=z.radius,B.shadowMapSize=z.mapSize,B.shadowCameraNear=z.camera.near,B.shadowCameraFar=z.camera.far,n.pointShadow[p]=B,n.pointShadowMap[p]=L,n.pointShadowMatrix[p]=x.shadow.matrix,S++}n.point[p]=O,p++}else if(x.isHemisphereLight){const O=e.get(x);O.skyColor.copy(x.color).multiplyScalar(P),O.groundColor.copy(x.groundColor).multiplyScalar(P),n.hemi[g]=O,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==g||A.numDirectionalShadows!==E||A.numPointShadows!==S||A.numSpotShadows!==y||A.numSpotMaps!==D||A.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+D-C,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=R,A.directionalLength=d,A.pointLength=p,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=g,A.numDirectionalShadows=E,A.numPointShadows=S,A.numSpotShadows=y,A.numSpotMaps=D,A.numLightProbes=R,n.version=$_++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0;const m=h.matrixWorldInverse;for(let g=0,E=l.length;g<E;g++){const S=l[g];if(S.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(S.isSpotLight){const y=n.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const y=n.rectArea[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(S.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Fh(i){const e=new J_(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Q_(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Fh(i),e.set(s,[a])):r>=o.length?(a=new Fh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class ev extends gn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tv extends gn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const nv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iv=`uniform sampler2D shadow_pass;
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
}`;function sv(i,e,t){let n=new dl;const s=new Ce,r=new Ce,o=new pt,a=new ev({depthPacking:Fd}),c=new tv,l={},h=t.maxTextureSize,u={[ai]:$t,[$t]:ai,[Xt]:Xt},f=new li({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:nv,fragmentShader:iv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new Rt;p.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new mt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let g=this.type;this.render=function(C,R,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const M=i.getRenderTarget(),v=i.getActiveCubeFace(),x=i.getActiveMipmapLevel(),T=i.state;T.setBlending(Di),T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);const P=g!==Qn&&this.type===Qn,U=g===Qn&&this.type!==Qn;for(let L=0,O=C.length;L<O;L++){const z=C[L],B=z.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const ce=B.getFrameExtents();if(s.multiply(ce),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ce.x),s.x=r.x*ce.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ce.y),s.y=r.y*ce.y,B.mapSize.y=r.y)),B.map===null||P===!0||U===!0){const ae=this.type!==Qn?{minFilter:tn,magFilter:tn}:{};B.map!==null&&B.map.dispose(),B.map=new Ji(s.x,s.y,ae),B.map.texture.name=z.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const le=B.getViewportCount();for(let ae=0;ae<le;ae++){const ge=B.getViewport(ae);o.set(r.x*ge.x,r.y*ge.y,r.x*ge.z,r.y*ge.w),T.viewport(o),B.updateMatrices(z,ae),n=B.getFrustum(),y(R,A,B.camera,z,this.type)}B.isPointLightShadow!==!0&&this.type===Qn&&E(B,A),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(M,v,x)};function E(C,R){const A=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Ji(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(R,null,A,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(R,null,A,d,_,null)}function S(C,R,A,M){let v=null;const x=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(x!==void 0)v=x;else if(v=A.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const T=v.uuid,P=R.uuid;let U=l[T];U===void 0&&(U={},l[T]=U);let L=U[P];L===void 0&&(L=v.clone(),U[P]=L,R.addEventListener("dispose",D)),v=L}if(v.visible=R.visible,v.wireframe=R.wireframe,M===Qn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const T=i.properties.get(v);T.light=A}return v}function y(C,R,A,M,v){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Qn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);const P=e.update(C),U=C.material;if(Array.isArray(U)){const L=P.groups;for(let O=0,z=L.length;O<z;O++){const B=L[O],ce=U[B.materialIndex];if(ce&&ce.visible){const le=S(C,ce,M,v);C.onBeforeShadow(i,C,R,A,P,le,B),i.renderBufferDirect(A,null,P,le,C,B),C.onAfterShadow(i,C,R,A,P,le,B)}}}else if(U.visible){const L=S(C,U,M,v);C.onBeforeShadow(i,C,R,A,P,L,null),i.renderBufferDirect(A,null,P,L,C,null),C.onAfterShadow(i,C,R,A,P,L,null)}}const T=C.children;for(let P=0,U=T.length;P<U;P++)y(T[P],R,A,M,v)}function D(C){C.target.removeEventListener("dispose",D);for(const A in l){const M=l[A],v=C.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}const rv={[hc]:uc,[fc]:mc,[dc]:gc,[Os]:pc,[uc]:hc,[mc]:fc,[gc]:dc,[pc]:Os};function ov(i,e){function t(){let G=!1;const Me=new pt;let oe=null;const pe=new pt(0,0,0,0);return{setMask:function(be){oe!==be&&!G&&(i.colorMask(be,be,be,be),oe=be)},setLocked:function(be){G=be},setClear:function(be,Ue,X,de,Le){Le===!0&&(be*=de,Ue*=de,X*=de),Me.set(be,Ue,X,de),pe.equals(Me)===!1&&(i.clearColor(be,Ue,X,de),pe.copy(Me))},reset:function(){G=!1,oe=null,pe.set(-1,0,0,0)}}}function n(){let G=!1,Me=!1,oe=null,pe=null,be=null;return{setReversed:function(Ue){if(Me!==Ue){const X=e.get("EXT_clip_control");Me?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT);const de=be;be=null,this.setClear(de)}Me=Ue},getReversed:function(){return Me},setTest:function(Ue){Ue?Y(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(Ue){oe!==Ue&&!G&&(i.depthMask(Ue),oe=Ue)},setFunc:function(Ue){if(Me&&(Ue=rv[Ue]),pe!==Ue){switch(Ue){case hc:i.depthFunc(i.NEVER);break;case uc:i.depthFunc(i.ALWAYS);break;case fc:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case dc:i.depthFunc(i.EQUAL);break;case pc:i.depthFunc(i.GEQUAL);break;case mc:i.depthFunc(i.GREATER);break;case gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}pe=Ue}},setLocked:function(Ue){G=Ue},setClear:function(Ue){be!==Ue&&(Me&&(Ue=1-Ue),i.clearDepth(Ue),be=Ue)},reset:function(){G=!1,oe=null,pe=null,be=null,Me=!1}}}function s(){let G=!1,Me=null,oe=null,pe=null,be=null,Ue=null,X=null,de=null,Le=null;return{setTest:function(fe){G||(fe?Y(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(fe){Me!==fe&&!G&&(i.stencilMask(fe),Me=fe)},setFunc:function(fe,yt,Mt){(oe!==fe||pe!==yt||be!==Mt)&&(i.stencilFunc(fe,yt,Mt),oe=fe,pe=yt,be=Mt)},setOp:function(fe,yt,Mt){(Ue!==fe||X!==yt||de!==Mt)&&(i.stencilOp(fe,yt,Mt),Ue=fe,X=yt,de=Mt)},setLocked:function(fe){G=fe},setClear:function(fe){Le!==fe&&(i.clearStencil(fe),Le=fe)},reset:function(){G=!1,Me=null,oe=null,pe=null,be=null,Ue=null,X=null,de=null,Le=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,_=!1,m=null,g=null,E=null,S=null,y=null,D=null,C=null,R=new je(0,0,0),A=0,M=!1,v=null,x=null,T=null,P=null,U=null;const L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,z=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(B)[1]),O=z>=1):B.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),O=z>=2);let ce=null,le={};const ae=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),Ae=new pt().fromArray(ae),ee=new pt().fromArray(ge);function J(G,Me,oe,pe){const be=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(G,Ue),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<oe;X++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(Me,0,i.RGBA,1,1,pe,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Me+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Ue}const te={};te[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Y(i.DEPTH_TEST),o.setFunc(Os),Pe(!1),Fe(Fl),Y(i.CULL_FACE),F(Di);function Y(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function K(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ne(G,Me){return u[G]!==Me?(i.bindFramebuffer(G,Me),u[G]=Me,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Me),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Me),!0):!1}function me(G,Me){let oe=d,pe=!1;if(G){oe=f.get(Me),oe===void 0&&(oe=[],f.set(Me,oe));const be=G.textures;if(oe.length!==be.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,X=be.length;Ue<X;Ue++)oe[Ue]=i.COLOR_ATTACHMENT0+Ue;oe.length=be.length,pe=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,pe=!0);pe&&i.drawBuffers(oe)}function Te(G){return p!==G?(i.useProgram(G),p=G,!0):!1}const Ee={[Yi]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};Ee[cd]=i.MIN,Ee[ld]=i.MAX;const ve={[hd]:i.ZERO,[ud]:i.ONE,[fd]:i.SRC_COLOR,[cc]:i.SRC_ALPHA,[vd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[dd]:i.ONE_MINUS_SRC_COLOR,[lc]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function F(G,Me,oe,pe,be,Ue,X,de,Le,fe){if(G===Di){_===!0&&(K(i.BLEND),_=!1);return}if(_===!1&&(Y(i.BLEND),_=!0),G!==rd){if(G!==m||fe!==M){if((g!==Yi||y!==Yi)&&(i.blendEquation(i.FUNC_ADD),g=Yi,y=Yi),fe)switch(G){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFunc(i.ONE,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ol:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}E=null,S=null,D=null,C=null,R.set(0,0,0),A=0,m=G,M=fe}return}be=be||Me,Ue=Ue||oe,X=X||pe,(Me!==g||be!==y)&&(i.blendEquationSeparate(Ee[Me],Ee[be]),g=Me,y=be),(oe!==E||pe!==S||Ue!==D||X!==C)&&(i.blendFuncSeparate(ve[oe],ve[pe],ve[Ue],ve[X]),E=oe,S=pe,D=Ue,C=X),(de.equals(R)===!1||Le!==A)&&(i.blendColor(de.r,de.g,de.b,Le),R.copy(de),A=Le),m=G,M=!1}function Re(G,Me){G.side===Xt?K(i.CULL_FACE):Y(i.CULL_FACE);let oe=G.side===$t;Me&&(oe=!oe),Pe(oe),G.blending===Ls&&G.transparent===!1?F(Di):F(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const pe=G.stencilWrite;a.setTest(pe),pe&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),q(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(G){v!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),v=G)}function Fe(G){G!==nd?(Y(i.CULL_FACE),G!==x&&(G===Fl?i.cullFace(i.BACK):G===id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),x=G}function N(G){G!==T&&(O&&i.lineWidth(G),T=G)}function q(G,Me,oe){G?(Y(i.POLYGON_OFFSET_FILL),(P!==Me||U!==oe)&&(i.polygonOffset(Me,oe),P=Me,U=oe)):K(i.POLYGON_OFFSET_FILL)}function V(G){G?Y(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function w(G){G===void 0&&(G=i.TEXTURE0+L-1),ce!==G&&(i.activeTexture(G),ce=G)}function b(G,Me,oe){oe===void 0&&(ce===null?oe=i.TEXTURE0+L-1:oe=ce);let pe=le[oe];pe===void 0&&(pe={type:void 0,texture:void 0},le[oe]=pe),(pe.type!==G||pe.texture!==Me)&&(ce!==oe&&(i.activeTexture(oe),ce=oe),i.bindTexture(G,Me||te[G]),pe.type=G,pe.texture=Me)}function H(){const G=le[ce];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function W(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xe(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ue(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function We(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Be(G){Ae.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Ae.copy(G))}function Se(G){ee.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),ee.copy(G))}function ze(G,Me){let oe=l.get(Me);oe===void 0&&(oe=new WeakMap,l.set(Me,oe));let pe=oe.get(G);pe===void 0&&(pe=i.getUniformBlockIndex(Me,G.name),oe.set(G,pe))}function ke(G,Me){const pe=l.get(Me).get(G);c.get(Me)!==pe&&(i.uniformBlockBinding(Me,pe,G.__bindingPointIndex),c.set(Me,pe))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ce=null,le={},u={},f=new WeakMap,d=[],p=null,_=!1,m=null,g=null,E=null,S=null,y=null,D=null,C=null,R=new je(0,0,0),A=0,M=!1,v=null,x=null,T=null,P=null,U=null,Ae.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Y,disable:K,bindFramebuffer:ne,drawBuffers:me,useProgram:Te,setBlending:F,setMaterial:Re,setFlipSided:Pe,setCullFace:Fe,setLineWidth:N,setPolygonOffset:q,setScissorTest:V,activeTexture:w,bindTexture:b,unbindTexture:H,compressedTexImage2D:W,compressedTexImage3D:j,texImage2D:ye,texImage3D:De,updateUBOMapping:ze,uniformBlockBinding:ke,texStorage2D:We,texStorage3D:he,texSubImage2D:ie,texSubImage3D:xe,compressedTexSubImage2D:ue,compressedTexSubImage3D:_e,scissor:Be,viewport:Se,reset:et}}function Oh(i,e,t,n){const s=av(n);switch(t){case tf:return i*e;case sf:return i*e;case rf:return i*e*2;case Gr:return i*e/s.components*s.byteLength;case cl:return i*e/s.components*s.byteLength;case of:return i*e*2/s.components*s.byteLength;case ll:return i*e*2/s.components*s.byteLength;case nf:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case hl:return i*e*4/s.components*s.byteLength;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:case Sc:return Math.max(i,16)*Math.max(e,8)/4;case xc:case Mc:return Math.max(i,8)*Math.max(e,8)/2;case bc:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Rc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Oo:case zc:case Hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case af:case Vc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Gc:case Wc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function av(i){switch(i){case ci:case Ju:return{byteLength:1,components:1};case Nr:case Qu:case Vr:return{byteLength:2,components:1};case ol:case al:return{byteLength:2,components:4};case Zi:case rl:case In:return{byteLength:4,components:1};case ef:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function cv(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ce,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(w,b){return d?new OffscreenCanvas(w,b):kr("canvas")}function _(w,b,H){let W=1;const j=V(w);if((j.width>H||j.height>H)&&(W=H/Math.max(j.width,j.height)),W<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ie=Math.floor(W*j.width),xe=Math.floor(W*j.height);u===void 0&&(u=p(ie,xe));const ue=b?p(ie,xe):u;return ue.width=ie,ue.height=xe,ue.getContext("2d").drawImage(w,0,0,ie,xe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ie+"x"+xe+")."),ue}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function m(w){return w.generateMipmaps}function g(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(w,b,H,W,j=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ie=b;if(b===i.RED&&(H===i.FLOAT&&(ie=i.R32F),H===i.HALF_FLOAT&&(ie=i.R16F),H===i.UNSIGNED_BYTE&&(ie=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ie=i.R8UI),H===i.UNSIGNED_SHORT&&(ie=i.R16UI),H===i.UNSIGNED_INT&&(ie=i.R32UI),H===i.BYTE&&(ie=i.R8I),H===i.SHORT&&(ie=i.R16I),H===i.INT&&(ie=i.R32I)),b===i.RG&&(H===i.FLOAT&&(ie=i.RG32F),H===i.HALF_FLOAT&&(ie=i.RG16F),H===i.UNSIGNED_BYTE&&(ie=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ie=i.RG8UI),H===i.UNSIGNED_SHORT&&(ie=i.RG16UI),H===i.UNSIGNED_INT&&(ie=i.RG32UI),H===i.BYTE&&(ie=i.RG8I),H===i.SHORT&&(ie=i.RG16I),H===i.INT&&(ie=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),H===i.UNSIGNED_INT&&(ie=i.RGB32UI),H===i.BYTE&&(ie=i.RGB8I),H===i.SHORT&&(ie=i.RGB16I),H===i.INT&&(ie=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),H===i.UNSIGNED_INT&&(ie=i.RGBA32UI),H===i.BYTE&&(ie=i.RGBA8I),H===i.SHORT&&(ie=i.RGBA16I),H===i.INT&&(ie=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),b===i.RGBA){const xe=j?Qo:ft.getTransfer(W);H===i.FLOAT&&(ie=i.RGBA32F),H===i.HALF_FLOAT&&(ie=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ie=xe===St?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(w,b){let H;return w?b===null||b===Zi||b===zs?H=i.DEPTH24_STENCIL8:b===In?H=i.DEPTH32F_STENCIL8:b===Nr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Zi||b===zs?H=i.DEPTH_COMPONENT24:b===In?H=i.DEPTH_COMPONENT32F:b===Nr&&(H=i.DEPTH_COMPONENT16),H}function D(w,b){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==tn&&w.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?b.mipmaps.length:1}function C(w){const b=w.target;b.removeEventListener("dispose",C),A(b),b.isVideoTexture&&h.delete(b)}function R(w){const b=w.target;b.removeEventListener("dispose",R),v(b)}function A(w){const b=n.get(w);if(b.__webglInit===void 0)return;const H=w.source,W=f.get(H);if(W){const j=W[b.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(w),Object.keys(W).length===0&&f.delete(H)}n.remove(w)}function M(w){const b=n.get(w);i.deleteTexture(b.__webglTexture);const H=w.source,W=f.get(H);delete W[b.__cacheKey],o.memory.textures--}function v(w){const b=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(b.__webglFramebuffer[W]))for(let j=0;j<b.__webglFramebuffer[W].length;j++)i.deleteFramebuffer(b.__webglFramebuffer[W][j]);else i.deleteFramebuffer(b.__webglFramebuffer[W]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[W])}else{if(Array.isArray(b.__webglFramebuffer))for(let W=0;W<b.__webglFramebuffer.length;W++)i.deleteFramebuffer(b.__webglFramebuffer[W]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let W=0;W<b.__webglColorRenderbuffer.length;W++)b.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[W]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=w.textures;for(let W=0,j=H.length;W<j;W++){const ie=n.get(H[W]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(H[W])}n.remove(w)}let x=0;function T(){x=0}function P(){const w=x;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),x+=1,w}function U(w){const b=[];return b.push(w.wrapS),b.push(w.wrapT),b.push(w.wrapR||0),b.push(w.magFilter),b.push(w.minFilter),b.push(w.anisotropy),b.push(w.internalFormat),b.push(w.format),b.push(w.type),b.push(w.generateMipmaps),b.push(w.premultiplyAlpha),b.push(w.flipY),b.push(w.unpackAlignment),b.push(w.colorSpace),b.join()}function L(w,b){const H=n.get(w);if(w.isVideoTexture&&N(w),w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){const W=w.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(H,w,b);return}}t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function O(w,b){const H=n.get(w);if(w.version>0&&H.__version!==w.version){ee(H,w,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function z(w,b){const H=n.get(w);if(w.version>0&&H.__version!==w.version){ee(H,w,b);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function B(w,b){const H=n.get(w);if(w.version>0&&H.__version!==w.version){J(H,w,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const ce={[$i]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},le={[tn]:i.NEAREST,[Zu]:i.NEAREST_MIPMAP_NEAREST,[xr]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Io]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},ae={[kd]:i.NEVER,[Wd]:i.ALWAYS,[Bd]:i.LESS,[lf]:i.LEQUAL,[zd]:i.EQUAL,[Gd]:i.GEQUAL,[Hd]:i.GREATER,[Vd]:i.NOTEQUAL};function ge(w,b){if(b.type===In&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===Io||b.magFilter===xr||b.magFilter===ni||b.minFilter===mn||b.minFilter===Io||b.minFilter===xr||b.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ce[b.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ce[b.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ce[b.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,le[b.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,le[b.minFilter]),b.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tn||b.minFilter!==xr&&b.minFilter!==ni||b.type===In&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ae(w,b){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,b.addEventListener("dispose",C));const W=b.source;let j=f.get(W);j===void 0&&(j={},f.set(W,j));const ie=U(b);if(ie!==w.__cacheKey){j[ie]===void 0&&(j[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),j[ie].usedTimes++;const xe=j[w.__cacheKey];xe!==void 0&&(j[w.__cacheKey].usedTimes--,xe.usedTimes===0&&M(b)),w.__cacheKey=ie,w.__webglTexture=j[ie].texture}return H}function ee(w,b,H){let W=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(W=i.TEXTURE_3D);const j=Ae(w,b),ie=b.source;t.bindTexture(W,w.__webglTexture,i.TEXTURE0+H);const xe=n.get(ie);if(ie.version!==xe.__version||j===!0){t.activeTexture(i.TEXTURE0+H);const ue=ft.getPrimaries(ft.workingColorSpace),_e=b.colorSpace===Ti?null:ft.getPrimaries(b.colorSpace),We=b.colorSpace===Ti||ue===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let he=_(b.image,!1,s.maxTextureSize);he=q(b,he);const ye=r.convert(b.format,b.colorSpace),De=r.convert(b.type);let Be=S(b.internalFormat,ye,De,b.colorSpace,b.isVideoTexture);ge(W,b);let Se;const ze=b.mipmaps,ke=b.isVideoTexture!==!0,et=xe.__version===void 0||j===!0,G=ie.dataReady,Me=D(b,he);if(b.isDepthTexture)Be=y(b.format===Hs,b.type),et&&(ke?t.texStorage2D(i.TEXTURE_2D,1,Be,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,Be,he.width,he.height,0,ye,De,null));else if(b.isDataTexture)if(ze.length>0){ke&&et&&t.texStorage2D(i.TEXTURE_2D,Me,Be,ze[0].width,ze[0].height);for(let oe=0,pe=ze.length;oe<pe;oe++)Se=ze[oe],ke?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Se.width,Se.height,ye,De,Se.data):t.texImage2D(i.TEXTURE_2D,oe,Be,Se.width,Se.height,0,ye,De,Se.data);b.generateMipmaps=!1}else ke?(et&&t.texStorage2D(i.TEXTURE_2D,Me,Be,he.width,he.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he.width,he.height,ye,De,he.data)):t.texImage2D(i.TEXTURE_2D,0,Be,he.width,he.height,0,ye,De,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ke&&et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Be,ze[0].width,ze[0].height,he.depth);for(let oe=0,pe=ze.length;oe<pe;oe++)if(Se=ze[oe],b.format!==En)if(ye!==null)if(ke){if(G)if(b.layerUpdates.size>0){const be=Oh(Se.width,Se.height,b.format,b.type);for(const Ue of b.layerUpdates){const X=Se.data.subarray(Ue*be/Se.data.BYTES_PER_ELEMENT,(Ue+1)*be/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,Ue,Se.width,Se.height,1,ye,X)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Se.width,Se.height,he.depth,ye,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,oe,Be,Se.width,Se.height,he.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,oe,0,0,0,Se.width,Se.height,he.depth,ye,De,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,oe,Be,Se.width,Se.height,he.depth,0,ye,De,Se.data)}else{ke&&et&&t.texStorage2D(i.TEXTURE_2D,Me,Be,ze[0].width,ze[0].height);for(let oe=0,pe=ze.length;oe<pe;oe++)Se=ze[oe],b.format!==En?ye!==null?ke?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,oe,0,0,Se.width,Se.height,ye,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,oe,Be,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,Se.width,Se.height,ye,De,Se.data):t.texImage2D(i.TEXTURE_2D,oe,Be,Se.width,Se.height,0,ye,De,Se.data)}else if(b.isDataArrayTexture)if(ke){if(et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Me,Be,he.width,he.height,he.depth),G)if(b.layerUpdates.size>0){const oe=Oh(he.width,he.height,b.format,b.type);for(const pe of b.layerUpdates){const be=he.data.subarray(pe*oe/he.data.BYTES_PER_ELEMENT,(pe+1)*oe/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,pe,he.width,he.height,1,ye,De,be)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ye,De,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Be,he.width,he.height,he.depth,0,ye,De,he.data);else if(b.isData3DTexture)ke?(et&&t.texStorage3D(i.TEXTURE_3D,Me,Be,he.width,he.height,he.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ye,De,he.data)):t.texImage3D(i.TEXTURE_3D,0,Be,he.width,he.height,he.depth,0,ye,De,he.data);else if(b.isFramebufferTexture){if(et)if(ke)t.texStorage2D(i.TEXTURE_2D,Me,Be,he.width,he.height);else{let oe=he.width,pe=he.height;for(let be=0;be<Me;be++)t.texImage2D(i.TEXTURE_2D,be,Be,oe,pe,0,ye,De,null),oe>>=1,pe>>=1}}else if(ze.length>0){if(ke&&et){const oe=V(ze[0]);t.texStorage2D(i.TEXTURE_2D,Me,Be,oe.width,oe.height)}for(let oe=0,pe=ze.length;oe<pe;oe++)Se=ze[oe],ke?G&&t.texSubImage2D(i.TEXTURE_2D,oe,0,0,ye,De,Se):t.texImage2D(i.TEXTURE_2D,oe,Be,ye,De,Se);b.generateMipmaps=!1}else if(ke){if(et){const oe=V(he);t.texStorage2D(i.TEXTURE_2D,Me,Be,oe.width,oe.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,De,he)}else t.texImage2D(i.TEXTURE_2D,0,Be,ye,De,he);m(b)&&g(W),xe.__version=ie.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function J(w,b,H){if(b.image.length!==6)return;const W=Ae(w,b),j=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+H);const ie=n.get(j);if(j.version!==ie.__version||W===!0){t.activeTexture(i.TEXTURE0+H);const xe=ft.getPrimaries(ft.workingColorSpace),ue=b.colorSpace===Ti?null:ft.getPrimaries(b.colorSpace),_e=b.colorSpace===Ti||xe===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);const We=b.isCompressedTexture||b.image[0].isCompressedTexture,he=b.image[0]&&b.image[0].isDataTexture,ye=[];for(let pe=0;pe<6;pe++)!We&&!he?ye[pe]=_(b.image[pe],!0,s.maxCubemapSize):ye[pe]=he?b.image[pe].image:b.image[pe],ye[pe]=q(b,ye[pe]);const De=ye[0],Be=r.convert(b.format,b.colorSpace),Se=r.convert(b.type),ze=S(b.internalFormat,Be,Se,b.colorSpace),ke=b.isVideoTexture!==!0,et=ie.__version===void 0||W===!0,G=j.dataReady;let Me=D(b,De);ge(i.TEXTURE_CUBE_MAP,b);let oe;if(We){ke&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,ze,De.width,De.height);for(let pe=0;pe<6;pe++){oe=ye[pe].mipmaps;for(let be=0;be<oe.length;be++){const Ue=oe[be];b.format!==En?Be!==null?ke?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be,0,0,Ue.width,Ue.height,Be,Ue.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be,ze,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be,0,0,Ue.width,Ue.height,Be,Se,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be,ze,Ue.width,Ue.height,0,Be,Se,Ue.data)}}}else{if(oe=b.mipmaps,ke&&et){oe.length>0&&Me++;const pe=V(ye[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Me,ze,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(he){ke?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ye[pe].width,ye[pe].height,Be,Se,ye[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ze,ye[pe].width,ye[pe].height,0,Be,Se,ye[pe].data);for(let be=0;be<oe.length;be++){const X=oe[be].image[pe].image;ke?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be+1,0,0,X.width,X.height,Be,Se,X.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be+1,ze,X.width,X.height,0,Be,Se,X.data)}}else{ke?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Be,Se,ye[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ze,Be,Se,ye[pe]);for(let be=0;be<oe.length;be++){const Ue=oe[be];ke?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be+1,0,0,Be,Se,Ue.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,be+1,ze,Be,Se,Ue.image[pe])}}}m(b)&&g(i.TEXTURE_CUBE_MAP),ie.__version=j.version,b.onUpdate&&b.onUpdate(b)}w.__version=b.version}function te(w,b,H,W,j,ie){const xe=r.convert(H.format,H.colorSpace),ue=r.convert(H.type),_e=S(H.internalFormat,xe,ue,H.colorSpace),We=n.get(b),he=n.get(H);if(he.__renderTarget=b,!We.__hasExternalTextures){const ye=Math.max(1,b.width>>ie),De=Math.max(1,b.height>>ie);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,ie,_e,ye,De,b.depth,0,xe,ue,null):t.texImage2D(j,ie,_e,ye,De,0,xe,ue,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Fe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,j,he.__webglTexture,0,Pe(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,j,he.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(w,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,w),b.depthBuffer){const W=b.depthTexture,j=W&&W.isDepthTexture?W.type:null,ie=y(b.stencilBuffer,j),xe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=Pe(b);Fe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,ie,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ie,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,w)}else{const W=b.textures;for(let j=0;j<W.length;j++){const ie=W[j],xe=r.convert(ie.format,ie.colorSpace),ue=r.convert(ie.type),_e=S(ie.internalFormat,xe,ue,ie.colorSpace),We=Pe(b);H&&Fe(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,We,_e,b.width,b.height):Fe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,We,_e,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_e,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(w,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const W=n.get(b.depthTexture);W.__renderTarget=b,(!W.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),L(b.depthTexture,0);const j=W.__webglTexture,ie=Pe(b);if(b.depthTexture.format===Is)Fe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(b.depthTexture.format===Hs)Fe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function ne(w){const b=n.get(w),H=w.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==w.depthTexture){const W=w.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),W){const j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,W.removeEventListener("dispose",j)};W.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=W}if(w.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");K(b.__webglFramebuffer,w)}else if(H){b.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[W]),b.__webglDepthbuffer[W]===void 0)b.__webglDepthbuffer[W]=i.createRenderbuffer(),Y(b.__webglDepthbuffer[W],w,!1);else{const j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=b.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Y(b.__webglDepthbuffer,w,!1);else{const W=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(w,b,H){const W=n.get(w);b!==void 0&&te(W.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&ne(w)}function Te(w){const b=w.texture,H=n.get(w),W=n.get(b);w.addEventListener("dispose",R);const j=w.textures,ie=w.isWebGLCubeRenderTarget===!0,xe=j.length>1;if(xe||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=b.version,o.memory.textures++),ie){H.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[ue]=[];for(let _e=0;_e<b.mipmaps.length;_e++)H.__webglFramebuffer[ue][_e]=i.createFramebuffer()}else H.__webglFramebuffer[ue]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let ue=0;ue<b.mipmaps.length;ue++)H.__webglFramebuffer[ue]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(xe)for(let ue=0,_e=j.length;ue<_e;ue++){const We=n.get(j[ue]);We.__webglTexture===void 0&&(We.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Fe(w)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ue=0;ue<j.length;ue++){const _e=j[ue];H.__webglColorRenderbuffer[ue]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ue]);const We=r.convert(_e.format,_e.colorSpace),he=r.convert(_e.type),ye=S(_e.internalFormat,We,he,_e.colorSpace,w.isXRRenderTarget===!0),De=Pe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,ye,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ue,i.RENDERBUFFER,H.__webglColorRenderbuffer[ue])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(H.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),ge(i.TEXTURE_CUBE_MAP,b);for(let ue=0;ue<6;ue++)if(b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)te(H.__webglFramebuffer[ue][_e],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,_e);else te(H.__webglFramebuffer[ue],w,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(b)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(xe){for(let ue=0,_e=j.length;ue<_e;ue++){const We=j[ue],he=n.get(We);t.bindTexture(i.TEXTURE_2D,he.__webglTexture),ge(i.TEXTURE_2D,We),te(H.__webglFramebuffer,w,We,i.COLOR_ATTACHMENT0+ue,i.TEXTURE_2D,0),m(We)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let ue=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ue=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ue,W.__webglTexture),ge(ue,b),b.mipmaps&&b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)te(H.__webglFramebuffer[_e],w,b,i.COLOR_ATTACHMENT0,ue,_e);else te(H.__webglFramebuffer,w,b,i.COLOR_ATTACHMENT0,ue,0);m(b)&&g(ue),t.unbindTexture()}w.depthBuffer&&ne(w)}function Ee(w){const b=w.textures;for(let H=0,W=b.length;H<W;H++){const j=b[H];if(m(j)){const ie=E(w),xe=n.get(j).__webglTexture;t.bindTexture(ie,xe),g(ie),t.unbindTexture()}}}const ve=[],F=[];function Re(w){if(w.samples>0){if(Fe(w)===!1){const b=w.textures,H=w.width,W=w.height;let j=i.COLOR_BUFFER_BIT;const ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=n.get(w),ue=b.length>1;if(ue)for(let _e=0;_e<b.length;_e++)t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,xe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglFramebuffer);for(let _e=0;_e<b.length;_e++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ue){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);const We=n.get(b[_e]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,H,W,0,0,H,W,j,i.NEAREST),c===!0&&(ve.length=0,F.length=0,ve.push(i.COLOR_ATTACHMENT0+_e),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ve.push(ie),F.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ue)for(let _e=0;_e<b.length;_e++){t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.RENDERBUFFER,xe.__webglColorRenderbuffer[_e]);const We=n.get(b[_e]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,xe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_e,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,xe.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const b=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Pe(w){return Math.min(s.maxSamples,w.samples)}function Fe(w){const b=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function N(w){const b=o.render.frame;h.get(w)!==b&&(h.set(w,b),w.update())}function q(w,b){const H=w.colorSpace,W=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==nn&&H!==Ti&&(ft.getTransfer(H)===St?(W!==En||j!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function V(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=T,this.setTexture2D=L,this.setTexture2DArray=O,this.setTexture3D=z,this.setTextureCube=B,this.rebindTextures=me,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=te,this.useMultisampledRTT=Fe}function lv(i,e){function t(n,s=Ti){let r;const o=ft.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===ol)return i.UNSIGNED_SHORT_4_4_4_4;if(n===al)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ef)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.BYTE;if(n===Qu)return i.SHORT;if(n===Nr)return i.UNSIGNED_SHORT;if(n===rl)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Vr)return i.HALF_FLOAT;if(n===tf)return i.ALPHA;if(n===nf)return i.RGB;if(n===En)return i.RGBA;if(n===sf)return i.LUMINANCE;if(n===rf)return i.LUMINANCE_ALPHA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===Gr)return i.RED;if(n===cl)return i.RED_INTEGER;if(n===of)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===hl)return i.RGBA_INTEGER;if(n===Do||n===Uo||n===No||n===Fo)if(o===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===yc||n===Mc||n===Sc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bc||n===Ec||n===wc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===bc||n===Ec)return o===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Ic||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===kc||n===Bc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Rc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Cc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===zc||n===Hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return o===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===af||n===Vc||n===Gc||n===Wc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class hv extends en{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class wn extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const uv={type:"move"};class Fa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new wn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dv=`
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

}`;class pv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new zt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new li({vertexShader:fv,fragmentShader:dv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new An(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mv extends js{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const _=new pv,m=t.getContextAttributes();let g=null,E=null;const S=[],y=[],D=new Ce;let C=null;const R=new en;R.viewport=new pt;const A=new en;A.viewport=new pt;const M=[R,A],v=new hv;let x=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let J=S[ee];return J===void 0&&(J=new Fa,S[ee]=J),J.getTargetRaySpace()},this.getControllerGrip=function(ee){let J=S[ee];return J===void 0&&(J=new Fa,S[ee]=J),J.getGripSpace()},this.getHand=function(ee){let J=S[ee];return J===void 0&&(J=new Fa,S[ee]=J),J.getHandSpace()};function P(ee){const J=y.indexOf(ee.inputSource);if(J===-1)return;const te=S[J];te!==void 0&&(te.update(ee.inputSource,ee.frame,l||o),te.dispatchEvent({type:ee.type,data:ee.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",L);for(let ee=0;ee<S.length;ee++){const J=y[ee];J!==null&&(y[ee]=null,S[ee].disconnect(J))}x=null,T=null,_.reset(),e.setRenderTarget(g),d=null,f=null,u=null,s=null,E=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){const J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Ji(d.framebufferWidth,d.framebufferHeight,{format:En,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,te=null,Y=null;m.depth&&(Y=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=m.stencil?Hs:Is,te=m.stencil?zs:Zi);const K={colorFormat:t.RGBA8,depthFormat:Y,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(K),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),E=new Ji(f.textureWidth,f.textureHeight,{format:En,type:ci,depthTexture:new Mf(f.textureWidth,f.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function L(ee){for(let J=0;J<ee.removed.length;J++){const te=ee.removed[J],Y=y.indexOf(te);Y>=0&&(y[Y]=null,S[Y].disconnect(te))}for(let J=0;J<ee.added.length;J++){const te=ee.added[J];let Y=y.indexOf(te);if(Y===-1){for(let ne=0;ne<S.length;ne++)if(ne>=y.length){y.push(te),Y=ne;break}else if(y[ne]===null){y[ne]=te,Y=ne;break}if(Y===-1)break}const K=S[Y];K&&K.connect(te)}}const O=new k,z=new k;function B(ee,J,te){O.setFromMatrixPosition(J.matrixWorld),z.setFromMatrixPosition(te.matrixWorld);const Y=O.distanceTo(z),K=J.projectionMatrix.elements,ne=te.projectionMatrix.elements,me=K[14]/(K[10]-1),Te=K[14]/(K[10]+1),Ee=(K[9]+1)/K[5],ve=(K[9]-1)/K[5],F=(K[8]-1)/K[0],Re=(ne[8]+1)/ne[0],Pe=me*F,Fe=me*Re,N=Y/(-F+Re),q=N*-F;if(J.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(q),ee.translateZ(N),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),K[10]===-1)ee.projectionMatrix.copy(J.projectionMatrix),ee.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const V=me+N,w=Te+N,b=Pe-q,H=Fe+(Y-q),W=Ee*Te/w*V,j=ve*Te/w*V;ee.projectionMatrix.makePerspective(b,H,W,j,V,w),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ce(ee,J){J===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(J.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let J=ee.near,te=ee.far;_.texture!==null&&(_.depthNear>0&&(J=_.depthNear),_.depthFar>0&&(te=_.depthFar)),v.near=A.near=R.near=J,v.far=A.far=R.far=te,(x!==v.near||T!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),x=v.near,T=v.far),R.layers.mask=ee.layers.mask|2,A.layers.mask=ee.layers.mask|4,v.layers.mask=R.layers.mask|A.layers.mask;const Y=ee.parent,K=v.cameras;ce(v,Y);for(let ne=0;ne<K.length;ne++)ce(K[ne],Y);K.length===2?B(v,R,A):v.projectionMatrix.copy(R.projectionMatrix),le(ee,v,Y)};function le(ee,J,te){te===null?ee.matrix.copy(J.matrixWorld):(ee.matrix.copy(te.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(J.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(J.projectionMatrix),ee.projectionMatrixInverse.copy(J.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Vs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(ee){c=ee,f!==null&&(f.fixedFoveation=ee),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ee)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let ae=null;function ge(ee,J){if(h=J.getViewerPose(l||o),p=J,h!==null){const te=h.views;d!==null&&(e.setRenderTargetFramebuffer(E,d.framebuffer),e.setRenderTarget(E));let Y=!1;te.length!==v.cameras.length&&(v.cameras.length=0,Y=!0);for(let ne=0;ne<te.length;ne++){const me=te[ne];let Te=null;if(d!==null)Te=d.getViewport(me);else{const ve=u.getViewSubImage(f,me);Te=ve.viewport,ne===0&&(e.setRenderTargetTextures(E,ve.colorTexture,f.ignoreDepthValues?void 0:ve.depthStencilTexture),e.setRenderTarget(E))}let Ee=M[ne];Ee===void 0&&(Ee=new en,Ee.layers.enable(ne),Ee.viewport=new pt,M[ne]=Ee),Ee.matrix.fromArray(me.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(me.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Te.x,Te.y,Te.width,Te.height),ne===0&&(v.matrix.copy(Ee.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),Y===!0&&v.cameras.push(Ee)}const K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){const ne=u.getDepthInformation(te[0]);ne&&ne.isValid&&ne.texture&&_.init(e,ne,s.renderState)}}for(let te=0;te<S.length;te++){const Y=y[te],K=S[te];Y!==null&&K!==void 0&&K.update(Y,J,l||o)}ae&&ae(ee,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),p=null}const Ae=new yf;Ae.setAnimationLoop(ge),this.setAnimationLoop=function(ee){ae=ee},this.dispose=function(){}}}const Hi=new Tn,gv=new Qe;function _v(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,_f(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,E,S,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,E,S):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===$t&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===$t&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const E=e.get(g),S=E.envMap,y=E.envMapRotation;S&&(m.envMap.value=S,Hi.copy(y),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(gv.makeRotationFromEuler(Hi)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,E,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*E,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,E){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===$t&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const E=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function vv(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,S){const y=S.program;n.uniformBlockBinding(E,y)}function l(E,S){let y=s[E.id];y===void 0&&(p(E),y=h(E),s[E.id]=y,E.addEventListener("dispose",m));const D=S.program;n.updateUBOMapping(E,D);const C=e.render.frame;r[E.id]!==C&&(f(E),r[E.id]=C)}function h(E){const S=u();E.__bindingPointIndex=S;const y=i.createBuffer(),D=E.__size,C=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,D,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const S=s[E.id],y=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let C=0,R=y.length;C<R;C++){const A=Array.isArray(y[C])?y[C]:[y[C]];for(let M=0,v=A.length;M<v;M++){const x=A[M];if(d(x,C,M,D)===!0){const T=x.__offset,P=Array.isArray(x.value)?x.value:[x.value];let U=0;for(let L=0;L<P.length;L++){const O=P[L],z=_(O);typeof O=="number"||typeof O=="boolean"?(x.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,T+U,x.__data)):O.isMatrix3?(x.__data[0]=O.elements[0],x.__data[1]=O.elements[1],x.__data[2]=O.elements[2],x.__data[3]=0,x.__data[4]=O.elements[3],x.__data[5]=O.elements[4],x.__data[6]=O.elements[5],x.__data[7]=0,x.__data[8]=O.elements[6],x.__data[9]=O.elements[7],x.__data[10]=O.elements[8],x.__data[11]=0):(O.toArray(x.__data,U),U+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,S,y,D){const C=E.value,R=S+"_"+y;if(D[R]===void 0)return typeof C=="number"||typeof C=="boolean"?D[R]=C:D[R]=C.clone(),!0;{const A=D[R];if(typeof C=="number"||typeof C=="boolean"){if(A!==C)return D[R]=C,!0}else if(A.equals(C)===!1)return A.copy(C),!0}return!1}function p(E){const S=E.uniforms;let y=0;const D=16;for(let R=0,A=S.length;R<A;R++){const M=Array.isArray(S[R])?S[R]:[S[R]];for(let v=0,x=M.length;v<x;v++){const T=M[v],P=Array.isArray(T.value)?T.value:[T.value];for(let U=0,L=P.length;U<L;U++){const O=P[U],z=_(O),B=y%D,ce=B%z.boundary,le=B+ce;y+=ce,le!==0&&D-le<z.storage&&(y+=D-le),T.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=y,y+=z.storage}}}const C=y%D;return C>0&&(y+=D-C),E.__size=y,E.__cache={},this}function _(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function m(E){const S=E.target;S.removeEventListener("dispose",m);const y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(const E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}class xv{constructor(e={}){const{canvas:t=ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let m=null,g=null;const E=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ot,this.toneMapping=Ui,this.toneMappingExposure=1;const y=this;let D=!1,C=0,R=0,A=null,M=-1,v=null;const x=new pt,T=new pt;let P=null;const U=new je(0);let L=0,O=t.width,z=t.height,B=1,ce=null,le=null;const ae=new pt(0,0,O,z),ge=new pt(0,0,O,z);let Ae=!1;const ee=new dl;let J=!1,te=!1;const Y=new Qe,K=new Qe,ne=new k,me=new pt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ee=!1;function ve(){return A===null?B:1}let F=n;function Re(I,Z){return t.getContext(I,Z)}try{const I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sl}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),F===null){const Z="webgl2";if(F=Re(Z,I),F===null)throw Re(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Pe,Fe,N,q,V,w,b,H,W,j,ie,xe,ue,_e,We,he,ye,De,Be,Se,ze,ke,et,G;function Me(){Pe=new Eg(F),Pe.init(),ke=new lv(F,Pe),Fe=new vg(F,Pe,e,ke),N=new ov(F,Pe),Fe.reverseDepthBuffer&&f&&N.buffers.depth.setReversed(!0),q=new Ag(F),V=new X_,w=new cv(F,Pe,N,V,Fe,ke,q),b=new yg(y),H=new bg(y),W=new Up(F),et=new gg(F,W),j=new wg(F,W,q,et),ie=new Cg(F,j,W,q),Be=new Rg(F,Fe,w),he=new xg(V),xe=new W_(y,b,H,Pe,Fe,et,he),ue=new _v(y,V),_e=new Y_,We=new Q_(Pe),De=new mg(y,b,H,N,ie,d,c),ye=new sv(y,ie,Fe),G=new vv(F,q,Fe,N),Se=new _g(F,Pe,q),ze=new Tg(F,Pe,q),q.programs=xe.programs,y.capabilities=Fe,y.extensions=Pe,y.properties=V,y.renderLists=_e,y.shadowMap=ye,y.state=N,y.info=q}Me();const oe=new mv(y,F);this.xr=oe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const I=Pe.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Pe.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(O,z,!1))},this.getSize=function(I){return I.set(O,z)},this.setSize=function(I,Z,se=!0){if(oe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,z=Z,t.width=Math.floor(I*B),t.height=Math.floor(Z*B),se===!0&&(t.style.width=I+"px",t.style.height=Z+"px"),this.setViewport(0,0,I,Z)},this.getDrawingBufferSize=function(I){return I.set(O*B,z*B).floor()},this.setDrawingBufferSize=function(I,Z,se){O=I,z=Z,B=se,t.width=Math.floor(I*se),t.height=Math.floor(Z*se),this.setViewport(0,0,I,Z)},this.getCurrentViewport=function(I){return I.copy(x)},this.getViewport=function(I){return I.copy(ae)},this.setViewport=function(I,Z,se,re){I.isVector4?ae.set(I.x,I.y,I.z,I.w):ae.set(I,Z,se,re),N.viewport(x.copy(ae).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(ge)},this.setScissor=function(I,Z,se,re){I.isVector4?ge.set(I.x,I.y,I.z,I.w):ge.set(I,Z,se,re),N.scissor(T.copy(ge).multiplyScalar(B).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(I){N.setScissorTest(Ae=I)},this.setOpaqueSort=function(I){ce=I},this.setTransparentSort=function(I){le=I},this.getClearColor=function(I){return I.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor.apply(De,arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha.apply(De,arguments)},this.clear=function(I=!0,Z=!0,se=!0){let re=0;if(I){let Q=!1;if(A!==null){const we=A.texture.format;Q=we===hl||we===ll||we===cl}if(Q){const we=A.texture.type,Oe=we===ci||we===Zi||we===Nr||we===zs||we===ol||we===al,qe=De.getClearColor(),He=De.getClearAlpha(),Ze=qe.r,tt=qe.g,Ve=qe.b;Oe?(p[0]=Ze,p[1]=tt,p[2]=Ve,p[3]=He,F.clearBufferuiv(F.COLOR,0,p)):(_[0]=Ze,_[1]=tt,_[2]=Ve,_[3]=He,F.clearBufferiv(F.COLOR,0,_))}else re|=F.COLOR_BUFFER_BIT}Z&&(re|=F.DEPTH_BUFFER_BIT),se&&(re|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),_e.dispose(),We.dispose(),V.dispose(),b.dispose(),H.dispose(),ie.dispose(),et.dispose(),G.dispose(),xe.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",It),oe.removeEventListener("sessionend",lt),kt.stop()};function pe(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const I=q.autoReset,Z=ye.enabled,se=ye.autoUpdate,re=ye.needsUpdate,Q=ye.type;Me(),q.autoReset=I,ye.enabled=Z,ye.autoUpdate=se,ye.needsUpdate=re,ye.type=Q}function Ue(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function X(I){const Z=I.target;Z.removeEventListener("dispose",X),de(Z)}function de(I){Le(I),V.remove(I)}function Le(I){const Z=V.get(I).programs;Z!==void 0&&(Z.forEach(function(se){xe.releaseProgram(se)}),I.isShaderMaterial&&xe.releaseShaderCache(I))}this.renderBufferDirect=function(I,Z,se,re,Q,we){Z===null&&(Z=Te);const Oe=Q.isMesh&&Q.matrixWorld.determinant()<0,qe=qn(I,Z,se,re,Q);N.setMaterial(re,Oe);let He=se.index,Ze=1;if(re.wireframe===!0){if(He=j.getWireframeAttribute(se),He===void 0)return;Ze=2}const tt=se.drawRange,Ve=se.attributes.position;let ut=tt.start*Ze,gt=(tt.start+tt.count)*Ze;we!==null&&(ut=Math.max(ut,we.start*Ze),gt=Math.min(gt,(we.start+we.count)*Ze)),He!==null?(ut=Math.max(ut,0),gt=Math.min(gt,He.count)):Ve!=null&&(ut=Math.max(ut,0),gt=Math.min(gt,Ve.count));const Ke=gt-ut;if(Ke<0||Ke===1/0)return;et.setup(Q,re,qe,se,He);let At,ot=Se;if(He!==null&&(At=W.get(He),ot=ze,ot.setIndex(At)),Q.isMesh)re.wireframe===!0?(N.setLineWidth(re.wireframeLinewidth*ve()),ot.setMode(F.LINES)):ot.setMode(F.TRIANGLES);else if(Q.isLine){let Xe=re.linewidth;Xe===void 0&&(Xe=1),N.setLineWidth(Xe*ve()),Q.isLineSegments?ot.setMode(F.LINES):Q.isLineLoop?ot.setMode(F.LINE_LOOP):ot.setMode(F.LINE_STRIP)}else Q.isPoints?ot.setMode(F.POINTS):Q.isSprite&&ot.setMode(F.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)ot.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))ot.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{const Xe=Q._multiDrawStarts,_n=Q._multiDrawCounts,ht=Q._multiDrawCount,rn=He?W.get(He).bytesPerElement:1,ns=V.get(re).currentProgram.getUniforms();for(let ln=0;ln<ht;ln++)ns.setValue(F,"_gl_DrawID",ln),ot.render(Xe[ln]/rn,_n[ln])}else if(Q.isInstancedMesh)ot.renderInstances(ut,Ke,Q.count);else if(se.isInstancedBufferGeometry){const Xe=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,_n=Math.min(se.instanceCount,Xe);ot.renderInstances(ut,Ke,_n)}else ot.render(ut,Ke)};function fe(I,Z,se){I.transparent===!0&&I.side===Xt&&I.forceSinglePass===!1?(I.side=$t,I.needsUpdate=!0,fi(I,Z,se),I.side=ai,I.needsUpdate=!0,fi(I,Z,se),I.side=Xt):fi(I,Z,se)}this.compile=function(I,Z,se=null){se===null&&(se=I),g=We.get(se),g.init(Z),S.push(g),se.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),I!==se&&I.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(g.pushLight(Q),Q.castShadow&&g.pushShadow(Q))}),g.setupLights();const re=new Set;return I.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;const we=Q.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){const qe=we[Oe];fe(qe,se,Q),re.add(qe)}else fe(we,se,Q),re.add(we)}),S.pop(),g=null,re},this.compileAsync=function(I,Z,se=null){const re=this.compile(I,Z,se);return new Promise(Q=>{function we(){if(re.forEach(function(Oe){V.get(Oe).currentProgram.isReady()&&re.delete(Oe)}),re.size===0){Q(I);return}setTimeout(we,10)}Pe.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let yt=null;function Mt(I){yt&&yt(I)}function It(){kt.stop()}function lt(){kt.start()}const kt=new yf;kt.setAnimationLoop(Mt),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(I){yt=I,oe.setAnimationLoop(I),I===null?kt.stop():kt.start()},oe.addEventListener("sessionstart",It),oe.addEventListener("sessionend",lt),this.render=function(I,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(Z),Z=oe.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,Z,A),g=We.get(I,S.length),g.init(Z),S.push(g),K.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ee.setFromProjectionMatrix(K),te=this.localClippingEnabled,J=he.init(this.clippingPlanes,te),m=_e.get(I,E.length),m.init(),E.push(m),oe.enabled===!0&&oe.isPresenting===!0){const we=y.xr.getDepthSensingMesh();we!==null&&cn(we,Z,-1/0,y.sortObjects)}cn(I,Z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ce,le),Ee=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Ee&&De.addToRenderList(m,I),this.info.render.frame++,J===!0&&he.beginShadows();const se=g.state.shadowsArray;ye.render(se,I,Z),J===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=m.opaque,Q=m.transmissive;if(g.setupLights(),Z.isArrayCamera){const we=Z.cameras;if(Q.length>0)for(let Oe=0,qe=we.length;Oe<qe;Oe++){const He=we[Oe];sn(re,Q,I,He)}Ee&&De.render(I);for(let Oe=0,qe=we.length;Oe<qe;Oe++){const He=we[Oe];Un(m,I,He,He.viewport)}}else Q.length>0&&sn(re,Q,I,Z),Ee&&De.render(I),Un(m,I,Z);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),I.isScene===!0&&I.onAfterRender(y,I,Z),et.resetDefaultState(),M=-1,v=null,S.pop(),S.length>0?(g=S[S.length-1],J===!0&&he.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,E.pop(),E.length>0?m=E[E.length-1]:m=null};function cn(I,Z,se,re){if(I.visible===!1)return;if(I.layers.test(Z.layers)){if(I.isGroup)se=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Z);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ee.intersectsSprite(I)){re&&me.setFromMatrixPosition(I.matrixWorld).applyMatrix4(K);const Oe=ie.update(I),qe=I.material;qe.visible&&m.push(I,Oe,qe,se,me.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ee.intersectsObject(I))){const Oe=ie.update(I),qe=I.material;if(re&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),me.copy(I.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),me.copy(Oe.boundingSphere.center)),me.applyMatrix4(I.matrixWorld).applyMatrix4(K)),Array.isArray(qe)){const He=Oe.groups;for(let Ze=0,tt=He.length;Ze<tt;Ze++){const Ve=He[Ze],ut=qe[Ve.materialIndex];ut&&ut.visible&&m.push(I,Oe,ut,se,me.z,Ve)}}else qe.visible&&m.push(I,Oe,qe,se,me.z,null)}}const we=I.children;for(let Oe=0,qe=we.length;Oe<qe;Oe++)cn(we[Oe],Z,se,re)}function Un(I,Z,se,re){const Q=I.opaque,we=I.transmissive,Oe=I.transparent;g.setupLightsView(se),J===!0&&he.setGlobalState(y.clippingPlanes,se),re&&N.viewport(x.copy(re)),Q.length>0&&ui(Q,Z,se),we.length>0&&ui(we,Z,se),Oe.length>0&&ui(Oe,Z,se),N.buffers.depth.setTest(!0),N.buffers.depth.setMask(!0),N.buffers.color.setMask(!0),N.setPolygonOffset(!1)}function sn(I,Z,se,re){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[re.id]===void 0&&(g.state.transmissionRenderTarget[re.id]=new Ji(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?Vr:ci,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ft.workingColorSpace}));const we=g.state.transmissionRenderTarget[re.id],Oe=re.viewport||x;we.setSize(Oe.z,Oe.w);const qe=y.getRenderTarget();y.setRenderTarget(we),y.getClearColor(U),L=y.getClearAlpha(),L<1&&y.setClearColor(16777215,.5),y.clear(),Ee&&De.render(se);const He=y.toneMapping;y.toneMapping=Ui;const Ze=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),g.setupLightsView(re),J===!0&&he.setGlobalState(y.clippingPlanes,re),ui(I,se,re),w.updateMultisampleRenderTarget(we),w.updateRenderTargetMipmap(we),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ve=0,ut=Z.length;Ve<ut;Ve++){const gt=Z[Ve],Ke=gt.object,At=gt.geometry,ot=gt.material,Xe=gt.group;if(ot.side===Xt&&Ke.layers.test(re.layers)){const _n=ot.side;ot.side=$t,ot.needsUpdate=!0,Xn(Ke,se,re,At,ot,Xe),ot.side=_n,ot.needsUpdate=!0,tt=!0}}tt===!0&&(w.updateMultisampleRenderTarget(we),w.updateRenderTargetMipmap(we))}y.setRenderTarget(qe),y.setClearColor(U,L),Ze!==void 0&&(re.viewport=Ze),y.toneMapping=He}function ui(I,Z,se){const re=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,we=I.length;Q<we;Q++){const Oe=I[Q],qe=Oe.object,He=Oe.geometry,Ze=re===null?Oe.material:re,tt=Oe.group;qe.layers.test(se.layers)&&Xn(qe,Z,se,He,Ze,tt)}}function Xn(I,Z,se,re,Q,we){I.onBeforeRender(y,Z,se,re,Q,we),I.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),Q.onBeforeRender(y,Z,se,re,I,we),Q.transparent===!0&&Q.side===Xt&&Q.forceSinglePass===!1?(Q.side=$t,Q.needsUpdate=!0,y.renderBufferDirect(se,Z,re,Q,I,we),Q.side=ai,Q.needsUpdate=!0,y.renderBufferDirect(se,Z,re,Q,I,we),Q.side=Xt):y.renderBufferDirect(se,Z,re,Q,I,we),I.onAfterRender(y,Z,se,re,Q,we)}function fi(I,Z,se){Z.isScene!==!0&&(Z=Te);const re=V.get(I),Q=g.state.lights,we=g.state.shadowsArray,Oe=Q.state.version,qe=xe.getParameters(I,Q.state,we,Z,se),He=xe.getProgramCacheKey(qe);let Ze=re.programs;re.environment=I.isMeshStandardMaterial?Z.environment:null,re.fog=Z.fog,re.envMap=(I.isMeshStandardMaterial?H:b).get(I.envMap||re.environment),re.envMapRotation=re.environment!==null&&I.envMap===null?Z.environmentRotation:I.envMapRotation,Ze===void 0&&(I.addEventListener("dispose",X),Ze=new Map,re.programs=Ze);let tt=Ze.get(He);if(tt!==void 0){if(re.currentProgram===tt&&re.lightsStateVersion===Oe)return jr(I,qe),tt}else qe.uniforms=xe.getUniforms(I),I.onBeforeCompile(qe,y),tt=xe.acquireProgram(qe,He),Ze.set(He,tt),re.uniforms=qe.uniforms;const Ve=re.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ve.clippingPlanes=he.uniform),jr(I,qe),re.needsLights=ca(I),re.lightsStateVersion=Oe,re.needsLights&&(Ve.ambientLightColor.value=Q.state.ambient,Ve.lightProbe.value=Q.state.probe,Ve.directionalLights.value=Q.state.directional,Ve.directionalLightShadows.value=Q.state.directionalShadow,Ve.spotLights.value=Q.state.spot,Ve.spotLightShadows.value=Q.state.spotShadow,Ve.rectAreaLights.value=Q.state.rectArea,Ve.ltc_1.value=Q.state.rectAreaLTC1,Ve.ltc_2.value=Q.state.rectAreaLTC2,Ve.pointLights.value=Q.state.point,Ve.pointLightShadows.value=Q.state.pointShadow,Ve.hemisphereLights.value=Q.state.hemi,Ve.directionalShadowMap.value=Q.state.directionalShadowMap,Ve.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Ve.spotShadowMap.value=Q.state.spotShadowMap,Ve.spotLightMatrix.value=Q.state.spotLightMatrix,Ve.spotLightMap.value=Q.state.spotLightMap,Ve.pointShadowMap.value=Q.state.pointShadowMap,Ve.pointShadowMatrix.value=Q.state.pointShadowMatrix),re.currentProgram=tt,re.uniformsList=null,tt}function er(I){if(I.uniformsList===null){const Z=I.currentProgram.getUniforms();I.uniformsList=ko.seqWithValue(Z.seq,I.uniforms)}return I.uniformsList}function jr(I,Z){const se=V.get(I);se.outputColorSpace=Z.outputColorSpace,se.batching=Z.batching,se.batchingColor=Z.batchingColor,se.instancing=Z.instancing,se.instancingColor=Z.instancingColor,se.instancingMorph=Z.instancingMorph,se.skinning=Z.skinning,se.morphTargets=Z.morphTargets,se.morphNormals=Z.morphNormals,se.morphColors=Z.morphColors,se.morphTargetsCount=Z.morphTargetsCount,se.numClippingPlanes=Z.numClippingPlanes,se.numIntersection=Z.numClipIntersection,se.vertexAlphas=Z.vertexAlphas,se.vertexTangents=Z.vertexTangents,se.toneMapping=Z.toneMapping}function qn(I,Z,se,re,Q){Z.isScene!==!0&&(Z=Te),w.resetTextureUnits();const we=Z.fog,Oe=re.isMeshStandardMaterial?Z.environment:null,qe=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:nn,He=(re.isMeshStandardMaterial?H:b).get(re.envMap||Oe),Ze=re.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,tt=!!se.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ve=!!se.morphAttributes.position,ut=!!se.morphAttributes.normal,gt=!!se.morphAttributes.color;let Ke=Ui;re.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ke=y.toneMapping);const At=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ot=At!==void 0?At.length:0,Xe=V.get(re),_n=g.state.lights;if(J===!0&&(te===!0||I!==v)){const vn=I===v&&re.id===M;he.setState(re,I,vn)}let ht=!1;re.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==_n.state.version||Xe.outputColorSpace!==qe||Q.isBatchedMesh&&Xe.batching===!1||!Q.isBatchedMesh&&Xe.batching===!0||Q.isBatchedMesh&&Xe.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&Xe.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&Xe.instancing===!1||!Q.isInstancedMesh&&Xe.instancing===!0||Q.isSkinnedMesh&&Xe.skinning===!1||!Q.isSkinnedMesh&&Xe.skinning===!0||Q.isInstancedMesh&&Xe.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xe.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xe.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xe.instancingMorph===!1&&Q.morphTexture!==null||Xe.envMap!==He||re.fog===!0&&Xe.fog!==we||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==he.numPlanes||Xe.numIntersection!==he.numIntersection)||Xe.vertexAlphas!==Ze||Xe.vertexTangents!==tt||Xe.morphTargets!==Ve||Xe.morphNormals!==ut||Xe.morphColors!==gt||Xe.toneMapping!==Ke||Xe.morphTargetsCount!==ot)&&(ht=!0):(ht=!0,Xe.__version=re.version);let rn=Xe.currentProgram;ht===!0&&(rn=fi(re,Z,Q));let ns=!1,ln=!1,nr=!1;const Tt=rn.getUniforms(),Nn=Xe.uniforms;if(N.useProgram(rn.program)&&(ns=!0,ln=!0,nr=!0),re.id!==M&&(M=re.id,ln=!0),ns||v!==I){N.buffers.depth.getReversed()?(Y.copy(I.projectionMatrix),lp(Y),hp(Y),Tt.setValue(F,"projectionMatrix",Y)):Tt.setValue(F,"projectionMatrix",I.projectionMatrix),Tt.setValue(F,"viewMatrix",I.matrixWorldInverse);const di=Tt.map.cameraPosition;di!==void 0&&di.setValue(F,ne.setFromMatrixPosition(I.matrixWorld)),Fe.logarithmicDepthBuffer&&Tt.setValue(F,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&Tt.setValue(F,"isOrthographic",I.isOrthographicCamera===!0),v!==I&&(v=I,ln=!0,nr=!0)}if(Q.isSkinnedMesh){Tt.setOptional(F,Q,"bindMatrix"),Tt.setOptional(F,Q,"bindMatrixInverse");const vn=Q.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Tt.setValue(F,"boneTexture",vn.boneTexture,w))}Q.isBatchedMesh&&(Tt.setOptional(F,Q,"batchingTexture"),Tt.setValue(F,"batchingTexture",Q._matricesTexture,w),Tt.setOptional(F,Q,"batchingIdTexture"),Tt.setValue(F,"batchingIdTexture",Q._indirectTexture,w),Tt.setOptional(F,Q,"batchingColorTexture"),Q._colorsTexture!==null&&Tt.setValue(F,"batchingColorTexture",Q._colorsTexture,w));const ir=se.morphAttributes;if((ir.position!==void 0||ir.normal!==void 0||ir.color!==void 0)&&Be.update(Q,se,rn),(ln||Xe.receiveShadow!==Q.receiveShadow)&&(Xe.receiveShadow=Q.receiveShadow,Tt.setValue(F,"receiveShadow",Q.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Nn.envMap.value=He,Nn.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&Z.environment!==null&&(Nn.envMapIntensity.value=Z.environmentIntensity),ln&&(Tt.setValue(F,"toneMappingExposure",y.toneMappingExposure),Xe.needsLights&&tr(Nn,nr),we&&re.fog===!0&&ue.refreshFogUniforms(Nn,we),ue.refreshMaterialUniforms(Nn,re,B,z,g.state.transmissionRenderTarget[I.id]),ko.upload(F,er(Xe),Nn,w)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(ko.upload(F,er(Xe),Nn,w),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&Tt.setValue(F,"center",Q.center),Tt.setValue(F,"modelViewMatrix",Q.modelViewMatrix),Tt.setValue(F,"normalMatrix",Q.normalMatrix),Tt.setValue(F,"modelMatrix",Q.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const vn=re.uniformsGroups;for(let di=0,pi=vn.length;di<pi;di++){const Nl=vn[di];G.update(Nl,rn),G.bind(Nl,rn)}}return rn}function tr(I,Z){I.ambientLightColor.needsUpdate=Z,I.lightProbe.needsUpdate=Z,I.directionalLights.needsUpdate=Z,I.directionalLightShadows.needsUpdate=Z,I.pointLights.needsUpdate=Z,I.pointLightShadows.needsUpdate=Z,I.spotLights.needsUpdate=Z,I.spotLightShadows.needsUpdate=Z,I.rectAreaLights.needsUpdate=Z,I.hemisphereLights.needsUpdate=Z}function ca(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(I,Z,se){V.get(I.texture).__webglTexture=Z,V.get(I.depthTexture).__webglTexture=se;const re=V.get(I);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=se===void 0,re.__autoAllocateDepthBuffer||Pe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,Z){const se=V.get(I);se.__webglFramebuffer=Z,se.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(I,Z=0,se=0){A=I,C=Z,R=se;let re=!0,Q=null,we=!1,Oe=!1;if(I){const He=V.get(I);if(He.__useDefaultFramebuffer!==void 0)N.bindFramebuffer(F.FRAMEBUFFER,null),re=!1;else if(He.__webglFramebuffer===void 0)w.setupRenderTarget(I);else if(He.__hasExternalTextures)w.rebindTextures(I,V.get(I.texture).__webglTexture,V.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ve=I.depthTexture;if(He.__boundDepthTexture!==Ve){if(Ve!==null&&V.has(Ve)&&(I.width!==Ve.image.width||I.height!==Ve.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(I)}}const Ze=I.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Oe=!0);const tt=V.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(tt[Z])?Q=tt[Z][se]:Q=tt[Z],we=!0):I.samples>0&&w.useMultisampledRTT(I)===!1?Q=V.get(I).__webglMultisampledFramebuffer:Array.isArray(tt)?Q=tt[se]:Q=tt,x.copy(I.viewport),T.copy(I.scissor),P=I.scissorTest}else x.copy(ae).multiplyScalar(B).floor(),T.copy(ge).multiplyScalar(B).floor(),P=Ae;if(N.bindFramebuffer(F.FRAMEBUFFER,Q)&&re&&N.drawBuffers(I,Q),N.viewport(x),N.scissor(T),N.setScissorTest(P),we){const He=V.get(I.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+Z,He.__webglTexture,se)}else if(Oe){const He=V.get(I.texture),Ze=Z||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,He.__webglTexture,se||0,Ze)}M=-1},this.readRenderTargetPixels=function(I,Z,se,re,Q,we,Oe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=V.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Oe!==void 0&&(qe=qe[Oe]),qe){N.bindFramebuffer(F.FRAMEBUFFER,qe);try{const He=I.texture,Ze=He.format,tt=He.type;if(!Fe.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=I.width-re&&se>=0&&se<=I.height-Q&&F.readPixels(Z,se,re,Q,ke.convert(Ze),ke.convert(tt),we)}finally{const He=A!==null?V.get(A).__webglFramebuffer:null;N.bindFramebuffer(F.FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(I,Z,se,re,Q,we,Oe){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=V.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Oe!==void 0&&(qe=qe[Oe]),qe){const He=I.texture,Ze=He.format,tt=He.type;if(!Fe.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=I.width-re&&se>=0&&se<=I.height-Q){N.bindFramebuffer(F.FRAMEBUFFER,qe);const Ve=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.bufferData(F.PIXEL_PACK_BUFFER,we.byteLength,F.STREAM_READ),F.readPixels(Z,se,re,Q,ke.convert(Ze),ke.convert(tt),0);const ut=A!==null?V.get(A).__webglFramebuffer:null;N.bindFramebuffer(F.FRAMEBUFFER,ut);const gt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await cp(F,gt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Ve),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,we),F.deleteBuffer(Ve),F.deleteSync(gt),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,Z=null,se=0){I.isTexture!==!0&&(yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,I=arguments[1]);const re=Math.pow(2,-se),Q=Math.floor(I.image.width*re),we=Math.floor(I.image.height*re),Oe=Z!==null?Z.x:0,qe=Z!==null?Z.y:0;w.setTexture2D(I,0),F.copyTexSubImage2D(F.TEXTURE_2D,se,0,0,Oe,qe,Q,we),N.unbindTexture()},this.copyTextureToTexture=function(I,Z,se=null,re=null,Q=0){I.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,I=arguments[1],Z=arguments[2],Q=arguments[3]||0,se=null);let we,Oe,qe,He,Ze,tt,Ve,ut,gt;const Ke=I.isCompressedTexture?I.mipmaps[Q]:I.image;se!==null?(we=se.max.x-se.min.x,Oe=se.max.y-se.min.y,qe=se.isBox3?se.max.z-se.min.z:1,He=se.min.x,Ze=se.min.y,tt=se.isBox3?se.min.z:0):(we=Ke.width,Oe=Ke.height,qe=Ke.depth||1,He=0,Ze=0,tt=0),re!==null?(Ve=re.x,ut=re.y,gt=re.z):(Ve=0,ut=0,gt=0);const At=ke.convert(Z.format),ot=ke.convert(Z.type);let Xe;Z.isData3DTexture?(w.setTexture3D(Z,0),Xe=F.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(w.setTexture2DArray(Z,0),Xe=F.TEXTURE_2D_ARRAY):(w.setTexture2D(Z,0),Xe=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,Z.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,Z.unpackAlignment);const _n=F.getParameter(F.UNPACK_ROW_LENGTH),ht=F.getParameter(F.UNPACK_IMAGE_HEIGHT),rn=F.getParameter(F.UNPACK_SKIP_PIXELS),ns=F.getParameter(F.UNPACK_SKIP_ROWS),ln=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Ke.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ke.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,He),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ze),F.pixelStorei(F.UNPACK_SKIP_IMAGES,tt);const nr=I.isDataArrayTexture||I.isData3DTexture,Tt=Z.isDataArrayTexture||Z.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const Nn=V.get(I),ir=V.get(Z),vn=V.get(Nn.__renderTarget),di=V.get(ir.__renderTarget);N.bindFramebuffer(F.READ_FRAMEBUFFER,vn.__webglFramebuffer),N.bindFramebuffer(F.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let pi=0;pi<qe;pi++)nr&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,V.get(I).__webglTexture,Q,tt+pi),I.isDepthTexture?(Tt&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,V.get(Z).__webglTexture,Q,gt+pi),F.blitFramebuffer(He,Ze,we,Oe,Ve,ut,we,Oe,F.DEPTH_BUFFER_BIT,F.NEAREST)):Tt?F.copyTexSubImage3D(Xe,Q,Ve,ut,gt+pi,He,Ze,we,Oe):F.copyTexSubImage2D(Xe,Q,Ve,ut,gt+pi,He,Ze,we,Oe);N.bindFramebuffer(F.READ_FRAMEBUFFER,null),N.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Tt?I.isDataTexture||I.isData3DTexture?F.texSubImage3D(Xe,Q,Ve,ut,gt,we,Oe,qe,At,ot,Ke.data):Z.isCompressedArrayTexture?F.compressedTexSubImage3D(Xe,Q,Ve,ut,gt,we,Oe,qe,At,Ke.data):F.texSubImage3D(Xe,Q,Ve,ut,gt,we,Oe,qe,At,ot,Ke):I.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Q,Ve,ut,we,Oe,At,ot,Ke.data):I.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Q,Ve,ut,Ke.width,Ke.height,At,Ke.data):F.texSubImage2D(F.TEXTURE_2D,Q,Ve,ut,we,Oe,At,ot,Ke);F.pixelStorei(F.UNPACK_ROW_LENGTH,_n),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht),F.pixelStorei(F.UNPACK_SKIP_PIXELS,rn),F.pixelStorei(F.UNPACK_SKIP_ROWS,ns),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ln),Q===0&&Z.generateMipmaps&&F.generateMipmap(Xe),N.unbindTexture()},this.copyTextureToTexture3D=function(I,Z,se=null,re=null,Q=0){return I.isTexture!==!0&&(yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),se=arguments[0]||null,re=arguments[1]||null,I=arguments[2],Z=arguments[3],Q=arguments[4]||0),yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,Z,se,re,Q)},this.initRenderTarget=function(I){V.get(I).__webglFramebuffer===void 0&&w.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?w.setTextureCube(I,0):I.isData3DTexture?w.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?w.setTexture2DArray(I,0):w.setTexture2D(I,0),N.unbindTexture()},this.resetState=function(){C=0,R=0,A=null,N.reset(),et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ft._getDrawingBufferColorSpace(e),t.unpackColorSpace=ft._getUnpackColorSpace()}}class gl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new gl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class yv extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Tf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=qc,this.updateRanges=[],this.version=0,this.uuid=Dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Zt=new k;class Br{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ln(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=_t(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ln(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ln(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ln(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ln(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),n=_t(n,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Br(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Af extends gn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let _s;const cr=new k,vs=new k,xs=new k,ys=new Ce,lr=new Ce,Rf=new Qe,go=new k,hr=new k,_o=new k,kh=new Ce,Oa=new Ce,Bh=new Ce;class Mv extends wt{constructor(e=new Af){if(super(),this.isSprite=!0,this.type="Sprite",_s===void 0){_s=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Tf(t,5);_s.setIndex([0,1,2,0,2,3]),_s.setAttribute("position",new Br(n,3,0,!1)),_s.setAttribute("uv",new Br(n,2,3,!1))}this.geometry=_s,this.material=e,this.center=new Ce(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),Rf.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-xs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;vo(go.set(-.5,-.5,0),xs,o,vs,s,r),vo(hr.set(.5,-.5,0),xs,o,vs,s,r),vo(_o.set(.5,.5,0),xs,o,vs,s,r),kh.set(0,0),Oa.set(1,0),Bh.set(1,1);let a=e.ray.intersectTriangle(go,hr,_o,!1,cr);if(a===null&&(vo(hr.set(-.5,.5,0),xs,o,vs,s,r),Oa.set(0,1),a=e.ray.intersectTriangle(go,_o,hr,!1,cr),a===null))return;const c=e.ray.origin.distanceTo(cr);c<e.near||c>e.far||t.push({distance:c,point:cr.clone(),uv:bn.getInterpolation(cr,go,hr,_o,kh,Oa,Bh,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function vo(i,e,t,n,s,r){ys.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(lr.x=r*ys.x-s*ys.y,lr.y=s*ys.x+r*ys.y):lr.copy(ys),i.copy(e),i.x+=lr.x,i.y+=lr.y,i.applyMatrix4(Rf)}const zh=new k,Hh=new pt,Vh=new pt,Sv=new k,Gh=new Qe,xo=new k,ka=new Hn,Wh=new Qe,Ba=new ea;class Cf extends mt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=zl,this.bindMatrix=new Qe,this.bindMatrixInverse=new Qe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xo),this.boundingBox.expandByPoint(xo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,xo),this.boundingSphere.expandByPoint(xo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ka.copy(this.boundingSphere),ka.applyMatrix4(s),e.ray.intersectsSphere(ka)!==!1&&(Wh.copy(s).invert(),Ba.copy(e.ray).applyMatrix4(Wh),!(this.boundingBox!==null&&Ba.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ba)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===zl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Id?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Hh.fromBufferAttribute(s.attributes.skinIndex,e),Vh.fromBufferAttribute(s.attributes.skinWeight,e),zh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Vh.getComponent(r);if(o!==0){const a=Hh.getComponent(r);Gh.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Sv.copy(zh).applyMatrix4(Gh),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Pf extends wt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class na extends zt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=tn,h=tn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Xh=new Qe,bv=new Qe;class _l{constructor(e=[],t=[]){this.uuid=Dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Qe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Qe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:bv;Xh.multiplyMatrices(a,t[r]),Xh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new _l(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new na(t,e,e,En,In);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Pf),this.bones.push(o),this.boneInverses.push(new Qe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class jc extends Lt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ms=new Qe,qh=new Qe,yo=[],Yh=new hi,Ev=new Qe,ur=new mt,fr=new Hn;class Lf extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new jc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ev)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),Yh.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(Yh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ms),fr.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ur.geometry=this.geometry,ur.material=this.material,ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),e.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ms),qh.multiplyMatrices(n,Ms),ur.matrixWorld=qh,ur.raycast(e,yo);for(let o=0,a=yo.length;o<a;o++){const c=yo[o];c.instanceId=r,c.object=this,t.push(c)}yo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new jc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new na(new Float32Array(s*this.count),s,this.count,Gr,In));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ia extends gn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Xo=new k,qo=new k,jh=new Qe,dr=new ea,Mo=new Hn,za=new k,Kh=new k;class sa extends wt{constructor(e=new Rt,t=new ia){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Xo.fromBufferAttribute(t,s-1),qo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Xo.distanceTo(qo);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;jh.copy(s).invert(),dr.copy(e.ray).applyMatrix4(jh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){const g=h.getX(_),E=h.getX(_+1),S=So(this,e,dr,c,g,E);S&&t.push(S)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(d),g=So(this,e,dr,c,_,m);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){const g=So(this,e,dr,c,_,_+1);g&&t.push(g)}if(this.isLineLoop){const _=So(this,e,dr,c,p-1,d);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function So(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(Xo.fromBufferAttribute(o,s),qo.fromBufferAttribute(o,r),t.distanceSqToSegment(Xo,qo,za,Kh)>n)return;za.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(za);if(!(c<e.near||c>e.far))return{distance:c,point:Kh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const $h=new k,Zh=new k;class If extends sa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)$h.fromBufferAttribute(t,s),Zh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+$h.distanceTo(Zh);e.setAttribute("lineDistance",new dt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class wv extends sa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Df extends gn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Jh=new Qe,Kc=new ea,bo=new Hn,Eo=new k;class Tv extends wt{constructor(e=new Rt,t=new Df){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;Jh.copy(s).invert(),Kc.copy(e.ray).applyMatrix4(Jh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const m=l.getX(p);Eo.fromBufferAttribute(u,m),Qh(Eo,m,c,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Eo.fromBufferAttribute(u,p),Qh(Eo,p,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Qh(i,e,t,n,s,r,o){const a=Kc.distanceSqToPoint(i);if(a<t){const c=new k;Kc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Wr extends zt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ce:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new k,s=[],r=[],o=[],a=new k,c=new Qe;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new k)}r[0]=new k,o[0]=new k;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Bt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Bt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class vl extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ce){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Av extends vl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function xl(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const wo=new k,Ha=new xl,Va=new xl,Ga=new xl;class Rv extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new k){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(wo.subVectors(s[0],s[1]).add(s[0]),l=wo);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=wo),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Ha.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,_,m),Va.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,_,m),Ga.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Ha.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Va.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ga.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ha.calc(c),Va.calc(c),Ga.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new k().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function eu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Cv(i,e){const t=1-i;return t*t*e}function Pv(i,e){return 2*(1-i)*i*e}function Lv(i,e){return i*i*e}function Tr(i,e,t,n){return Cv(i,e)+Pv(i,t)+Lv(i,n)}function Iv(i,e){const t=1-i;return t*t*t*e}function Dv(i,e){const t=1-i;return 3*t*t*i*e}function Uv(i,e){return 3*(1-i)*i*i*e}function Nv(i,e){return i*i*i*e}function Ar(i,e,t,n,s){return Iv(i,e)+Dv(i,t)+Uv(i,n)+Nv(i,s)}class Uf extends Vn{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(e,s.x,r.x,o.x,a.x),Ar(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Fv extends Vn{constructor(e=new k,t=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(e,s.x,r.x,o.x,a.x),Ar(e,s.y,r.y,o.y,a.y),Ar(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Nf extends Vn{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ov extends Vn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ff extends Vn{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class kv extends Vn{constructor(e=new k,t=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new k){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,s.x,r.x,o.x),Tr(e,s.y,r.y,o.y),Tr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Of extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(eu(a,c.x,l.x,h.x,u.x),eu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}}var tu=Object.freeze({__proto__:null,ArcCurve:Av,CatmullRomCurve3:Rv,CubicBezierCurve:Uf,CubicBezierCurve3:Fv,EllipseCurve:vl,LineCurve:Nf,LineCurve3:Ov,QuadraticBezierCurve:Ff,QuadraticBezierCurve3:kv,SplineCurve:Of});class Bv extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new tu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new tu[s.type]().fromJSON(s))}return this}}class zv extends Bv{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Nf(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new Ff(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new Uf(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Of(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new vl(e,t,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ra extends Rt{constructor(e=[new Ce(0,-.5),new Ce(.5,0),new Ce(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Bt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new k,f=new Ce,d=new k,p=new k,_=new k;let m=0,g=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:m=e[E+1].x-e[E].x,g=e[E+1].y-e[E].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[E+1].x-e[E].x,g=e[E+1].y-e[E].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let E=0;E<=t;E++){const S=n+E*h*s,y=Math.sin(S),D=Math.cos(S);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*y,u.y=e[C].y,u.z=e[C].x*D,o.push(u.x,u.y,u.z),f.x=E/t,f.y=C/(e.length-1),a.push(f.x,f.y);const R=c[3*C+0]*y,A=c[3*C+1],M=c[3*C+0]*D;l.push(R,A,M)}}for(let E=0;E<t;E++)for(let S=0;S<e.length-1;S++){const y=S+E*e.length,D=y,C=y+e.length,R=y+e.length+1,A=y+1;r.push(D,C,A),r.push(R,A,C)}this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("uv",new dt(a,2)),this.setAttribute("normal",new dt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ra(e.points,e.segments,e.phiStart,e.phiLength)}}class yl extends ra{constructor(e=1,t=1,n=4,s=8){const r=new zv;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new yl(e.radius,e.length,e.capSegments,e.radialSegments)}}class Ml extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new k,h=new Ce;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new dt(o,3)),this.setAttribute("normal",new dt(a,3)),this.setAttribute("uv",new dt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ml(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Bn extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],m=n/2;let g=0;E(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new dt(u,3)),this.setAttribute("normal",new dt(f,3)),this.setAttribute("uv",new dt(d,2));function E(){const y=new k,D=new k;let C=0;const R=(t-e)/n;for(let A=0;A<=r;A++){const M=[],v=A/r,x=v*(t-e)+e;for(let T=0;T<=s;T++){const P=T/s,U=P*c+a,L=Math.sin(U),O=Math.cos(U);D.x=x*L,D.y=-v*n+m,D.z=x*O,u.push(D.x,D.y,D.z),y.set(L,R,O).normalize(),f.push(y.x,y.y,y.z),d.push(P,1-v),M.push(p++)}_.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){const v=_[M][A],x=_[M+1][A],T=_[M+1][A+1],P=_[M][A+1];(e>0||M!==0)&&(h.push(v,x,P),C+=3),(t>0||M!==r-1)&&(h.push(x,T,P),C+=3)}l.addGroup(g,C,0),g+=C}function S(y){const D=p,C=new Ce,R=new k;let A=0;const M=y===!0?e:t,v=y===!0?1:-1;for(let T=1;T<=s;T++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),p++;const x=p;for(let T=0;T<=s;T++){const U=T/s*c+a,L=Math.cos(U),O=Math.sin(U);R.x=M*O,R.y=m*v,R.z=M*L,u.push(R.x,R.y,R.z),f.push(0,v,0),C.x=L*.5+.5,C.y=O*.5*v+.5,d.push(C.x,C.y),p++}for(let T=0;T<s;T++){const P=D+T,U=x+T;y===!0?h.push(U,U+1,P):h.push(U+1,U,P),A+=3}l.addGroup(g,A,y===!0?1:2),g+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sl extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new dt(r,3)),this.setAttribute("normal",new dt(r.slice(),3)),this.setAttribute("uv",new dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const S=new k,y=new k,D=new k;for(let C=0;C<t.length;C+=3)d(t[C+0],S),d(t[C+1],y),d(t[C+2],D),c(S,y,D,E)}function c(E,S,y,D){const C=D+1,R=[];for(let A=0;A<=C;A++){R[A]=[];const M=E.clone().lerp(y,A/C),v=S.clone().lerp(y,A/C),x=C-A;for(let T=0;T<=x;T++)T===0&&A===C?R[A][T]=M:R[A][T]=M.clone().lerp(v,T/x)}for(let A=0;A<C;A++)for(let M=0;M<2*(C-A)-1;M++){const v=Math.floor(M/2);M%2===0?(f(R[A][v+1]),f(R[A+1][v]),f(R[A][v])):(f(R[A][v+1]),f(R[A+1][v+1]),f(R[A+1][v]))}}function l(E){const S=new k;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(E),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){const E=new k;for(let S=0;S<r.length;S+=3){E.x=r[S+0],E.y=r[S+1],E.z=r[S+2];const y=m(E)/2/Math.PI+.5,D=g(E)/Math.PI+.5;o.push(y,1-D)}p(),u()}function u(){for(let E=0;E<o.length;E+=6){const S=o[E+0],y=o[E+2],D=o[E+4],C=Math.max(S,y,D),R=Math.min(S,y,D);C>.9&&R<.1&&(S<.2&&(o[E+0]+=1),y<.2&&(o[E+2]+=1),D<.2&&(o[E+4]+=1))}}function f(E){r.push(E.x,E.y,E.z)}function d(E,S){const y=E*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){const E=new k,S=new k,y=new k,D=new k,C=new Ce,R=new Ce,A=new Ce;for(let M=0,v=0;M<r.length;M+=9,v+=6){E.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),C.set(o[v+0],o[v+1]),R.set(o[v+2],o[v+3]),A.set(o[v+4],o[v+5]),D.copy(E).add(S).add(y).divideScalar(3);const x=m(D);_(C,v+0,E,x),_(R,v+2,S,x),_(A,v+4,y,x)}}function _(E,S,y,D){D<0&&E.x===1&&(o[S]=E.x-1),y.x===0&&y.z===0&&(o[S]=D/2/Math.PI+.5)}function m(E){return Math.atan2(E.z,-E.x)}function g(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sl(e.vertices,e.indices,e.radius,e.details)}}class Xr extends Rt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/s,d=new k,p=new Ce;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let g=0;g<n;g++){const E=g+m,S=E,y=E+n+1,D=E+n+2,C=E+1;a.push(S,y,C),a.push(y,D,C)}}this.setIndex(a),this.setAttribute("position",new dt(c,3)),this.setAttribute("normal",new dt(l,3)),this.setAttribute("uv",new dt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Ws extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new k,f=new k,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const E=[],S=g/n;let y=0;g===0&&o===0?y=.5/t:g===n&&c===Math.PI&&(y=-.5/t);for(let D=0;D<=t;D++){const C=D/t;u.x=-e*Math.cos(s+C*r)*Math.sin(o+S*a),u.y=e*Math.cos(o+S*a),u.z=e*Math.sin(s+C*r)*Math.sin(o+S*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+y,1-S),E.push(l++)}h.push(E)}for(let g=0;g<n;g++)for(let E=0;E<t;E++){const S=h[g][E+1],y=h[g][E],D=h[g+1][E],C=h[g+1][E+1];(g!==0||o>0)&&d.push(S,y,C),(g!==n-1||c<Math.PI)&&d.push(y,D,C)}this.setIndex(d),this.setAttribute("position",new dt(p,3)),this.setAttribute("normal",new dt(_,3)),this.setAttribute("uv",new dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class bl extends Sl{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bl(e.radius,e.detail)}}class $s extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new k,u=new k,f=new k;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,E=(s+1)*d+p;o.push(_,m,E),o.push(m,g,E)}this.setIndex(o),this.setAttribute("position",new dt(a,3)),this.setAttribute("normal",new dt(c,3)),this.setAttribute("uv",new dt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class El extends gn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gn extends El{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Bt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class wl extends gn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new je(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Hv extends gn{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new je(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jo,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}}function To(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Vv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Gv(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function nu(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function kf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class qr{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Wv extends qr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Vl:r=e,a=2*t-n;break;case Gl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Vl:o=e,c=2*n-t;break;case Gl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,E=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,y=d*m-d*_;for(let D=0;D!==a;++D)r[D]=g*o[h+D]+E*o[l+D]+S*o[c+D]+y*o[u+D];return r}}class Xv extends qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class qv extends qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class Wn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=To(t,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:To(e.times,Array),values:To(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xv(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Wv(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case Or:t=this.InterpolantFactoryMethodLinear;break;case la:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return Or;case this.InterpolantFactoryMethodSmooth:return la}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Vv(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===la,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=Or;class Zs extends Wn{constructor(e,t,n){super(e,t,n)}}Zs.prototype.ValueTypeName="bool";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Fr;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;class Bf extends Wn{}Bf.prototype.ValueTypeName="color";class Xs extends Wn{}Xs.prototype.ValueTypeName="number";class Yv extends qr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let h=l+a;l!==h;l+=4)xt.slerpFlat(r,0,o,l-a,o,l,c);return r}}class qs extends Wn{InterpolantFactoryMethodLinear(e){return new Yv(this.times,this.values,this.getValueSize(),e)}}qs.prototype.ValueTypeName="quaternion";qs.prototype.InterpolantFactoryMethodSmooth=void 0;class Js extends Wn{constructor(e,t,n){super(e,t,n)}}Js.prototype.ValueTypeName="string";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Fr;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;class Ys extends Wn{}Ys.prototype.ValueTypeName="vector";class jv{constructor(e="",t=-1,n=[],s=Dd){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Dn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push($v(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=Gv(c);c=nu(c,1,h),l=nu(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Xs(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,_){if(d.length!==0){const m=[],g=[];kf(d,m,g,p),m.length!==0&&_.push(new u(f,m,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let _=0;_<f[p].morphTargets.length;_++)d[f[p].morphTargets[_]]=-1;for(const _ in d){const m=[],g=[];for(let E=0;E!==f[p].morphTargets.length;++E){const S=f[p];m.push(S.time),g.push(S.morphTarget===_?1:0)}s.push(new Xs(".morphTargetInfluence["+_+"]",m,g))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(Ys,d+".position",f,"pos",s),n(qs,d+".quaternion",f,"rot",s),n(Ys,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Kv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Xs;case"vector":case"vector2":case"vector3":case"vector4":return Ys;case"color":return Bf;case"quaternion":return qs;case"bool":case"boolean":return Zs;case"string":return Js}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function $v(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Kv(i.type);if(i.times===void 0){const t=[],n=[];kf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const Ii={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Zv{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}}const Jv=new Zv;class Qs{constructor(e){this.manager=e!==void 0?e:Jv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Qs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Jn={};class Qv extends Error{constructor(e,t){super(e),this.response=t}}class zf extends Qs{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ii.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Jn[e]!==void 0){Jn[e].push({onLoad:t,onProgress:n,onError:s});return}Jn[e]=[],Jn[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Jn[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const m=new ReadableStream({start(g){E();function E(){u.read().then(({done:S,value:y})=>{if(S)g.close();else{_+=y.byteLength;const D=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let C=0,R=h.length;C<R;C++){const A=h[C];A.onProgress&&A.onProgress(D)}g.enqueue(y),E()}},S=>{g.error(S)})}}});return new Response(m)}else throw new Qv(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{Ii.add(e,l);const h=Jn[e];delete Jn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Jn[e];if(h===void 0)throw this.manager.itemError(e),l;delete Jn[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class ex extends Qs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ii.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=kr("img");function c(){h(),Ii.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class tx extends Qs{constructor(e){super(e)}load(e,t,n,s){const r=new zt,o=new ex(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class oa extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class iu extends oa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Wa=new Qe,su=new k,ru=new k;class Tl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;su.setFromMatrixPosition(e.matrixWorld),t.position.copy(su),ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ru),t.updateMatrixWorld(),Wa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class nx extends Tl{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class ix extends oa{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new nx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ou=new Qe,pr=new k,Xa=new k;class sx extends Tl{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ce(4,2),this._viewportCount=6,this._viewports=[new pt(2,1,1,1),new pt(0,1,1,1),new pt(3,1,1,1),new pt(1,1,1,1),new pt(3,0,1,1),new pt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),pr.setFromMatrixPosition(e.matrixWorld),n.position.copy(pr),Xa.copy(n.position),Xa.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Xa),n.updateMatrixWorld(),s.makeTranslation(-pr.x,-pr.y,-pr.z),ou.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ou)}}class rx extends oa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new sx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ox extends Tl{constructor(){super(new pl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Hf extends oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new ox}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Rr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class ax extends Qs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Ii.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ii.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ii.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ii.add(e,c),r.manager.itemStart(e)}}const Al="\\[\\]\\.:\\/",cx=new RegExp("["+Al+"]","g"),Rl="[^"+Al+"]",lx="[^"+Al.replace("\\.","")+"]",hx=/((?:WC+[\/:])*)/.source.replace("WC",Rl),ux=/(WCOD+)?/.source.replace("WCOD",lx),fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rl),dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rl),px=new RegExp("^"+hx+ux+fx+dx+"$"),mx=["material","materials","bones","map"];class gx{constructor(e,t,n){const s=n||vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class vt{constructor(e,t,n){this.path=t,this.parsedPath=n||vt.parseTrackName(t),this.node=vt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new vt.Composite(e,t,n):new vt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cx,"")}static parseTrackName(e){const t=px.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);mx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=vt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}vt.Composite=gx;vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vt.prototype.GetterByBindingType=[vt.prototype._getValue_direct,vt.prototype._getValue_array,vt.prototype._getValue_arrayElement,vt.prototype._getValue_toArray];vt.prototype.SetterByBindingTypeAndVersioning=[[vt.prototype._setValue_direct,vt.prototype._setValue_direct_setNeedsUpdate,vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_array,vt.prototype._setValue_array_setNeedsUpdate,vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_arrayElement,vt.prototype._setValue_arrayElement_setNeedsUpdate,vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vt.prototype._setValue_fromArray,vt.prototype._setValue_fromArray_setNeedsUpdate,vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);const $={gravity:9.81,terminal:6.8,hz:480,clear:41,drop:15.4,smash:90,lift:30,net:5.96,drive:27,block:12.4,scissorRise:.115,jumpRise:.68,hang:1.09,apex:2.4,referenceLeg:.797,launchHeight:.905,load:.175,absorb:.093,gatherDip:.132,bow:18,heelKick:.14,whip:12,recoil:11,landingDip:.162,gatherLean:15,reachUp:17,drawBack:14,chopAcross:21,chopDown:17,landingFold:27,armLag:16,armSweep:42,bowTurn:12,bowTilt:13,lungeDip:.112,lungeLean:12,heelRock:2,stepLean:10,stepDrive:1,impactScale:1,landingPunch:.062,lungePunch:.03,shadowSquash:.58,swishTime:.034,swishWidth:.082,swishOpacity:.78,swishSpeed:8,burstTime:.15,burstSize:.62,dustTime:.5,dustSize:.24,ringSize:.82,trailScale:1,zoomPunch:.05,attackClearance:.18,racketWeight:1.6,turnover:.068,tumble:.28,cordLoss:.56,cork:.013,maxFrame:.045,halfSpeed:.5,speed:1,stop:.085,jumpStop:.04,perfectExtra:.022,jumpSlow:.52,slowSpan:.085,assist:.75,breath:.17,streak:.085,nudge:.095,ring:.19,cameraY:5.85,cameraZ:12.62,pitch:21,fov:56,shuttleScale:2.15,gather:8,callTime:.56,shakeFrequency:46,shakeDecay:13,volume:.44,follow:.25,damping:4,highLine:2.45,base:3.45,rearApproach:1.06,recovery:.91,approach:.67,clearance:.044,stride:1.28,step:.22,run:5.7,split:.116,stepHeight:.125,faceLimit:31,reach:.996,pin:.17,shaft:.475,liftShoulder:.5,kneeRelax:.78,standing:.955,deepAt:.58,kneeBlend:.14,kneeEase:.05,looseness:1,armSpring:4.2,armDamping:.42,armDrag:23,racketDrag:34,elbowDrag:.12,shoulderSwing:.36},bt={half:6.7,wide:2.59,service:1.98,post:3.05,top:1.55,centre:1.524,line:.04},Vf=i=>bt.centre+(bt.top-bt.centre)*(i/bt.post)**2;function _x(i){if(!new URLSearchParams(location.search).has("tune"))return;const e=document.createElement("details");e.id="tune",e.innerHTML="<summary>Tune</summary>";for(const[t,n]of Object.entries($)){const s=document.createElement("label");s.textContent=t;const r=document.createElement("input");r.type="number",r.step=n>=10?1:n>=1?.05:.001,r.min=t==="hz"?240:t==="reach"?.98:n*.5,r.max=t==="reach"?.999:t==="volume"?1:n*1.6,r.value=n,r.onchange=()=>{const o=$[t];r.value=$[t]=Math.min(+r.max,Math.max(+r.min,+r.value)),i(t)===!1&&(r.value=$[t]=o)},s.append(r),e.append(s)}document.body.append(e)}const Ai=[0,.714,-9,30,0,0,-7],Ri=[1,-6,.81,30,74],Ci=[47,-23,.77,29,-65],Pi=[26,16,72,.25];function st(i,e,t=Ai,n=Ri,s=Ci,r=Pi,o=1){return{t:i,phase:e,v:[...t,...n,...s,...r],ease:o}}const Qi=i=>st(i,"Prepare",Ai,Ri,Ci,Pi,0),es=i=>st(i,"Recover",Ai,Ri,Ci,Pi,0),Cr=[[-.45,.045,-21],[.45,-.045,21]],zr=(i,e,t,n)=>[[-i,e,t],[i,-e,n]],Cl={};function Yr(i,e,t,n={}){const s=n.feet||Cr;Cl[i]={name:i,group:e,keys:t,feet:s,plant:-.115,release:.12,travel:[0,0],before:Math.max(-t[0].t+.12,.83),after:Math.max(t.at(-1).t+.08,.79),...n}}function aa(i,e,t=!1){const n=e==="drop",s=e==="smash",r=e==="round",o=e==="jump"||r,a=e==="scissor"||o,c=s||o,l=e==="clear"||e==="scissor",h=!t&&(c||l||n),u=c?1:n?.3:l?.6:1,f=a,d=t?[[.19,.4,99],[-.19,-.4,79]]:zr(.29,-.29,-60,-22),p={hit:!0,high:!0,hard:c,hammer:h,force:u,kind:e,back:t,air:f,jump:o,feet:d,landing:zr(.29,.34,9,38),plant:o?-.56:a?-.34:-.28,release:o?.49:a?.28:.19,travel:[t?.82:-.72,-1.55],before:o?1.49:1.26,after:o?1.22:1.14},_=[Qi(-.86),st(-.59,"Turn",[66,.84,91,13,-4,30,-21],[34,-16,.69,22,55],[52,-18,.76,33,-75],[28,-20,108,.25]),st(-.34,"Load",[111,.78,144,14,-6,69,-32],[66,12,.55,66,34],[118,-10,.86,30,-70],[-5,-38,121,.32],.55),st(-.16,"Drive",[103,.854,130,6,-6,56,-37],[71,42,.61,110,24],[124,-24,.8,28,-62],[-31,-50,125,.42]),st(-.078,"Swing",[88,.91,107,0,-5,40,-37],[55,59,.81,115,31],[128,-36,.76,28,-64],[-26,-34,141,.65]),st(0,"Contact",[68,.925,79,4,-3,25,-31],[29,68,.991,106,65],[150,-30,.82,28,-67],[c?17:n?4:-11,-19,174,.99]),st(.1,n?"Hold":"Follow-through",[62,.89,62,12,0,16,-16],[n?29:18,n?54:24,.9,74,96],[146,-20,.9,26,-66],[n?23:69,-24,196,.64]),st(.27,"Brake",[50,.813,39,19,3,7,-4],[12,n?30:-6,.76,42,99],[104,-34,.76,24,-66],[n?44:86,-15,153,.46]),es(.74)],m=[Qi(-.77),st(-.56,"Prepare",[-38,.85,-59,6,-2,-8,-21],[-50,6,.68,47,83],[3,12,.77,24,-70],[9,27,79,.24]),st(-.355,"Load",[-57,f?.71:.8,-81,-7,-3,-12,-36],[-114,32,.65,79,66],[-8,51,.93,27,-71],[-16,22,93,.25],.55),st(-.213,"Drive",[-41,.939,-72,-13,-5,-9,-41],[-125,42,.74,112,47],[-11,53,.9,25,-71],[-48,15,88,.31]),st(-.115,"Swing",[-12,.955,-47,-13,-9,-5,-42],[-97,57,.76,137,28],[-9,20,.75,22,-76],[-72,3,66,.4]),st(-.059,"Whip",[5,.957,-22,-9,r?-22:-11,0,-40],[-50,71,.884,136,36],[4,-9,.63,29,-67],[-46,6,36,.57]),st(0,"Contact",[18,.95,9,c?4:-2,r?-29:-9,r?9:-4,-29],[r?25:-12,r?71:74,.992,120,67],[9,-32,.6,36,-66],[c?17:n?4:-10,r?-17:11,0,1]),st(.068,n?"Hold":"Follow-through",[26,.92,32,c?20:9,r?-19:-6,0,-10],[11,n?57:c?21:40,.94,76,108],[34,-42,.68,37,-72],[n?28:c?81:53,-7,-35,.75]),st(.19,"Brake",[30,f?.93:.83,48,c?28:17,1,1,1],[33,n?19:c?-39:-12,.81,39,131],[74,-40,.75,41,-72],[n?63:c?119:88,-40,-48,.52],.6),st(.36,"Land",[18,.754,22,21,5,0,-3],[31,-33,.7,24,112],[42,-41,.62,34,-65],[79,-33,1,.33]),es(.74)];Yr(i,"Rear court",t?_:h?Gf(r,{a:1,b:1},!o,e==="scissor"?"clear":e):m,p)}function Gf(i,{a:e,b:t},n,s="smash"){const r=Math.atan2(t,e)*180/Math.PI,o=Math.hypot(e,t)/(e+t),a=(h,u,f)=>[h,r+u,o,0,f],c=(h,u,f,d,p,_,m,g=1)=>{const E=st(h,u,f,d,p,_,g);return E.v.push(m),E},l=[c(-1.22,"Prepare",Ai,Ri,Ci,Pi,145,0),c(-.97,"Drop step",[-34,.824,-49,7,-2,-12,-25],[-69,21,.73,24,76],[18,30,.82,19,-70],[14,14,-4,.22],167),c(-.783,"Approach",[-54,.85,-67,1,-2,-13,-34],[-116,r-7,.74,8,65],[23,43,.9,18,-72],[6,10,-67,.23],194,.72),c(-.622,"Track",[-59,.813,-74,-4,-1,-15,-38],[-126,r-4,.735,5,57],[24,54,.96,17,-73],[5,7,-82,.25],206),c(-.501,"Gather",[-65,.65,-79,4,-3,-14,-38],a(-129,-7,51),[24,46,.94,16,-75],[11,8,-87,.23],215,.56),c(-.406,"Drive",[-66,.69,-81,-4,-3,-14,-41],a(-132,-3,47),[25,53,.969,14,-76],[12,6,-91,.24],218),c(-.338,"Take-off",[-64,.905,-82,-16,-4,-14,-42],a(-135,0,43),[18,67,.977,13,-77],[10,7,-94,.26],222),c(-.236,"Loaded",[-56,.905,-80,-19,-6,-12,-45],a(-137,0,38),[19,62,.982,14,-78],[7,7,-95,.31],223,.52),c(-.183,"Bow",[-43,.905,-74,-22,-9,-9,-46],a(-138,3,33),[36,51,.964,15,-78],[-3,8,-93,.34],221,.53),c(-.148,"Elbow drive",[-32,.905,-63,-23,-10,-6,-46],[-131,r+7,.748,-38,27],[36,38,.917,18,-80],[-46,5,-86,.38],198),c(-.109,"Elbow lead",[-17,.905,-50,-21,-12,-3,-44],[-125,49,.668,-92,24],[30,17,.813,26,-79],[-124,1,-80,.44],152),c(-.081,"Racket drop",[-7,.905,-41,-18,i?-19:-14,-2,-43],[-110,57,.641,-104,26],[16,0,.724,31,-77],[-151,2,-77,.48],137,.54),c(-.044,"Drive up",[4,.905,-27,-12,i?-24:-16,0,-41],[-122,69,.81,-111,34],[-9,-17,.649,34,-74],[-125,5,-67,.56],132),c(-.021,"Extend",[12,.905,-13,-5,i?-28:-18,i?5:-2,-36],[i?-160:-147,69,.885,i?-158:-148,46],[-15,-28,.592,29,-71],[-70,i?-7:8,-44,.78],143),c(0,"Contact",[21,.905,6,9,i?-30:-16,i?10:-3,-30],[i?28:-12,i?69:71,.995,i?46:7,68],[-17,-36,.546,24,-68],[19,i?-16:9,0,1],207,1.26),c(.021,"Snap over",[27,.905,19,15,i?-25:-13,3,-22],[i?22:-3,70,.993,i?56:33,88],[0,-43,.586,31,-69],[86,i?-21:-5,32,.97],258),c(.048,"Hammer",[33,.905,33,26,i?-19:-9,2,-12],[i?20:1,62,.989,i?65:53,103],[28,-48,.625,37,-72],[121,-16,44,.89],292),c(.084,"Chop",[40,.905,48,41,i?-21:-15,2,-4],[i?22:10,45,.963,71,118],[66,-46,.712,42,-72],[143,-28,49,.74],313),c(.128,"Fold",[45,.905,62,54,i?-26:-19,1,3],[18,18,.909,65,131],[95,-33,.803,42,-74],[161,-49,46,.65],320),c(.194,"Fold through",[46,.905,71,58,i?-28:-23,0,7],[70,-28,.855,46,138],[113,-18,.92,35,-76],[189,-71,14,.53],302,.8),c(.253,"Across hip",[42,.905,63,51,i?-23:-18,0,6],[132,-51,.833,31,129],[112,-23,.913,33,-75],[211,-69,-27,.46],276),c(.338,"Land",[31,.905,42,41,-10,0,1],[72,-39,.754,32,111],[92,-36,.822,31,-69],[106,-44,7,.37],226),c(.42,"Step through",[21,.711,23,34,-5,0,-3],[22,-21,.75,27,93],[62,-39,.737,26,-68],[55,-13,46,.33],177),c(.548,"Run out",[5,.764,-8,29,-2,0,-7],[-8,-14,.771,24,81],[41,-36,.731,28,-66],[36,9,61,.28],151),c(.725,"Recover",[-7,.824,-16,19,-2,0,-6],[4,-18,.716,25,78],[13,-20,.703,27,-66],[22,14,70,.26],146),c(.946,"Base",Ai,Ri,Ci,Pi,145,0)];if(n){const h=l.filter(u=>u.t>=-.236&&u.t<=.253);for(const u of h)u.v[1]=.94-.12*Math.min(1,Math.abs(u.t)/.25)**2;l.splice(0,l.length,c(-.77,"Prepare",Ai,Ri,Ci,Pi,145,0),c(-.55,"Turn",[-39,.852,-57,9,-2,-8,-21],[-104,12,.7,18,70],[22,44,.91,19,-70],[16,6,-34,.22],167),c(-.35,"Plant",[-58,.8,-74,1,-4,-12,-37],a(-125,-6,51),[11,48,.94,16,-75],[11,8,-81,.23],205),...h,c(.384,"Recover",[21,.795,29,30,4,0,-2],[30,-30,.76,27,96],[94,-24,.85,26,-68],[70,-24,30,.34],192),c(.74,"Base",Ai,Ri,Ci,Pi,145,0))}if(s==="clear"||s==="drop"){const h=l.find(u=>u.t===0).v;h[0]=18,h[2]=9,h[3]=-2,h[4]=-9,h[5]=-4,h[7]=-20,h[8]=67}if(s==="clear")for(const h of l)h.t===0&&(h.v[17]=-10),h.t>0&&h.t<.7&&(h.v[3]*=.6,h.t<.2?(h.v[8]+=14,h.v[9]=Math.min(.985,h.v[9]+.012),h.v[17]-=30):h.t<.36&&(h.v[8]+=22,h.v[9]=Math.min(.96,h.v[9]+.04)));if(s==="drop"){const h=l.find(u=>u.t===0);h.v[17]=4,l.splice(l.indexOf(h)+1,l.length,c(.03,"Snap over",[24,.92,20,8,-12,3,-18],[8,64,.975,38,84],[2,-40,.62,31,-69],[50,-15,10,.9],258),c(.08,"Hammer",[28,.91,26,12,-9,2,-12],[12,46,.94,48,96],[20,-42,.7,33,-72],[66,-17,16,.8],294),c(.2,"Check",[28,.85,28,15,-5,1,-8],[8,20,.85,46,92],[48,-34,.78,34,-70],[76,-10,34,.5],300,.6),c(.4,"Recover",[10,.79,6,22,0,0,-6],[8,0,.78,36,78],[40,-22,.74,30,-66],[38,14,60,.3],205),c(.74,"Base",Ai,Ri,Ci,Pi,145,0))}for(const{v:h,t:u}of l)u>=0&&(h[7]-=180,h[8]=180-h[8],h[10]-=180);return l}const Ao=[[0,[-.24,0,-.27,-56,0],[.22,0,.423,-24,0]],[.085,[-.24,.17,-.407,-44,28],[.23,.15,.17,6,20]],[.18,[-.23,.39,-.539,-36,52],[.22,.34,-.25,14,45]],[.295,[-.22,.47,-.54,-10,60],[.21,.44,-.446,9,56]],[.395,[-.235,.506,-.508,-8,63],[.232,.482,-.447,8,59]],[.425,[-.24,.475,-.423,-9,58],[.239,.466,-.448,12,56]],[.493,[-.244,.284,-.173,-7,44],[.257,.278,-.263,10,44]],[.606,[-.252,.09,.246,-8,24],[.275,.076,.031,13,28]],[.733,[-.28,.071,.392,-12,9],[.303,.027,.093,17,14]],[.87,[-.345,.052,.39,-15,0],[.363,-.019,-.051,21,5]],[1,[-.439,.088,.28,-17,0],[.439,0,-.132,26,0]]];function Ro(i,e,t,n=!1,s=!1){const r=e==="lob",o=e==="block",a=e==="net",c=(t?1:-1)*(n?69:s?43:24),l=c+31,h=c+(t?53:28),u=s?.53:.583,f=c+(t?5:-9),d=s?-39:o?-21:r?-32:-19,p=t?159:21,_=t?-1:1,m=a?84:o?73:109,g=[f,d,s?.991:a?.877:.93,t?17:36,t?37:105],E={dir:c,lead:s?.598:.535,trail:Math.sqrt(.988**2-u*u)};Yr(i,n||s||e==="reach"?"Lunges":"Strokes",[Qi(-.59),st(-.38,"Prepare",[l*.47,.849,h*.65,16,c*-.09,c*.4,1],[f*.6,-9,.78,26,73],[46,-27,.74,33,-68],[19,_*32,t?111:52,.18]),st(-.219,"Load",[l*.84,.763,h*.88,23,-c*.18,c*.7,6],[f+(t?19:-20),d+11,.85,t?22:40,t?48:85],[69,-21,.82,39,-78],[r?-26:-9,_*(m-14),p+_*21,.21]),st(-.09,"Swing",[l,.636,h,s?34:27,-c*.25,c*.75,12],[f+(t?8:-8),d+4,.91,g[3],g[4]],[99,-16,.912,48,-79],[r?-43:-17,_*(m+3),p+_*9,.29]),st(0,"Contact",[l,u,h,s?37:30,-c*.28,c*.78,15],g,[143,-9,.967,43,-81],[r?-33:a?-18:-9,_*m,p,r?.93:.61]),st(.115,"Follow-through",[l,u+.037,h-7,s?34:27,-c*.27,c*.7,6],[f+(t?3:7),d+(r?39:a?5:12),.916,29,g[4]+_*8],[129,-17,.895,41,-76],[r?9:-12,_*(m-(r?47:a?7:17)),p-_*9,.49],.45),st(.33,"Push",[l*.6,.752,h*.6,22,-c*.13,c*.32,-7],[f*.53,r?12:-16,.74,27,79],[55,-26,.72,34,-70],[27,_*36,t?115:43,.32]),es(.63)],{hit:!0,back:t,lunge:!0,stretch:s,feet:E,plant:-.072,release:.105,travel:[Math.sin(c*Math.PI/180)*1.58,Math.cos(c*Math.PI/180)*1.58],before:1,after:1})}function qa(i,e,t=!1,n=!1){const s=e?1:-1,r=t?16:41,o=e?151:26,a=e?41:-38,c=e?-1:1,l=t?-32:1,h=e&&!t?62:0;Yr(i,t?"Service":"Strokes",[Qi(t?-.8:-.49),st(t?-.54:-.32,"Prepare",[a*.58,.86,a*.84,12,0,0,t?13:-4],[s*19,-15,.71,29,72],t?[-21,-17,.92,35,-67]:[30+h,-19,.74,34,-74],[17,c*43,e?120:46,.26]),st(t?-.26:-.173,"Load",[a*.71,.81,a*1.1,13,3,0,t?19:0],[s*(r+(n?74:25)),l+5,.67,45,e?48:77],t?[-19,-24,.97,37,-88]:[44+h,-17,.81,35,-67],[-21,c*(t?106:53),o+c*22,.25]),st(-.071,"Swing",[a*.25,.844,a*.66,11,2,0,t?12:0],[s*(r+13),l,.767,38,e?44:91],[35+h,-26,.76,33,-74],[-13,c*(t?108:72),o+c*15,.45]),st(0,"Contact",[0,.875,e?18:4,13,3,s*13,t?6:1],[s*r,l,t?.83:.916,31,e?38:103],[56+h,-29,.8,29,-66],[t?n?-34:-17:2,c*(t?101:75),o,t&&!n?.55:1]),st(.133,"Follow-through",[-a*.39,.89,-a*.58,16,-3,0,-7],[s*(t&&!n?14:3),t&&!n?-23:n?26:9,.83,26,e?58:112],[58+h*.8,-32,.74,28,-60],[32,c*(t&&!n?89:33),o-c*25,.54]),es(.53)],{hit:!0,back:e,serve:t,feet:zr(.32,e?.157:-.157,-21,23),travel:t?[0,0]:[s*.94,.22],plant:t?-.61:-.15,before:t?1.18:.87})}for(const i of[!1,!0]){const e=i?"-bh":"-fh";for(const t of["clear","drop","smash"])aa(t+e,t,i);for(const t of["net","lob","block"])Ro(t+e,t,i);Ro("front-lunge"+e,"reach",i),Ro("side-lunge"+e,"reach",i,!0),Ro("full-stretch"+e,"reach",i,!1,!0),qa("drive"+e,i),qa("short-serve"+e,i,!0),qa("high-serve"+e,i,!0,!0)}aa("jump-smash","jump");aa("scissor-jump","scissor");aa("round-the-head","round");for(const[i,e,t,n]of[["ready",0,0,0],["split-step",0,0,0],["side-steps",-2.1,0,-19],["running-back",-.7,-2.62,-41],["forward-steps",.48,2.38,11],["recovery",1.22,-1.68,16],["turn-and-step-back",-1,-1.86,-71]]){const s=i==="ready",r=i.startsWith("turn"),o=i==="split-step",a=t<0,c=!t,l=i==="forward-steps",h=a?-32:-3,u=[Qi(-1.06),st(-.84,"Read",[n*.26,.687,n*.12,28,2,n*.59,a?-21:-7]),st(-.53,"Push",[n*.72,.737,n*.48,l?34:22,-5,n*.47,a?-25:-7],[h,-4,.71,27,73],[41,-18,.77,31,-73],[23,21,76,.28]),st(-.245,"Stride",[n,.784,n*.94,a?15:24,1,n*.35,a?-27:-10],[a?-55:-7,a?17:-6,.735,33,68],[24,a?19:-12,.807,24,-70],[13,27,78,.28]),st(-.015,"Brake",[n*.77,.666,n,a?19:31,5,n*.2,a?-18:-5],[h,a?13:0,.797,26,73],[35,-14,.743,33,-75],[19,12,74,.32]),st(.24,"Reverse",[n*.24,.723,n*.63,32,1,-n*.3,-9],[2,-6,.8,34,81],[58,-17,.687,32,-66],[29,-2,68,.29]),st(.56,"Recover",[-n*.33,.756,-n*.26,25,-4,-n*.2,-10],[14,-12,.74,31,76],[19,-13,.726,26,-67],[28,14,72,.24]),es(1.03)];Yr(i,"Footwork",s||o?[Qi(-1.06),st(0,o?"Hop":"Track"),es(1.03)]:u,{quiet:s,travel:[e,t],feet:r?zr(.25,-.32,-65,-29):c?Cr:zr(.32,l?.23:-.23,-26,13),plant:0,release:.065,before:1.06,after:1.03})}for(const i of[!0,!1])Yr(i?"point-won":"point-lost","Reactions",[Qi(-.7),st(-.32,"Exhale",[-13,.828,-23,18,6,-14,8],[-46,-48,.74,32,78],[26,-36,.68,30,-70],[25,44,55,.38]),st(0,i?"Fist pump":"Slump",i?[-6,.955,15,-5,-6,16,-23]:[6,.847,4,29,8,-9,36],i?[-36,56,.9,40,87]:[-46,-66,.88,40,87],i?[10,48,.65,79,-77]:[32,-68,.88,27,-59],[36,i?26:110,47,.44],.2),st(.24,"Settle",[2,.912,9,i?4:26,3,13,i?-9:33],[-31,-42,.78,34,81],i?[2,12,.49,29,-86]:[29,-62,.86,23,-62],[34,68,46,.37]),es(.86)],{quiet:!0,won:i,after:1});for(const i of Object.values(Cl)){if(i.hammer)continue;const e=i.group==="Footwork"?i.keys.map((t,n)=>[145,145,145,161,149,141,143,145][n]):i.high?i.back?[145,151,192,204,192,166,193,201,145]:[145,179,202,229,244,231,211,228,224,193,145]:i.lunge?i.back?[145,82,24,7,9,38,86,145]:[145,172,196,211,212,190,166,145]:i.hit?i.back?[145,96,44,21,17,51,145]:[145,171,210,212,204,181,145]:[145,157,166,159,145];i.keys.forEach((t,n)=>t.v.push(e[n]))}function Wf(i,e){const t=i.keys;let n=0;for(;n<t.length-2&&t[n+1].t<e;)n++;const s=t[n-1],r=t[n],o=t[n+1],a=t[n+2],c=o.t-r.t,l=Math.max(0,Math.min(1,(e-r.t)/c));return r.v.map((h,u)=>{const f=i.hammer&&u===9,d=o.v[u],p=s&&!(f&&r.t===0)?r.ease*(d-s.v[u])/(o.t-s.t):0,_=a&&!(f&&o.t===0)?o.ease*(a.v[u]-h)/(a.t-r.t):0;return h+(d-h)*l*l*(3-2*l)+c*l*(1-l)*((1-l)*p-l*_)})}const Je=(...i)=>new k(...i),Pt=Math.PI/180,Ye=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),$e=i=>Ye(i)**2*(3-2*Ye(i)),$c=i=>Je(Math.sin(i*Pt),0,Math.cos(i*Pt)),mr=i=>i===0?-1:1,Sr=(i,e)=>Je(i,0,e);function Ss(i,e,t){return e.map(([n,s,r])=>({p:i.clone().addScaledVector(Sr(n,s),t),yaw:r}))}function vx({clip:i,back:e,d:t,side:n,lead:s,urgent:r,fast:o,late:a,need:c,reach:l}){const h=(d,p,_=.55,m=.44)=>({name:d,beats:[[p,0,_],[1-p,m,1]]}),u=(d,p,_=.51)=>({name:d,beats:[[p,0,.37,_],[1-p,.234,.766],[p,.63,1]]}),f=d=>({name:"chasse",beats:[[d,0,.354,.505],[1-d,.156,.752,1,"close"],[d,.505,1]]});if(!c[0]&&!c[1])return{name:"hold",beats:[]};if(!c[0]||!c[1])return{name:e?"push back":i.lunge?"lunge":"reach",beats:[[c[0]?0:1,0,1]]};if(e){const d=i.air?1:i.lunge?0:i.high&&i.back?1:s;return t>2.55&&i.lunge?{name:"push and cross",beats:[[0,0,.435,.597],[1,.265,.781],[0,.562,1]]}:t>2.55&&i.hit?u("push and cross",d):i.high&&i.back?h("unwind",1,.6,.411):i.lunge?a&&t<1.02?h("push through",1,.55,.31):h(a?"drive out":"push back",0,.709,.442):i.jump?h("run out",1,.628,.326):n&&t>1.51?f(d):o&&a?h("push back",d,.62,.34):n||o?h("shuffle in",d,.67,.33):t>1.92?h("push and glide",i.name==="forward-steps"?0:d,.695,.329):h(a?"drive out":"push back",d,.57,.423)}return i.lunge?t>2.48?u("cross and lunge",0,.39):h("step and lunge",1,.526,n&&!i.back?.258:t>2.05?.276:.369):i.high&&i.back?l[1]<1.22?h("backhand pivot",1):u("backhand turn",1,.58):t>3.01?{name:"rear chase and plant",beats:[[0,0,.342,.308],[1,.161,.554,.59],[0,.405,.819],[1,.627,1]]}:i.jump&&t>1.3?u("drop and cross",0):n?t>1.48?f(s):h("side push",s,.61,.33):i.high||s===1?r&&t>1.63&&!i.high?f(0):t>1.86?u("drop and cross",0):h("turn and drop",1,.55,.42):t>1.9?u("forward cross",0):h("forward drive",1)}function xx(i,e,t,n,s,r,o,a=!0,c={}){const l=i.leg,h=[[],[]],u=e.stretch&&e.back?[Cr[0],[.45,-.185,25]]:Cr,f=c.startFeet||Ss(t,e.serve?e.feet:u,l),d=K=>{var ne;return((ne=h[K].at(-1))==null?void 0:ne.to)||f[K]};function p(K,ne,me,Te,Ee,ve,F){h[K].push({i:K,t:ne,end:me,from:d(K),to:Te,height:Ee*l,type:ve,...F})}const _=e.lunge?[0,1].map(K=>{const ne=e.feet,me=e.keys.find(Ee=>Ee.t===0).v[0];return{p:n.clone().addScaledVector($c(me+90),mr(K)*i.hip).addScaledVector($c(ne.dir),(K?-ne.trail:ne.lead)*l),yaw:ne.dir+(K?56:0)}}):Ss(n,e.name.startsWith("drive")?e.feet.map(([K,ne,me])=>[K*1.35,ne,me]):e.feet,l),m=e.air?(e.jump?$.jumpRise:$.scissorRise)*l/$.referenceLeg:0,g=Math.sqrt(2*m/$.gravity)*$.hang,E=-g,S=e.jump?E-$.load:e.plant,y=e.jump?g+$.absorb:e.release,D=K=>m?m*Math.max(0,1-Math.abs(K/g)**$.apex):0,C=e.name==="split-step",R=!e.quiet&&!e.serve&&!C,A=Sr(Ye((n.x-t.x)/l*.072,-.1,.1),.115).multiplyScalar(e.jump?l:0),M=n.clone().sub(A),v=n.clone().add(A),x=(K,ne)=>Ss(K,ne.slice(1).map(([me,,Te,Ee])=>[me,Te,Ee]),l),T=e.jump?x(M,Ao[0]):_,P=e.jump?x(v,Ao.at(-1)):e.air?Ss(n,e.landing,l):T,U=e.jump?Math.min(.072,(o-g)*.16):0,L=e.jump?{p:P[0].p.clone().addScaledVector(Sr(-.022,-.043),l),yaw:-17}:null,O=Ss(s,u,l),z=(K,ne)=>K.p.distanceTo(ne.p)<.58*l;if(R)for(const K of[0,1]){const ne=K===0&&L?L:P[K];z(O[K],ne)&&Math.abs(O[K].yaw-ne.yaw)<65&&(O[K]=ne,!c.startFeet&&t.equals(s)&&(f[K]=ne))}const B=r+S,ce=C?.158:Math.min($.split*1.24,B*.203),le=C?-.079:Ye((c.splitAt??-r+.12)-ce*.56,-r+.014,S-ce-.13),ae=le+ce,ge=!e.quiet&&!e.serve&&!c.received;if(ge){const K=C?f:Ss(t,[[-.499,.056,-24],[.499,u===Cr?-.056:-.188,24]],l);for(const ne of[0,1]){const Te=!C&&z(K[ne],T[ne])&&f[ne].p.distanceTo(T[ne].p)<.58*l&&Math.abs(T[ne].yaw-f[ne].yaw)<78?T[ne]:K[ne];p(ne,le,ae,Te,.087,"split")}}const Ae=[];function ee(K,ne,me,Te,Ee,ve){const F=ne.clone().sub(K),Re=F.length()/l,Pe=Ee-Te,Fe=Math.abs(F.x)>Math.abs(F.z)*1.25,N=Fe?F.x<0?0:1:F.z<0?1:0,q=Re*l>Pe*$.run*.58,V=me.map((he,ye)=>he.p.distanceTo(d(ye).p)/l),w=me.map((he,ye)=>V[ye]>.001||Math.abs(d(ye).yaw-he.yaw)>1),b=c.fast??(e.hard||e.name.startsWith("drive")),H=c.late??(e.stretch||q),{name:W,beats:j}=vx({clip:e,back:ve,d:Re,side:Fe,lead:N,urgent:q,fast:b,late:H,need:w,reach:V}),ie=W==="push and glide"||W==="shuffle in",xe=ve?ie?.455+.098*Math.max(0,Re-1.5):(e.jump?.532:.561)+.152*Math.max(0,Re-1.6):.61+.103*Re,ue=Math.min(Pe,j.length===1?.37:xe),_e=ve?Te:e.lunge?Ee-ue:Math.min(Ee-ue,Te+.068),We={name:W,start:_e,end:_e+ue,source:K,target:ne,back:ve,d:Re,dir:F.normalize(),fast:b,late:H,glide:ie,beats:[]};Ae.push(We);for(const[he,ye,De,Be=1,Se]of j){const ze=me[he],ke=d(he),et=e.high&&e.back&&!ve?67:ve?mr(he)*16:Fe?mr(he)*18:F.z<0?-42:6,G=Be===1?ze:{p:ke.p.clone().lerp(ze.p,Be),yaw:et},Me=z(ke,G)&&Math.abs(ke.yaw-G.yaw)>45,pe=e.lunge&&!ve&&he===0&&Be===1?"heel":ve?"push":"stride",be=Me?.035:$.stepHeight*Ye(ke.p.distanceTo(G.p)/l*.72,.55,Fe?.81:ie?.9:1.19);p(he,_e+ue*ye,_e+ue*De,G,be,pe,{glide:ie,phase:ve?"return":"out",pattern:W,role:Me?"pivot":Se||(De===1?"brake":Be<1?"open":"drive")}),We.beats.push(h[he].at(-1))}return We}let J=null;if(R){const K=ee(t,M,T,ge?ae+.036:-r,S,!1);if(e.air)for(let me=0;me<2;me++)p(me,E,g,P[me],0,"scissor");L&&p(0,g,g+U,L,0,"lower");const ne=ee(v,s,O,e.jump?g+.106:y,o,!0);if(e.jump){const me=[0,1].map(Ee=>({keys:Ao.map(ve=>({t:ve[0],v:ve[Ee+1],ease:.84}))})),Te=Ee=>n.clone().addScaledVector(A,Ee/g);J={down:U,span:ne.end-g,start:K.start,touch:v,centreAt:Te,kicks:me}}}const te=K=>K<.12?K*K/.2112:K>.88?1-(1-K)*(1-K)/.2112:(K-.06)/.88;function Y(K,ne){let me=f[K],Te=0,Ee=-1;for(const[ve,F]of h[K].entries()){if(ne<F.t)break;if(ne>=F.end){me=F.to,Ee=ve,Te=F.type==="heel"?-15*(1-$e((ne-F.end)/.068)):0;continue}const Re=(ne-F.t)/(F.end-F.t),Pe=F.glide?te(Re)+(F.role==="brake"?1:-1)*.045*Math.sin(Math.PI*Re)**2:F.pattern==="chasse"&&F.role!=="open"?$e(Re)+(F.role==="close"?-.092:.092)*Math.sin(Math.PI*Re)**2:$e(Re),Fe=F.from.p.clone().lerp(F.to.p,Pe);F.arc&&Fe.addScaledVector(F.arc,Math.sin(Math.PI*Re)**2);const N=F.type==="scissor",q=Math.sin(Math.PI*Re);if(N&&e.jump){const[w,b,H,W,j]=Wf(J.kicks[K],Re),ie=$e((Re-.17)/.17)*$e((.523-Re)/.106),xe=i.rest.R.thigh/l,ue=((a?$.impactScale*$.heelKick:0)-Math.max(0,xe-.51)*1.12)*ie;return Fe.copy(J.centreAt(ne)).addScaledVector(Je(w,b+ue,H),l),Fe.y+=D(ne),{p:Fe,yaw:W,pitch:j,plant:Re===0?ve:null,type:F.type,u:Re}}if(F.type==="lower")return Fe.y=Ao.at(-1)[1][1]*l*(1-Re),{p:Fe,yaw:F.from.yaw+(F.to.yaw-F.from.yaw)*Pe,pitch:0,plant:null,type:F.type,u:Re};Fe.y=N?D(ne)+l*q*(K?.085:.165):F.height*q**1.25,N&&(Fe.x+=mr(K)*l*.125*q);const V=N?q*(K?24:35):F.type==="heel"?12*q-15*Pe:q*12;return{p:Fe,yaw:F.from.yaw+(F.to.yaw-F.from.yaw)*Pe,pitch:V,plant:null,type:F.type,u:Re}}return{p:me.p.clone(),yaw:me.yaw,pitch:Te,plant:Ee}}for(const K of h.flat()){if(!["stride","push","heel"].includes(K.type))continue;const ne=K.to.p.clone().sub(K.from.p),me=Sr(-ne.z,ne.x).normalize();let Te=0;for(let Ee=1;Ee<12;Ee++){const ve=Ee/12,F=K.t+(K.end-K.t)*ve,Re=Y(K.i,F).p.sub(Y(1-K.i,F).p);if(Re.y=0,Re.length()>.405*l)continue;const Pe=Re.dot(me),Fe=Math.sqrt(Math.max(0,(.463*l)**2-Re.lengthSq()+Pe*Pe)),N=(Math.sign(Pe||1)*Fe-Pe)/Math.sin(Math.PI*ve)**2;Math.abs(N)>Math.abs(Te)&&(Te=Ye(N,-.33*l,.33*l))}Te&&(K.arc=me.multiplyScalar(Te))}return{tracks:h,passages:Ae,finish:O,before:r,after:o,launch:E,land:g,settle:S,release:y,rise:m,attack:J,sample(K){const ne=[Y(0,K),Y(1,K)],me=t.clone(),Te=Sr(0,0);let Ee=0,ve=0,F=0,Re=0,Pe=0;for(const V of Ae){const{start:w,end:b,source:H,target:W,back:j,dir:ie,d:xe}=V,ue=j&&J?g:Math.max(-r,w-(j?V.glide?.052:.081:.063)),_e=Math.min(b+(j?J?0:.026:e.jump?.04:.066),j?o:0),We=Ye((K-ue)/(_e-ue)),he=$e(We)+(e.lunge&&j?.057*Math.sin(We*Math.PI)**2:0);if(K>=ue&&me.copy(H).lerp(W,he),!V.beats.length||We===0||We===1)continue;const ye=Ye(xe,.33,1),De=Math.sin(Math.PI*We)**2,Be=Math.sin(Math.PI*Ye((We-.68)/.32))**2;Ee+=ye*(De-.67*Be),ve+=ye*Be;for(const Se of V.beats){if(Se.end===b||Se.role==="close")continue;const ze=$e(1-Math.abs(K-Se.end-.028)/.153)*De;Ee-=.78*ze,F+=mr(Se.i)*ze}j&&V.fast&&(Re=De*(V.late?1:.68)),!j&&e.high&&(Pe=De*(e.back?1:-1)),Te.addScaledVector(ie,ye*(Math.sin(Math.PI*2*We)+.35*De))}const Fe=D(K);if(J){if(K>=E&&K<=g)me.copy(J.centreAt(K));else if(K>S&&K<E){const V=(K-S)/(E-S);me.lerp(J.centreAt(K),$e(V))}}const N=ne[0].type==="split"?Math.sin(ne[0].u*Math.PI)**1.5:0,q=ge?$e((K-ae+.024)/.085)*$e((ae+.208-K)/.147):0;return{centre:me,shoes:ne,jump:Fe,split:N,sink:q,drive:Te,glide:Ee,brake:ve,loadSide:F,guard:Re,open:Pe}}}}const yx=i=>i==="jump-smash"||i==="round-the-head"?1:i.startsWith("smash")||i==="scissor-jump"?.72:i.startsWith("drive")?.42:0;function Mx(){const e=[];for(let s=0;s<11;s++){const r=s/11*Math.PI*2,o=s%2?.66:1,a=.11;e.push(Math.cos(r-a)*.3,Math.sin(r-a)*.3,0,Math.cos(r)*o,Math.sin(r)*o,0,Math.cos(r+a)*.3,Math.sin(r+a)*.3,0)}const t=new Rt;t.setAttribute("position",new dt(e,3));const n=new mt(t,new Dt({color:16774840,transparent:!0,depthWrite:!1,depthTest:!1,side:Xt}));return n.renderOrder=10,n.frustumCulled=!1,n.visible=!1,n}let Ya;function Sx(){if(!Ya){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,"#fff"),n.addColorStop(.62,"#ffffffd0"),n.addColorStop(1,"#ffffff00"),t.fillStyle=n,t.fillRect(0,0,64,64),Ya=new Wr(e)}const i=new Mv(new Af({map:Ya,color:16511967,transparent:!0,depthWrite:!1}));return i.visible=!1,i}const au=new WeakMap;function bx(i){let e=au.get(i);if(e)return e;const t=[],n=(o,a,c)=>{const{legs:l}=i.sample(o);for(const h of c)t.push({t:o,power:a,p:l[h].spot.clone().setY(0)})};i.clip.jump&&(n(i.steps.launch,.6,[0,1]),n(i.steps.land,1,[0,1]));const s=i.steps.tracks.flat().find(o=>o.type==="split");if(s&&!i.clip.quiet&&!i.bounce&&n(s.end,.34,[0,1]),i.clip.lunge){const o=i.steps.tracks.flat().find(a=>a.type==="heel");o&&n(o.end,.75,[0])}const r=yx(i.name);return e={floor:t,hit:r,bed:r?i.sample(0).bat.bed.clone():null},au.set(i,e),e}function Ex(i){const e=Mx(),t=Array.from({length:32},Sx);return i.add(e,...t),(n,s)=>{e.visible=!1;for(const h of t)h.visible=!1;if(!s)return;const{floor:r,hit:o,bed:a}=bx(s),c=n.t/$.burstTime;o&&n.t>=0&&c<1&&(e.visible=!0,e.position.copy(a),e.scale.setScalar($.burstSize*o*(.45+.55*Math.sqrt(c))),e.rotation.z=.35*c,e.material.opacity=1-c*c);let l=0;for(const h of r){const u=(n.t-h.t)/$.dustTime;if(u<0||u>=1)continue;const f=1-(1-u)**3;for(let d=0;d<8&&l<t.length;d++,l++){const p=t[l],_=d/8*Math.PI*2+.4,m=(.1+.46*f)*h.power;p.visible=!0,p.position.set(h.p.x+Math.cos(_)*m,.05+.13*f*(d%2?1:.55),h.p.z+Math.sin(_)*m),p.scale.setScalar($.dustSize*h.power*(.55+.8*f)*(d%3?1:1.25)),p.material.opacity=Ye(.85*(1-u)*h.power)}}}}function Bo(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Rt;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=cu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const p=cu(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function cu(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Lt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function lu(i,e){if(e===Ud)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Xc||e===cf){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Xc)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class Xf extends Qs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cx(t)}),this.register(function(t){return new Px(t)}),this.register(function(t){return new Bx(t)}),this.register(function(t){return new zx(t)}),this.register(function(t){return new Hx(t)}),this.register(function(t){return new Ix(t)}),this.register(function(t){return new Dx(t)}),this.register(function(t){return new Ux(t)}),this.register(function(t){return new Nx(t)}),this.register(function(t){return new Rx(t)}),this.register(function(t){return new Fx(t)}),this.register(function(t){return new Lx(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new Ox(t)}),this.register(function(t){return new Tx(t)}),this.register(function(t){return new Vx(t)}),this.register(function(t){return new Gx(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Rr.extractUrlBase(e);o=Rr.resolveURL(l,this.path)}else o=Rr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new zf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===qf){try{o[ct.KHR_BINARY_GLTF]=new Wx(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new i1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:o[u]=new Ax;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[u]=new Xx(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[u]=new qx;break;case ct.KHR_MESH_QUANTIZATION:o[u]=new Yx;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function wx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Tx{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new je(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],nn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Hf(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new rx(h),l.distance=u;break;case"spot":l=new ix(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ei(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Ax{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Dt}extendParams(e,t,n){const s=[];e.color=new je(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],nn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ot))}return Promise.all(s)}}class Rx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Cx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(a,a)}return Promise.all(r)}}class Px{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Lx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Ix{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],nn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Ot)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Dx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class Ux{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(a[0],a[1],a[2],nn),Promise.all(r)}}class Nx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Fx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(a[0],a[1],a[2],nn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Ot)),Promise.all(r)}}class Ox{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class kx{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Gn}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Bx{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class zx{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Hx{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Vx{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class Gx{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Mn.TRIANGLES&&l.mode!==Mn.TRIANGLE_STRIP&&l.mode!==Mn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const p of u){const _=new Qe,m=new k,g=new xt,E=new k(1,1,1),S=new Lf(p.geometry,p.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,y),c.SCALE&&E.fromBufferAttribute(c.SCALE,y),S.setMatrixAt(y,_.compose(m,g,E));for(const y in c)if(y==="_COLOR_0"){const D=c[y];S.instanceColor=new jc(D.array,D.itemSize,D.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&p.geometry.setAttribute(y,c[y]);wt.prototype.copy.call(S,p),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const qf="glTF",gr=12,hu={JSON:1313821514,BIN:5130562};class Wx{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,gr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==qf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-gr,r=new DataView(e,gr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===hu.JSON){const l=new Uint8Array(e,gr+o,a);this.content=n.decode(l)}else if(c===hu.BIN){const l=gr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Xx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=Zc[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=Zc[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Us[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const _=d.attributes[p],m=c[p];m!==void 0&&(_.normalized=m)}u(d)},a,l,nn,f)})})}}class qx{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class Yx{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}}class Yf extends qr{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,_=p-l,m=-2*d+3*f,g=d-f,E=1-m,S=g-f+u;for(let y=0;y!==a;y++){const D=o[_+y+a],C=o[_+y+c]*h,R=o[p+y+a],A=o[p+y]*h;r[y]=E*D+S*C+m*R+g*A}return r}}const jx=new xt;class Kx extends Yf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return jx.fromArray(r).normalize().toArray(r),r}}const Mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},uu={9728:tn,9729:mn,9984:Zu,9985:Io,9986:xr,9987:ni},fu={33071:Li,33648:Go,10497:$i},ja={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$x={CUBICSPLINE:void 0,LINEAR:Or,STEP:Fr},Ka={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Zx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new El({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ai})),i.DefaultMaterial}function Vi(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ei(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Jx(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Qx(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function e1(i){let e;const t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+$a(t.attributes):e=i.indices+":"+$a(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+$a(i.targets[n]);return e}function $a(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function t1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const n1=new Qe;class i1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new wx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new tx(this.options.manager):this.textureLoader=new ax(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Vi(r,a,s),ei(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Rr.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=ja[s.type],a=Us[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Lt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=ja[s.type],l=Us[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,m;if(d&&d!==u){const g=Math.floor(f/d),E="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let S=t.cache.get(E);S||(_=new l(a,g*d,s.count*d/h),S=new Tf(_,d/h),t.cache.add(E,S)),m=new Br(S,c,f%d/h,p)}else a===null?_=new l(s.count*c):_=new l(a,f,s.count*c),m=new Lt(_,c,p);if(s.sparse!==void 0){const g=ja.SCALAR,E=Us[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,D=new E(o[1],S,s.sparse.count*g),C=new l(o[2],y,s.sparse.count*c);a!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let R=0,A=D.length;R<A;R++){const M=D[R];if(m.setX(M,C[R*c]),c>=2&&m.setY(M,C[R*c+1]),c>=3&&m.setZ(M,C[R*c+2]),c>=4&&m.setW(M,C[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=uu[f.magFilter]||mn,h.minFilter=uu[f.minFilter]||ni,h.wrapS=fu[f.wrapS]||$i,h.wrapT=fu[f.wrapT]||$i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==tn&&h.minFilter!==mn,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(_){const m=new zt(_);m.needsUpdate=!0,f(m)}),t.load(Rr.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),ei(u,o),u.userData.mimeType=o.mimeType||t1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Df,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new ia,gn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return El}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){const u=s[ct.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new je(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],nn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Ot)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Xt);const h=r.alphaMode||Ka.OPAQUE;if(h===Ka.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Ka.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Dt&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Dt){const u=r.emissiveFactor;a.emissive=new je().setRGB(u[0],u[1],u[2],nn)}return r.emissiveTexture!==void 0&&o!==Dt&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ot)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),ei(u,r),t.associations.set(u,{materials:e}),r.extensions&&Vi(s,u,r),u})}createUniqueName(e){const t=vt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return du(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=e1(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=du(new Rt,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?Zx(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const _=h[d],m=o[d];let g;const E=l[d];if(m.mode===Mn.TRIANGLES||m.mode===Mn.TRIANGLE_STRIP||m.mode===Mn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Cf(_,E):new mt(_,E),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Mn.TRIANGLE_STRIP?g.geometry=lu(g.geometry,cf):m.mode===Mn.TRIANGLE_FAN&&(g.geometry=lu(g.geometry,Xc));else if(m.mode===Mn.LINES)g=new If(_,E);else if(m.mode===Mn.LINE_STRIP)g=new sa(_,E);else if(m.mode===Mn.LINE_LOOP)g=new wv(_,E);else if(m.mode===Mn.POINTS)g=new Tv(_,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Qx(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),ei(g,r),m.extensions&&Vi(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Vi(s,u[0],r),u[0];const f=new wn;r.extensions&&Vi(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new en(fl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new pl(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ei(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Qe;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new _l(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,E=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",E)),l.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let E=0,S=f.length;E<S;E++){const y=f[E],D=d[E],C=p[E],R=_[E],A=m[E];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const M=n._createAnimationTracks(y,D,C,R,A);if(M)for(let v=0;v<M.length;v++)g.push(M[v])}return new jv(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,n1)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Pf:l.length>1?h=new wn:l.length===1?h=l[0]:h=new wt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),ei(h,r),r.extensions&&Vi(n,h,r),r.matrix!==void 0){const u=new Qe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new wn;n.name&&(r.name=s.createUniqueName(n.name)),ei(r,n),n.extensions&&Vi(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof gn||f instanceof zt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Mi[r.path]===Mi.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Mi[r.path]){case Mi.weights:l=Xs;break;case Mi.rotation:l=qs;break;case Mi.position:case Mi.scale:l=Ys;break;default:switch(n.itemSize){case 1:l=Xs;break;case 2:case 3:default:l=Ys;break}break}const h=s.interpolation!==void 0?$x[s.interpolation]:Or,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+Mi[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Jc(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof qs?Kx:Yf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function s1(i,e,t){const n=e.attributes,s=new hi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),a.normalized){const h=Jc(Us[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new k,c=new k;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=Jc(Us[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Hn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function du(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=Zc[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return ft.workingColorSpace!==nn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ft.workingColorSpace}" not supported.`),ei(i,e),s1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Jx(i,e.targets,t):i})}const dn=(i,e,t)=>i+(e-i)*t,r1=i=>{const e=Ye(i);return e*e*e*(10+e*(6*e-15))},Yo=(i,e,t)=>r1((i-e)/(t-e)),at=(i,e,t,n,s)=>Yo(i,e,t)*Yo(i,s,n),Ns=Je(1,0,0),jf=Je(0,1,0),o1=Je(0,0,1),si=(i,e)=>new xt().setFromAxisAngle(i,e*Pt);function a1(i){const e=i.length,t=i.map(o=>o.t),n=t.slice(1).map((o,a)=>o-t[a]),s=i.map(o=>o.v.map(()=>0)),r=(o,a)=>(i[o+1].v[a]-i[o].v[a])/n[o];for(let o=0;o<s[0].length;o++){const a=[0];for(let c=1;c<e-1;c++){const l=n[c],h=n[c-1],u=2*(l+h)-l*a[c-1];a[c]=h/u,s[c][o]=(3*(l*r(c-1,o)+h*r(c,o))-l*s[c-1][o])/u}for(let c=e-2;c>0;c--)s[c][o]-=a[c]*s[c+1][o]}return o=>{let a=0;for(;a<e-2&&o>t[a+1];)a++;const c=Ye((o-t[a])/n[a]);return i[a].v.map((l,h)=>dn(l,i[a+1].v[h],$e(c))+n[a]*c*(1-c)*((1-c)*s[a][h]-c*s[a+1][h]))}}function c1({a:i,b:e}){const t=o=>Math.acos(Ye((o*o*(i+e)**2-i*i-e*e)/(2*i*e),-1,1))/Pt,n=o=>Math.atan2(e*Math.sin(o*Pt),i+e*Math.cos(o*Pt))/Pt;return{flex:t,shoulder:n,reach:o=>Math.sqrt(i*i+e*e+2*i*e*Math.cos(o*Pt))/(i+e),upper:o=>si(jf,o[7]).multiply(si(Ns,-o[8])).multiply(si(o1,-o[10])).multiply(si(Ns,n(t(o[9]))))}}const jo=(i,e,t)=>Yo(i,e-t,e+t),Wt=(i,e,t)=>jo(i,e,t)-jo(0,e,t);function l1(i,e){const{keys:t,high:n,back:s,lunge:r,serve:o,name:a}=i,c=t.findIndex(M=>M.t===0),l=t[c].v,h=t[c-(n&&!s?3:2)].v,u=t[c+1].v,f=a.startsWith("lob"),d=a.startsWith("net"),p=a.startsWith("drop"),_=s?-1:1,m=!r&&!n&&!o,g=e.upper(h),E=e.upper(l),S=e.upper(u),y=n?s?48:82:r?23:o?29:39,D=n?s?74:102:r?33:o?42:55,C=n?1:o?1.06:m?.85:.96,R=n?1:m?.88:o?1.06:1,A=n?p?47:85:f?54:d?17:r?25:m?48:a.startsWith("high")?68:31;return(M,v)=>{if(v<-.48||v>.34)return;const x=v/C,T=at(v,-.48,-.265,.08,.34);M[0]=dn(M[0],l[0]+_*y*Wt(x,r?-.165:-.142,r?.147:.19),T),M[2]=dn(M[2],l[2]+_*D*Wt(x,-.098,.159),T);const P=at(v,-.342,-.181,.097,.238);if(!P)return;const U=v/R,L=-Wt(U,-.057,n&&s?.063:m?.095:.115),O=Wt(U,.105,.17),z=E.clone().slerp(g,L);z.multiply(E.clone().invert().multiply(S).slerp(new xt,1-O));const B=e.upper(M).slerp(z,P),ce=e.flex(l[9])+(e.flex(h[9])-e.flex(l[9]))*-Wt(U,-.026,.061)+(e.flex(u[9])-e.flex(l[9]))*Wt(U,.107,.116);M[9]=dn(M[9],e.reach(Math.max(11,ce)),P),M[11]=dn(M[11],l[11]+(l[11]-h[11])*Wt(U,-.057,.106),P),M[21]=dn(M[21],l[21]+_*(n?59:m?49:o?72:29)*Wt(U,-.021,o?.045:.067),P);const le=Wt(U,0,p?.078:n?.104:o?.081:.094),ae=Wt(U,.098,.144),ge=n?s?22:-16:_*(f?-36:-15);for(const[Ae,ee,J]of[[17,A,u[17]-l[17]-A*.44],[18,ge*.46,ge*.6],[19,_*(n?-57:-28),0]]){const te=Wt(U,-.123,.133),Y=l[Ae]-h[Ae]-.5*ee;M[Ae]=dn(M[Ae],l[Ae]+ee*le+J*ae+Y*te,P)}return B.multiply(si(Ns,-e.shoulder(e.flex(M[9]))))}}function h1(i,e){const t=h=>i.keys.find(u=>u.phase===h).v,n=e.upper(t("Racket drop")),s=e.upper(t("Contact")),r=e.upper(t("Loaded")),o=e.upper(t("Hammer")),a=e.flex(t("Racket drop")[9]),c=e.flex(t("Contact")[9]),l=i.force??1;return(h,u,f)=>{const d=at(u,-.32,-.185,.044,.18);h[0]=dn(h[0],21+92*Wt(u,-.101,.175)+16*Wt(u,.086,.144),d);const p=i.jump?f:0;if(h[2]=dn(h[2],6+(109+$.bowTurn*p)*Wt(u,-.066,.116)+42*Wt(u,.071,.134),d),h[3]=dn(h[3],9-11*(1-l)+(34*l+$.bow*p)*Wt(u,-.061,.11),at(u,-.22,-.138,-.035,.068)),u<-.218||u>=.077)return;const _=r.clone().premultiply(si(jf,-$.drawBack*p)).slerp(n,jo(u,-.122,.101));_.premultiply(si(Ns,-5*at(u,-.16,-.098,-.084,-.044)));const m=_.slerp(s,jo(u,-.039,.025)),g=at(u,-.063,-.029,-.028,0);m.premultiply(si(Ns,-8*g));const E=Wt(u,.019,.082)/Wt(.048,.019,.082);m.multiply(s.clone().invert().multiply(o).slerp(new xt,1-E));const S=e.upper(h).slerp(m,at(u,-.218,-.17,.023,.077)),y=Ye(1+u/.087),D=e.reach(dn(a,c,1-(1-y**3.25)**2));return h[9]=dn(h[9],D,at(u,-.154,-.085,0,.043)),S.multiply(si(Ns,-e.shoulder(e.flex(h[9]))))}}function u1(i,e,t){const{before:n,after:s,tracks:r}=e,{clock:o=0,period:a=n+s}=t,c=2*Math.PI*Math.max(1,Math.round(a/1.28))/a,l=r.flat().filter(u=>!["split","lower","scissor"].includes(u.type)),h=(u,f)=>{let d=0;for(const p of l){const _=p.end-p.t,m=Math.max(.157,_*.8),g=(u+f-(p.t+p.end)*.5)/m;Math.abs(g)<1&&(d+=(p.i?-1:1)*Math.min(1,_/.266)*(.5+.5*Math.cos(Math.PI*g)))}return d};return(u,f,d)=>{const p=c*(o+f),{jump:_,hit:m,quiet:g,serve:E}=i,S=i.group==="Reactions",y=g&&!S,D=i.name==="split-step",C=!m&&!g&&!D,R=Math.min(f+n,s-f),A=Yo(R,0,.17),M=y?1:S?1-at(f,-.69,-.32,.43,.86):m?1-at(f,_?-.98:-.61,_?-.62:-.24,_?.4:.17,_?.83:.63):1,v=Math.sin(p),x=Math.cos(p),T=dn(1,M,A),P=i.travel[0],U=i.travel[1],L=Math.sign(P||1),O=m?at(f,-n,-n+.18,-.46,-.2):C?at(f,-n,-n+.21,-.18,.24):0,z=h(f,.048)*A,B=h(f,0)*A,ce=h(f,-.055)*A,le=t.impact===!1?0:$.impactScale,ae=(m?M:1)*$.stepDrive*(.67+.33*le),ge=(.68+.32*le)*A*(m?M:1),Ae=d.drive.x*ge,ee=d.drive.z*ge,J=d.brake*ge,te=d.loadSide*ge,Y=d.split,K=d.sink*(m?M:1),ne=m?_?11:E?0:8:C?19:0,me=m&&!_?at(f,-.48,-.242,-.188,-.02):0,Te=m&&!_?at(f,.015,.152,.21,.53):0,Ee=L*(me-Te);if(u[0]+=T*5.7*v+ae*10*z+O*L*6,u[1]+=T*(.022*Math.sin(2*p-.7)+.014*x)-.071*K+.072*Y,u[2]+=T*6.8*Math.sin(p-.45)-ae*8*B,u[3]+=T*3.1*Math.cos(2*p)-5*Y+6*K,u[4]+=T*3.1*x+ae*4*B-3*Ee,u[0]+=d.open*ge*18,u[2]+=d.open*ge*12,u[4]-=$.stepLean*Ae+5*te,u[3]+=$.stepLean*ee+4*J,u[1]+=.071*d.glide*ge-.016*J,u[12]+=9*Ae,u[13]+=8*J-6*ee,u[5]+=T*8.4*Math.sin(p+.85)+L*ne*O+ae*4.2*z,u[6]+=T*3.2*Math.sin(2*p+.3)+ae*2.7*B+(U<0?-8:5)*O,u[7]+=T*6.7*Math.sin(p-.48)+ae*10*ce,u[8]+=(i.hammer&&f>=0?-1:1)*(T*4*Math.cos(2*p-.42)-ae*11*ce+5*Y),u[8]+=d.guard*ge*16,u[9]+=T*.029*Math.sin(p+.6)-ae*.053*ce,u[12]+=T*10*Math.sin(p+.29)-ae*16*ce+Ee*8,u[13]+=T*6*Math.cos(2*p-.9)+ae*19*ce+9*Y,u[14]+=T*.05*x+ae*.069*ce,u[15]+=ae*13*ce,u[17]+=T*5*Math.cos(p-.5)-ae*6*ce,u[18]+=T*6*Math.sin(p-.8)+ae*6*B,d.rock=T*$.heelRock*(1-Y)*(1-K),d.beat=p,d.shift=T*.077*v+ae*.049*z+.061*Ee,d.forward=T*.027*Math.sin(2*p+.7)+.044*Te-.041*me,d.curve=T*3.6*x+ae*5*B+4*me-3*Te,d.shoulder=ae*.11*ce+.07*T*x,d.hipTilt=T*2.7*x+ae*4*B+3.5*Ee,d.hipPitch=T*(2.5*v+2*Math.cos(2*p))+ae*4*ce+4*K+3*me,d.shift+=.037*Ae+.04*te,d.hipTilt+=3*te,d.forward+=.032*ee,d.hipPitch+=5*J,S){const ve=i.won,F=at(f,-.57,-.23,-.17,.085),Re=at(f,-.16,.06,.22,.67);d.shift+=.14*(Re-F),d.hipTilt+=6*(Re-F),d.hipPitch+=8*F+(ve?-5:7)*Re,u[0]+=(ve?13:-11)*Re,d.curve+=F*6+Re*(ve?-5:10),u[1]-=.078*F+(ve?0:.095*Re),u[5]+=(ve?12:-16)*at(f,-.46,-.17,.06,.64),u[6]+=(ve?-8:9)*at(f,-.32,-.06,.14,.53),u[12]+=ve?16*F+21*Re:23*Re,u[13]+=ve?19*Re:-8*F,u[14]+=ve?.237*at(f,-.258,-.08,.017,.23):0}}}function pu(i,e,t,n){const s=a1(e.keys),r=c1(i.rest.R),o=e.hammer?h1(e,r):e.hit?l1(e,r):null,a=u1(e,t,n);return(c,l,h)=>{const u=s(c);if(e.hammer){const d=Wf(e,c);for(const p of[7,8,9,10,11,17,18,19,20,21])u[p]=d[p]}a(u,l,h);const f=n.impact===!1?0:$.impactScale;if(h.compression=0,e.jump){const d=at(l,t.launch-.09,-.216,-.116,-.005),p=at(l,t.launch-.259,t.launch-.13,t.launch-.105,t.launch),_=at(l,t.land,t.land+.078,t.land+.089,t.land+.217);u[3]+=f*($.gatherLean*p-$.bow*d+$.landingFold*_),u[4]-=f*$.bowTilt*d,u[5]-=4*f*d,u[6]-=6*at(l,t.launch-.42,t.launch-.127,t.launch-.079,t.launch+.09)+f*11*d,u[7]-=f*(.6*$.armSweep*at(l,t.launch-.372,t.launch-.135,t.launch-.115,t.launch+.035)+$.drawBack*d),u[8]-=f*13*p,u[12]+=f*$.armSweep*p,u[13]+=f*($.reachUp*d-23*p),u[14]+=f*.011*d,u[17]-=f*7*d,u[2]-=f*10*d,u[1]-=f*.04*_;const m=f*at(l,t.land-.016,t.land+.093,t.land+.114,t.land+.25);u[8]+=m*$.armLag,u[13]-=m*$.armLag,h.squash=f*_,h.compression=f*($.gatherDip*p+$.landingDip*_),h.curve+=f*(9*d+6*_),h.hipPitch+=f*(8*p-13*at(l,t.launch-.064,-.238,-.21,0)+9*_),h.hipPitch+=12*at(l,-.204,.012,.107,.336),h.shift*=1-at(l,t.launch-.1,t.launch,t.land,t.land+.13),h.forward*=1-at(l,t.launch-.1,t.launch,t.land,t.land+.13)}if(e.lunge){const d=at(l,-.46,-.299,-.257,-.117),p=at(l,-.179,-.055,-.05,0),_=at(l,.015,.166,.202,.4),m=at(l,-.46,-.25,-.16,.045),g=at(l,-.223,-.044,.03,.225),E=e.back?-1:1;u[1]+=f*(-$.gatherDip*d-$.lungeDip*p+.064*_),u[3]+=f*(9*d-8*_)+$.lungeLean*g,u[4]+=E*(f*8*d+8*g),u[7]-=E*f*16*d,u[12]+=f*($.armSweep*m-20*_+(e.back?48:13)*g),u[13]+=f*(24*g-28*d),h.squash=f*.55*g}if(e.hit){const d=f*(e.hammer?e.force??1:e.high?.72:e.serve?.29:.48),p=at(l,.001,.076,.084,.19),_=at(l,.068,.168,.184,.302);if(u[3]+=d*($.whip*p-$.recoil*_),u[6]+=d*$.recoil*(2*at(l,.007,.098,.107,.194)-_),u[13]-=d*11*p,u[14]-=d*.087*p,e.hammer){const m=at(l,.064,.148,.176,.269);u[7]+=d*$.chopAcross*m,u[8]+=d*$.chopDown*m,u[4]-=d*(e.jump?9:4)*p}u[17]+=d*6*_}return h.target=o==null?void 0:o(u,c,f),u}}const Sn=i=>{const e=Ye(i);return e*e*(3-2*e)},Za=new xt;function mu(i,e){const t=i.clone().multiply(e.clone().invert());t.w<0&&t.set(-t.x,-t.y,-t.z,-t.w);const n=Math.hypot(t.x,t.y,t.z);return n<1e-8?new k:new k(t.x,t.y,t.z).multiplyScalar(2*Math.atan2(n,t.w)/n)}const gu=i=>{const e=i.length();return e<1e-8?new xt:new xt().setFromAxisAngle(i.clone().divideScalar(e),e)},_u=(i,e)=>{const t=i.length();return t<1e-8?i:i.multiplyScalar(e*Math.tanh(t/e)/t)};function f1(i,e,t,n){const r=.004166666666666667,o=Math.ceil((e+t)*240)+1,a=n(-e),c=[[$.armSpring,$.armDamping,$.armDrag*Math.PI/180],[$.armSpring*.95,$.armDamping,$.armDrag*.55*Math.PI/180],[$.armSpring*1.2,$.armDamping*.85,$.racketDrag*Math.PI/180]],l=a.q.map(f=>({q:f.clone(),w:new k})),h=a.e.map(f=>({x:f,v:0})),u=[];for(let f=0;f<o;f++){const d=Math.min(t,-e+f*r),p=f?n(d):a,_=i.hit?d<0?Sn((-d-.06)/.16):Sn((d-.012)/.09):1,m=Sn(Math.min(d+e,t-d)/.2)*$.looseness,g=_*m,E=i.hit?m*(d<0?Sn((-d-.17)/.17):Sn((d-.012)/.1)):m,S=i.hammer?m*(d<0?Sn((-d-.36)/.16):Sn((d-.12)/.12)):g,y=i.hammer?m*(d<0?Sn((-d-.27)/.14):Sn((d-.02)/.09)):E*(i.lunge?.5:1),D=l.map((A,M)=>{const[v,x]=c[M],T=2*Math.PI*v,P=mu(p.q[M],A.q).multiplyScalar(T*T).addScaledVector(A.w,-2*x*T);return A.w.addScaledVector(P,r),A.q.premultiply(gu(A.w.clone().multiplyScalar(r))).normalize(),gu(_u(mu(A.q,p.q[M]),c[M][2]).multiplyScalar(M===1?g:M===2?i.hammer?S:E:y))}),C=h.map((A,M)=>{const v=2*Math.PI*$.armSpring*.9;return A.v+=((p.e[M]-A.x)*v*v-2*$.armDamping*v*A.v)*r,A.x+=A.v*r,$.elbowDrag*Math.tanh((A.x-p.e[M])/$.elbowDrag)*(M===1?g:y)}),R=[0,1].map(A=>{const M=x=>new k(0,0,1).applyQuaternion(x),v=M(p.q[A]).sub(M(l[A].q));return _u(v.multiplyScalar($.shoulderSwing),$.shoulderSwing*.62).multiplyScalar(A===1?g*.65:y)});u.push({q:D,e:C,clav:R})}return f=>{const d=Ye((f+e)*240,0,o-1),p=Math.floor(d),_=Math.min(o-1,p+1),m=d-p,g=u[p],E=u[_];return{q:g.q.map((S,y)=>m?S.clone().slerp(E.q[y],m):S.clone()),e:g.e.map((S,y)=>S+(E.e[y]-S)*m),clav:g.clav.map((S,y)=>S.clone().lerp(E.clav[y],m))}}}function d1(i,e,t,n){const r=.008333333333333333,o=Math.ceil((i+e)*120)+1,a=h=>$.kneeRelax*Sn((h-$.deepAt)/$.kneeBlend)*Math.max(0,$.standing-h);let c=Array.from({length:o},(h,u)=>a(t(Math.min(e,-i+u*r))));const l=Math.round($.kneeEase*120);for(let h=0;h<2;h++)c=c.map((u,f)=>{let d=0;for(let p=f-l;p<=f+l;p++)d+=c[Ye(p,0,o-1)];return d/(l*2+1)});return h=>{const u=Ye((h+i)*120,0,o-1),f=Math.floor(u),d=Math.min(o-1,f+1),p=c[f]+(c[d]-c[f])*(u-f),_=Sn(Math.min(h+i,e-h)/.07)*(n?Sn(Math.abs(h)/.12):1);if(_>=1)return p;const m=a(t(Ye(h,-i,e)));return m+(p-m)*_}}const p1=()=>({q:[Za.clone(),Za.clone(),Za.clone()],e:[0,0],clav:[new k,new k]}),Ni=Je(1,0,0),zo=Je(0,1,0),Rs=Je(0,0,1),Fs=(i,e)=>new xt().setFromAxisAngle(i,e*Pt),on=i=>Fs(zo,i),yn=i=>Fs(Ni,i),ti=i=>Fs(Rs,i),pn=(i,e)=>i.clone().sub(e),Pr=(i,e)=>pn(e,i).normalize(),qt=(i,e)=>i.clone().applyQuaternion(e),m1=(i,e,t=0)=>on(i).multiply(yn(-e)).multiply(ti(t));function Lr(i,e){const t=i.clone().cross(e).normalize();return new xt().setFromRotationMatrix(new Qe().makeBasis(t.clone().cross(i),t,i))}const vu=(i,e,t=Ni)=>Lr(e,t).multiply(Lr(i,Ni).invert()),Qc=["R","L"];function g1(i){const e={},t={};for(const[s,r]of Object.entries(i))e[s]=Je().setFromMatrixPosition(r);const n=(s,r)=>e[s].distanceTo(e[r]);for(const s of Qc){const r=h=>e[h+s],o=(h,u)=>Pr(r(h),r(u)),a=o("hand","fingers"),l=pn(r("thumb"),r("hand")).addScaledVector(Je().setFromMatrixColumn(i["thumb"+s],1),.064).cross(a).normalize().multiplyScalar(s==="R"?1:-1);t[s]={a:n("upperarm"+s,"forearm"+s),b:n("forearm"+s,"hand"+s),thigh:n("thigh"+s,"shin"+s),shin:n("shin"+s,"foot"+s),upper:Lr(o("upperarm","forearm"),Ni).invert(),fore:Lr(o("forearm","hand"),Ni).invert(),hand:Lr(a,l).invert(),curl:a.clone().cross(l).normalize(),size:n("hand"+s,"fingers"+s),quad:o("thigh","shin"),calf:o("shin","foot")}}return{p:e,rest:t,leg:t.R.thigh+t.R.shin,hip:Math.abs(e.thighR.x),width:e.upperarmL.x-e.upperarmR.x}}function xu(i,e){const[t,n,s,r]=i.slice(17);return{q:yn(t).multiply(ti(n)).multiply(on(s)),grip:r,thumb:e?$e((s-80)/55):0}}function Ja(i,e){const[t,n,,s]=i.slice(7+5*e);return m1(t,n,(e?1:-1)*s)}function Cs(i,e,t){const n=(i*i+t*t-e*e)/(2*t);return[n,Math.sqrt(Math.max(0,i*i-n*n))]}function bs(i,e,t,n,s){var ee,J;const{p:r,leg:o,rest:a,width:c}=i,l={};function h(te,Y,K){return l[te]={q:Y,p:K},K}function u(te,Y){return qt(pn(r[Y],r[te]),l[te].q).add(l[te].p)}const f=n<0?n*Math.max(1,-e.keys[0].t/t.before):n*Math.max(1,e.keys.at(-1).t/t.after),d=t.sample(n),p=t.perform(f,n,d),_=e.hit&&Math.abs(n)<1e-6;if(!_&&((ee=t.loose)==null?void 0:ee.for)!==t.perform){const te=Y=>{const K=Y<0?Y*Math.max(1,-e.keys[0].t/t.before):Y*Math.max(1,e.keys.at(-1).t/t.after),ne=t.sample(Y),me=t.perform(K,Y,ne);return{q:[(ne.target||Ja(me,0)).clone(),Ja(me,1),xu(me,e.back).q],e:[me[9],me[14]]}};t.loose={for:t.perform,at:f1(e,t.before,t.after,te)}}const m=_?p1():t.loose.at(n),[g,,E,S,y,D,C]=p;let R=p[1];if(e.jump){const te=Math.abs(n)-t.land,Y=n<0?$.load*.59:$.absorb,K=t.rise*$.apex/t.land*Y/(2*o),ne=Ye(te/Y),me=$.launchHeight-K*(2*ne-ne*ne);R+=(me-R)*(1-$e((te-Y)/.145))}const{centre:A,shoes:M,jump:v}=d,x=e.jump?$e((n-t.settle+.45)/.42)*$e((t.release+.5-n)/.42)*$e(Math.min(n+t.before,t.after-n)/.3):0;if(((J=t.relax)==null?void 0:J.for)!==t.perform){const te=Y=>{const K=Y<0?Y*Math.max(1,-e.keys[0].t/t.before):Y*Math.max(1,e.keys.at(-1).t/t.after);return t.perform(K,Y,t.sample(Y))[1]};t.relax={for:t.perform,at:d1(t.before,t.after,te,e.hit)}}R+=(1-x)*t.relax.at(n),R-=d.compression;const T=$e(1-Math.abs(n)/$.pin),P=(te,Y)=>yn(S*Y).multiply(ti(y*Y)).multiply(on(te)),U=on(g).multiply(yn(d.hipPitch)).multiply(ti(d.hipTilt)),L=A.clone().addScaledVector(Je(d.shift,0,d.forward),o),O=M.map(({p:te,pitch:Y,yaw:K,plant:ne,type:me,u:Te},Ee)=>{var j;const ve=Qc[Ee],F=a[ve],Re=r["foot"+ve],Pe=d.rock*(.5+.5*Math.sin(2*d.beat-.7+(Ee?-.72:.72)))*$e(1-te.y/(.064*o))*$e(1+Y/3),Fe=Y+Pe,N=Fe*Pt,q=(((j=r["toe"+ve])==null?void 0:j.z)??Re.z+o*.13)-Re.z,V=Fe<0?-.115*o:q,w=Ee?-41:41,b=on(K).multiply(yn(Fe)).multiply(on(w)),H=Je(0,Re.y,-V).applyAxisAngle(Ni,N).add(Je(0,0,V));return me==="scissor"&&e.jump&&(H.z=0),{ankle:qt(H,on(K)).add(te),q:b,dir:K,S:ve,leg:F,angle:Fe,shoeTurn:w,plant:ne,type:me,u:Te,spot:te,offset:qt(pn(r["thigh"+ve],r.hips),U)}});for(let te=0;te<3;te++)for(const Y of O){const K=pn(L,Y.ankle).add(Y.offset);K.y=0;const ne=.89*(Y.leg.thigh+Y.leg.shin);K.length()>ne&&L.addScaledVector(K,ne/K.length()-1)}L.y=r.footR.y+R*o+v-(r.thighR.y-r.hips.y);for(const te of O){const Y=pn(L,te.ankle).add(te.offset),K=(te.leg.thigh+te.leg.shin)*.995,ne=te.ankle.y-te.offset.y+Math.sqrt(Math.max(0,K*K-Y.x*Y.x-Y.z*Y.z)),me=o*.115*$e((Math.abs(n)-(e.jump?t.land:.08))/.126),Te=Math.max(0,me-Math.abs(ne-L.y));L.y=Math.min(L.y,ne)-(me?Te*Te/(4*me):0)}h("hips",U,L);for(const te of O){const{S:Y,leg:K,ankle:ne,dir:me,q:Te,angle:Ee}=te,ve=u("hips","thigh"+Y),F=pn(ne,ve),Re=F.length();F.normalize();const[Pe,Fe]=Cs(K.thigh,K.shin,Re),q=$c(me).clone().cross(F).normalize(),V=F.clone().cross(q).normalize(),w=ve.clone().addScaledVector(F,Pe).addScaledVector(V,Fe);if(h("thigh"+Y,vu(K.quad,Pr(ve,w),q),ve),h("shin"+Y,vu(K.calf,Pr(w,ne),q),w),h("foot"+Y,Te,ne),r["toe"+Y]){const b=Ee>0&&te.type!=="scissor"?.68*$e(1-te.spot.y/(.1*o)):0,H=on(me).multiply(yn(Ee*(1-b))).multiply(on(te.shoeTurn));h("toe"+Y,H,u("foot"+Y,"toe"+Y))}Object.assign(te,{hip:ve,knee:w,bend:V})}const z=yn(S*.86+d.curve).multiply(ti(y*.74)).multiply(on(.52*g+.48*E));h("spine",z,u("hips","spine"));const B=P(E,1);h("chest",B,u("spine","chest"));const ce=u("chest","neck"),le=on(D).multiply(yn(C)).multiply(ti(y*.38));if(t.watch){const te=t.watch(n).sub(ce),Y=Math.atan2(te.x,Math.max(te.z,.26))/Pt,K=-Math.atan2(te.y-.12,Math.hypot(te.x,te.z))/Pt,ne=on(D+Ye(Y-D,-31,31)).multiply(yn(C+Ye(K-C,-22,22))).multiply(ti(y*.38)),me=$e(Math.min(n+t.before,t.after-n)/.185)*$e((Math.abs(n)-.05)/.116);le.slerp(ne,.77*me)}h("neck",B.clone().slerp(le,.47),ce);const ae=h("head",le,u("neck","head")),ge=xu(p,e.back);ge.q.premultiply(m.q[2]),s&&ge.q.premultiply(new xt().slerp(s.turn,T));const Ae=Qc.map((te,Y)=>{const{a:K,b:ne,upper:me,fore:Te,hand:Ee,curl:ve,size:F}=a[te],Re=Y?1:-1,[,Pe,Fe,,N]=p.slice(7+Y*5),q=Y?N:p[21];let V=m.q[Y].multiply(!Y&&d.target?d.target:Ja(p,Y));const w="clavicle"+te,b=qt(Rs,V).applyQuaternion(B.clone().invert()),H=Pe>90?180-Pe:Pe,W=$.liftShoulder*$e((H+22)/95),j=.34*$e((.5-Re*b.x)/.9)*$e((b.z+.1)/.7),ie=pn(r["upperarm"+te],r[w]).normalize(),xe=m.clav[Y].clone().applyQuaternion(B.clone().invert()),ue=ie.clone().add(Je(0,W+Re*d.shoulder+xe.y,j+xe.z)).normalize(),_e=B.clone().multiply(new xt().setFromUnitVectors(ie,ue));h(w,_e,u("chest",w));const We=u(w,"upperarm"+te);let he=Ye(Fe+m.e[Y],.414,$.reach)*(K+ne);!Y&&s&&(V.premultiply(new xt().slerp(s.arm,T)),he+=(s.length-(K+ne)*e.keys.find(fe=>fe.t===0).v[9])*T,he=Ye(he,(K+ne)*.414,(K+ne)*$.reach));const[ye,De]=Cs(K,ne,he),Be=qt(Rs,V),Se=qt(zo,V).negate(),ze=We.clone().addScaledVector(Be,ye).addScaledVector(Se,De),ke=We.clone().addScaledVector(Be,he),et=V.clone().multiply(yn(Math.atan2(De,ye)/Pt)).multiply(me),G=V.clone().multiply(yn(-Math.atan2(De,he-ye)/Pt)),Me=et.clone().multiply(Fs(Pr(r["upperarm"+te],r["forearm"+te]),Re*N*.34));h("upperarm"+te,Me,We),r["bicep"+te]&&h("bicep"+te,et,u("upperarm"+te,"bicep"+te));const oe=fe=>G.clone().multiply(ti(q*fe)).multiply(Te),pe=e.hammer?$e((f+.44)/.18)*$e((.39-f)/.15):0;h("forearm"+te,oe(Y?.16:.3+.11*pe),ze),h("twist"+te,oe(Y?.73:.65+.07*pe),u("forearm"+te,"twist"+te));const be=G.clone().multiply(ti(q-90));if(!Y){const fe=(53+ge.thumb*6+ge.grip*3)*Pt,yt=qt(Je(0,Math.sin(fe),Math.cos(fe)),be),Mt=qt(zo,ge.q),It=new xt().setFromUnitVectors(yt,Mt),lt=62*Pt,kt=Math.min(1,lt/Math.max(1e-4,yt.angleTo(Mt)));if(be.premultiply(new xt().slerp(It,kt)),e.hammer){const cn=ge.q.clone().multiply(on(90)).multiply(yn(-48));be.slerp(cn,$e((f+.44)/.18)*$e((.33-f)/.18))}else if(e.hit){t.bevel||(t.bevel=ge.q.clone().invert().multiply(be));const cn=$e((f+.224)/.161)*$e((.219-f)/.174);if(e.high&&!e.back)be.slerp(ge.q.clone().multiply(t.bevel),$e((f+.693)/.203)*$e((.3-f)/.194));else if(e.high){if(!t.wind&&f<0&&(t.wind=ge.q.clone().invert().multiply(be)),t.wind){const Un=t.wind.clone().slerp(t.bevel,$e((f+.43)/.396));be.slerp(ge.q.clone().multiply(Un),$e((f+.57)/.192)*$e((.219-f)/.174))}}else be.slerp(ge.q.clone().multiply(t.bevel),cn)}}const Ue=qt(Rs,be),X=qt(Ni,be),de=be.multiply(Ee);h("hand"+te,de,ke);const Le=Y?e.won?1.52*T:0:.26*ge.grip;return h("fingers"+te,de.clone().multiply(Fs(ve,((Y?.3:1.75)+Le)/Pt)),u("hand"+te,"fingers"+te)),h("thumb"+te,de.clone().multiply(Fs(ve,Y?12:51-32*ge.thumb+10*ge.grip)),u("hand"+te,"thumb"+te)),Y||(ge.p=ke.clone().addScaledVector(Ue,F*.71).addScaledVector(X,F*.12),ge.bed=ge.p.clone().addScaledVector(qt(zo,ge.q),$.shaft),ge.face=qt(Rs,ge.q)),{shoulder:We,elbow:ze,wrist:ke,axis:Be,bend:Se}});return{bones:l,legs:O,arms:Ae,root:L,head:ae,bat:ge,width:c,t:n,airHeight:v,squash:d.squash??0}}function yu(i,e,t){const n=e.arms[0],s=n.shoulder,{a:r,b:o}=i.rest.R,a=pn(e.bat.bed,e.bat.p),c=pn(e.bat.p,n.wrist),l=pn(t,s),h=l.clone().normalize(),u=Pr(s,e.bat.bed),f=new xt().setFromUnitVectors(u,h),d=n.wrist.distanceTo(s);let p=d,_=f.clone();const m=qt(a,f);m.addScaledVector(h,-m.dot(h)),m.length()<.001&&m.copy(Ni),m.normalize();const g=qt(a,f).normalize(),E=c.clone();for(let S=0;S<6;S++){const y=l.clone().sub(qt(E,_)),D=(r+o)*$.reach,C=y.clone().addScaledVector(g,-$.shaft);if(p=Ye(C.length(),(r+o)*.414,D),Math.abs(p-C.length())>1e-5||Math.abs(p-d)>.003&&e.arms[0].axis.y>.82){p=Ye(d,Math.abs(y.length()-$.shaft),Math.min(y.length()+$.shaft,D));const[x,T]=Cs($.shaft,p,y.length()),P=y.normalize(),U=m.clone().addScaledVector(P,-m.dot(P)).normalize();g.copy(P).multiplyScalar(x).addScaledVector(U,T).normalize()}const R=l.clone().sub(qt(E,_)).addScaledVector(g,-$.shaft).normalize();_.setFromUnitVectors(n.axis,R);const A=Math.atan2(Cs(r,o,p)[1],p-Cs(r,o,p)[0]),[M,v]=Cs(r,o,d);E.copy(c).applyAxisAngle(n.axis.clone().cross(n.bend).normalize(),Math.atan2(v,d-M)-A)}return{arm:_,turn:new xt().setFromUnitVectors(a.normalize(),g),length:p}}function Ir(i,e,t={}){let n=Cl[e];const{before:s=n.before,after:r=n.after,from:o=Je(),home:a=o,contact:c,outgoing:l}=t;let h=t.to||o.clone().addScaledVector(Je(n.travel[0],0,n.travel[1]),i.leg);n.hammer&&(n={...n,keys:Gf(e==="round-the-head",i.rest.R,!n.jump,n.kind==="scissor"?"clear":n.kind)});const u=()=>{const y=xx(i,n,o,h,a,s,r,t.impact,t);return y.watch=t.watch,y.perform=pu(i,n,y,t),y};let f=u(),d=bs(i,n,f,0);if(c&&!t.to){const y=pn(c,d.bat.bed);y.y=0,h=h.clone().add(y),f=u(),d=bs(i,n,f,0)}if(n.jump){const{land:y,attack:D}=f,C=Math.min(1,y/.3);for(const R of n.keys){const A=Math.abs(R.t)-.338;Math.abs(R.t)<=.253?R.t*=C:A<=0?R.t=Math.sign(R.t)*y:R.t<0?R.t=-y-A*(-D.start-y)/.882:R.t=y+A*D.span/.608}}n.jump&&(f.perform=pu(i,n,f,t)),n.high&&n.back&&bs(i,n,f,-.338);const p=c||d.bat.bed;let _=c?yu(i,d,c):null;if(_){const y=c.clone();for(let D=0;D<8;D++){const C=pn(c,bs(i,n,f,0,_).bat.bed);if(C.lengthSq()<1e-10)break;_=yu(i,d,y.add(C))}}let m=0;if(l){const y=bs(i,n,f,0,_).bat.q,D=l.clone().applyQuaternion(y.clone().invert()),C=D.z<0?-1:1;m=Ye(Math.atan2(C*D.x,C*D.z)/Pt,-$.faceLimit,$.faceLimit)}const g=y=>{const D=bs(i,n,f,y,_);return m&&(D.bat.q.multiply(on(m*$e(1-Math.abs(y)/$.pin))),D.bat.face=qt(Rs,D.bat.q)),D},E=g(0).bat.bed.distanceTo(p),S=o.distanceTo(h);return{name:e,clip:n,steps:f,from:o,to:h,home:a,before:s,after:r,target:p,sample:g,error:E,reachable:E<.04&&S<=$.run*(s+n.plant)+i.leg*.35}}const Ki=1777737,Kf=new na(new Uint8Array([145,203,255]),3,1,Gr);Kf.needsUpdate=!0;function _1(i,e=!1){const t=(n,s,r,o,a)=>{const c=new Hf(n,s);c.position.set(r,o,a),i.add(c)};e?(i.add(new iu(16773340,6054568,1.3)),t(16770756,1.75,-5,9,4),t(16747069,1.9,8,3,-5),t(7310591,.8,-8,3,-2)):(i.add(new iu(16776436,13885695,1.8)),t(16774621,1.62,-5,9,4))}function $f(i){const e=i.map(([t,n])=>{const s=t.index?t.toNonIndexed():t,r=s.attributes.position.count,o=new je(n),a=new Float32Array(3*r);for(let c=0;c<r;c++)o.toArray(a,c*3);return s.setAttribute("color",new Lt(a,3)),s});return new mt(Bo(e),new Dt({vertexColors:!0,side:Xt}))}function Mu(i){const e=$.shaft,t=$.racketWeight,n=i?16737595:2348799,s=(o,a,c,l=0)=>new $s(1,o,6,40).scale(a,c,.11).translate(0,e,l),r=[[new Bn(.009*t,.011*t,e-.106,10).translate(0,(e-.106)*.5,0),Ki],...[-1,1].map(o=>[new Bn(.004*t,.005*t,e-.255,8).translate(0,(e-.023)*.5,o*.007*t),n]),[new Bn(.016,.022,.184,10).translate(0,.01,0),Ki],[new Bn(.02,.021,.017,10).translate(0,.092,0),16760115],[new Bn(.025,.025,.02,10).translate(0,-.08,0),n],[s(.115*t,.1,.129),Ki],...[-1,1].map(o=>[s(.065*t,.1,.129,o*.012*t),n])];for(let o=-6;o<=6;o++){const a=o/7,c=Math.sqrt(1-a*a);r.push([new An(.003,.26*c).translate(.101*a,e,0),16777194],[new An(.202*c,.003).translate(0,e+.13*a,0),16777194])}return $f(r)}function v1(i){const t=new Rt,n=[],s=[],r=new Lt(new Float32Array(42),3);for(let c=0;c<=6;c++){const l=2*c;c<6&&n.push(l,l+1,l+2,l+2,l+1,l+3);for(let h=0;h<2;h++)s.push(1,1,1,(1-c/6)**1.4)}t.setIndex(n),t.setAttribute("position",r),t.setAttribute("color",new dt(s,4));const o=new Dt({color:14810111,vertexColors:!0,transparent:!0,depthWrite:!1,side:Xt}),a=new mt(t,o);return a.name="racket-swish",a.frustumCulled=!1,a.visible=!1,i.add(a),(c,l)=>{a.visible=!1;const h=c.t;if(!l||h<-.095||h>=0||!(l.clip.high||l.name.startsWith("drive")))return;const u=l.sample(h-$.swishTime),f=c.bat.bed.distanceTo(u.bat.bed)/$.swishTime;if(!(f<=$.swishSpeed)){a.visible=!0,o.opacity=$.swishOpacity*$e(f/$.swishSpeed-1)*$e(-h/.009);for(let d=0;d<=6;d++){const{bat:p}=d===0?c:d===6?u:l.sample(h-$.swishTime*d/6),_=p.bed.clone().sub(p.p).normalize();for(let m=0;m<2;m++){const g=(m-.5)*2*$.swishWidth*(1-d/6),E=p.bed.clone().addScaledVector(_,.047+g);r.setXYZ(2*d+m,E.x,E.y,E.z)}}r.needsUpdate=!0}}}let Qa;function Ho(i,e,t){if(!Qa){const n=document.createElement("canvas");n.width=n.height=64;const s=n.getContext("2d"),r=s.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,"#fff"),r.addColorStop(.58,"#ffffffaa"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,64,64),Qa=new Wr(n)}return new mt(new An(i,e).rotateX(-Math.PI/2),new Dt({map:Qa,color:595252,transparent:!0,opacity:t,depthWrite:!1}))}const x1={vikram:new URL(""+new URL("vikram-DxwhJU8w.glb",import.meta.url).href,import.meta.url),keiko:new URL(""+new URL("keiko-DgRWY1jm.glb",import.meta.url).href,import.meta.url),callum:new URL(""+new URL("callum-CuQIEV84.glb",import.meta.url).href,import.meta.url),meena:new URL(""+new URL("meena-BWVdFtUi.glb",import.meta.url).href,import.meta.url),vikramOld:new URL(""+new URL("vikram-toon-B6f0XaLY.glb",import.meta.url).href,import.meta.url),keikoOld:new URL(""+new URL("keiko-toon-CKvNH8pU.glb",import.meta.url).href,import.meta.url)};async function y1(i,e="vikram",t=!1,n=!0){const s=new wn,{scene:r}=await new Xf().loadAsync(x1[e].href);let o;r.traverse(S=>{S.isSkinnedMesh&&(o=S)});const{boneInverses:a,bones:c}=o.skeleton,l={},h=[];for(let S=0;S<c.length;S++){const y=c[S],D=y.name.replace(/[._]/g,""),C=l[D]=a[S].clone().invert();h.push({bone:y,name:D,q:new xt().setFromRotationMatrix(C)}),s.add(y)}const u=g1(l),f=o.material.map;if(o.material=new wl({map:f,gradientMap:Kf,emissive:16777215,emissiveMap:f,emissiveIntensity:.19}),t&&(o.material.onBeforeCompile=S=>{S.vertexShader=`varying vec3 rest;
`+S.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rest=position;`),S.fragmentShader=`varying vec3 rest;
`+S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        if (rest.y>.94 && rest.y<1.55 && diffuseColor.b > diffuseColor.r*1.35 && diffuseColor.g>.15) {
          float value=dot(diffuseColor.rgb,vec3(.22,.68,.10));
          diffuseColor.rgb=vec3(1.,.092,.025)*(.42+.7*value);
        }`)}),s.add(o),o.frustumCulled=!1,n){const S=new Dt({color:Ki,side:$t});S.onBeforeCompile=D=>{D.vertexShader=D.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=normal*.005;`).replace("#include <project_vertex>",`#include <project_vertex>
 mvPosition.z-=.012;gl_Position=projectionMatrix*mvPosition;`)};const y=new Cf(o.geometry,S);y.bind(o.skeleton,o.bindMatrix),y.frustumCulled=!1,s.add(y)}let d=Mu(t),p=$.shaft,_=$.racketWeight;const m=[Ho(.41,.5,.5),Ho(.41,.5,.5),Ho(1.6,.76,.32)];s.add(d,...m);const g=v1(s),E=Ex(s);return i.add(s),{body:u,group:s,get bat(){return d},mesh:o,draw(S,y=!0,D){g(S,y&&D),E(S,y&&D),(p!==$.shaft||_!==$.racketWeight)&&(s.remove(d),d.geometry.dispose(),d.material.dispose(),p=$.shaft,_=$.racketWeight,d=Mu(t),s.add(d));for(const{bone:A,name:M,q:v}of h){const x=S.bones[M];A.position.copy(x.p),A.quaternion.multiplyQuaternions(x.q,v)}d.position.copy(S.bat.p),d.quaternion.copy(S.bat.q);for(let A=0;A<2;A++){const M=S.legs[A],v=m[A];v.position.copy(M.spot).setY(.006),v.rotation.y=M.dir*Math.PI/180,v.material.opacity=.52*Math.exp(-M.spot.y*7)}m[2].position.copy(S.root).setY(.005);const C=Math.min(1,S.airHeight/.56),R=y?$.shadowSquash*S.squash:0;m[2].scale.set(1-.42*C+R,1,1-.42*C+.38*R),m[2].material.opacity=.32-.16*C}}}const Ie=i=>document.getElementById(i),Su=new URLSearchParams(location.search),Ei=Su.has("touch")?Su.get("touch")!=="0":matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",Ei);function M1(i=!1){const e=new yv,t=new en(42,1,.04,65),n=new xv({canvas:Ie("scene"),antialias:!0,alpha:!0,powerPreference:"high-performance"});_1(e,i);function s(){const{clientWidth:r,clientHeight:o}=n.domElement;n.setPixelRatio(Math.min(window.devicePixelRatio,Ei?1.45:2)),n.setSize(r,o,!1),t.aspect=r/o,t.updateProjectionMatrix()}return window.addEventListener("resize",s),s(),{scene:e,camera:t,renderer:n,resize:s}}function S1(i){console.error(i),Ie("loading").hidden=!1,Ie("loading").textContent=i.message+" • Check local assets and WebGL 2."}const Es=(i,e)=>i.setAttribute("aria-pressed",String(e));function _r(i,e){i.dataset.playing=e,i.ariaLabel=i.title=e?"Pause":"Play"}const b1=i=>Math.abs(i.x)<=bt.wide&&Math.abs(i.z)<=bt.half,el=(i,e,t)=>i+(e-i)*t;function tl(i,e,t,n,s=!1){const r=$.gravity,o=r/$.terminal**2,a=1/Math.max(240,$.hz);let c=0,l=i.y,h=Math.cos(n)*t,u=Math.sin(n)*t,f=0,d=l,p=null,_=!1,m=!1;const g=[],E=()=>i.clone().addScaledVector(e,c).setY(l),S=()=>g.push({p:E(),v:e.clone().multiplyScalar(h).setY(u),t:f});s&&S();for(let C=0;C<8/a;C++){const R=o*Math.hypot(h,u),A=h-R*h*a*.5,M=u-(r+R*u)*a*.5,v=o*Math.hypot(A,M),x=c,T=l;if(c+=A*a,l+=M*a,f+=a,h-=v*A*a,u-=(r+v*M)*a,d=Math.max(d,l),s&&!p&&(i.z+e.z*c)*i.z<=0){const P=-i.z/e.z,U=i.x+e.x*P,L=Vf(U),O=el(T,l,(P-x)/(c-x));p={x:U,y:O,space:O-L,t:f-a+(P-x)/A},Math.abs(U)<=bt.post&&O<L+$.cork&&(O>=L-$.cork?(_=!0,h*=$.cordLoss,u=Math.abs(u)*$.cordLoss+.45):(m=!0,h*=-.06,u=Math.min(0,u)*.16,c=P-$.cork))}if(l<=0){const P=T/(T-l);f-=a*(1-P),c=el(x,c,P),l=0,s&&S();break}s&&S()}if(!s)return c;const y=E();function D(C){const R=Ye(Math.floor(C/a),0,g.length-2),A=g[R],M=g[R+1],v=Ye((C-A.t)/(M.t-A.t));return{p:A.p.clone().lerp(M.p,v),v:A.v.clone().lerp(M.v,v)}}return{samples:g,dt:a,peak:d,speed:t,angle:n,landing:y,cord:_,blocked:m,crossing:p,duration:f,in:!m&&b1(y),sample:D}}function an(i,e,t,n=$[t]){const s=e.clone().sub(i).setY(0),r=s.length();s.normalize();const o=["clear","lift","net","block"].includes(t),a=f=>tl(i,s,n,f);let c=-1.52,l=1.565,h=.4;for(let f=0;f<14;f++){let d=-.8,p=1.35;for(let _=0;_<14;_++){const m=(2*d+p)/3,g=(d+2*p)/3;a(m)<a(g)?d=m:p=g}if(h=(d+p)*.5,a(h)>=r)break;n*=1.08}o?c=h:l=h;for(let f=0;f<26;f++){const d=(c+l)*.5;a(d)<r!==o?c=d:l=d}const u=tl(i,s,n,(c+l)*.5,!0);return u.style=t,u}function Zf(i,e){let t=an(i,e,"smash");if(t.crossing.space>=$.attackClearance)return t;let n=$.smash*.48,s=$.smash;for(let r=0;r<12;r++){const o=(n+s)*.5,a=an(i,e,"smash",o);a.crossing.space<$.attackClearance?s=o:(t=a,n=o)}return t}function nl(i,e){const t=i.samples;for(let n=t.length-1;n>0;n--)if(t[n-1].p.y>=e){const s=el(t[n-1].t,t[n].t,(e-t[n-1].p.y)/(t[n].p.y-t[n-1].p.y));return{...i.sample(s),t:s}}return null}function E1(i,e,t){const n=Je(0,-1,0),s=i.sample(e).v.normalize(),r=new xt().setFromUnitVectors(n,s);return t&&e<$.turnover&&r.slerp(new xt().setFromUnitVectors(n,t.clone().normalize()),1-$e(e/$.turnover)),i.style==="net"&&e<$.tumble&&r.multiply(new xt().setFromAxisAngle(Je(1,0,0),2*Math.PI*$e(e/$.tumble))),r}function Jf(i,e,t,n=$[t]){const s=an(i,e,t,n),r=e.clone().sub(i).setY(0).normalize();for(let o=1;o<90;o++){const a=tl(i,r,s.speed,s.angle-.025*o,!0);if(a.blocked)return a.style=t,a}return null}const Ft=(i,e)=>Je(i.x*e,i.y,i.z*e),w1={serve:()=>["high-serve-fh","lift"],short:()=>["short-serve-fh","drop",8.6],clear:i=>["clear"+i,"clear"],drop:i=>["drop"+i,"drop"],smash:i=>["smash"+i,"smash"],jump:i=>[i==="-fh"?"jump-smash":"round-the-head","smash"],lift:i=>["lob"+i,"lift"],dig:i=>["block"+i,"lift"],block:i=>["block"+i,"block"],net:i=>["net"+i,"net"],drive:i=>["drive"+i,"drive"]},qi=-1,zn=1,T1=[{server:zn,end:"miss",shots:[["serve",-1.2,5.6],["clear",1.3,4.7],["clear",-1.3,5.8],["drop",1.4,1.5],["net",-.9,1.35],["lift",1.3,5.7],["smash",-1.3,5.1],["dig",1.2,5.5],["jump",1.3,5.1,!0],["block",-1.4,1.7],["lift",-1.2,5.8],["smash",1.4,4.9],["dig",-1.1,5.6],["jump",1.95,5,!0]]},{server:zn,end:"miss",shots:[["short",.7,2.5],["lift",-1.3,4.7],["smash",1.3,5.1],["block",-1.3,1.6],["net",1,1.35],["lift",-1.3,5.7],["jump",-1.2,5.1,!0],["dig",1.3,5.6],["drop",-1.4,1.5],["net",1,1.35],["lift",1.2,5.7],["clear",-1.2,5.8],["jump",-1.95,4.9,!0]]},{server:qi,end:"miss",shots:[["short",-.7,2.5],["lift",1.2,4.7],["drop",-1.3,1.5],["lift",-1.2,5.7],["smash",1.3,5],["dig",-1.2,5.5],["smash",-1.3,5],["block",1.3,1.6],["net",-1,1.35],["lift",-1.2,5.6],["jump",1.5,4.6,!0],["dig",-1,5.9],["drop",1.75,1.35,!0]]}],A1=[{server:zn,end:"early",call:"Too early!",why:"Swung before the shuttle arrived",shots:[["serve",.9,5.5],["clear",-1.2,4.7],["clear",1,5.5]]},{server:zn,end:"net",call:"Into the net!",why:"Hit it flat and too soft",shots:[["short",.6,2.4],["lift",-1,4.7],["drop",1.2,1.5],["net",-.8,1.35]]},{server:zn,end:"out",call:"Way out!",why:"Swung far too hard",shots:[["serve",-.9,5.5],["clear",1.1,4.7],["drop",-1.2,1.5],["lift",1.1,5.6],["clear",-1,5.7],["clear",.9,8.1]]},{server:zn,end:"leave",call:"It was in!",why:"Stood and watched it drop",shots:[["short",-.6,2.4],["lift",1.1,4.7],["drop",-1.2,1.5],["lift",-1.1,5.6],["clear",1.6,5.95]]}],R1=i=>(i+540)%360-180;function Vo(i,e,t){const n=(o,a)=>o.clone().lerp(a,t),s=(o,a)=>o.clone().slerp(a,t),r={};for(const o in e.bones)r[o]={p:n(i.bones[o].p,e.bones[o].p),q:s(i.bones[o].q,e.bones[o].q)};return{...e,bones:r,root:n(i.root,e.root),airHeight:i.airHeight+(e.airHeight-i.airHeight)*t,bat:{p:n(i.bat.p,e.bat.p),q:s(i.bat.q,e.bat.q),bed:n(i.bat.bed,e.bat.bed),face:n(i.bat.face,e.bat.face).normalize()},legs:e.legs.map((o,a)=>({...o,spot:n(i.legs[a].spot,o.spot),dir:i.legs[a].dir+R1(o.dir-i.legs[a].dir)*t}))}}function Qf(i,e){if(e<=0)return i;const t=s=>s.clone().setY(s.y+e),n={};for(const s in i.bones)n[s]={p:t(i.bones[s].p),q:i.bones[s].q};return{...i,bones:n,root:t(i.root),airHeight:i.airHeight+e,bat:{...i.bat,p:t(i.bat.p),bed:t(i.bat.bed)},legs:i.legs.map(s=>({...s,spot:t(s.spot)}))}}function C1(i,e){var A,M,v;const t=x=>i[x===qi?0:1],{server:n,end:s}=e,r=e.shots.length,o=e.shots.map(([x,T,P,U],L)=>{const O=n*(L%2?-1:1),z=L&&e.shots[L-1][1]*O>.15?"-bh":"-fh",[B,ce,le]=w1[x](z);return{i:L,sign:O,kind:x,name:B,style:ce,speed:le,x:T,z:P,perfect:U}}),a=o[r-1],c=s==="net"||s==="out"?-a.sign:a.sign;let l=null;if(s==="miss"||s==="early"){const x=-a.sign,T=a.x*x>.15?"-bh":"-fh";l={i:r,sign:x,ghost:!0,name:(s==="miss"?"full-stretch":"clear")+T,style:s==="miss"?"lift":"clear"}}const h=l?[...o,l]:o,u=h.map(x=>Ir(t(x.sign),x.name)),f=u.map(x=>x.target.clone().sub(x.to)),d={[n]:Je(-.45,0,-3.05),[-n]:Je(.25,0,-3.4)};let p=Ft(d[n].clone().add(f[0]),n),_=0;for(const x of o){const T=Je(x.x,0,x.z*x.sign),P=x.i===r-1,U=x.speed??$[x.style];let L;if(P&&s==="net"?L=Jf(p,T,x.style,U):L=x.style==="smash"?Zf(p,T):an(p,T,x.style,U),!(P&&s==="net"))for(let z=1;z<=12&&((A=L.crossing)==null?void 0:A.space)<$.clearance;z++)L=an(p,T,x.style,U*(1+(x.style==="drop"?-.025:.04)*z));if(!L||!(P&&s==="net")&&L.blocked)throw Error("No flight for shot "+x.i+" "+x.name);Object.assign(x,{start:p,flight:L,at:_}),x.i||(x.to=d[x.sign].clone());const O=o[x.i+1];if(O){const z=nl(L,f[x.i+1].y);if(!z||z.p.z*x.sign<0)throw Error("No contact for shot "+O.i+" "+O.name);O.to=Ft(z.p,O.sign).sub(f[O.i]).setY(0),x.dt=z.t,p=z.p,_+=x.dt}else x.dt=L.duration}const m=a.at+a.flight.duration;if(l){const x=nl(a.flight,f[r].y)||{t:a.flight.duration*.8,...a.flight.sample(a.flight.duration*.8)};l.at=a.at+x.t-(s==="early"?.24:0),l.start=a.flight.sample(x.t).p,l.to=Ft(l.start,l.sign).sub(f[r]).setY(0),l.flight=a.flight}const g=Je(0,0,-$.base);for(const x of h){h[x.i-2]||(x.before=void 0);const P=h[x.i+2],U=h[x.i+1];if(x.ghost)continue;if(!P){x.after=1,x.home=x.to.clone().lerp(g,.6);continue}if(P.ghost){const ae=P.at-x.at;x.after=Math.max(.34,Math.min(ae-.5,x.dt-.095,.8)),P.before=ae-x.after,P.splitAt=-Math.max(.2,P.at-U.at),x.home=x.to.clone().lerp(g,.75);const ge=x.home.clone().sub(P.to),Ae=ge.length();s==="miss"&&Ae>.01?P.to.addScaledVector(ge.normalize(),Math.min(Ae*.5,.55)):P.to.x+=.12;continue}const L=x.dt+U.dt,O=x.name==="jump-smash"||x.name==="round-the-head",z=U.style==="smash",B=P.to.z<-5;x.fast=x.style==="smash"||x.style==="drive",x.late=x.name.startsWith("full-stretch")||(((M=h[x.i-1])==null?void 0:M.dt)??2)<.74,x.after=Ye(x.dt-.095,O?.755:.66,L-(z?.62:B?$.rearApproach:$.approach)),P.before=L-x.after,P.received=O&&x.dt<.5,P.splitAt=-U.dt-(z?.045:0);const ce=x.fast?.58:.79,le=$.run*Math.max(.06,x.after-(O?.385:.28))*(O?.41:.55);if(x.home=x.to.clone().lerp(g,Math.min(ce,le/Math.max(.001,x.to.distanceTo(g)))),x.kind==="serve"||x.kind==="short"){x.home=x.to.clone(),P.before=L-x.after;continue}if(z){const ae=u[P.i].steps.sample(0).shoes[1].p;x.home.copy(P.to).add(ae).sub(u[P.i].to).addScaledVector(Je(-.47,0,.056),t(x.sign).leg)}else{const ae=Math.max(le,x.to.distanceTo(x.home)),ge=Math.min(1.9,$.run*(P.before-(B?.32:.2))*(B?.48:.6));x.home.distanceTo(P.to)>ge&&x.home.lerp(P.to,1-ge/Math.max(.001,x.home.distanceTo(P.to)));const Ae=x.home.distanceTo(x.to);Ae>ae&&x.home.lerp(x.to,1-ae/Ae)}}const E={[qi]:[],[zn]:[]};for(const x of h){const T=t(x.sign),P=E[x.sign],U=P.at(-1),L=h[x.i-1],O=U?U.home.clone():d[x.sign].clone(),B={watch:le=>Ft(le<0&&L?L.flight.sample(Ye(x.at+le-L.at+.041,0,L.flight.duration)).p:x.flight.sample(Math.min(x.ghost?x.at-a.at+le:le,x.flight.duration)).p,x.sign),to:x.to,from:O,home:x.home||x.to,startFeet:U==null?void 0:U.motion.steps.finish,splitAt:x.splitAt,received:x.received,fast:x.fast,late:x.ghost?!0:x.late,before:x.before,after:x.after,clock:x.at+10,period:1e3};if(x.ghost||Object.assign(B,{contact:Ft(x.start,x.sign),outgoing:Ft(x.flight.samples[0].v,x.sign)}),x.motion=Ir(T,x.name,B),x.run=O.distanceTo(x.motion.to)/T.leg,!x.ghost&&!x.motion.reachable)throw Error("Unreachable "+x.i+" "+x.name+" gap "+x.motion.error.toFixed(3));x.incoming=L==null?void 0:L.flight.sample(x.ghost?x.at-L.at:L.dt).v,x.lead=(L==null?void 0:L.dt)??1;const ce={h:x,motion:x.motion,at:x.at,begin:x.at-x.motion.before,home:x.home||x.to};P.push(ce)}a.grade=s==="net"?"Net":s==="out"?"Long":void 0,l&&(l.grade=s==="early"?"Too early":"Missed");for(const x of[qi,zn]){const T=E[x],P=T.at(-1),U=x===c?"point-won":"point-lost",L=P.home.clone(),O=Math.max(m+.78,P.at+1.05),z=Ir(t(x),U,{from:L,to:L,home:L,startFeet:P.motion.steps.finish,before:.7,after:1.3,clock:O+10,period:1e3}),B={i:r+1,sign:x,name:U,style:null,motion:z,start:P.h.start,flight:a.flight,lead:1};T.push({h:B,motion:z,at:O,begin:Math.max(O-.7,P.at+.42),home:L,reaction:!0})}const S=(x,T)=>x.motion.sample(Ye(T-x.at,-x.motion.before,x.motion.after));function y(x,T){var ce;const P=E[x];let U=0;for(;U+1<P.length&&P[U+1].begin<=T;)U++;const L=P[U];let O=S(L,T);const z=L.reaction?.34:.2,B=(T-Math.max(L.begin,((ce=P[U-1])==null?void 0:ce.begin)??-99))/z;if(U&&B<1&&(O=Vo(S(P[U-1],T),O,$e(B))),L.reaction&&x===c){const le=(T-L.at+.24)/.48;le>0&&le<1&&(O=Qf(O,.24*Math.sin(Math.PI*le)))}return{h:L.h,pose:O}}const D=[...o.map(x=>({t:x.at,kind:"hit",h:x})),{t:m,kind:"land"}];s==="early"&&D.push({t:l.at+.05,kind:"call"}),s==="net"&&D.push({t:a.at+(((v=a.flight.crossing)==null?void 0:v.t)??.2),kind:"call"}),D.sort((x,T)=>x.t-T.t);const C=Math.max(...[qi,zn].map(x=>E[x].at(-1).at))+1.35,R=(x,T,P)=>x>T&&x<P;return{hits:o,ghost:l,end:s,winner:c,landing:m,duration:C,events:D,call:e.call,why:e.why,begin:-o[0].motion.before+.05,peak:Math.max(...o.map(x=>x.flight.peak)),tempo(x){return s==="early"?R(x,l.at-.3,l.at+.34)?.38:1:s==="net"?R(x,a.at-.12,a.at+.5)?.42:1:s==="miss"&&R(x,a.at+.06,m)?a.style==="smash"?.36:.5:R(x,m,m+.22)?.45:1},state(x){const T=o.findLast(B=>B.at<=x+1e-9)||o[0],P=x-T.at,U=[y(qi,x),y(zn,x)],L=x>=m-1e-9;let{p:O,v:z}=T.flight.sample(Ye(P,0,T.flight.duration));return P<0&&(O=Ft(U[n===qi?0:1].pose.bones.handL.p,n).lerp(T.start,$e((P+.2)/.2))),{t:x,shot:T,age:P,next:o[T.i+1],players:U,p:O,v:z,over:L,sinceEnd:x-m}}}}const Ct=[-1,1,-1,1],Ko={early:.28,late:.07},bu={clear:5.7,drop:1.5,smash:4.7,net:1.25,lift:5.5,block:1.65,drive:4.2};function P1(i,e){const t=i.map(()=>new Map);return{bodies:i,doubles:e,wide:e?3.05:bt.wide,players:e?[0,1,2,3]:[0,1],anchor(n,s){let r=t[n].get(s);if(!r){const o=Ir(i[n],s);r=o.target.clone().sub(o.to),t[n].set(s,r)}return r}}}const L1=i=>i==="lift"||i==="clear"?"high":i==="smash"?"attack":"low";function I1(i,e,t){return e==="smash"?"defend":e==="drive"?"drive":e==="clear"||e==="lift"?Math.abs(i.landing.z)>2.9?"over":"drive":t||Math.abs(i.landing.z)<3.2?"front":"drive"}function Eu(i,e,t,n){return i==="over"?n?t==="-fh"?"jump-smash":"round-the-head":(e==="drop"?"drop":e==="smash"?"smash":"clear")+t:e==="smash"&&i!=="drive"?"drive"+t:i==="front"?(e==="lob"?"lob":"net")+t:i==="defend"?"block"+t:"drive"+t}function ec(i,e){return e==="lob"?i==="over"?"clear":"lift":i==="over"?e==="drop"?"drop":e==="smash"?"smash":"clear":e==="smash"?"drive":i==="front"?"net":i==="defend"||e==="drop"?"block":"drive"}function D1(i,e){const{server:t,score:n,human:s,level:r=1}=e,o=e.random||Math.random,a=Object.fromEntries(i.players.map(N=>[N,{k:N,sign:Ct[N],segs:[]}])),c=[],l=[],h=[],u=[];let f=0,d=null,p=!1,_=0,m,g,E=1/0,S=null;const y={live:!0,hits:l,events:h,duration:1/0,begin:0,end:"live"},D=N=>c.findLast(q=>q.t0<=N)||c[0],C={},R=N=>{const q=D(N);return q?q.flight.sample(Ye(N-q.t0,0,q.flight.duration)).p:Ft(C[t],Ct[t])},A=(N,q)=>V=>Ft(R(Math.min(q+V,f+.05)),Ct[N]),M=1.35,v=.25;function x(N,q){const V=N.motion,w=V.before+V.after-v,b=((q*M+N.phase*.4)%w+w)%w-V.before;let H=V.sample(b);const W=(b+V.before)/v;return W<1&&(H=Vo(V.sample(b+w),H,$e(W))),N.still??(N.still=V.sample(-V.before+.3)),Vo(N.still,H,.55)}const T=(N,q)=>N.bounce?x(N,q):N.motion.sample(P(N,q)),P=(N,q)=>{const V=N.motion;if(N.idle)return-V.before+.06*(1+Math.sin(q*3.1+N.phase));let w=q-N.at;return N.hold&&!N.swung&&w>-.14&&(w=-.14+Math.max(0,w-.22)),Ye(w,-V.before,V.after)};function U(N,q){const V=a[N].segs;let w=V.length-1;for(;w>0&&V[w].begin>q;)w--;const b=V[w];let H=T(b,q);const W=(q-b.begin)/(b.span??.22);if(w&&W<1&&W>=0&&(H=Vo(T(V[w-1],q),H,$e(W))),b.cheer){const j=(q-b.at+.24)/.48;j>0&&j<1&&(H=Qf(H,.24*Math.sin(Math.PI*j)))}return{h:b.h,pose:H}}function L(N,q){const V=a[N].segs;for(;V.length&&V.at(-1).begin>=q.begin-1e-9;)V.pop();V.push(q),V.length>3&&V.shift()}const O=N=>{const q=U(N,f).pose;return{from:q.root.clone().setY(0),feet:q.legs.map(V=>({p:V.spot.clone().setY(0),yaw:V.dir}))}},z=(N,q,V)=>Ir(i.bodies[N],q,{clock:f+10,period:1e3,...V});function B(N,q,V=-9){const w=z(N,"split-step",{from:q,to:q,home:q});w.bounce=!0,L(N,{motion:w,at:1/0,begin:V,idle:!0,bounce:!0,phase:N*1.7,span:.4,h:{style:null,motion:w,name:"ready"}})}function ce(N,q){if(!a[N])return;const{from:V,feet:w}=O(N),b=q.clone().sub(V),H=b.length();if(H<.35)return;const W=b.z>Math.abs(b.x)?"forward-steps":b.z<-Math.abs(b.x)?"running-back":"side-steps",j=Ye(H/($.run*.45),.55,1.1);H>$.run*.7*j&&(q=V.clone().addScaledVector(b,$.run*.7*j/H));const ie=z(N,W,{from:V,to:q,home:q,startFeet:w,before:j,after:.7,splitAt:-j,watch:A(N,f+j)});L(N,{motion:ie,at:f+j,begin:f,h:{style:null,motion:ie,name:W}})}const le=Ct[t],ae=n[le<0?0:1]%2?1:-1,ge=i.players.filter(N=>Ct[N]!==le),Ae=e.receiver??ge[0];for(const N of i.players){const q=Ct[N]===le,V=N===(q?t:Ae);if(C[N]=Je(V?ae*.85:-ae*1.25,0,V?q?-2.5:-3.3:q?-4.4:-3.7),N===t){const w=C[N],b=z(N,"short-serve-fh",{from:w,to:w,home:w});L(N,{motion:b,at:1/0,begin:-9,idle:!0,phase:0,h:{style:null,motion:b,name:"serve"}})}else B(N,C[N])}let ee=s(t)?1/0:.8;const J=N=>{var q;return((q=e.armed)==null?void 0:q.call(e,N))??null};function te(N,q){if(d||p||c.length)return!1;const V=(q?"high":"short")+"-serve"+(N==="back"?"-bh":"-fh"),w=C[t],b=z(t,V,{from:w,to:w,home:w}),H=f+.72;return L(t,{motion:b,at:H,begin:f,h:{style:q?"lift":"net",motion:b,name:V,start:Ft(b.target,le),lead:1,perfect:!1,flight:{landing:Je()}}}),d={serve:!0,k:t,t:H,p:Ft(b.target,le),high:q,motion:b,name:V},h.push({t:H,kind:"contact"}),!0}function Y(N,q,V){const w=i.players.filter(W=>Ct[W]===N);if(w.length<2)return w[0];const b=Ft(q.sample(V).p,N),H=W=>{const{from:j}=O(W);return Math.hypot(j.x-b.x,(j.z-b.z)*.9)};return w.sort((W,j)=>H(W)-H(j))[0]}function K(N,q,V){for(const w of N.samples)if(!(w.p.z*q>=0)&&(Ft(w.p,q).z<=V||w.p.y<=.65&&w.v.y<0))return w.p.y>.3&&w.p.y<2.1&&w.t>.12?{t:w.t,p:w.p.clone()}:null;return null}function ne(N,q,V){const{k:w,flight:b,t0:H,zone:W}=N,j=Ct[w],{from:ie,feet:xe}=O(w),_e=Ft(b.sample(b.duration*.75).p,j).x-ie.x>(W==="over"?.45:.1),We=W==="over"&&V?V==="back"?"-bh":"-fh":_e?"-bh":"-fh",he=De=>{const Be=Eu(W,q,We,De),Se=i.anchor(w,Be);let ze=W==="defend"||W==="drive"?K(b,j,ie.z+Se.z):null;if(ze=ze||nl(b,Se.y),!ze||ze.p.z*j>0||ze.t<.12){const Me=b.duration*(W==="front"?.72:.66);ze={t:Me,p:b.sample(Me).p}}const ke=H+ze.t-f,et=Ft(ze.p,j).sub(Se).setY(0),G=$.run*(W==="defend"?.66:.85)*Math.max(0,ke)+.6;return{name:Be,c:ze,ttc:ke,to:et,far:ie.distanceTo(et)/G,jump:De}};let ye=he(!1);if(W==="over"&&q==="smash"){const De=he(!0);De.ttc>.78&&De.far<=1&&(ye=De)}return{...ye,sfx:We,from:ie,feet:xe,back:_e}}function me(N,q,V){var he;const w=N.zone==="over"&&((he=e.disguise)==null?void 0:he.call(e,N.k)),b=ne(N,w?"smash":q,V),H=Ct[N.k];if(N.motion&&(N.t0+b.c.t<f+.18||b.far>1.05&&!N.impossible))return;const W=Je(i.doubles?b.to.x*.35:0,0,-(i.doubles?3.5:$.base)),j=Math.max(b.ttc+.02,.42),ie={from:b.from,home:W,startFeet:b.feet,before:j,after:.85,splitAt:-Math.max(.2,b.ttc),received:b.jump&&b.ttc<.9,fast:N.zone==="defend"||N.zone==="drive",late:b.far>.75,watch:A(N.k,N.t0+b.c.t)},xe=b.far>1.05;let ue;if(xe){const ye=b.to.clone().sub(b.from);ue=z(N.k,"full-stretch"+(b.back?"-bh":"-fh"),{...ie,to:b.from.clone().addScaledVector(ye,.9/b.far)})}else ue=z(N.k,b.name,{...ie,contact:Ft(b.c.p,H)});Object.assign(N,{name:b.name,motion:ue,t:N.t0+b.c.t,p:b.c.p,sfx:b.sfx,jump:b.jump,impossible:xe,shotPlanned:q,pressPlanned:V});const _e={style:ec(N.zone,q),name:b.name,motion:ue,start:b.c.p,flight:N.flight,lead:N.flight.duration,perfect:!1,i:l.length};L(N.k,{motion:ue,at:N.t,begin:f,h:_e,hold:s(N.k)&&!b.jump,swung:!!V});const We=h.find(ye=>ye.kind==="contact");We?We.t=N.t:h.push({t:N.t,kind:"contact"})}function Te(N,q){const V=o(),w=N.zone;N.shot=w==="over"?V<.5?"smash":V<.74?"drop":null:w==="front"?V<.45?"lob":null:w==="defend"?V<.4?"lob":null:V<.2?"lob":V<.32?"drop":null,N.fake=N.shot==="smash"&&o()<.1;const{from:b}=O(N.k),H=b.distanceTo(Ft(q.flight.landing,Ct[N.k]));let W=.025+(q.style==="smash"?.16+(q.perfect?.14:0)+(q.jump?.08:0):0)+(q.fake?.45:0)+(q.style==="drop"&&H>2.6?.12:0)+(H>3.6?.1:0)+(q.weak?-.02:0)+Math.max(0,l.length-7)*.024;N.miss=o()<Ye(W*r,0,.85)}function Ee(N,q,V){if(!i.doubles)return;const w=Ct[N],b=i.players.find(j=>j!==N&&Ct[j]===w),H=i.players.find(j=>j!==V&&Ct[j]!==w),{from:W}=O(N);if(L1(q)==="high"){const j=W.x>0?1:-1;u.push(()=>ce(b,Je(-1.45*j,0,-4))),u.push(()=>ce(H,Je(W.x>0?-.3:.3,0,-1.9)))}else{u.push(()=>ce(b,Je(0,0,W.z<-3.4?-1.9:-4.4)));const{from:j}=O(V??H);u.push(()=>ce(H,Je(j.x>0?-1.45:1.45,0,-3.9)))}}function ve(N,q,V,w){c.push({t0:f,flight:N,style:q,by:V,sign:Ct[V],...w});const b=-Ct[V];if(d=null,E=f+N.duration,h.push({t:E,kind:"end"}),N.blocked)return;const H=I1(N,q,w.serve),W=Y(b,N,N.duration*.72),j=Math.abs(N.landing.x)>i.wide||Math.abs(N.landing.z)>bt.half,ie={k:W,flight:N,t0:f,zone:H,out:j,shot:null,press:null,released:null,style:q},xe={flight:N,style:q,...w};s(W)||(Te(ie,xe),j&&o()>.07&&(ie.leave=!0)),d=ie,e.drill&&!s(W)&&(ie.leave=!0),s(W)&&(ie.shot=J(W)),ie.leave?B(W,O(W).from,f):me(ie,ie.shot,null),Ee(V,q,W)}const F=(N,q)=>{const V=i.wide-(q==="perfect"?.32:q==="good"?.5:.7),w=q==="perfect"?.08:q==="good"?.18:.42;return(N===null?(o()-.5)*i.wide*.9:N*V)+(o()-.5)*2*w};function Re(N,q,V,w,b,H){var xe;const W=Je(w,0,b*q);if(V==="smash"){let ue=Zf(N,W);if(H==="plain"){const _e=an(N,W,"smash",ue.speed*.78);((xe=_e.crossing)==null?void 0:xe.space)>$.attackClearance*.5&&(ue=_e)}return ue.style="smash",ue}let j=an(N,W,V);for(let ue=1;ue<=12&&j.crossing&&j.crossing.space<$.clearance;ue++)j=an(N,W,V,$[V]*(1+(V==="drop"?-.025:.04)*ue));const ie=ue=>{var _e;return((_e=ue.crossing)==null?void 0:_e.space)>=$.clearance};if(V==="drive"&&!ie(j)){for(let ue=$.drive*.9;ue>9&&!ie(j);ue*=.88)j=an(N,W,V,ue);ie(j)||(j=an(N,W,"block"),j.style=V)}return j}function Pe(){var De,Be,Se;const N=d,q=[];if(N.serve){const ze=le,ke=N.p,et=-ke.x*(.7+o()*.6),G=Je(Ye(et,-i.wide+.4,i.wide-.4),0,(N.high?i.doubles?5:5.5:2.4)*ze);let Me;if(N.high)Me=an(ke,G,"lift");else{let pe=8.6;Me=an(ke,G,"drop",pe);for(let be=0;be<8&&((De=Me.crossing)==null?void 0:De.space)<$.clearance;be++)Me=an(ke,G,"drop",pe*=.96);(Me.blocked||Me.crossing.space<0)&&(Me=an(ke,G,"net"))}const oe={i:0,sign:ze,name:N.name,style:N.high?"lift":"net",perfect:!1,start:ke,flight:Me,motion:N.motion,dt:Me.duration};return l.push(oe),ve(Me,oe.style,N.k,{serve:!0}),[{kind:"hit",h:oe}]}const V=s(N.k),w=Ct[N.k],b=V?N.press:N.miss?null:N.sfx==="-bh"?"back":"fore";if(!b||N.impossible)return S={k:N.k,by:N.impossible?"reach":V?"none":"miss",out:N.out},d=null,V&&!N.out&&q.push({kind:"note",text:N.impossible?"Out of reach":"No swing"}),q;const H=a[N.k].segs.at(-1);H.swung=!0;let W="plain";if(V){const ze=N.released===null?null:N.released-f,ke=((Be=e.timing)==null?void 0:Be.call(e,N.k))||{perfect:.096,good:.2,held:"good"};W=ze===null?ke.held:ze>-ke.perfect?"perfect":ze>-ke.good?"good":"plain"}else W=o()<.2?"perfect":o()<.6?"good":"plain";const j=N.zone!=="over"&&b!==(N.sfx==="-bh"?"back":"fore");if(V&&((Se=e.auto)!=null&&Se.call(e,N.k))){const ze=i.players.some(ke=>Ct[ke]!==w&&Math.abs(O(ke).from.z)<2.4);N.shot=N.zone==="over"?W==="plain"?null:"smash":N.zone==="front"&&ze?"lob":null}let ie=ec(N.zone,N.shot),xe=!1;N.fake&&ie==="smash"&&(ie="drop",xe=!0),ie==="smash"&&N.sfx==="-bh"&&!N.jump&&(W="plain");let ue=bu[ie]+(o()-.5)*(W==="plain"?.7:.3),_e=F(V?N.aim??0:o()<.5?-1:o()<.5?1:null,j?"plain":W);if(!V){const ze=i.players.filter(et=>Ct[et]!==w),ke=Ft(O(ze[0]).from,-w).x;o()<.6&&(_e=(ke>0?-1:1)*(i.wide-.55)*(.55+o()*.45))}j&&(ie="lift",ue=3.4,W="plain");const We=N.p;let he=null;!V&&o()<.035*r&&(o()<.5?he=Jf(We,Je(_e,0,ue*w),ie==="smash"?"drop":ie):ue=7.4),he=he||Re(We,w,ie,_e,ue,W);const ye={i:l.length,sign:w,name:N.name,style:ie,perfect:W==="perfect",start:We,flight:he,motion:N.motion,dt:he.duration,grade:W,wrong:j,fake:xe,jump:N.jump,mine:V};return H.h={...H.h,style:ie,perfect:ye.perfect,flight:he,grade:j?"Wrong side":xe?"Fake!":W==="perfect"?"Perfect":W==="good"?"Good":"OK"},l.push(ye),ve(he,ie,N.k,{perfect:ye.perfect,fake:xe,jump:N.jump,weak:j}),q.push({kind:"hit",h:ye}),q}function Fe(){if(e.drill)return d=null,[];const N=c.at(-1),q=N.flight,V=N.sign,w=!q.blocked&&Math.abs(q.landing.x)<=i.wide&&Math.abs(q.landing.z)<=bt.half&&q.landing.z*V>0;_=w?V:-V,p=!0,d=null;const b=_<0,H=N.style==="smash"?Math.round(q.speed*3.6)+" km/h ":"";m=b?"POINT!":"THEIR POINT",g=q.blocked?"Into the net":w?N.fake?"Fooled by the fake":H?H+"winner":(S==null?void 0:S.by)==="none"?"No swing":"Unreturned":S!=null&&S.out?"Left it: out":"Out",y.duration=f+2;for(const W of i.players)u.push(()=>{const{from:j,feet:ie}=O(W),xe=Ct[W]===_,ue=xe?"point-won":"point-lost",_e=z(W,ue,{from:j,to:j,home:j,startFeet:ie,before:.7,after:1.3});L(W,{motion:_e,at:f+.72,begin:f,span:.34,cheer:xe,h:{style:null,motion:_e,name:ue}})});return[{kind:"land"}]}return Object.defineProperties(y,Object.getOwnPropertyDescriptors({server:t,get winner(){return _},get call(){return m},get why(){return g},get landing(){return E},get pending(){return d},get over(){return p},get waiting(){return!c.length&&!d&&s(t)},peak:7.4,step(N){var V;f=N,ee<=N&&(ee=1/0,te(o()<.25?"back":"fore",e.high??o()<.3)),(V=u.shift())==null||V();const q=d;if(q&&!q.serve&&!q.braced&&q.shot==="smash"&&q.zone==="over"&&q.t-N<.45){q.braced=!0;for(const w of i.players)if(Ct[w]!==Ct[q.k]){const{from:b}=O(w);u.push(()=>ce(w,Je(b.x,0,Math.max(-5.3,b.z-.75))))}}},resolve(N){return h.splice(h.indexOf(N),1),f=N.t,N.kind==="contact"&&d?Pe():N.kind==="end"?Math.abs(N.t-E)>1e-6?[]:Fe():[]},preview(N,q,V){const w=d&&d.k===N&&!d.serve?d:null,b=w!=null&&w.fake?"drop":q,H=w?ec(w.zone,b):b==="smash"?"smash":b==="drop"?"drop":"clear";return{style:H,x:V*(i.wide-.32),z:bu[H]*Ct[N]}},press(N,q,V){if(p)return;if(!c.length&&N===t){te(q,J(N)==="lob");return}const w=d;if(!w||w.serve||w.k!==N)return;w.press=q,w.released=null,w.aim=V;const b=a[N].segs.at(-1);b.swung=!0,w.zone==="over"&&(q==="back"?"-bh":"-fh")!==w.sfx&&w.t-f>.3&&me(w,w.shot,q)},release(N,q,V){const w=d;!w||w.serve||w.k!==N||w.press!==q||w.released!==null||(w.released=f,w.aim=V)},aim(N,q){d&&d.k===N&&(d.aim=q)},arm(N,q){var b;const V=d;if(!V||V.serve||V.k!==N)return null;const w=V.t-f;return V.shot==="smash"&&q==="drop"&&V.zone==="over"&&w<Ko.early?w<=Ko.late?"late":(V.fake=!0,V.released!==null&&(V.released=f),"fake"):(V.shot=q,V.fake=!1,V.zone==="over"&&((b=e.disguise)!=null&&b.call(e,N))||w>.24&&(V.zone==="over"||Eu(V.zone,q,V.sfx)!==V.name)&&me(V,q,V.press),null)},state(N){const q=D(N);let V,w,b,H;if(q){const W=c.indexOf(q);V={...l[W],flight:q.flight,dt:d&&!d.serve&&!d.leave?d.t-q.t0:q.flight.duration,incoming:W?c[W-1].flight.sample(q.t0-c[W-1].t0).v:void 0},w=N-q.t0,{p:b,v:H}=q.flight.sample(Ye(w,0,q.flight.duration))}else{const W=a[t].segs.at(-1),j=Ft(W.motion.target,le),ie=Ft(U(t,N).pose.bones.handL.p,le),xe=d?$e((N-d.t+.2)/.2):0;b=ie.lerp(j,xe),H=Je(0,-1,0),w=-1,V={style:"serve",start:j,dt:1,perfect:!1,motion:W.motion,sign:le,name:"serve",flight:{duration:0,landing:j,sample:()=>({p:j.clone(),v:Je(0,-1,0)})}}}return{t:N,shot:V,age:w,next:void 0,players:i.players.map(W=>U(W,N)),p:b,v:H,over:p,sinceEnd:p?N-E:-1}},tempo(N){const q=d;if(q&&!q.serve&&s(q.k)&&q.t-N<.42&&q.t-N>-.05)return .82;const V=c.at(-1);return V&&V.style==="smash"&&!q&&!p&&E-N<.3?.5:1}}))}function U1(i){const e=new Map,t=new Map,n=i.clone();return ed(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function ed(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)ed(i.children[n],e.children[n],t)}const Kt=(i=0,e=0,t=0)=>new k(i,e,t),On=()=>new xt,N1=Kt(0,1,0),Fn=Kt(1,0,0),wu=Kt(1,1,1),Tu=(()=>{const i=Kt(),e=Kt(),t=Kt(),n=new Qe;return(s,r,o=On())=>(e.copy(s).normalize(),i.copy(r).addScaledVector(e,-r.dot(e)),i.lengthSq()<1e-6&&i.set(0,0,1).addScaledVector(e,-e.z),i.normalize(),o.setFromRotationMatrix(n.makeBasis(i,e,t.crossVectors(i,e))))})(),Si=(i,e,t,n)=>Tu(t,n).multiply(Tu(i,e).invert());function Au(i,e,t,n,s){const r=e.clone().sub(i),o=fl.clamp(r.length(),Math.abs(t-n)+.01,t+n-.002);r.normalize();const a=(t*t-n*n+o*o)/(2*o),c=s.clone().addScaledVector(r,-s.dot(r)).normalize();return i.clone().addScaledVector(r,a).addScaledVector(c,Math.sqrt(Math.max(t*t-a*a,0)))}function F1(i){i.updateMatrixWorld(!0);const e={},t={};i.traverse(S=>{if(!S.isBone)return;const y=S.name.replace(/[._]/g,""),D=Kt(),C=On(),R=Kt();S.matrixWorld.decompose(D,C,R),e[y]=S,S.userData.home=S.position.clone(),S.userData.q0=S.quaternion.clone(),t[y]={p:D,q:C}});const n=e.hips.parent.matrixWorld.clone(),s=(S,y)=>t[y].p.clone().sub(t[S].p).normalize(),r=(S,y)=>t[S].p.distanceTo(t[y].p),o={},a=S=>o[e[S].parent.name.replace(/[._]/g,"")]||n,c=new Qe,l=new Qe,h=Kt(),u=S=>e[S].userData.home.clone().applyMatrix4(a(S)),f=(S,y,D)=>{const C=e[S],R=D||u(S);return(o[S]??(o[S]=new Qe)).compose(R,y.clone().multiply(t[S].q),wu),l.copy(c.copy(a(S)).invert()).multiply(o[S]),l.decompose(C.position,C.quaternion,h),R},d={};for(const S of["R","L"]){const y=s("hand"+S,"fingers"+S),D=t["thumb"+S].p.clone().addScaledVector(Kt(0,1,0).applyQuaternion(t["thumb"+S].q),.07).sub(t["hand"+S].p);D.addScaledVector(y,-D.dot(y)).normalize();const C=S==="R"?D.clone().cross(y):y.clone().cross(D);d[S]={along:y,palm:C.normalize(),roll:0}}const p=Kt(0,1,0),_=Kt(0,0,1),m={hips:t.hips.p.y,shoulder:t.upperarmL.p.clone(),head:t.head.p.y,ankle:t.footL.p.clone(),arm:r("upperarmL","forearmL")+r("forearmL","handL"),thigh:t.thighL.p.clone(),leg:r("thighL","shinL")+r("shinL","footL")};function g(S){const y=R=>Kt(Math.cos(R),0,-Math.sin(R)),D=R=>Kt(0,Math.cos(R),Math.sin(R));f("hips",Si(p,Fn,D(S.lean*.25),Fn),S.hips),f("spine",Si(p,Fn,D(S.lean*.8),y(S.twist*.4))),f("chest",Si(p,Fn,D(S.lean),y(S.twist)));const C=On().setFromEuler(new Tn(S.nod*.4+S.lean*.4,S.twist+S.look*.35,0,"YXZ"));f("neck",C),f("head",On().setFromEuler(new Tn(S.nod,S.twist+S.look,0,"YXZ")));for(const R of["R","L"]){const A=R==="L"?1:-1,M=S.hands[R],v=d[R],x=u("clavicle"+R),T=o.chest.clone().multiply(c.compose(Kt(),t.chest.q,wu).invert()),P=On().setFromRotationMatrix(T),U=fl.clamp((M.at.y-m.shoulder.y+(t.hips.p.y-S.hips.y))/.4,0,1);f("clavicle"+R,On().setFromAxisAngle(_,A*U*.3).multiply(P),x);const L=u("upperarm"+R),O=r("upperarm"+R,"forearm"+R),z=r("forearm"+R,"hand"+R),B=Au(L,M.at,O,z,M.pole),ce=B.clone().sub(L),le=B.clone().add(M.at.clone().sub(B).setLength(z)),ae=le.clone().sub(B),ge=le.clone().sub(L).normalize(),Ae=M.pole.clone().addScaledVector(ge,-M.pole.dot(ge)).normalize().cross(ge);f("upperarm"+R,Si(s("upperarm"+R,"forearm"+R),Fn,ce,Ae),L);const ee=Si(s("forearm"+R,"hand"+R),Fn,ae,Ae),J=ae.clone().normalize(),te=Ee=>Ee.addScaledVector(J,-Ee.dot(J)),Y=te(v.palm.clone().applyQuaternion(ee)).normalize(),K=te(M.palm.clone());if(K.length()>.25){K.normalize();const Ee=Math.atan2(J.dot(Y.clone().cross(K)),Y.dot(K));let ve=v.roll+Math.atan2(Math.sin(Ee-v.roll),Math.cos(Ee-v.roll));Math.abs(ve)>2.8&&(ve-=Math.sign(ve)*Math.PI*2),v.roll+=(ve-v.roll)*.35}const ne=Ee=>On().setFromAxisAngle(J,v.roll*Ee).multiply(ee);f("forearm"+R,ne(.2),B),f("twist"+R,ne(.7));const me=Si(v.along,v.palm,M.point,M.palm);f("hand"+R,me);const Te=v.along.clone().cross(v.palm).normalize();f("fingers"+R,me.clone().multiply(On().setFromAxisAngle(Te,M.curl))),f("thumb"+R,me.clone().multiply(On().setFromAxisAngle(Te,M.curl*.4)))}for(const R of["R","L"]){const A=S.feet[R],M=u("thigh"+R),v=Au(M,A.at,r("thigh"+R,"shin"+R),r("shin"+R,"foot"+R),A.pole);f("thigh"+R,Si(s("thigh"+R,"shin"+R),Fn,v.clone().sub(M),Fn),M),f("shin"+R,Si(s("shin"+R,"foot"+R),Fn,A.at.clone().sub(v),Fn),v),f("foot"+R,On(),v.clone().add(A.at.clone().sub(v).setLength(r("shin"+R,"foot"+R))))}}return{sizes:m,pose:g,handAt:(S,y=Kt())=>y.setFromMatrixPosition(o["hand"+S]),up:N1}}const $o=(i,e,t)=>Math.max(e,Math.min(t,i)),O1=i=>(i=$o(i,0,1),i*i*(3-2*i)),Ru=(i,e,t)=>i+$o(Math.atan2(Math.sin(e-i),Math.cos(e-i)),-t,t);function Cu(i){const e=[];let t=0;for(let n=1;n<i.length;n++){const[s,r]=i[n-1],[o,a]=i[n],c=Math.hypot(o-s,a-r);e.push({ax:s,az:r,dx:(o-s)/c,dz:(a-r)/c,from:t,d:c}),t+=c}return{long:t,at(n){const s=e.find(o=>n<=o.from+o.d)||e[e.length-1],r=n-s.from;return{x:s.ax+s.dx*r,z:s.az+s.dz*r,yaw:Math.atan2(s.dx,s.dz)}}}}const Pu=.3,Lu=.095,Co=(i,e,t,n)=>({x:i+Math.cos(t)*Lu*n,z:e-Math.sin(t)*Lu*n});function k1(i,e,t){const n={x:i,z:e,yaw:t,feet:[1,-1].map(h=>({side:h,...Co(i,e,t,h),y:0}))};let s=null,r=1,o=null,a=0,c=0,l=null;return n.go=(h,u)=>{o=h,a=0,l=u},n.put=(h,u,f,d)=>{Object.assign(n,{x:h,z:u,yaw:f}),o=null,s=null,c=0,l=f,n.feet.forEach((p,_)=>Object.assign(p,(d==null?void 0:d[_])??Co(h,u,f,p.side),{y:0}))},n.walking=()=>!!o,n.settled=()=>!o&&!s,n.update=(h,u=1.05)=>{let f=null;if(o){const p=o.long-a,_=o.at(a),m=Math.abs(Math.atan2(Math.sin(_.yaw-n.yaw),Math.cos(_.yaw-n.yaw))),g=u*$o(1.25-m,.15,1)*$o(p/.35+.25,0,1);c+=(g-c)*(1-Math.exp(-5*h)),a=Math.min(o.long,a+c*h);const E=o.at(a);n.x=E.x,n.z=E.z,n.yaw=Ru(n.yaw,E.yaw,4.2*h),f=o.at(Math.min(o.long,a+c*Pu*1.5)),a>=o.long-1e-4&&(o=null,c=0,f=null)}else l!==null&&(n.yaw=Ru(n.yaw,l,3.2*h));const d=p=>f?Co(f.x,f.z,f.yaw,p.side):Co(n.x,n.z,n.yaw,p.side);if(!s){const p=n.feet.map(m=>{const g=d(m);return Math.hypot(g.x-m.x,g.z-m.z)});let _=o?1-r:p[0]>p[1]?0:1;o&&p[_]<.05&&(_=p[0]>p[1]?0:1),p[_]>(o?.07:.11)&&(s={i:_,k:0,from:{x:n.feet[_].x,z:n.feet[_].z}})}if(s){const p=n.feet[s.i],_=d(p);s.k=Math.min(1,s.k+h/Pu);const m=O1(s.k);p.x=s.from.x+(_.x-s.from.x)*m,p.z=s.from.z+(_.z-s.from.z)*m,p.y=Math.sin(Math.PI*s.k)*.075,s.k>=1&&(p.y=0,r=s.i,s=null)}return n.speed=c,n},n}const B1=Math.PI,Ge=(i=0,e=0,t=0)=>new k(i,e,t),br=(i,e,t)=>Math.max(e,Math.min(t,i)),tc=i=>(i=br(i,0,1),i*i*(3-2*i)),bi=(i,e)=>i+Math.random()*(e-i),ws=[["L",1],["R",-1]],z1=(i,e)=>e?4:i>=10?3:i>=7?2:i>=4?1:0,H1=2.8,Iu=new je(16748410),Du=new je(16777215),nc={y:.792,z:.36,x:.11},V1=.9,Uu=.9,Jt=(i,e,t,n,s=.25)=>({at:i,point:e.normalize(),palm:t.normalize(),pole:n.normalize(),curl:s});function G1(i){const e=new wn,t=new Bn(.042,.036,.095,16),n=new $s(.025,.008,8,16).translate(-.048,0,0);for(const s of[t,n])e.add(new mt(s,i.toon(16052454)),new mt(i.hull(s,.006),i.inkMat));return e}function W1(i,e,t,n,s){const r=new wn;r.position.set(t.x,0,t.z),r.rotation.y=t.yaw,i.add(r);const o=s.mark();if(o.position.y=t.head+.4,r.add(o),t.seated){const M=new wn;M.position.set(t.x,0,t.z),M.rotation.y=t.yaw,M.scale.y=V1,s.chair(M),i.add(M)}const a=t.seated?null:G1(s);a&&r.add(a);const c={...t,group:r,here:!1,angryFor:0,face:t.yaw};let l=null,h=null;e.loadAsync(t.url).then(M=>{const v=U1(M.scene);l=F1(v);let x=null;v.traverse(P=>{P.isSkinnedMesh&&(x=P)});const T=x.material.map;h=new wl({map:T,gradientMap:s.ramp,emissive:16777215,emissiveMap:T,emissiveIntensity:.18}),x.material=h,x.frustumCulled=!1,r.add(v),c.here=!0}).catch(M=>console.warn("Colleague did not load",t.model,M));function u(M,v){const x=l.sizes,T=t.seated?Ge(0,.575+v,-.05):Ge(0,x.hips-.006,0),P=L=>Ge(L*Math.abs(x.shoulder.x),T.y+(x.shoulder.y-x.hips),T.z+Math.sin(M)*.34);return{s:x,hips:T,shoulder:P,from:(L,O,z,B)=>P(L).add(Ge(L*O,z,B))}}function f(M,v,x){const{from:T}=x,P={};for(const[U,L]of ws){const O=Ge(L*.8,-1,-.5),z=Ge(L,-.25,-.35);if(M==="type")P[U]=Jt(Ge(L*nc.x,nc.y,nc.z),Ge(-L*.15,-.2,1),Ge(0,-1,0),O,.35);else if(M==="lap")P[U]=Jt(Ge(L*.12,x.hips.y+.105,.14),Ge(-L*.2,-.2,1),Ge(0,-1,0),O,.35);else if(M==="stretch")P[U]=Jt(T(L,.1,.4,-.06),Ge(L*.1,1,-.5),Ge(0,.3,1),z,.1);else if(M==="cheer"){const B=Math.sin(v*10+n*1.7+(L>0?0:1.2));P[U]=Jt(T(L,.17+B*.05,.37+B*.03,.07),Ge(L*.15+B*.25,1,0),Ge(0,0,1),z,.05)}else if(M==="clap"){const B=Math.abs(Math.sin(v*12+n));P[U]=Jt(Ge(L*(.028+B*.08),x.shoulder(L).y-.08,.28),Ge(-L*.1,.65,.75),Ge(-L,0,0),Ge(L,-.8,-.2),.05)}else if(M==="fist"||M==="shake"){const B=Math.sin(v*(M==="fist"?13:22));L>0?P[U]=f(t.seated?"lap":"mug",v,x).L:M==="fist"?P[U]=Jt(T(L,.1,.27+B*.08,.14),Ge(0,1,.1),Ge(1,0,0),Ge(-1,-.7,0),1.5):P[U]=Jt(T(L,.22,.2+B*.07,.25+B*.05),Ge(B*.35,1,.25),Ge(.5,0,-1),Ge(-1,-1,0),1.5)}else if(M==="mug"||M==="sip"){const B=M==="sip"?x.s.head-x.s.hips+x.hips.y+.02:x.shoulder(L).y-.19;P[U]=Jt(Ge(L*.075,B,M==="sip"?.19:.2),Ge(-L*.85,.15,.5),Ge(-L,0,-.25),Ge(L*.7,-1,-.2),.8)}else if(M==="down"){const B=Math.sin(v)*L;P[U]=Jt(T(L,.05,-.43+Math.abs(B)*.02,.02+B*.13),Ge(0,-1,.12+B*.2),Ge(-L,0,0),Ge(L*.3,-.2,-1),.45)}else if(M==="crossed")P[U]=Jt(Ge(-L*.075,x.shoulder(L).y-.19-(L>0?0:.035),.15+(L>0?.02:0)),Ge(-L,.1,.05),Ge(0,0,-1),Ge(L,-.55,.25),.4);else if(M==="hips")P[U]=Jt(Ge(L*.165,x.hips.y+.07,.02),Ge(-L*.5,-.85,.2),Ge(-L,0,0),Ge(L,0,-.45),.35);else if(M==="mouth")P[U]=Jt(Ge(L*.052,x.s.head-x.s.hips+x.hips.y-.05,.16),Ge(-L*.25,1,.05),Ge(-L*.3,0,-1),Ge(L*.55,-1,.1),.2);else if(M==="head")P[U]=Jt(Ge(L*.11,x.s.head-x.s.hips+x.hips.y+.11,.03),Ge(-L,.45,0),Ge(-L*.5,-1,0),Ge(L,.15,.1),.25);else if(M==="toast"){const B=Math.sin(v*10);P[U]=L<0?Jt(T(L,.12,.28+B*.07,.13),Ge(.3,.5,.8),Ge(1,0,0),z,.9):Jt(T(L,.18,.36-B*.05,.06),Ge(L*.15,1,0),Ge(0,0,1),z,.05)}}return P}const d={burst:bi(0,3),glance:bi(1,4),glancing:0,aside:bi(6,14),asideFor:0,cheer:0,seen:0},p=Math.atan2(-t.x,-t.z),_={lean:0,nod:0,look:0,hop:0,swivel:0,together:1,hands:null},m={state:"home",up:t.seated?0:1,waited:0,stride:0,react:0,mood:null},g=Cu([[t.x,t.z],...t.path]),E=Cu([...t.path].reverse().concat([[t.x,t.z]])),S=()=>[1,-1].map(M=>{const v=M*.13,x=.36;return{x:t.x+Math.cos(t.yaw)*v+Math.sin(t.yaw)*x,z:t.z-Math.sin(t.yaw)*v+Math.cos(t.yaw)*x}}),y=k1(t.x,t.z,t.yaw),D=M=>Math.atan2(M.ball.x*.4-y.x,M.ball.z*.4-y.z);function C(M,v){m.waited=v.gather?m.waited+M:0,m.state==="home"&&v.gather&&m.waited>n*.55&&!c.angryFor?(m.state=t.seated?"rising":"out",t.seated?y.put(t.x,t.z,t.yaw,S()):(y.put(t.x,t.z,r.rotation.y),y.go(g,Math.atan2(-t.post[0],-t.post[1])))):m.state==="rising"?(m.up=Math.min(1,m.up+M/Uu),m.up>=1&&(m.state="out",y.go(g,Math.atan2(-t.post[0],-t.post[1])))):m.state==="out"&&!y.walking()?m.state="there":m.state==="there"&&!v.gather&&!m.react?(m.state="back",y.go(E,t.yaw)):m.state==="back"&&!y.walking()&&Math.abs(Math.atan2(Math.sin(t.yaw-y.yaw),Math.cos(t.yaw-y.yaw)))<.05?m.state=t.seated?"sitting":"home":m.state==="sitting"&&(m.up=Math.max(0,m.up-M/Uu),m.up<=0&&(m.state="home",_.hands=null))}function R(M,v,x){y.update(M),m.stride+=y.speed*M;const T=m.state==="there",P=m.up,U=tc((P-.2)/.8);r.position.set(y.x,0,y.z),r.rotation.y=y.yaw,c.face=y.yaw;const L=l.sizes,O=y.walking(),z=Ge(0,.575+(L.hips-.012-.575)*U,-.05*(1-U)),B=Math.cos(y.yaw),ce=Math.sin(y.yaw),le={};let ae=z.y;for(const[ve,F]of ws){const Re=y.feet.find(w=>w.side===F),Pe=Re.x-y.x,Fe=Re.z-y.z;let N=B*Pe-ce*Fe,q=ce*Pe+B*Fe,V=Re.y;if(m.state==="rising"||m.state==="sitting"){const w=tc(P/.35);N=F*(.13+(.095-.13)*w),q=.36+(0-.36)*w,V=Math.sin(Math.PI*w)*.04}else{const w=(N-F*Math.abs(L.thigh.x))**2+(q-z.z)**2,b=Math.sqrt(Math.max((L.leg-.004)**2-w,.2));ae=Math.min(ae,L.ankle.y+V+b-(L.thigh.y-L.hips))}le[ve]={at:Ge(N,L.ankle.y+V,q),pole:Ge(F*.12,1-U,.6+U)}}z.y=ae;const ge=ve=>Ge(ve*Math.abs(L.shoulder.x),z.y+(L.shoulder.y-L.hips),z.z),Ae={s:L,hips:z,shoulder:ge,from:(ve,F,Re,Pe)=>ge(ve).add(Ge(ve*F,Re,Pe))};x.points!==d.seen&&(x.points>d.seen&&T&&(m.react=2.1+n*.12,m.mood=x.winner==="you"?n===1?"clap":"cheer":n===1?"cheer":"head"),d.seen=x.points),m.react=Math.max(0,m.react-M);const ee=x.live&&x.rally>=10;let J=a?"mug":"down";T&&(J=a?ee?"sip":"mug":ee&&n===0?"mouth":n===0?"crossed":"hips"),x.over&&T?J=a?"toast":"cheer":m.react>0&&(J=a&&m.mood==="cheer"?"toast":m.mood),c.angryFor>0&&(J="shake");const te=J==="cheer"||J==="toast",Y=f(J==="sip"&&!ee?"mug":J,J==="down"?m.stride*5.4:v,Ae);_.hands??(_.hands=Y);const K=1-Math.exp(-(O?14:9)*M),ne={};for(const[ve,F]of ws){const Re=_.hands[ve],Pe=Y[ve];Re.at.lerp(Pe.at,K);for(const Fe of["point","palm","pole"])Re[Fe].lerp(Pe[Fe],K).normalize();Re.curl+=(Pe.curl-Re.curl)*K,ne[ve]={...Re,at:Re.at.clone()}}const me=.04+Math.sin(Math.PI*P)*(P<1?.34:0)+(T&&ee?.14:0)+(O?.05:0);_.lean+=(me-_.lean)*(1-Math.exp(-8*M));const Te=T?br(Math.atan2(Math.sin(D(x)-y.yaw),Math.cos(D(x)-y.yaw)),-1,1):0;_.look+=(Te-_.look)*(1-Math.exp(-8*M)),_.nod+=((T?.07:.02)-_.nod)*(1-Math.exp(-6*M));const Ee=te&&T?Math.max(0,Math.sin(v*10+n*2))*.05:0;_.hop+=(Ee-_.hop)*(1-Math.exp(-18*M)),r.position.y=_.hop;for(const[ve]of ws)le[ve].at.y-=Math.min(_.hop,.012);l.pose({hips:z,lean:_.lean+Math.sin(v*1.9+n*2)*.008,twist:_.look*.18,nod:_.nod,look:_.look*.82,hands:ne,feet:le}),a&&(_.together+=((J==="toast"?0:1)-_.together)*(1-Math.exp(-9*M)),A())}function A(){const M=l.handAt("R"),v=l.handAt("L"),x=M.clone().add(v).multiplyScalar(.5).add(Ge(0,.02,.055)),T=M.clone().add(Ge(.035,.065,.045));a.position.copy(T.lerp(x,tc(_.together)))}return c.update=(M,v,x)=>{const T=c.angryFor;c.angryFor=Math.max(0,T-M);const P=T>0?br((H1-c.angryFor)/.18,0,1)*br(c.angryFor/.45,0,1):0,U=z1(x.top,x.over);if(l&&C(M,x),m.state!=="home"){R(M,v,x),o.visible=P>.15,h.color.copy(Du).lerp(Iu,P*.7);return}t.seated||r.position.set(t.x,r.position.y,t.z),x.points!==d.seen&&(x.points>d.seen&&U>=2&&(d.cheer=[0,0,1.3,1.9,99][U]+n*.08),d.seen=x.points,U<4&&(d.cheer=Math.min(d.cheer,2.2))),d.cheer=Math.max(0,d.cheer-M),d.burst-=M,d.burst<-bi(.6,2.2)&&(d.burst=bi(1.6,4.5)),d.glance-=M,d.glance<=0&&(d.glancing=bi(1.2,2.8),d.glance=d.glancing+bi(2.5,6)),d.glancing=Math.max(0,d.glancing-M),d.aside-=M,d.aside<=0&&(d.asideFor=2.4,d.aside=bi(9,18)),d.asideFor=Math.max(0,d.asideFor-M);const L=U>=2||U===1&&d.glancing>0,O=t.seated&&!L&&d.burst>0&&d.asideFor<=0,z={lean:0,nod:.05,look:0,hop:0,swivel:[0,.2,.7,1,1][U],pose:t.seated?"type":"mug"};if(U===1&&d.glancing<=0&&(z.swivel=0),t.seated?(z.lean=.17,O?z.nod=.2+Math.sin(v*2.3+n)*.04:(z.nod=.08,z.look=Math.sin(v*.8+n*2)*.22),!L&&d.asideFor>0&&(z.pose="stretch",z.lean=-.14,z.nod=-.25)):L||(d.asideFor>.3?(z.pose="sip",z.nod=-.1):z.look=Math.sin(v*.6)*.3),L){const ee=t.yaw+Math.atan2(Math.sin(p-t.yaw),Math.cos(p-t.yaw))*z.swivel,J=Math.atan2(x.ball.x-t.x,x.ball.z-t.z);z.look=br(Math.atan2(Math.sin(J-ee),Math.cos(J-ee)),-1.1,1.1),z.nod=.06,U===1&&(z.lean=t.seated?.1:0),U>=2&&(z.lean=U===2?.2:.28,t.seated&&(z.pose="lap")),U===3&&(z.hop=Math.max(0,Math.sin(v*5+n*2))*.018)}d.cheer>0&&U>=2&&U<4&&(t.seated?U===2?z.pose="clap":(z.pose="fist",z.hop=Math.max(0,Math.sin(v*11))*.05):(z.pose="toast",z.hop=Math.max(0,Math.sin(v*11))*.04*(U-1)),z.lean=.04),U===4&&(z.pose=t.seated?"cheer":"toast",z.lean=-.04,z.nod=-.18,z.hop=Math.max(0,Math.sin(v*8+n*2.2))*(t.seated?.06:.11)),P&&(z.swivel=P,z.pose="shake",z.lean=.18,z.look=0,z.hop=Math.abs(Math.sin(v*11))*.05);const B=ee=>1-Math.exp(-ee*M);for(const ee of["lean","nod","look"])_[ee]+=(z[ee]-_[ee])*B(8);if(_.hop+=(z.hop-_.hop)*B(18),_.swivel+=(z.swivel-_.swivel)*B(P?9:3),_.together+=((z.pose==="toast"||z.pose==="shake"?0:1)-_.together)*B(9),c.face=t.yaw+Math.atan2(Math.sin(p-t.yaw),Math.cos(p-t.yaw))*_.swivel,r.rotation.y=c.face,t.seated||(r.position.y=_.hop),o.visible=P>.15,!l)return;const ce=u(_.lean,t.seated?_.hop:0),le=f(z.pose,v,ce);_.hands??(_.hands=le);const ae=B(U===4||P?12:8),ge={};for(const[ee,J]of ws){const te=_.hands[ee],Y=le[ee];te.at.lerp(Y.at,ae);for(const ne of["point","palm","pole"])te[ne].lerp(Y[ne],ae).normalize();te.curl+=(Y.curl-te.curl)*ae;const K=ge[ee]={...te,at:te.at.clone()};if(O&&z.pose==="type"){const ne=Math.max(0,Math.sin(v*13+(J>0?0:B1)+n));K.at.y+=ne*.014,K.curl+=Math.sin(v*17+J+n)*.14}}const Ae={};for(const[ee,J]of ws){const te=ce.s.ankle;Ae[ee]=t.seated?{at:Ge(J*.13,te.y,.36),pole:Ge(J*.15,1,.6)}:{at:Ge(J*Math.abs(te.x),te.y,te.z),pole:Ge(0,0,1)}}l.pose({hips:ce.hips,lean:_.lean+Math.sin(v*1.9+n*2)*.008,twist:_.look*.18,nod:_.nod,look:_.look*.82,hands:ge,feet:Ae}),a&&A(),h.color.copy(Du).lerp(Iu,P*.7)},c.where=()=>Ge(r.position.x,m.state==="home"?t.head:1.45,r.position.z),c.arrived=()=>m.state==="there",c.trip=()=>m.state,c.feet=()=>y.feet,c}const X1=`
varying vec3 vMood;
vec3 mood(vec3 p){
  float away=length(max(vec2(abs(p.x)-2.9,abs(p.z)-6.9),0.));
  vec3 light=mix(vec3(.30,.31,.53),vec3(.93,.91,.90),1.-smoothstep(0.,4.6,away));
  // two warm lamps over the halves
  for(float s=-1.;s<2.;s+=2.){
    vec2 q=(p.xz-vec2(0.,s*3.5))*vec2(.36,.27);
    light+=vec3(.25,.20,.13)*exp(-dot(q,q)*1.6);
  }
  // sun through the glass wall, one shaft for each pair of panes
  float deep=p.z+11.4;
  float bay=abs(fract((p.x-deep*.34)/4.3)-.5);
  float shaft=(1.-smoothstep(.17,.27,bay))*(1.-smoothstep(3.,19.,deep));
  light+=vec3(.62,.29,.08)*shaft*(1.-smoothstep(.05,.9,p.y));
  // the ceiling end of the walls goes dark
  return light*(1.-.34*smoothstep(1.6,7.5,p.y));
}`;function Pl(i){return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vMood;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vMood=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=X1+`
`+e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb*=mood(vMood);`)},i.customProgramCacheKey=()=>"mood",i}const q1=1251906,fn=Math.PI,Y1=(i,e,t)=>new k(i,e,t),Ll=new na(new Uint8Array([165,215,255]),3,1,Gr);Ll.needsUpdate=!0;const j1=(i,e=.14)=>new wl({color:i,gradientMap:Ll,emissive:i,emissiveIntensity:e}),K1=new Dt({color:q1,side:$t}),$1=(i,e,t,n=.03)=>new ts(i,e,t);function Z1(i,e,t,n=.02){const s=Math.min(n,t/2.5,i/2,e/2),r=t/2,o=s*.3,a=[[0,-r],[e-s,-r],[e-o,-r+o],[e,-r+s],[i,r-s],[i-o,r-o],[i-s,r],[0,r]];return new ra(a.map(([c,l])=>new Ce(c,l)),8)}function Nu(){const i=new Map,e=[],t=(n,s,r,o,a,{ry:c=0,rx:l=0,rz:h=0,ink:u=.011}={})=>{const f=n.index?n.toNonIndexed():n;if(l&&f.rotateX(l),h&&f.rotateZ(h),c&&f.rotateY(c),f.translate(r,o,a),i.has(s)||i.set(s,[]),i.get(s).push(f),u&&n.type==="BoxGeometry"){const{width:d,height:p,depth:_}=n.parameters,m=new ts(d+u*2,p+u*2,_+u*2).toNonIndexed();m.rotateX(l).rotateZ(h).rotateY(c).translate(r,o,a),e.push(m)}};return{box:(n,s,r,o,a,c,l,h={})=>t($1(n,s,r,h.r),o,a,c,l,h),drum:(n,s,r,o,a,c,l,h)=>t(Z1(n,s,r),o,a,c,l,h),ball:(n,s,r,o,a,c)=>t(new Ws(n,10,7),s,r,o,a,c),pill:(n,s,r,o,a,c,l)=>t(new yl(n,s,3,10),r,o,a,c,l),ring:(n,s,r,o,a,c,l)=>t(new $s(n,s,5,12),r,o,a,c,l),leaf(n,s,r,o,a,c,l){const h=new Ws(n,7,5);h.scale(.42,1,.16),h.computeVertexNormals(),t(h,s,r,o,a,{rz:c,ry:l,ink:.009})},into(n){const s=[];for(const[o,a]of i){const c=Bo(a),l=new je(o),h=c.attributes.position.count,u=new Float32Array(3*h);for(let f=0;f<h;f++)l.toArray(u,3*f);c.setAttribute("color",new Lt(u,3)),s.push(c)}const r=j1(16777215,.025);r.vertexColors=!0,Pl(r),n.add(new mt(Bo(s),r)),n.add(new mt(Bo(e),K1))}}}function Il(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new Wr(n);return s.colorSpace=Ot,s.anisotropy=8,s}const Dl=i=>()=>(i=i*16807%2147483647)/2147483647;function J1(){const i=Il(512,512,(e,t,n)=>{const s=Dl(11),r=["#d7ad82","#d1a477","#deb88d"];for(let o=0;o<8;o++)for(let a=-s()*300;a<n;){const c=220+s()*260;e.fillStyle=r[Math.floor(s()*r.length)],e.fillRect(o*64,a,64,c),e.fillStyle="rgba(19,26,66,.38)",e.fillRect(o*64,a,64,3),e.fillRect(o*64,a,2.5,c),e.fillStyle="rgba(255,240,215,.14)",e.fillRect(o*64+3,a+3,7,c-6),a+=c}});return i.wrapS=i.wrapT=$i,i.repeat.set(9,9),i}function Q1(){return Il(2048,320,(i,e,t)=>{const n=i.createLinearGradient(0,0,0,t);for(const[o,a]of[[0,"#4a4f8c"],[.38,"#a86f9e"],[.66,"#f4906a"],[1,"#ffd28a"]])n.addColorStop(o,a);i.fillStyle=n,i.fillRect(0,0,e,t);const s=i.createRadialGradient(e*.57,t*.62,6,e*.57,t*.62,210);for(const[o,a]of[[0,"#fff6cf"],[.13,"#ffe08a"],[.16,"#ffbb6ecc"],[1,"#ff9a5a00"]])s.addColorStop(o,a);i.fillStyle=s,i.fillRect(0,0,e,t);const r=Dl(5);i.fillStyle="#ffb99a";for(let o=0;o<9;o++){const a=r()*e,c=30+r()*70;for(const[l,h]of[[0,24],[28,32],[62,22]])i.beginPath(),i.arc(a+l,c,h,fn,0),i.fill()}i.strokeStyle="#26234a",i.lineWidth=3;for(const[o,a]of[[["#76598a","#8a6590"],190],[["#3b3763","#453a68","#353c66"],115]])for(let c=-20;c<e;){const l=60+r()*90,h=50+r()*a;i.fillStyle=o[Math.floor(r()*o.length)],i.beginPath(),i.roundRect(c,t-h,l,h+10,8),i.fill(),i.stroke();for(let u=t-h+14;u<t-14;u+=22)for(let f=c+10;f<c+l-14;f+=18)i.fillStyle=r()<.3?"#ffd77a":"rgba(255,205,170,.16)",i.fillRect(f,u,8,11);c+=l+8+r()*30}})}const rt={top:14862754,steel:8226713,dark:4015448,screen:10474464,coral:14250074,teal:5216916,leaf:6134626,leaf2:7910251,pot:13994596,cream:15853782,wall:14471096,sky:8365782,mustard:14263873,plum:9202336},Ul=(i,e,t)=>{const n=Math.sin(t),s=Math.cos(t);return(r,o,a=0)=>[i+n*r+s*a,o,e+s*r-n*a]};function ic(i,e,t,n){const s=Ul(e,t,n),r={ry:n};i.box(1.16,.065,.62,rt.top,...s(.62,.665),r);for(const o of[-.5,.5])i.box(.07,.65,.07,rt.steel,...s(.4,.325,o),r),i.box(.07,.65,.07,rt.steel,...s(.82,.325,o),r);i.box(.54,.34,.045,rt.dark,...s(.8,.985),r),i.box(.47,.27,.02,rt.screen,...s(.772,.99),{ry:n,ink:0}),i.drum(.025,.03,.12,rt.steel,...s(.82,.765)),i.drum(.1,.11,.025,rt.steel,...s(.82,.71)),i.box(.36,.028,.14,rt.cream,...s(.47,.71),r),i.drum(.048,.042,.11,rt.coral,...s(.52,.755,.37)),i.ring(.028,.01,rt.coral,...s(.52,.755,.43),{ry:n,ink:.006}),i.box(.2,.05,.27,rt.teal,...s(.62,.723,-.4),{ry:n+.3}),i.box(.18,.04,.25,rt.mustard,...s(.62,.767,-.4),{ry:n-.1})}function sc(i,e,t,n){const s=Ul(e,t,n),r={ry:n};i.box(.48,.09,.46,rt.dark,...s(0,.47),{ry:n,r:.045}),i.box(.44,.5,.09,rt.dark,...s(-.25,.82),{ry:n,r:.045}),i.box(.08,.26,.04,rt.steel,...s(-.25,.55),r),i.drum(.035,.035,.34,rt.steel,...s(0,.26));for(let o=0;o<5;o++){const a=n+o/5*fn*2;i.box(.05,.045,.28,rt.dark,e+Math.sin(a)*.13,.085,t+Math.cos(a)*.13,{ry:a}),i.ball(.035,rt.dark,e+Math.sin(a)*.27,.04,t+Math.cos(a)*.27)}}function ey(i,e,t,n){const s=Ul(e,t,n),r={ry:n};for(const o of[-.4,.4])i.box(.07,1.04,.07,rt.steel,...s(0,.52,o),r),i.box(.09,.05,.46,rt.dark,...s(0,.03,o),r);i.box(.98,.06,.46,rt.top,...s(0,1.07),r),i.box(.38,.025,.26,rt.steel,...s(-.02,1.115),r),i.box(.38,.25,.025,rt.dark,...s(.13,1.25),{ry:n,rx:0}),i.box(.33,.2,.012,rt.screen,...s(.115,1.255),{ry:n,ink:0})}function Po(i,e,t,n=1){i.drum(.25*n,.17*n,.42*n,rt.pot,e,.21*n,t),i.drum(.275*n,.27*n,.07*n,rt.pot,e,.43*n,t);const s=Dl(Math.round(Math.abs(e*97+t*31))+3);for(let r=0;r<11;r++){const o=r/11*fn*2+s(),a=.2+s()*.75,c=(.27+s()*.13)*n,l=Math.sin(a)*c;i.leaf(c,r%2?rt.leaf:rt.leaf2,e+Math.cos(o)*l,(.45+s()*.12)*n+Math.cos(a)*c,t+Math.sin(o)*l,-a,-o)}}function ty(i){const s=a=>Il(960,1984,(c,l,h)=>{c.translate(l/2,h/2),c.scale(128,128);const u=(p,_,m,g)=>{c.fillStyle=g,c.beginPath(),c.roundRect(-p/2,-_/2,p,_,m),c.fill()};u(7.5,15.5,.18,"#162548"),u(7.4,15.4,.15,"#334775"),u(6.66,14.74,.06,"#122951"),u(6.56,14.64,.04,"#167f8c"),u(5.18,13.4,0,"#1c9a98"),c.fillStyle="#199292";for(const p of[-1,1])c.fillRect(-a,p*bt.service,2*a,-p*bt.service);c.strokeStyle="#fffbda",c.lineWidth=bt.line;const f=a-bt.line/2,d=bt.half-bt.line/2;c.strokeRect(-f,-d,f*2,d*2);for(const p of[-1,1]){if(c.beginPath(),c.moveTo(-f,p*bt.service),c.lineTo(f,p*bt.service),c.moveTo(0,p*bt.service),c.lineTo(0,p*d),c.stroke(),a>bt.wide){const _=bt.wide-bt.line/2;c.strokeRect(-_,-d,_*2,d*2)}c.save(),c.translate(p*3.51,0),c.rotate(p*fn/2),c.fillStyle="#a1bedc",c.font="600 .18px Fredoka",c.textAlign="center",c.scale(.01,.01),c.font="600 18px Fredoka",c.fillText("4 T H   F L O O R      •      W E L L N E S S",0,6);for(const _ of[-1,1])c.fillRect(_*245-53,-4,106,7);c.restore()}}),r=new mt(new An(7.5,15.5),Pl(new Dt({map:s(bt.wide),transparent:!0,alphaTest:.5})));r.rotation.x=-fn/2,r.material.transparent=!1,i.add(r);const o={};return a=>{o.false=o.false||r.material.map,r.material.map=o[!!a]=o[!!a]||s(a?3.05:bt.wide)}}function ny(i,e){for(const r of[-1,1]){const o=r*bt.post;e.drum(.042,.05,bt.top,2371935,o,bt.top/2,0),e.drum(.049,.049,.12,16760118,o,1.489,0),e.box(.25,.11,.44,2438247,o,.056,0),e.box(.23,.025,.42,16760118,o,.118,0)}const t=new An(bt.post*2,.76,36,1),n=t.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,n.getY(r)+Vf(n.getX(r))-.38);const s=new mt(t,new li({transparent:!0,depthWrite:!1,side:Xt,uniforms:{racket:{value:Y1(0,0,0)}},vertexShader:`varying vec2 coord;
    void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coord;uniform vec3 racket;
    void main(){
      vec2 s=coord*vec2(144.,18.);
      vec2 grid=abs(fract(s-.5)-.5)/max(fwidth(s),vec2(.01));
      float a=1.-smoothstep(.0,.8,min(grid.x,grid.y));
      float tape=step(.945,coord.y);
      float open=smoothstep(.15,.55,length(gl_FragCoord.xy-racket.xy)/racket.z);
      gl_FragColor=vec4(mix(vec3(.045,.1,.24),vec3(1.,.98,.86),tape),
         mix(.06+.31*a,.97,tape)*mix(.13,1.,open));
    }`}));return s.renderOrder=3,i.add(s),(r,o,a)=>{const c=a.clone().project(r);s.material.uniforms.racket.value.set((c.x+1)*o.width/2,(c.y+1)*o.height/2,o.height*.5*r.projectionMatrix.elements[5]/r.position.distanceTo(a))}}function iy(i){i.background=new je(2435666),i.fog=new gl(2895704,19,44);const e=new mt(new An(44,40),Pl(new Dt({map:J1()})));e.rotation.x=-fn/2,e.position.y=-.018,i.add(e);const t=ty(i),n=Nu(),s=ny(i,n),r=new mt(new An(26,7.5),new Dt({map:Q1(),fog:!1}));r.position.set(0,4.35,-11.5),i.add(r);for(let c=-6;c<=6;c++)n.box(.073,8,.12,4215148,c*2.15,4,-11.39);for(const c of[.64,3.8,7.6])n.box(26,.13,.14,4215148,0,c,-11.34);n.box(26,.67,.3,rt.wall,0,.33,-11.27);for(const c of[-1,1]){n.box(.23,9,24,9940411,c*11,4.5,0),n.box(.25,.5,24,5663105,c*10.98,.25,0);for(const l of[-9,-3,3,9])n.box(.47,9,.61,6848922,10.75*c,4.5,l);for(const l of[-6.6,-4.7,-2.8,-.9,1,2.9,4.8,6.7])n.box(.05,.46,1.72,3492990,c*4.3,.27,l),n.box(.06,.046,1.47,9090262,c*4.3,.396,l,{ink:0});for(const l of[1,3,5,7])n.box(1.91,.54,.11,3360629,l*c,.31,-8.32),n.box(1.62,.057,.12,9746130,l*c,.425,-8.32,{ink:0});Po(n,c*4.55,-7.95,1.35),Po(n,c*7.9,-1.7,1.36),Po(n,c*6.8,3.1),ic(n,5.08*c,-4.15,c*fn/2+.24),ic(n,6.4*c,-7.6,c*fn/2-.16),sc(n,6.4*c,-7.6,c*fn/2-.16),ey(n,8.35*c,-5.7,-c*.44),sc(n,7.08*c,.47,fn),ic(n,7.08*c,.47,fn);for(let l=0;l<6;l++){const h=-2-l*.72;n.box(.65,1.96,.68,l%3?rt.sky:rt.teal,9.98*c,.98,h);for(const u of[1.73,1.82])n.box(.03,.034,.35,rt.dark,9.644*c,u,h,{ink:0});n.box(.04,.18,.054,rt.cream,9.64*c,.94,h+.21)}n.box(2.5,.4,.86,rt.coral,c*3.67,.32,-10.07),n.box(2.5,.62,.22,rt.coral,c*3.67,.78,-10.41);for(const l of[-1,1])n.box(.21,.6,.87,rt.coral,c*3.67+l*1.22,.42,-10.07);Po(n,c*1.97,-10.25);for(let l=0;l<3;l++)n.drum(.16,.16,1.14,[rt.mustard,rt.plum,rt.teal][l],c*(5.2+.33*l),.16,1.8,{rx:fn/2});n.ball(.48,rt.sky,5.83*c,.47,2.99)}n.into(i);const o=[],a=[new URL(""+new URL("worker-a-fsnvh2AF.glb",import.meta.url).href,import.meta.url),new URL(""+new URL("worker-b-BBtwXgTw.glb",import.meta.url).href,import.meta.url)];for(let c=0;c<2;c++){const l=c*2-1,h=[[4.89*l,-3.38],[4.74*l,-1.93]],u={x:5.08*l,z:-4.15,yaw:l*fn/2+.24,head:1.12,seated:!0,path:h,post:h.at(-1),url:a[c].href};o.push(W1(i,new Xf,u,c,{ramp:Ll,mark:()=>new wn,chair:f=>{const d=Nu();sc(d,0,0,0),d.into(f)}}))}return{clear:s,lines:t,update(c,l,h,u){for(const f of o)f.update(c,performance.now()/1e3,{ball:h,top:u?l:0,rally:l,points:0,live:u,gather:u&&l>=$.gather})}}}function Fu(i,e){let t=0,n=0;const s=Math.max(...e.hits.map(r=>r.flight.peak));return(r,o,a=0,c=0,l)=>{const h=l?Math.max(-2.6,Math.min(2.6,l.x)):0;if(t+=(-o.root.x*$.follow+h*.1-t)*(1-Math.exp(-r*$.damping)),i.aspect<.8){const D=(e.wide||2.59)+.16,C=Math.max(.5,D/Math.hypot(6.2,13.8-4)/i.aspect)*(e.buttons?1.12:1),R=Math.atan2(6.2,13.8-6.7)-Math.atan((e.buttons?.3:.62)*C);n+=(o.root.x*.35+h*.13-n)*(1-Math.exp(-r*$.damping)),i.fov=2*Math.atan(C)/Pt*(1-c),i.position.set(n,6.2+a,13.8),i.rotation.set(-R,0,0),i.updateProjectionMatrix(),i.updateMatrixWorld();return}const u=$.cameraY,f=$.cameraZ+Math.max(0,1-i.aspect)*3,d=i.aspect>1&&globalThis.innerHeight<500,p=d?Math.min(s,3.6):s,_=Math.atan2(Math.max(0,p+.35-u),f-4)/Pt,m=Math.atan2(u,f-7.1)/Pt,g=Math.atan2(3.21,(f-6.7)*i.aspect)/Pt,E=Math.min($.pitch,(m-_)*.5);i.fov=Math.max(d?0:$.fov,2*Math.max(m-E+1.4,E+_+1.4,g))*(1-c),i.position.set(t,u+a,f),i.rotation.set(-E*Pt,0,0),i.updateProjectionMatrix(),i.updateMatrixWorld()}}const Ou=(i,e)=>`<kbd class="mouse" title="${e}"><svg viewBox="0 0 24 34" aria-label="${e}">
  <path class="lit" d="${i==="l"?"M12 2C6 2 2 6 2 12v2h10z":"M12 2c6 0 10 4 10 10v2H12z"}"/>
  <rect x="2" y="2" width="20" height="30" rx="10"/><path d="M2 14h20M12 2v12"/></svg></kbd>`,sy=`
<div class="hud-score"><b><em class="hud-us">YOU</em> <i class="hud-you">0</i></b><span>–</span><b class="rival"><i class="hud-rival">0</i> <em class="hud-them">RIVAL</em></b><small>Shot <i class="hud-n">0</i></small></div>
<div class="hud-shots">
  <div class="pad" data-k="lob"><span>Lob</span><kbd>W</kbd></div>
  <div class="pad" data-k="drop"><span>Drop</span><kbd>A</kbd></div>
  <div class="pad" data-k="smash"><span>Smash</span><kbd>S</kbd></div>
</div>
<div class="hud-sides">
  <div class="pad" data-k="back"><span>Back</span>${Ou("l","Left click or J")}</div>
  <div class="pad" data-k="fore"><span>Fore</span>${Ou("r","Right click or L")}</div>
</div>
<div class="hud-aim"><i data-a="-1">◀</i><em>Aim</em><i data-a="1">▶</i></div>
<div class="hud-ring"></div>
<div class="hud-tag"></div>
<div class="hud-grade"></div>
<div class="hud-hint"></div>
<div class="hud-guide"></div>
<div class="hud-fake">Pull back to fake!</div>
<div class="hud-goal"></div>
<div class="hud-high">▲</div>
<div class="hud-target"><b></b></div>
<div class="hud-stick"><b data-k="lob">High</b><b data-k="drop">Soft</b><b data-k="smash">Smash</b><i></i></div>
<div class="hud-dot" hidden></div>`;function ry(i,e){const t=document.createElement("div");t.id="hud",t.hidden=!0,t.innerHTML=sy,document.body.append(t);const n=M=>t.querySelector(M),s=Object.fromEntries([...t.querySelectorAll(".pad")].map(M=>[M.dataset.k,M])),r=n(".hud-ring"),o=n(".hud-tag"),a=n(".hud-grade"),c=n(".hud-hint"),l=t.querySelectorAll(".hud-aim i"),h=n(".hud-n"),u=M=>{const v=Je().copy(M).project(i);return{x:e.clientWidth*(v.x+1)/2,y:e.clientHeight*(1-v.y)/2}},f=(M,v)=>{M.style.left=v.x+"px",M.style.top=v.y+"px"};let d={text:"",until:0,bad:!1,perfect:!1,side:"fore"};const p=n(".hud-guide"),_=n(".hud-fake"),m=n(".hud-dot"),g=n(".hud-high"),E=n(".hud-goal"),S=n(".hud-target"),y=n(".hud-stick"),D=y.querySelector("i"),C={swipe:'<b data-k="lob">↑ High</b><b data-k="smash">↓ Smash</b><b data-k="drop">• Soft</b><b>↔ Aim</b>',tap:"<b>Tap as the ring closes</b>"};let R=null;const A=M=>{M.hidden=!1,M.style.animation="none",M.offsetWidth,M.style.animation=""};return{set on(M){t.hidden=!M},names(M){n(".hud-us").textContent=M?"US":"YOU",n(".hud-them").textContent=M?"THEM":"RIVAL"},finger(M){f(m,M),A(m)},grade(M,v,{bad:x=!1,perfect:T=!1}={}){d={text:M,side:v||d.side,bad:x,perfect:T,until:performance.now()+850}},update(M,v){var ee;if(t.hidden)return;const x=v.scheme!=="buttons";t.classList.toggle("gest",x),R!==v.scheme&&(R=v.scheme,p.innerHTML=C[v.scheme]||"");const T=v.stick?v.stick.shot:v.armed;for(const J of p.children)J.classList.toggle("on",!!T&&J.dataset.k===T);if(y.hidden=!v.stick,v.stick){const{from:J,to:te,shot:Y}=v.stick,K={x:Ye(J.x,70,innerWidth-70),y:Ye(J.y,96,innerHeight-96)};f(y,K),D.style.translate=Ye(te.x-J.x,-90,90)+"px "+Ye(te.y-J.y,-64,64)+"px";for(const ne of y.querySelectorAll("b"))ne.classList.toggle("on",ne.dataset.k===Y)}const P=M.p&&u(M.p);if(g.hidden=!P||P.y>0,g.hidden||(g.style.left=Ye(P.x,20,e.clientWidth-20)+"px"),E.hidden=!v.goal,v.goal){const{x:J,z:te}=v.goal,Y=u(Je(J,.02,te)),K=u(Je(J+.75,.02,te));f(E,Y),E.style.setProperty("--w",Math.max(52,Math.abs(K.x-Y.x)*2).toFixed(0)+"px")}for(const J in s)s[J].classList.toggle("teach",!!((ee=v.teach)!=null&&ee.includes(J)));if(S.hidden=!v.target,v.target){const{x:J,z:te,name:Y,style:K}=v.target,ne=u(Je(J,.02,te)),me=u(Je(J+.5,.02,te));f(S,ne),S.style.setProperty("--w",Math.max(34,Math.abs(me.x-ne.x)*2).toFixed(0)+"px"),S.dataset.k=K,S.firstChild.textContent=Y}const U=v.pending,L=U&&U.k===0&&!U.serve,O=L?U.t-v.now:0,z=L?U.sfx==="-bh"?"back":"fore":null,B=L&&U.zone==="over";for(const[J,te]of Object.entries(s))te.classList.toggle("armed",J===v.armed),te.classList.toggle("held",J===v.held),te.classList.toggle("ready",J==="smash"&&B&&v.armed!=="smash");const ce=v.stick?v.stick.shot==="smash":v.armed==="smash",le=B&&ce&&!v.faked&&O<Ko.early&&O>Ko.late;s.drop.classList.toggle("fake",le),s.drop.querySelector("span").textContent=le?"Fake!":"Drop",_.hidden=!(le&&v.scheme==="swipe");const ae=Math.abs(v.aim)<.2?0:Math.sign(v.aim);for(const J of l)J.classList.toggle("on",+J.dataset.a===ae);n(".hud-aim em").textContent=ae<0?"Left":ae>0?"Right":"Middle";const ge=L&&O<.8&&O>0&&!U.impossible;if(r.hidden=!ge,ge&&(f(r,u(M.p)),r.style.setProperty("--size",(34+76*Ye(O/.8)).toFixed(1)+"px"),r.classList.toggle("now",O<.09),r.classList.toggle("fake",le)),o.hidden=!L||O<=0||x&&U.zone!=="over"&&!U.impossible,!o.hidden){const J=u(Je(U.p.x,.02,U.p.z));J.y=Math.min(J.y,e.clientHeight-78),f(o,J),o.textContent=U.impossible?"Too far":U.zone==="over"?"Overhead":z==="back"?"Back":"Fore"}for(const J of["back","fore"])s[J].classList.toggle("call",L&&U.zone!=="over"&&z===J&&!U.press&&O>0);const Ae=d.until-performance.now();if(a.hidden=Ae<=0,Ae>0){const J=(x?p:s[d.side]).getBoundingClientRect();f(a,{x:J.left+J.width/2,y:J.top-(x?12:18)}),a.textContent=d.text,a.classList.toggle("perfect",d.perfect),a.classList.toggle("bad",d.bad),a.style.opacity=Ye(Ae/200)}c.hidden=!v.waiting,v.waiting&&(c.textContent=v.scheme==="swipe"?"Your serve: tap, or drag up for high":v.scheme==="tap"?"Your serve: tap anywhere":v.armed==="lob"?"High serve: press Back or Fore":"Your serve: Back or Fore (Lob first for high)"),h.textContent=v.count,n(".hud-you").textContent=v.score[0],n(".hud-rival").textContent=v.score[1]}}}const oy=i=>i==="smash"?"smash":/lift|lob/.test(i)?"lob":i==="drop"?"drop":null,ay=i=>i.endsWith("-bh")?"back":"fore",ku=(i,e)=>`<kbd class="mouse" title="${e}"><svg viewBox="0 0 24 34" aria-label="${e}">
  <path class="lit" d="${i==="l"?"M12 2C6 2 2 6 2 12v2h10z":"M12 2c6 0 10 4 10 10v2H12z"}"/>
  <rect x="2" y="2" width="20" height="30" rx="10"/><path d="M2 14h20M12 2v12"/></svg></kbd>`,cy=`
<div class="hud-score"><b>YOU <i class="hud-you">0</i></b><span>–</span><b class="rival"><i class="hud-rival">0</i> RIVAL</b><small>Shot <i class="hud-n">0</i></small></div>
<div class="hud-shots">
  <div class="pad" data-k="lob"><span>Lob</span><kbd>W</kbd></div>
  <div class="pad" data-k="drop"><span>Drop</span><kbd>A</kbd></div>
  <div class="pad" data-k="smash"><span>Smash</span><kbd>S</kbd></div>
</div>
<div class="hud-sides">
  <div class="pad" data-k="back"><span>Back</span>${ku("l","Left click or J")}</div>
  <div class="pad" data-k="fore"><span>Fore</span>${ku("r","Right click or L")}</div>
</div>
<div class="hud-aim"><i data-a="-1">◀</i><em>Aim</em><i data-a="1">▶</i></div>
<div class="hud-ring"></div>
<div class="hud-tag"></div>
<div class="hud-grade"></div>
<div class="hud-touch"></div><div class="hud-touch"></div>`;function ly(i,e){const t=document.createElement("div");t.id="hud-watch",t.hidden=!0,t.innerHTML=cy,document.body.append(t);const n=p=>t.querySelector(p),s=Object.fromEntries([...t.querySelectorAll(".pad")].map(p=>[p.dataset.k,p])),r=n(".hud-ring"),o=n(".hud-tag"),a=n(".hud-grade"),c=t.querySelectorAll(".hud-touch"),l=t.querySelectorAll(".hud-aim i"),h=n(".hud-n"),u=p=>{const _=Je().copy(p).project(i);return{x:e.clientWidth*(_.x+1)/2,y:e.clientHeight*(1-_.y)/2}},f=(p,_)=>{p.style.left=_.x+"px",p.style.top=_.y+"px"};function d(p,_,m){if(p.hidden=!_,!_)return;const g=_.getBoundingClientRect();f(p,{x:g.left+g.width*.55,y:g.top+g.height*.55}),p.style.setProperty("--ripple",Ye(m/.3).toFixed(2))}return{set on(p){t.hidden=!p},update(p,_,m,g){if(t.hidden)return;const{pose:E,h:S}=p.players[0],y=E.t,D={dt:S.lead??1},C=-Math.min(.8,D.dt*.85),R=-Math.min(.46,D.dt*.62),A=oy(S.style),M=ay(S.name),v=A&&y>=C&&y<.04,x=!!S.style&&y>=R&&y<-.008,T=!!S.style&&y>=-.008&&y<.55,P=S.style&&S.start.y>2.2&&y>=C-.1&&y<0;for(const[O,z]of Object.entries(s))z.classList.toggle("armed",v&&O===A),z.classList.toggle("down",x&&O===M||v&&O===A&&y<C+.16),z.classList.toggle("ready",O==="smash"&&P);d(c[0],v&&y<C+.2?s[A]:null,y-C),d(c[1],x?s[M]:null,y-R);const U=x||T&&y<.2?S.flight.landing.x>.7?1:S.flight.landing.x<-.7?-1:0:null;for(const O of l)O.classList.toggle("on",U!==null&&U!==0&&+O.dataset.a===U);n(".hud-aim em").textContent=U===0?"Middle":U===null?"Aim":U>0?"Right":"Left";const L=!!S.style&&y>=C&&y<0;if(r.hidden=!L,L){f(r,u(p.p));const O=Ye(y/C);r.style.setProperty("--size",(34+76*O).toFixed(1)+"px"),r.classList.toggle("now",y>-.09)}if(o.hidden=!L,L){const O=u(Je(S.start.x,.02,S.start.z));O.y=Math.min(O.y,e.clientHeight-78),f(o,O),o.textContent=M==="back"?"Back":"Fore"}if(a.hidden=!T,T){const O=s[M].getBoundingClientRect();f(a,{x:O.left+O.width/2,y:O.top-18}),a.textContent=S.grade??(S.perfect?"Perfect":"Good"),a.classList.toggle("perfect",!!S.perfect),a.classList.toggle("bad",!!S.grade),a.style.opacity=Ye((.55-y)/.2)}h.textContent=m,n(".hud-you").textContent=g[0],n(".hud-rival").textContent=g[1]}}}const Bu=34,zu=90,hy=i=>i<-Bu?"lob":i>Bu?"smash":"drop",Hu=(i,e)=>Math.abs(i)<10?0:Ye(i/e,-1,1);function uy({press:i,release:e,shot:t,aim:n,pause:s,active:r,scheme:o,start:a,drag:c,gesture:l}){const h={KeyJ:"back",KeyL:"fore"},u={KeyW:"lob",KeyA:"drop",KeyS:"smash",Space:"smash"},f={0:"back",2:"fore"};let d=0,p=0,_=0,m=0,g="mouse";const E=()=>g==="pad"?_:g==="key"?p:g==="touch"?m:d,S=()=>n(E()),y=T=>T<-.28?-1:T>.28?1:0,D=T=>y(2*T/innerWidth-1),C=T=>{const P=(2*T/innerWidth-1)*1.6;return Math.abs(P)<.14?0:Ye(P,-1,1)},R=T=>T.target.closest("button,a,input,select,summary,details,#menu");addEventListener("keydown",T=>{!r()||T.target.matches("input")||(h[T.code]?(T.repeat||i(h[T.code],E()),T.preventDefault()):u[T.code]?(T.repeat||t(u[T.code]),T.preventDefault()):T.code==="ArrowLeft"||T.code==="ArrowRight"?(p=T.code==="ArrowLeft"?-1:1,g="key",S(),T.preventDefault()):T.code==="ArrowDown"||T.code==="ArrowUp"?(p=0,g="key",S(),T.preventDefault()):!T.repeat&&(T.code==="KeyP"||T.code==="Escape")&&(s(),T.preventDefault()))}),addEventListener("keyup",T=>{h[T.code]&&e(h[T.code],E())}),addEventListener("mousemove",T=>{g==="touch"||o()!=="buttons"||(d=C(T.clientX),g="mouse",S())});let A="mouse";addEventListener("pointerdown",T=>{A=T.pointerType},!0),addEventListener("mousedown",T=>{o()!=="buttons"||A!=="mouse"||!r()||R(T)||(g="mouse",d=C(T.clientX),f[T.button]?i(f[T.button],E()):T.button===1&&t("drop"),T.preventDefault())}),addEventListener("mouseup",T=>{o()==="buttons"&&A==="mouse"&&f[T.button]&&e(f[T.button],E())}),addEventListener("wheel",T=>{r()&&T.deltaY&&o()==="buttons"&&t(T.deltaY<0?"lob":"smash")},{passive:!0}),addEventListener("contextmenu",T=>{r()&&T.preventDefault()});const M=new Map;addEventListener("pointerdown",T=>{if(!r())return;if(o()!=="buttons"){if(R(T)||T.button>0)return;T.preventDefault();const L={x:T.clientX,y:T.clientY};if(o()==="tap"){g="touch",m=D(T.clientX),a(m,L),l(null,m);return}if([...M.values()].some(O=>O.stick))return;g="touch",m=0,M.set(T.pointerId,{stick:!0,x:T.clientX,y:T.clientY,shot:"drop"}),a(0,L),c("drop",0,L,L);return}if(T.pointerType==="mouse")return;const P=T.target.closest("#hud .pad");if(!P)return;T.preventDefault();const U=P.dataset.k;U==="back"||U==="fore"?(g="touch",m=0,M.set(T.pointerId,{k:U,x:T.clientX}),i(U,0)):t(U)}),addEventListener("pointermove",T=>{const P=M.get(T.pointerId);if(!P)return;const U=T.clientX-P.x;if(P.k){m=Hu(U,zu),g="touch",S();return}P.shot=hy(T.clientY-P.y),m=Hu(U,zu),g="touch",c(P.shot,m,{x:P.x,y:P.y},{x:T.clientX,y:T.clientY})});const v=T=>{const P=M.get(T.pointerId);P&&(M.delete(T.pointerId),P.k?e(P.k,E()):l(P.shot,m))};addEventListener("pointerup",v),addEventListener("pointercancel",v),addEventListener("blur",()=>{e("back",0),e("fore",0),M.clear()});const x=[];return{aim:E,poll(){var O;const T=(O=navigator.getGamepads)==null?void 0:O.call(navigator).find(Boolean);if(!T)return;const P=z=>{var B;return(B=T.buttons[z])==null?void 0:B.pressed},U=y(T.axes[0]||0);U!==_&&(_=U,g="pad",S()),[P(4)||P(6),P(5)||P(7),P(3),P(2),P(0),P(1),P(9)].forEach((z,B)=>{z!==!!x[B]&&(x[B]=z,z&&(g="pad"),B<2?(z?i:e)(B?"fore":"back",E()):z&&B===6?s():z&&r()&&t(["lob","drop","smash",null][B-2]))})}}}const td="ob-taught",fy=()=>{try{return localStorage.getItem(td)==="1"}catch{return!1}},dy=()=>{try{localStorage.setItem(td,"1")}catch{}};function py(i,e){const t=s=>e?s==="back"?"Back":"Fore":s==="back"?"Left click":"Right click",n={id:"serve",feed:null,reps:1};return i==="swipe"?[{...n,show:"tap",title:"Tap to serve",hint:"Anywhere on the screen."},{id:"high",feed:"short",want:"lob",stop:!0,reps:1,show:"up",title:"Drag up, let go",hint:"High and deep. It buys you time."},{id:"soft",feed:"high",want:"drop",stop:!0,reps:1,show:"tap",title:"Just tap: soft",hint:"It drops just over the net."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"down",title:"Drag down: smash!",hint:"For a high shuttle."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:"Slide onto the gold ring",hint:"Hold, drag sideways, let go."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"tap",title:"Let go as the ring closes",hint:"On time flies faster and closer to the line."},{id:"fake",feed:"high",fake:!0,stop:!0,reps:1,slow:.7,show:"back",title:"Fake the smash",hint:"Drag down and hold. Pull back when told."}]:i==="tap"?[{...n,show:"tap",title:"Tap to serve",hint:"Anywhere on the screen."},{id:"hit",feed:"short",stop:!0,reps:1,show:"tap",title:"Tap as the ring closes",hint:"The shot is picked for you."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"tap",title:"High one: tap on time",hint:"Good timing smashes it."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:s=>"Tap the "+(s.side>0?"right":"left")+" side",hint:"It goes where you tap."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"tap",title:"Now with the clock running",hint:"Tap when the ring is nearly closed."}]:[{...n,show:"fore",title:t("fore")+" to serve",hint:e?"The big button on the right.":"The right mouse button, or L."},{id:"sides",feed:"short",stop:!0,sides:!0,reps:2,show:s=>s.hand,title:s=>t(s.hand)+": "+(s.hand==="back"?"backhand":"forehand"),hint:"Hit on the side the shuttle is on."},{id:"high",feed:"short",want:"lob",stop:!0,reps:1,show:"lob",title:e?"Lob, then hit":"W, then hit",hint:"High and deep. It buys you time."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"smash",title:e?"Smash, then hit":"S, then hit: smash!",hint:e?"Drop works the same way.":"A arms a drop the same way."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:"Aim at the gold ring",hint:e?"Hold a hit button and slide.":"Move the mouse, or use the arrows."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"fore",title:"Let go as the ring closes",hint:"Hold first, release on time."},{id:"fake",feed:"high",fake:!0,stop:!0,reps:1,slow:.7,show:"smash",title:e?"Fake: Smash, then Drop":"Fake: S, then A",hint:"Arm the smash, hold hit, switch when told."}]}const my={lob:["lift","clear"],drop:["drop","net","block"],smash:["smash"]};function gy(i){const e=document.createElement("div");e.id="coach",e.hidden=!0,e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.innerHTML='<div class="plate"><div class="glyph" aria-hidden="true"><i></i><b></b></div><div><div class="dots"></div><div class="title"></div><p class="hint"></p></div></div><button type="button">Skip the lesson</button>',document.body.append(e);const t=v=>e.querySelector(v);let n=!1,s=[],r=0,o=0,a=!1,c=!1,l=!1,h=null,u=0,f=0,d="buttons";const p={side:1,hand:"fore"},_=()=>s[r],m=v=>typeof v=="function"?v(p):v;function g(v,x,T=""){t(".title").textContent=v,t(".hint").textContent=x,e.dataset.tone=T}function E(){const v=_();g(m(v.title),m(v.hint)+(v.reps>1?`  (${o}/${v.reps})`:""));const x=m(v.show),T=t(".glyph");T.dataset.show=x;const P=d!=="buttons"?"":i.touch?{fore:"Fore",back:"Back",lob:"Lob",smash:"Smash",side:"◀ ▶"}[x]:{fore:"Right click",back:"Left click",lob:"W",smash:"S",side:"◀ ▶"}[x];T.classList.toggle("key",!!P),t(".glyph b").textContent=P||"",t(".dots").innerHTML=s.map((U,L)=>`<i class="${L<r?"done":L===r?"now":""}"></i>`).join("")}const S=(v,x)=>{u=v,h=x};function y(){c=l=!1,p.side=o%2?-1:1,E();const v=_();i.feed(v.feed==="mix"?o%2?"short":"high":v.feed)}function D(){n=!1,e.hidden=!0,h=null,document.body.classList.remove("lesson")}function C(v){n&&(dy(),D(),i.done(v))}t("button").onclick=()=>C(!0);function R(v,x){l=!0,a=!0,g(v,x,"bad"),S(2,y)}function A(){l=!0,a=!1,o++;const v=_();g(o>=v.reps?"Nice.":"Yes. Again.",v.reps>1?`${o}/${v.reps}`:"","good"),S(1.4,()=>{if(o<v.reps)return y();if(r===s.length-1)return C(!1);r++,o=0,y()})}function M(v,x){return g(v,x,"bad"),f=1.6,!1}return{get on(){return n},start(v){n=!0,d=v,s=py(v,i.touch),r=o=0,a=c=l=!1,h=null,p.side=1,p.hand="fore",e.hidden=!1,document.body.classList.add("lesson"),E()},stop:D,feed:()=>_().feed==="mix"?o%2?"short":"high":_().feed,allow({shot:v,aim:x,side:T}){const P=_();return!n||l||P.id==="serve"?!0:P.sides&&T&&T!==p.hand?M("Other side",`This one is your ${p.hand==="back"?"backhand":"forehand"}.`):P.fake&&!i.faked()?d==="swipe"?M("Keep holding","Drag down, then pull back when told."):v!=="smash"?M("Arm the smash first",i.touch?"Tap Smash, then hold a hit button.":"Press S, then hold a hit button."):!0:P.want&&d!=="tap"&&!P.fake&&v!==P.want?M("Not that one",m(P.title)+"."):P.aim&&d!=="buttons"&&x*p.side<.55?M("Onto the gold ring",p.side>0?"It is on the right.":"It is on the left."):(c=!0,!0)},pace(){if(!n)return 1;const v=_(),x=i.pending();let T=!1;if(x&&x.k===0&&!x.serve&&!l&&(v.stop||a)){const P=v.fake||d==="tap"?.2:v.want?.3:v.timing&&d==="buttons"?.14:.2,U=!v.aim||d!=="buttons"||i.aim()*p.side>=.55;T=x.t-i.clock()<=P&&!(v.fake?i.faked():c&&U)}return e.classList.toggle("stopped",T),T?0:v.slow||.85},hit(v){if(!n||l)return;const x=_();if(!v)return R("Too late",d==="buttons"?"Press sooner.":"Touch sooner, let go as the ring closes.");if(x.id==="serve")return A();if(v.wrong)return R("Other side","Use the other hit button.");if(x.fake)return v.fake?A():R("That one was not a fake","Switch just before you hit.");if(x.want&&!my[x.want].includes(v.style))return R("Not quite",m(x.title)+".");if(x.aim&&v.flight.landing.x*p.side<.8)return R("Just off the ring","Aim further over.");if(x.timing&&v.grade==="plain")return R("Too early","Wait until the ring is nearly closed.");A()},goal(v){return!n||l||!_().aim?null:{x:p.side*i.wide()*.8,z:v??-4.2}},teach(){if(!n||l||d!=="buttons")return[];const v=_();return v.id==="serve"?["fore"]:v.sides?[p.hand]:v.want?i.armed()===v.want?["fore","back"]:[v.want]:v.fake?i.armed()==="smash"?i.held()?["drop"]:["fore","back"]:["smash"]:["fore","back"]},frame(v){if(!n)return;const x=i.pending();if(_().sides&&!l&&x&&x.k===0&&!x.serve&&x.sfx){const T=x.sfx==="-bh"?"back":"fore";T!==p.hand&&(p.hand=T,E())}if(h&&(u-=v)<=0){const T=h;h=null,T()}else f>0&&(f-=v)<=0&&!l&&E()}}}const vr={perfect:{glow:16723837,core:16775106,width:.25,time:.19,alpha:.95},smash:{glow:16741399,core:16773544,width:.22,time:.17,alpha:.92},drive:{glow:1227246,core:16777215,width:.13,time:.15,alpha:.8},high:{glow:5209599,core:16777215,width:.11,time:.3,alpha:.68},soft:{glow:1690011,core:16777215,width:.085,time:.26,alpha:.66}},_y=i=>i.style==="smash"?i.perfect?vr.perfect:vr.smash:/drive/.test(i.style)?vr.drive:/clear|lift|serve|lob/.test(i.style)?vr.high:vr.soft;function Vu(i,e){const t=new Rt,n=[];for(let r=0;r<e;r++){const o=2*r;n.push(o,o+1,o+2,o+2,o+1,o+3)}t.setIndex(n),t.setAttribute("position",new Lt(new Float32Array(6*(e+1)),3)),t.setAttribute("color",new Lt(new Float32Array(8*(e+1)),4));const s=new mt(t,new Dt({vertexColors:!0,transparent:!0,depthWrite:!1,side:Xt}));return s.frustumCulled=!1,s.renderOrder=8,i.add(s),{mesh:s,n:e}}const Gu=i=>{const e=new mt(new Xr(.74,1,40),new Dt({color:16777215,transparent:!0,depthWrite:!1,side:Xt}));return e.renderOrder=9,e.visible=!1,i.add(e),e};function Wu(i,e){const t=new Rt;t.setAttribute("position",new Lt(new Float32Array(6*e),3));const n=new If(t,new ia({color:16774328,transparent:!0,depthWrite:!1}));return n.frustumCulled=!1,n.renderOrder=11,i.add(n),n}function vy(i){const e=Vu(i,26),t=Vu(i,26),n=[0,1,2].map(()=>Gu(i)),s=Gu(i),r=Wu(i,16),o=Wu(i,7),a=new je;function c(l,h,u,f,d,p,_){const m=l.mesh.geometry.attributes.position,g=l.mesh.geometry.attributes.color;a.set(f);for(let E=0;E<=l.n;E++){const S=E/l.n,y=h(S),C=h(Math.max(0,S-.02)).clone().sub(h(Math.min(1,S+.02))).cross(u.position.clone().sub(y)).normalize(),R=Math.max(1,u.position.distanceTo(y)/11),A=d*R*(_?.3+.7*Math.sin(Math.PI*Math.min(1,.18+S*.82)):1)*(1-S)**.6/2;for(let M=0;M<2;M++){const v=y.clone().addScaledVector(C,M?A:-A);m.setXYZ(2*E+M,v.x,v.y,v.z),g.setXYZW(2*E+M,a.r,a.g,a.b,p*(1-S)**1.25)}}m.needsUpdate=g.needsUpdate=!0}return(l,h,u)=>{const{age:f,shot:d}=l,p=d.flight;for(const D of[e.mesh,t.mesh,r,o,s,...n])D.visible=!1;if(!u)return;const _=_y(d),m=d.style==="smash",g=p.sample(f).p.distanceTo(p.sample(Math.max(0,f-.02)).p)/.02,E=Math.min(f,_.time*$.trailScale);if(E>.004){const D=R=>p.sample(f-E*R).p,C=Ye(g/7,.45,1);e.mesh.visible=t.mesh.visible=!0,c(e,D,h,_.glow,_.width*$.trailScale,_.alpha*C,!0),c(t,D,h,_.core,_.width*$.trailScale*.34,C,!1)}if(!m&&f<.17){const D=f/.17;s.visible=!0,s.position.copy(d.start),s.quaternion.copy(h.quaternion),s.scale.setScalar(.08+.3*$e(D)),s.material.color.set(_.core),s.material.opacity=.9*(1-D)}if(!m)return;n.forEach((D,C)=>{const R=.028+.05*C,A=(f-R)/.24;if(A<0||A>=1)return;const M=p.sample(R).p,v=p.sample(R+.02).p;D.visible=!0,D.position.copy(M),D.lookAt(v),D.scale.setScalar((.14+.5*$e(A))*(1-.18*C)),D.material.color.set(C===1?16777215:_.glow),D.material.opacity=.85*(1-A)});const S=Je(1,0,0).applyQuaternion(h.quaternion),y=Je(0,1,0).applyQuaternion(h.quaternion);if(f<.22){const D=f/.22,C=r.geometry.attributes.position,R=C.count/2;for(let A=0;A<R;A++){const M=A/R*Math.PI*2+A%3*.17,v=(A%2?.55:.9)*(1-(1-D)**3),x=S.clone().multiplyScalar(Math.cos(M)).addScaledVector(y,Math.sin(M)),T=d.start.clone().addScaledVector(x,.1+v*.55),P=d.start.clone().addScaledVector(x,.16+v);C.setXYZ(2*A,T.x,T.y,T.z),C.setXYZ(2*A+1,P.x,P.y,P.z)}C.needsUpdate=!0,r.visible=!0,r.material.opacity=1-D*D}if(f>.03&&g>11){const D=o.geometry.attributes.position;for(let C=0;C<D.count/2;C++){const R=C*2.4,A=.09+.035*(C%3),M=S.clone().multiplyScalar(Math.cos(R)*A).addScaledVector(y,Math.sin(R)*A),v=p.sample(Math.max(0,f-.008*(C%4))).p.clone().add(M),x=p.sample(Math.max(0,f-.05-.011*(C%3))).p.clone().add(M);D.setXYZ(2*C,v.x,v.y,v.z),D.setXYZ(2*C+1,x.x,x.y,x.z)}D.needsUpdate=!0,o.visible=!0,o.material.opacity=.8*Ye((g-11)/14)}}}function xy(){const i=[[new Ws(.015,12,8),16764470],[new Bn(.016,.014,.009,14).translate(0,.01,0),Ki],[new Bn(.029,.013,.046,16,1,!0).translate(0,.037,0),16776160],[new $s(.031,.002,5,16).rotateX(Math.PI/2).translate(0,.069,0),Ki]];for(let e=0;e<12;e++){const t=new Ws(1,5,4).scale(.009,.028,.002);i.push([t.rotateX(.34).translate(0,.05,.024).rotateY(e*Math.PI/6),e%2?16777215:14281471])}return $f(i)}const Lo=(i,e)=>new mt(new Xr(e,1,44),new Dt({transparent:!0,depthWrite:!1,color:i,side:Xt}));function yy(i,e){const t=new Rt;t.setAttribute("position",new Lt(new Float32Array(3*i),3));const n=new sa(t,new ia({transparent:!0,depthWrite:!1,color:e}));return n.frustumCulled=!1,n}function My(i){const e=xy(),t=Ho(.33,.33,.74),n=yy(2,16774320),s=Lo(16768834,.86),r=Lo(Ki,.7),o=Lo(16775079,.865),a=Lo(16776675,.932);i.add(e,t,n,s,r,a,o);const c=vy(i);e.material.transparent=!0,e.material.depthTest=!1,e.renderOrder=12;for(const h of[s,r,a])h.rotation.x=-Math.PI/2;o.renderOrder=9;const l=new xt().setFromAxisAngle(Je(0,0,1),1.75);return function(u,f,d,p){const{p:_,age:m,shot:g}=u,E=g.flight;if(e.position.copy(_),e.quaternion.copy(E1(E,m,g.incoming)),e.scale.setScalar($.shuttleScale*Math.max(.84,f.position.distanceTo(_)/11)),u.over&&(e.quaternion.slerp(l,$e((u.sinceEnd-.12)/.3)),e.position.y=Math.max(_.y,.04*$e((u.sinceEnd-.12)/.3))),t.position.copy(_).setY(.014),t.material.opacity=.8-.045*_.y,n.visible=p&&_.y>$.highLine,n.visible){const y=n.geometry.attributes.position;y.setXYZ(0,_.x,.03,_.z),y.setXYZ(1,_.x,_.y-.1,_.z),y.needsUpdate=!0,n.material.opacity=.43*$e((_.y-$.highLine)/.7)}const S=Ye(m/g.dt);for(const y of[s,r,a])y.visible=p&&!u.over&&m>=0,y.position.copy(E.landing).setY(y===r?.009:.013),y.scale.setScalar(y===r?.247:y===a?.237+.27*(1-S):.229),y.material.opacity=y===a?.66:.9;o.visible=d&&g.style==="smash"&&m>=0&&m<$.ring&&!u.over,o.visible&&(o.position.copy(g.start),o.quaternion.copy(f.quaternion),o.scale.setScalar(.16+$.ringSize*$e(m/$.ring)),o.material.opacity=1-m/$.ring),c(u,f,d&&m>=0&&!u.over)}}function Sy(i){const e=(c,l)=>{const h=new mt(c,new Dt({color:l,transparent:!0,depthWrite:!1,side:Xt}));return h.rotation.x=-Math.PI/2,h.visible=!1,h.renderOrder=8,i.add(h),h},t=[16774840,16765503,16742981].map(c=>e(new Xr(.86,1,48),c)),n=e(new Ml(1,32),16777215),s=new Lf(new bl(.055),new Dt({transparent:!0,depthWrite:!1}),44),r=[16765503,16739658,7130367,16774883].map(c=>new je(c));for(let c=0;c<s.count;c++)s.setColorAt(c,r[c%4]);s.frustumCulled=!1,s.visible=!1,i.add(s);const o=new wt,a=[...t,n,s];return(c,l,h)=>{for(const u of a)u.visible=!1;if(!(c<0||c>1.5)){for(let u=0;u<t.length;u++){const f=t[u],d=(c-.07*u)/(.42+.1*u);d<0||d>=1||(f.visible=!0,f.position.set(l.x,.02+.002*u,l.z),f.scale.setScalar(.12+(1.15+.45*u)*h*(1-(1-d)**3)),f.material.opacity=(1-d)*.95)}c<.13&&(n.visible=!0,n.position.set(l.x,.025,l.z),n.scale.setScalar(.2+.6*h*c/.13),n.material.opacity=.9*(1-c/.13)),s.visible=!0,s.material.opacity=Ye((1.5-c)/.6);for(let u=0;u<s.count;u++){const f=u*2.39996,d=(.55+.11*(u%9))*h,p=(2.1+.33*(u%7))*h,_=Math.min(c,2*p/9.8);o.position.set(l.x+Math.cos(f)*d*_*1.7,.04+p*_-4.9*_*_,l.z+Math.sin(f)*d*_*1.7),o.rotation.set(f+_*9,_*13,f),o.scale.setScalar(h>1?1.5:u<30||h>.8?1:0),o.updateMatrix(),s.setMatrixAt(u,o.matrix)}s.instanceMatrix.needsUpdate=!0}}}let Ut,il,oi;function rc(i){if(i&&!Ut){Ut=new AudioContext,oi=Ut.createGain(),oi.connect(Ut.destination),il=Ut.createBuffer(1,Ut.sampleRate,Ut.sampleRate);const e=il.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}Ut&&(i&&Ut.resume(),oi.gain.value=i?$.volume:0)}function Et(i,e,t,n,s=0,r=!1){const o=Ut.currentTime+s,a=r?Ut.createBufferSource():Ut.createOscillator(),c=Ut.createGain();let l;r?(a.buffer=il,l=Ut.createBiquadFilter(),l.type="bandpass",a.connect(l).connect(c)):a.connect(c);const h=(l||a).frequency;h.setValueAtTime(i,o),h.exponentialRampToValueAtTime(e,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(n,o+.004),c.gain.exponentialRampToValueAtTime(1e-4,o+t),c.connect(oi),a.start(o),a.stop(o+t)}function by(){!Ut||!oi.gain.value||(Et(124,48,.24,.63),Et(640,1310,.144,.13,.048),Et(1820,1090,.15,.24,.072,!0))}function Ey(i,e){if(!Ut||!oi.gain.value)return;const t=i.style==="smash";if(Et(4500,950,t?.19:.106,t?2.3:.85,0,!0),Et(t?510:830,155,.085,t?.66:.24),i.perfect&&Et(1568,1568,.26,.23,.039),i.motion.clip.stretch&&(Et(130,53,.28,.7),Et(770,1320,.18,.19,.04)),e>=$.gather){const n=Math.min(.57,.054*(e-$.gather+1));Et(670,930,.91,n,.09,!0),Et(920,560,.79,n,.23,!0)}}let Xu=0;function wy(i,e){if(!(!Ut||!oi.gain.value||Ut.currentTime-Xu<.07)&&(Xu=Ut.currentTime,Et(230,85,.075,.5*e,0,!0),i)){const t=1800+Math.random()*900;Et(t,t*1.32,.07,.11*e,.006),Et(t*1.02,t*1.4,.05,.06*e,.045)}}function oc(i){if(!(!Ut||!oi.gain.value||i<3))if(i===3)Et(7200,1800,.065,1.6,0,!0),Et(185,42,.31,.95,.105),Et(1200,220,.25,1.1,.12,!0);else{Et(98,29,.54,1.3),Et(460,82,.33,1.5,.015,!0);for(let e=0;e<3;e++)Et(3200-e*640,610,.09,.65-e*.15,.075+e*.052,!0)}}function qu(i){!Ut||!oi.gain.value||(Et(240,60,.16,1.1),Et(2600,420,.12,1.4,0,!0),i?(Et(560,900,1.1,.62,.12,!0),Et(980,620,1.25,.5,.34,!0),Et(523,523,.18,.2,.3),Et(659,659,.18,.2,.43),Et(784,784,.42,.24,.56)):(Et(330,277,.3,.26,.42),Et(262,165,.62,.3,.74)))}const Ty=.135,Ay=1.2,Hr=Math.PI*2,ac=[0,.24,.34,.54,1.1],Ry=[0,.018,.045,.115,.14],Cy=[0,0,.022,.055,.05],Dr="#121432",wi="#fff6e3",Ps="#ff5036",Ur="#ffd23f";function Py(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle=Ur,e.fillRect(0,0,128,128),e.fillStyle=Ps,e.beginPath(),e.arc(64,64,59,0,Hr),e.fill(),e.fillStyle=wi,e.beginPath(),e.arc(75,54,60,0,Hr),e.fill();const t=new Wr(i);return t.colorSpace=Ot,new Hv({matcap:t,fog:!1,toneMapped:!1})}function Ly(){const i=document.createElement("canvas");i.width=i.height=384;const e=i.getContext("2d");e.translate(192,192);let t=11;const n=()=>(t=t*16807%2147483647)/2147483647;function s(o,...a){e.fillStyle=o,e.beginPath(),e.moveTo(a[0],a[1]);for(let c=2;c<a.length;c+=2)e.lineTo(a[c],a[c+1]);e.fill()}for(let o=0;o<10;o++){e.rotate(Hr/10);const a=112+n()*72,c=12+n()*13,l=10+n()*20;s(Dr,0,-34,57,-12,80,-l,74,-9,a,6,69,4,50,c,0,32),s(Dr,49,9,83,10,a*.77,45,77,21),s(Ps,4,-12,55,-7,72,-19,66,-4,a*.83,4,57,0,24,16),s(Ur,19,-7,57,-4,45,4),s(wi,73,4,a,6,84,9),s(Dr,97,-22,118,-31,104,-14)}const r=new Wr(i);return r.colorSpace=Ot,r}function Iy(i,e,t,n){const s=document.createElement("canvas");s.id="impact",s.hidden=!0,t.domElement.after(s);const r=s.getContext("2d"),o=new mt(new An(3.25,3.25).rotateX(-Math.PI/2),new Dt({map:Ly(),transparent:!0,depthWrite:!1}));o.visible=!1,o.renderOrder=7,i.add(o);const a=Py(),c=new je(Dr),l=[],h=new k,u=new k,f=new k,d={shake:0,zoom:0};let p=0,_=0,m=0,g=-9,E=1,S=!1;const y=()=>(E=E*16807%2147483647)/2147483647;function D(x,T,P,U,L,O,z,B){const ce=Math.hypot(P,U);r.fillStyle=z,r.beginPath();for(let le=0;le<O;le++){const ae=(le+y()*.8)/O*Math.PI*2,ge=(.004+y()*.016)*B,Ae=L*(1+y()*1.5);r.moveTo(x+Math.cos(ae-ge)*ce,T+Math.sin(ae-ge)*ce),r.lineTo(x+Math.cos(ae)*Ae,T+Math.sin(ae)*Ae),r.lineTo(x+Math.cos(ae+ge)*ce,T+Math.sin(ae+ge)*ce)}r.fill()}function C(x,T,P){r.fillStyle=P;for(let U=0;U<2;U++){r.beginPath(),r.arc(0,0,x,.12,2.94);const L=x*(1-T);r.bezierCurveTo(-x*.89,L*.71,-x*.49,L,0,L),r.bezierCurveTo(x*.52,L,x*.94,L*.65,x*Math.cos(.12),x*Math.sin(.12)),r.fill(),r.rotate(Math.PI)}}function R(x){r.scale(x,x);for(let T=0;T<14;T++){const P=T===0?2.45:T===7?1.6:.55+y()*.66;r.fillStyle=T%2?Ps:Ur,r.beginPath(),r.moveTo(0,-.17),r.lineTo(P,0),r.lineTo(0,.17),r.fill(),r.rotate(Hr/14)}r.fillStyle=wi,r.beginPath(),r.moveTo(-1.1,0),r.lineTo(-.12,-.1),r.lineTo(0,-.83),r.lineTo(.11,-.09),r.lineTo(1.95,0),r.lineTo(.11,.09),r.lineTo(0,.83),r.lineTo(-.12,.1),r.fill()}function A(x){x.visible&&(x.visible=!1,l.push(x))}function M(){l.length=0;const x=n();e:for(const U of i.children){for(const L of x)if(L.group===U)continue e;A(U)}for(const U of x)for(const L of U.group.children)L!==U.mesh&&L!==U.bat&&!L.isBone&&A(L);const{background:T,overrideMaterial:P}=i;i.background=c,i.overrideMaterial=a,t.render(i,e),i.background=T,i.overrideMaterial=P;for(const U of l)U.visible=!0}function v(x){const T=t.domElement.clientWidth,P=t.domElement.clientHeight,U=Math.min(window.devicePixelRatio||1,1.5);(s.width!==Math.round(T*U)||s.height!==Math.round(P*U))&&(s.width=Math.round(T*U),s.height=Math.round(P*U)),s.hidden=!1,r.setTransform(U,0,0,U,0,0),r.clearRect(0,0,T,P),f.copy(h).project(e);const L=T*(1+f.x)/2,O=P*(1-f.y)/2,z=Math.min(T,P);f.copy(u).project(e);const B=Math.atan2(P*(1-f.y)/2-O,T*(1+f.x)/2-L);if(E=977,x){D(L,O,T,P,z*.23,58,"#373467",1.65),D(L,O,T,P,z*.17,32,Ps,.72),D(L,O,T,P,z*.14,44,Ur,.32),r.translate(L,O),r.rotate(B),C(z*.125,.22,Ps),C(z*.125,.09,wi),R(z*.105);return}const ce=Ye((_-m)/(ac[p]-m)),le=1-(1-ce)**3;r.globalAlpha=1-ce,p>1&&D(L,O,T,P,z*(.29+.28*le),p===3?48:26,wi,p===3?.65:.38),r.translate(L,O),r.rotate(B),r.scale(.74,1);const ae=z*(.035+.115*p*le);if(C(ae,.22*(1-ce),Dr),C(ae,.15*(1-ce),p===1?wi:Ur),p>1){C(ae*.84,.054*(1-ce),wi);for(let ge=0;ge<16;ge++){r.rotate(Hr/16);const Ae=ae*(.86+y()*.56);r.fillStyle=ge%3?wi:Ps,r.beginPath(),r.moveTo(Ae,0),r.lineTo(Ae-ae*.19,-ae*.018),r.lineTo(Ae-ae*.13,ae*.02),r.fill()}}r.globalAlpha=1}return{play(x,T,P,U=!1,L=!1){const O=performance.now()/1e3;return(x===3||L)&&O-g<Ay&&(L=!1,x=Math.min(x,2)),(x===3||L)&&(g=O),m=x===3?Ty:L?.085:0,p=x,_=0,S=U,h.copy(T),u.copy(P||T),x===4&&(o.position.set(T.x,.012,T.z),o.rotation.y=T.x*3.1),p},clear(){p=0,o.visible=!1,s.hidden=!0,document.body.classList.remove("beat")},kick(){const x=_-m;return d.shake=x>0?Ry[p]*Math.sin(56*x)*Math.exp(-x*11):0,d.zoom=Cy[p]*Math.exp(-Math.max(0,x)*8),d},pace:()=>!S&&p===4&&_<.55?.5:1,get floorAge(){return p===4?_:-1},get origin(){return h},render(x,T){const P=p>0&&_<m;document.body.classList.toggle("beat",P),o.visible=p===4,o.visible&&(o.material.opacity=Ye((ac[4]-_)/.35),o.scale.setScalar(1-.7*(1-Ye(_/.115))**3)),P?M():t.render(i,e),p&&p!==4?v(P):s.hidden=!0,_+=S?T:x,_>=ac[p]&&(p=0)}}}const Ts={vikram:"Vikram",callum:"Callum",meena:"Meena",keiko:"Keiko"},Gi=Object.keys(Ts),Yu={clear:"High",lift:"Lob",drop:"Drop",smash:"Smash",drive:"Drive",net:"Net",block:"Soft"};async function Dy(){const{scene:i,camera:e,renderer:t}=M1(!0),n=new URLSearchParams(location.search),s=["vikram","callum","keiko","meena"],r=(X,de)=>{const Le=s.indexOf(de);Le<0||(s[Le]=s[X],s[X]=de)};["you","rival","partner"].forEach(X=>{const de=n.get(X);Gi.includes(de)&&r({you:0,rival:1,partner:2}[X],de)});let o=n.has("noob");const a=["swipe","tap","buttons"],c=()=>{try{return localStorage.getItem("ob-controls")}catch{return null}};let l=[n.get("controls"),c(),Ei?"swipe":"buttons"].find(X=>a.includes(X));const h=Math.max(1,Math.min(30,Math.round(+n.get("to"))||11)),u=h+4,f=new Map,d=(X,de)=>{const Le=X+(de?"-far":"");return f.has(Le)||f.set(Le,y1(i,X,de,!Ei).then(fe=>(fe.group.rotation.y=de?0:Math.PI,i.remove(fe.group),fe)).catch(fe=>{throw f.delete(Le),fe})),f.get(Le)};let p=[];async function _(X){const de=await Promise.all(Array.from({length:X},(Le,fe)=>d(s[fe],Ct[fe]>0)));for(const Le of p)i.remove(Le.group);for(const Le of de)i.add(Le.group);p=de}await _(2),await document.fonts.load("600 18px Fredoka");const m=iy(i),g=My(i),E=Sy(i),S=Iy(i,e,t,()=>p);let y=null;const D=ry(e,t.domElement),C=ly(e,t.domElement);let R="watch",A,M,v=0,x=0,T=0,P=0,U=[0,0],L=!0,O=0;const z=[0,0,0,0];let B=new Map,ce=0,le,ae=0,ge=[0,1],Ae=!1,ee=null,J=!1,te=null,Y=null,K=null,ne=null,me=!1;const Te={fx:!matchMedia("(prefers-reduced-motion: reduce)").matches,sound:!1,aids:!0,slow:!1,player:n.has("player")},Ee=()=>{const X=R!=="watch";D.on=X,C.on=!X&&Te.player,document.body.classList.toggle("playing-view",X||Te.player),document.body.classList.toggle("live",X)},ve=()=>{v=A.begin,x=T=P=0,z.fill(0),ee=te=Y=ne=null,J=!1,Ie("call").hidden=!0,y=null,S.clear()},F=()=>o?A1:T1;function Re(X){const de=(X%F().length+F().length)%F().length,Le=(o?"n":"r")+de;return B.has(Le)||B.set(Le,C1(p.map(fe=>fe.body),F()[de])),B.get(Le)}function Pe(X){ce=X,A=Re(X),M=Fu(e,{hits:[{flight:{peak:Math.max(A.peak,7.4)}}]}),ve()}const Fe=X=>(X+2)%4;function N(){const X=b.on?b.feed():null;b.on&&(ae=X?1:0);const de=ae%2,Le=U[de]%2,fe=1-de,yt=R==="doubles"?Le?Fe(ge[fe]):ge[fe]:fe;A=D1(le,{server:ae,receiver:yt,score:U,level:o?2.2:1,drill:b.on,high:X?X==="high":void 0,human:Mt=>Mt===0,armed:Mt=>Mt===0?ee:null,disguise:Mt=>Mt===0&&l!=="buttons",auto:Mt=>Mt===0&&l==="tap",timing:()=>l==="buttons"?null:{perfect:.145,good:.31,held:"plain"}}),M=Fu(e,{hits:[{flight:{peak:A.peak}}],wide:le.wide,buttons:l==="buttons"}),ve()}function q(){const X=A.winner<0?0:1,de=ae%2;R==="doubles"?X===de?ge[X]=Fe(ge[X]):ae=U[X]%2?Fe(ge[X]):ge[X]:ae=X,N()}const V=()=>Math.max(...U)>=u||Math.max(...U)>=h&&Math.abs(U[0]-U[1])>=2;async function w(X){const de=X==="doubles"?4:2;Ie("loading").hidden=!1;try{await _(de)}finally{Ie("loading").hidden=!0}R=X,U=[0,0],B=new Map,Ae=!1,m.lines(R==="doubles"),D.names(R==="doubles"),R==="watch"?Pe(0):(le=P1(p.map(Le=>Le.body),R==="doubles"),ae=0,ge=[0,1],N()),Ee()}const b=gy({touch:Ei,pending:()=>A.pending,clock:()=>v,wide:()=>le.wide,armed:()=>ee,faked:()=>J,held:()=>te,aim:()=>et.aim(),feed:()=>{me=!1,N()},done(X){Ae=!0,Ie("m-back").hidden=!0,xe(!0,X?"Lesson skipped. Learn to play is here whenever you like.":"That is every shot. Now play a game.")}});async function H(){ue||(b.start(l),await _e("singles"))}const W={swipe:()=>"One thumb, anywhere. <b>Hold and drag:</b> up = high, down = smash, level = soft. Left or right aims the target. <b>Let go</b> as the ring closes.<br><b>Fake:</b> drag down, then pull back level just before contact.",tap:()=>"Easiest: <b>the shot is chosen for you</b>. Tap as the ring closes; good timing smashes a high one. Tap the left, middle or right of the screen to aim.",buttons:()=>Ei?"Hold <b>Back</b> or <b>Fore</b>, let go as the ring closes, slide to aim. Lob, Drop and Smash on the left.<br><b>Fake:</b> arm Smash, then tap Drop just before contact.":"<b>Mouse</b> left = backhand, right = forehand: hold, let go as the ring closes. <b>W</b> lob, <b>A</b> drop, <b>S</b> smash, mouse or arrows aim.<br><b>Fake:</b> arm Smash, then hit Drop just before contact. <b>Pad</b> LB/RB swing, Y X A shots."};for(const X of a)Ie("c-"+X).onclick=()=>{l=X;try{localStorage.setItem("ob-controls",X)}catch{}ee=te=Y=ne=null,J=!1,b.stop(),R!=="watch"&&(Ae=!0,Ie("m-back").hidden=!0),j()};function j(){Ie("m-you").textContent="You: "+Ts[s[0]],Ie("m-rival").textContent="Rival: "+Ts[s[1]],Ie("m-partner").textContent="Partner: "+Ts[s[2]],Es(Ie("m-rookie"),o),Ie("m-rookie").textContent=o?"Rookie rivals: on":"Rookie rivals: off",Es(Ie("noob"),o),Ie("noob").textContent=o?"Noob player: on":"Noob player: off",Ie("you").textContent="You: "+Ts[s[0]],Ie("rival").textContent="Rival: "+Ts[s[1]];for(const de of a)Es(Ie("c-"+de),l===de);Ie("m-how").innerHTML=W[l]();const X=!fy();Ie("m-learn").className=X?"big gold":"",Ie("m-singles").className=Ie("m-doubles").className=X?"big":"big gold",Ie("m-learn-row").className=X?"row":"row small",Ie("m-how").hidden=X}let ie=!1;function xe(X,de){X&&Ie("menu").hidden?(ie=L,L=!1):!X&&!Ie("menu").hidden&&(L=!0),Ie("menu").hidden=!X,Ie("m-result").textContent=de||"First to "+h+", win by two.",Ie("m-back").hidden=R==="watch"||Ae,document.body.classList.toggle("lesson",b.on&&!X),_r(Ie("play"),L),j()}let ue=!1;async function _e(X){if(!ue){ue=!0;try{await w(X),xe(!1),L=!0,_r(Ie("play"),!0)}catch(de){console.error(de),Ie("m-result").textContent="That did not load. Try again."}ue=!1}}const We=()=>{var X,de,Le;Ei&&!document.fullscreenElement&&((Le=(de=(X=document.documentElement).requestFullscreen)==null?void 0:de.call(X,{navigationUI:"hide"}))==null||Le.catch(()=>{}))},he=X=>{var de,Le;Ei&&((de=navigator.userActivation)==null?void 0:de.hasBeenActive)!==!1&&((Le=navigator.vibrate)==null||Le.call(navigator,X))};Ie("m-singles").onclick=()=>{ye(!0),We(),b.stop(),_e("singles")},Ie("m-doubles").onclick=()=>{ye(!0),We(),b.stop(),_e("doubles")},Ie("m-learn").onclick=()=>{ye(!0),We(),H()},document.addEventListener("visibilitychange",()=>{document.hidden&&R!=="watch"&&Ie("menu").hidden&&!Ae&&xe(!0)}),Ie("m-watch").onclick=()=>{b.stop(),_e("watch")},Ie("m-back").onclick=()=>{xe(!1),L=ie||!0,_r(Ie("play"),L)},Ie("m-rookie").onclick=()=>{o=!o,j()},["you","partner","rival"].forEach(X=>Ie("m-"+X).onclick=()=>{const de={you:0,rival:1,partner:2}[X];r(de,Gi[(Gi.indexOf(s[de])+1)%Gi.length]),R!=="watch"&&(Ae=!0,Ie("m-back").hidden=!0),j()}),Ie("menubtn").onclick=()=>xe(Ie("menu").hidden||Ae);function ye(X){Te.sound=X,Es(Ie("sound"),X),rc(Te.sound&&Te.fx)}function De(){Ie("menu").hidden&&(L=!L,_r(Ie("play"),L))}Ie("play").onclick=De,_r(Ie("play"),!0);for(const X in Te){const de=Ie(X);Es(de,Te[X]),de.onclick=()=>{Te[X]=!Te[X],Es(de,Te[X]),X==="player"&&Ee(),(X==="sound"||X==="fx")&&rc(Te.sound&&Te.fx)}}Ie("noob").onclick=()=>{o=!o,j(),B=new Map,U=[0,0],Pe(0)},["you","rival"].forEach((X,de)=>Ie(X).onclick=async()=>{if(ue)return;ue=!0;const Le=[...s];r(de,Gi[(Gi.indexOf(s[de])+1)%Gi.length]);try{await _(2),j(),B=new Map,U=[0,0],Pe(0)}catch(fe){s.splice(0,4,...Le),console.error(fe)}ue=!1});const Be=()=>R!=="watch"&&Ie("menu").hidden&&L,Se=()=>{const X=A.pending;return X&&X.k===0&&!X.serve?X:null},ze=X=>X.sfx==="-bh"?"back":"fore";function ke(){const X=Se();if(!(!ne||!X)){if(X.press||A.press(0,ze(X),ne.aim),ne.for!==X&&(ne.for=X,ne.sent=null),ne.sent!==ne.shot){ne.sent=ne.shot;const de=A.arm(0,ne.shot);J=de==="fake",ee=de?"smash":ne.shot,de==="late"&&D.grade("Too late to fake",null,{bad:!0})}A.aim(0,ne.aim)}}const et=uy({active:Be,scheme:()=>l,pause:()=>{R!=="watch"&&De()},start(X,de){if(!Be())return;l==="tap"&&D.finger(de);const Le=Se();if(b.on&&!Le&&!(A.waiting&&A.server===0)){me=!0;return}if(b.on&&Le&&l==="tap"&&!b.allow({aim:X})){me=!0;return}Le?Le.press||A.press(0,ze(Le),X):A.waiting&&A.server===0||(Y={side:null,aim:X,at:performance.now(),released:!1})},drag(X,de,Le,fe){Be()&&(ne={for:null,sent:null,...ne,shot:X,aim:de,from:Le,to:fe},ke())},gesture(X,de){const Le=ne;if(ne=null,!Be())return;if(me){me=!1;return}if(A.waiting&&A.server===0){ee=X==="lob"?"lob":null,A.press(0,"fore",de);return}const fe=Se();if(!fe){Y&&(Y.released=!0,ee=X);return}Le&&(ne={...Le,shot:X,aim:de},ke(),ne=null),!(b.on&&l==="swipe"&&!b.allow({shot:X,aim:de}))&&(fe.press||A.press(0,ze(fe),de),A.release(0,fe.press,de))},press(X,de){Be()&&(b.on&&!(A.waiting&&A.server===0)&&(!Se()||!b.allow({shot:ee,aim:de,side:X}))||(te=X,Se()||A.waiting&&A.server===0?A.press(0,X,de):Y={side:X,aim:de,at:performance.now(),released:!1}))},release(X,de){R!=="watch"&&(te===X&&(te=null),(Y==null?void 0:Y.side)===X&&(Y.released=!0),A.release(0,X,de))},aim(X){R!=="watch"&&A.aim(0,X)},shot(X){if(!Be())return;const de=Se();if(de&&ee==="smash"&&X==="drop"&&de.zone==="over"){const Le=A.arm(0,"drop");if(Le==="fake"){J=!0;return}if(Le==="late"){D.grade("Too late to fake","fore",{bad:!0});return}ee="drop";return}ee=X&&ee!==X?X:null,J=!1,de&&A.arm(0,ee)}});window.addEventListener("keydown",X=>{if(!(X.repeat||X.target.matches("input"))){if(X.code==="Escape"&&!Ie("menu").hidden&&!Ie("m-back").hidden)return Ie("m-back").onclick();R==="watch"&&(X.code==="KeyV"&&Ie("player").click(),X.code==="KeyN"&&Ie("noob").click(),!X.target.matches("button,summary")&&["Space","KeyP","Escape"].includes(X.code)&&(De(),X.preventDefault()))}}),_x(X=>{if(X==="volume"&&rc(Te.sound&&Te.fx),R!=="watch")return;const de=B;try{B=new Map,Pe(0),U=[0,0],Ie("loading").hidden=!0}catch{return B=de,Ie("loading").textContent="Unreachable return. Previous value restored.",Ie("loading").hidden=!1,setTimeout(()=>{Ie("loading").hidden=!0},1800),!1}});const G=(X,de,Le,fe=!1)=>{Ie("call").classList.toggle("boom",fe),Ie("word").textContent=X,Ie("speed").textContent=de,Ie("call").classList.toggle("big",Le),Ie("call").hidden=!1,O=v},Me={perfect:"Perfect",good:"Good",plain:"OK"};function oe(X){const{fx:de}=Te,Le=R!=="watch";if(X.kind==="note")return b.hit(null),D.grade(X.text,te||"fore",{bad:!0});if(X.kind==="hit"){const fe=X.h,yt=fe.style==="smash";if(P++,(fe.mine||fe.i===0&&A.server===0)&&b.hit(fe),Le)if(fe.mine){const Mt=fe.name.endsWith("-bh")?"back":"fore";D.grade(fe.wrong?"Wrong side":fe.fake?"Fake!":Yu[fe.style]+(b.on?"":" · "+Me[fe.grade]),Mt,{bad:fe.wrong,perfect:fe.perfect||fe.fake}),he(fe.perfect||fe.fake?[18,40,32]:14),ee=null,J=!1}else A.server===0&&fe.i===0&&(ee=null);if(y=null,de){const Mt=!Le&&fe.i===A.hits.length-1&&A.end==="miss";yt&&(x=$.stop+(fe.motion.clip.jump?$.jumpStop:0)+(fe.perfect?$.perfectExtra:0)+(Mt?.09:0)),Ey(fe,P);let It=0;if(yt){const lt=fe.jump??fe.motion.clip.jump,kt=lt&&fe.perfect?3:lt||fe.perfect?2:1,cn=kt===2&&lt&&fe.grade==="good";It=S.play(kt,fe.start,fe.flight.landing,!1,cn),lt&&(y=fe),It===3?(x=Math.max(x,.205),oc(3)):cn&&(x=Math.max(x,.14))}fe.fake?G("FAKE!","soft drop",!1):(yt||fe.perfect&&(!Le||fe.mine))&&G(It===3?"THUNDER!":fe.perfect?"PERFECT!":It===2?"JUMP SMASH!":"SMASH!",yt?Math.round(fe.flight.speed*3.6)+" km/h":"",!1,It===3)}}else if(X.kind==="land"){U[A.winner<0?0:1]++;const fe=de&&y&&y===A.hits.at(-1)&&A.winner===y.sign;if(fe&&(S.play(4,y.flight.landing),oc(4)),Le){de&&qu(A.winner<0),he(A.winner<0?[30,50,60]:60);const yt=R==="doubles";G(fe?"BOOM!":A.winner<0?"POINT!":yt?"THEIR POINT":"RIVAL POINT",fe?(A.winner<0?"Point to you":"Point to them")+" · "+Math.round(y.flight.speed*3.6)+" km/h":A.why,!0,fe)}else if(de&&qu(!A.call),A.call)G(A.call,A.why,!0);else{const yt=A.hits.at(-1),Mt=yt.style==="smash"?" · "+Math.round(yt.flight.speed*3.6)+" km/h winner":" · winner";G(fe?"BOOM!":"POINT!",(A.winner<0?"You":"Rival")+Mt,!0,fe)}}else G(A.call,A.why,!0)}let pe=performance.now();function be(X){var ut,gt;const de=Math.max(0,Math.min($.maxFrame,(X-pe)/1e3)),Le=L?de:0;pe=X;const{fx:fe,slow:yt,aids:Mt}=Te,It=R!=="watch";if(et.poll(),It&&L){A.step(v);const Ke=Se();if(Ke!==K&&(K=Ke,J=!1),Y&&X-Y.at>600&&(Y=null),Y&&(Ke&&!Ke.press||Y.side&&A.waiting&&A.server===0)){const At=Y.side||(Ke?ze(Ke):"fore");A.press(0,At,et.aim()),Ke&&l==="swipe"&&ee&&!ne&&A.arm(0,ee),Y.released&&Ke&&A.release(0,At,et.aim()),Y=null}ke()}let lt=A.state(v),kt=(yt&&!It?$.halfSpeed:1)*$.speed;b.on&&L&&(b.frame(Le),kt*=b.pace(),lt=A.state(v)),fe&&(kt*=A.tempo(v)*S.pace(),It||((ut=lt.next)!=null&&ut.perfect&&lt.next.motion.clip.jump&&lt.shot.dt-lt.age<$.slowSpan&&(kt*=$.jumpSlow),lt.shot.motion.clip.stretch&&lt.age>0&&lt.age<$.breath&&(kt*=$.assist))),fe||(x=0,S.clear(),y=null);const cn=L?Le+T:0;let Un=Math.max(0,cn-x)*kt;x=Math.max(0,x-cn),L&&(T=0);let sn;for(const Ke of A.events)Ke.t>v-(It?.5:-1e-9)&&(!sn||Ke.t<sn.t)&&(sn=Ke);if(sn&&L&&Un>=sn.t-v)if(T=Math.max(0,Un-(sn.t-v))/kt,Un=Math.max(0,sn.t-v),It){v=Math.max(v,sn.t);for(const Ke of A.resolve(sn))oe(Ke)}else{v=sn.t+1e-8;for(const Ke of A.events)Math.abs(Ke.t-sn.t)<1e-8&&oe(Ke)}else v+=Un;if(v>=A.duration){if(!It)Pe(ce+1);else if(!V())q();else if(!Ae){Ae=!0;const Ke=U[0]>U[1];xe(!0,(Ke?R==="doubles"?"Your team wins ":"You win ":R==="doubles"?"They win ":"Rival wins ")+Math.max(...U)+"–"+Math.min(...U))}}lt=A.state(v);const{shot:ui,age:Xn,players:fi}=lt,er=ui.style==="smash"&&Xn>=0&&!lt.over;p.forEach((Ke,At)=>{const{pose:ot,h:Xe}=fi[At],_n=Xe.motion.steps.land;if(fe&&Xe.motion.clip.jump&&z[At]<_n&&ot.t>=_n&&by(),fe&&L&&ot.t>z[At]&&ot.t-z[At]<.12){const ht=Xe.motion.steps.tracks.flat().find(rn=>rn.end>z[At]&&rn.end<=ot.t);ht&&wy(ht.type==="heel"||ht.role==="brake"||ht.type==="lower"||ht.type==="split",(ot.root.z<0?1:.5)*(Xe.motion.bounce?.3:1))}z[At]=ot.t,Ke.draw(ot,fe,Xe.motion)});const jr=fe&&er?$.nudge*Math.sin($.shakeFrequency*Xn)*Math.exp(-Xn*$.shakeDecay):0,qn=fi[0],tr=qn.pose.t-qn.h.motion.steps.land,ca=fe&&qn.h.motion.clip.jump&&tr>0&&tr<.17?$.landingPunch*Math.sin(Math.PI*tr/.17)**2:0,I=qn.h.motion.clip.lunge&&qn.h.motion.steps.tracks.flat().find(Ke=>Ke.type==="heel"),Z=I?qn.pose.t-I.end:-1,se=fe&&Z>0&&Z<.13?$.lungePunch*Math.sin(Math.PI*Z/.13)**2:0,re=ui.motion.clip.jump?1:.6;let Q=fe&&er?$.zoomPunch*re*Math.exp(-Xn*11):0,we=0;if(fe&&lt.over){const Ke=It?1:A.call?.3:1;S.floorAge<0&&(we=.16*Ke*Math.sin(52*lt.sinceEnd)*Math.exp(-lt.sinceEnd*9)),Q+=.07*Math.min(1,Math.max(0,lt.sinceEnd-.25)/.9)}const Oe={drive:.024,clear:.018,lift:.018,block:.012,drop:.012,net:.01}[ui.style];fe&&Oe&&Xn>=0&&!lt.over&&(Q+=Oe*Math.exp(-Xn*13));const qe=S.kick();M(Le,qn.pose,jr*re+we-ca-se+qe.shake,Q+qe.zoom,fe?lt.p:null);const He=Ie("streak"),Ze=It&&fe&&!b.on&&!lt.over&&P>=4?P:0;Ze!==+He.dataset.n&&(He.dataset.n=Ze,He.hidden=!Ze,Ze&&(He.textContent="Rally "+Ze,He.classList.toggle("hot",Ze>=$.gather),He.getAnimations().forEach(Ke=>{Ke.cancel(),Ke.play()}))),m.clear(e,t.domElement,fi[1].pose.bat.bed),m.update(Un,P,lt.p,fe),g(lt,e,fe,Mt);const tt=y&&A.winner===y.sign;S.floorAge>=0?E(S.floorAge,S.origin,1.25):E(fe&&lt.over&&!tt?lt.sinceEnd:-1,((gt=A.hits.at(-1))==null?void 0:gt.flight.landing)??lt.p,!It&&A.call?.5:1),Ie("count").textContent=String(P).padStart(2,"0"),Ie("score-you").textContent=U[0],Ie("score-rival").textContent=U[1],!Ie("call").classList.contains("big")&&v-O>$.callTime&&(Ie("call").hidden=!0),Ie("fade").style.opacity=Math.max(0,1-(v-A.begin)/.22,(v-A.duration+.22)/.22).toFixed(2),S.render(Le,de);const Ve=!It||lt.over?null:ne?A.preview(0,ne.shot,ne.aim):l==="buttons"&&Se()?A.preview(0,ee,et.aim()):null;It?D.update(lt,{pending:A.pending,now:v,armed:ee,faked:J,held:te,aim:et.aim(),stick:ne,target:Ve&&{...Ve,name:J?"Fake drop":Yu[Ve.style]},goal:b.goal(Ve==null?void 0:Ve.z),teach:b.teach(),waiting:A.waiting&&A.server===0,count:P,score:U,scheme:l}):C.update(lt,A,P,U),requestAnimationFrame(be)}Pe(0),Ee(),j(),Ie("loading").hidden=!0;const Ue=n.get("play");n.has("learn")?await H():["singles","doubles","watch"].includes(Ue)?await w(Ue):(xe(!0),L=!0),requestAnimationFrame(be),window.rallyView={seek(X,de){de!==void 0&&de!==ce&&Pe(de),v=X,x=T=0,L=!1,O=X},fire(X){for(const de of A.events)de.t<=X&&oe(de)},fx(X){if(!Te.fx||!Number.isInteger(X)||X<1||X>4)return 0;const de=A.state(v).p.clone();X===4&&(de.y=0);const Le=S.play(X,de,de.clone().multiply({x:-.5,y:0,z:-1}),!0);return oc(Le),Le},open:w,menu:xe,get state(){return{mode:R,clock:v,score:[...U],server:ae,armed:ee,faked:J,playing:L,matchOver:Ae,pending:A.pending&&{k:A.pending.k,t:A.pending.t,serve:!!A.pending.serve,sfx:A.pending.sfx,zone:A.pending.zone,press:A.pending.press}}},get point(){return A},get playing(){return L},get count(){return P},info:t.info.render}}Dy().catch(S1);
