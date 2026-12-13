(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const _l="170",wf=0,Zl=1,Ef=2,gd=1,Tf=2,hi=3,vi=0,on=1,$t=2,Hi=0,Hs=1,Jl=2,Ql=3,eh=4,Af=5,is=100,Rf=101,Cf=102,Lf=103,Pf=104,If=200,Df=201,Uf=202,Nf=203,xc=204,yc=205,Ff=206,Of=207,kf=208,Bf=209,zf=210,Hf=211,Vf=212,Gf=213,Wf=214,Mc=0,bc=1,Sc=2,Ys=3,wc=4,Ec=5,Tc=6,Ac=7,_d=0,Xf=1,qf=2,Vi=0,Yf=1,jf=2,Kf=3,$f=4,Zf=5,Jf=6,Qf=7,th="attached",ep="detached",vd=300,js=301,Ks=302,Rc=303,Cc=304,ca=306,os=1e3,Bi=1001,Qo=1002,dn=1003,xd=1004,Rr=1005,En=1006,Vo=1007,pi=1008,xi=1009,yd=1010,Md=1011,Wr=1012,vl=1013,as=1014,Wn=1015,Zr=1016,xl=1017,yl=1018,$s=1020,bd=35902,Sd=1021,wd=1022,Un=1023,Ed=1024,Td=1025,Vs=1026,Zs=1027,sr=1028,Ml=1029,Ad=1030,bl=1031,Sl=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,Lc=35840,Pc=35841,Ic=35842,Dc=35843,Uc=36196,Nc=37492,Fc=37496,Oc=37808,kc=37809,Bc=37810,zc=37811,Hc=37812,Vc=37813,Gc=37814,Wc=37815,Xc=37816,qc=37817,Yc=37818,jc=37819,Kc=37820,$c=37821,Yo=36492,Zc=36494,Jc=36495,Rd=36283,Qc=36284,el=36285,tl=36286,Xr=2300,qr=2301,xa=2302,nh=2400,ih=2401,sh=2402,tp=2500,np=0,Cd=1,nl=2,ip=3200,sp=3201,la=0,rp=1,Ui="",zt="srgb",fn="srgb-linear",ha="linear",Et="srgb",fs=7680,rh=519,op=512,ap=513,cp=514,Ld=515,lp=516,hp=517,up=518,dp=519,il=35044,oh="300 es",mi=2e3,ea=2001;class rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ah=1234567;const Dr=Math.PI/180,Js=180/Math.PI;function Xn(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(tn[i&255]+tn[i>>8&255]+tn[i>>16&255]+tn[i>>24&255]+"-"+tn[e&255]+tn[e>>8&255]+"-"+tn[e>>16&15|64]+tn[e>>24&255]+"-"+tn[t&63|128]+tn[t>>8&255]+"-"+tn[t>>16&255]+tn[t>>24&255]+tn[n&255]+tn[n>>8&255]+tn[n>>16&255]+tn[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function wl(i,e){return(i%e+e)%e}function fp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function pp(i,e,t){return i!==e?(t-i)/(e-i):0}function Ur(i,e,t){return(1-t)*i+t*e}function mp(i,e,t,n){return Ur(i,e,1-Math.exp(-t*n))}function gp(i,e=1){return e-Math.abs(wl(i,e*2)-e)}function _p(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function vp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yp(i,e){return i+Math.random()*(e-i)}function Mp(i){return i*(.5-Math.random())}function bp(i){i!==void 0&&(ah=i);let e=ah+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sp(i){return i*Dr}function wp(i){return i*Js}function Ep(i){return(i&i-1)===0&&i!==0}function Tp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ap(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Rp(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),d=r((n-e)/2),p=o((n-e)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*p,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*p,a*l);break;case"ZYZ":i.set(c*p,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Gn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const El={DEG2RAD:Dr,RAD2DEG:Js,generateUUID:Xn,clamp:Vt,euclideanModulo:wl,mapLinear:fp,inverseLerp:pp,lerp:Ur,damp:mp,pingpong:gp,smoothstep:_p,smootherstep:vp,randInt:xp,randFloat:yp,randFloatSpread:Mp,seededRandom:bp,degToRad:Sp,radToDeg:wp,isPowerOfTwo:Ep,ceilPowerOfTwo:Tp,floorPowerOfTwo:Ap,setQuaternionFromProperEuler:Rp,normalize:yt,denormalize:Gn};class Ne{constructor(e=0,t=0){Ne.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e,t,n,s,r,o,a,c,l){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],T=s[1],b=s[4],M=s[7],U=s[2],C=s[5],L=s[8];return r[0]=o*_+a*T+c*U,r[3]=o*m+a*b+c*C,r[6]=o*g+a*M+c*L,r[1]=l*_+h*T+u*U,r[4]=l*m+h*b+u*C,r[7]=l*g+h*M+u*L,r[2]=f*_+d*T+p*U,r[5]=f*m+d*b+p*C,r[8]=f*g+d*M+p*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ya.makeScale(e,t)),this}rotate(e){return this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ya=new st;function Pd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cp(){const i=Yr("canvas");return i.style.display="block",i}const ch={};function Cr(i){i in ch||(ch[i]=!0,console.warn(i))}function Lp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Pp(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ip(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const dt={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Et&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Et&&(i.r=Gs(i.r),i.g=Gs(i.g),i.b=Gs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ui?ha:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const lh=[.64,.33,.3,.6,.15,.06],hh=[.2126,.7152,.0722],uh=[.3127,.329],dh=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[fn]:{primaries:lh,whitePoint:uh,transfer:ha,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:hh,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:lh,whitePoint:uh,transfer:Et,toXYZ:dh,fromXYZ:fh,luminanceCoefficients:hh,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}});let ps;class Dp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ps===void 0&&(ps=Yr("canvas")),ps.width=e.width,ps.height=e.height;const n=ps.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ps}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Yr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Up=0;class Id{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Xn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ma(s[o].image)):r.push(Ma(s[o]))}else r=Ma(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Np=0;class Gt extends rr{constructor(e=Gt.DEFAULT_IMAGE,t=Gt.DEFAULT_MAPPING,n=Bi,s=Bi,r=En,o=pi,a=Un,c=xi,l=Gt.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Xn(),this.name="",this.source=new Id(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case os:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case os:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gt.DEFAULT_IMAGE=null;Gt.DEFAULT_MAPPING=vd;Gt.DEFAULT_ANISOTROPY=1;class _t{constructor(e=0,t=0,n=0,s=1){_t.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,M=(d+1)/2,U=(g+1)/2,C=(h+f)/4,L=(u+_)/4,R=(p+m)/4;return b>M&&b>U?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=L/n):M>U?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=R/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=L/r,s=R/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(T)<.001&&(T=1),this.x=(m-p)/T,this.y=(u-_)/T,this.z=(f-h)/T,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Fp extends rr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new _t(0,0,e,t),this.scissorTest=!1,this.viewport=new _t(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Gt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Id(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class cs extends Fp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Dd extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Op extends Gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class St{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=p,e[t+3]=_;return}if(u!==_||c!==f||l!==d||h!==p){let m=1-a;const g=c*f+l*d+h*p+u*_,T=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){const U=Math.sqrt(b),C=Math.atan2(U,g*T);m=Math.sin(m*C)/U,a=Math.sin(a*C)/U}const M=a*T;if(c=c*m+f*M,l=l*m+d*M,h=h*m+p*M,u=u*m+_*M,m===1-a){const U=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=U,l*=U,h*=U,u*=U}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(e=0,t=0,n=0){H.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ph.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ph.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ba.copy(this).projectOnVector(e),this.sub(ba)}reflect(e){return this.sub(ba.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ba=new H,ph=new St;class Mi{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),io.subVectors(this.max,pr),ms.subVectors(e.a,pr),gs.subVectors(e.b,pr),_s.subVectors(e.c,pr),Si.subVectors(gs,ms),wi.subVectors(_s,gs),qi.subVectors(ms,_s);let t=[0,-Si.z,Si.y,0,-wi.z,wi.y,0,-qi.z,qi.y,Si.z,0,-Si.x,wi.z,0,-wi.x,qi.z,0,-qi.x,-Si.y,Si.x,0,-wi.y,wi.x,0,-qi.y,qi.x,0];return!Sa(t,ms,gs,_s,io)||(t=[1,0,0,0,1,0,0,0,1],!Sa(t,ms,gs,_s,io))?!1:(so.crossVectors(Si,wi),t=[so.x,so.y,so.z],Sa(t,ms,gs,_s,io))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const si=[new H,new H,new H,new H,new H,new H,new H,new H],Bn=new H,no=new Mi,ms=new H,gs=new H,_s=new H,Si=new H,wi=new H,qi=new H,pr=new H,io=new H,so=new H,Yi=new H;function Sa(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Yi.fromArray(i,r);const a=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),c=e.dot(Yi),l=t.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const kp=new Mi,mr=new H,wa=new H;class ei{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):kp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);const t=mr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(wa)),this.expandByPoint(mr.copy(e.center).sub(wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ri=new H,Ea=new H,ro=new H,Ei=new H,Ta=new H,oo=new H,Aa=new H;class ua{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ea.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(Ea);const r=e.distanceTo(t)*.5,o=-this.direction.dot(ro),a=Ei.dot(this.direction),c=-Ei.dot(ro),l=Ei.lengthSq(),h=Math.abs(1-o*o);let u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ea).addScaledVector(ro,f),d}intersectSphere(e,t){ri.subVectors(e.center,this.origin);const n=ri.dot(this.direction),s=ri.dot(ri)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,n,s,r){Ta.subVectors(t,e),oo.subVectors(n,e),Aa.crossVectors(Ta,oo);let o=this.direction.dot(Aa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);const c=a*this.direction.dot(oo.crossVectors(Ei,oo));if(c<0)return null;const l=a*this.direction.dot(Ta.cross(Ei));if(l<0||c+l>o)return null;const h=-a*Ei.dot(Aa);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/vs.setFromMatrixColumn(e,0).length(),r=1/vs.setFromMatrixColumn(e,1).length(),o=1/vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){const f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){const f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){const f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Bp,e,zp)}lookAt(e,t,n){const s=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Ti.crossVectors(n,yn),Ti.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Ti.crossVectors(n,yn)),Ti.normalize(),ao.crossVectors(yn,Ti),s[0]=Ti.x,s[4]=ao.x,s[8]=yn.x,s[1]=Ti.y,s[5]=ao.y,s[9]=yn.y,s[2]=Ti.z,s[6]=ao.z,s[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],T=n[3],b=n[7],M=n[11],U=n[15],C=s[0],L=s[4],R=s[8],y=s[12],x=s[1],v=s[5],w=s[9],S=s[13],D=s[2],P=s[6],F=s[10],z=s[14],k=s[3],j=s[7],se=s[11],oe=s[15];return r[0]=o*C+a*x+c*D+l*k,r[4]=o*L+a*v+c*P+l*j,r[8]=o*R+a*w+c*F+l*se,r[12]=o*y+a*S+c*z+l*oe,r[1]=h*C+u*x+f*D+d*k,r[5]=h*L+u*v+f*P+d*j,r[9]=h*R+u*w+f*F+d*se,r[13]=h*y+u*S+f*z+d*oe,r[2]=p*C+_*x+m*D+g*k,r[6]=p*L+_*v+m*P+g*j,r[10]=p*R+_*w+m*F+g*se,r[14]=p*y+_*S+m*z+g*oe,r[3]=T*C+b*x+M*D+U*k,r[7]=T*L+b*v+M*P+U*j,r[11]=T*R+b*w+M*F+U*se,r[15]=T*y+b*S+M*z+U*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15];return p*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+t*c*d-t*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+t*l*u-t*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+g*(-s*a*h-t*c*u+t*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],T=u*m*l-_*f*l+_*c*d-a*m*d-u*c*g+a*f*g,b=p*f*l-h*m*l-p*c*d+o*m*d+h*c*g-o*f*g,M=h*_*l-p*u*l+p*a*d-o*_*d-h*a*g+o*u*g,U=p*u*c-h*_*c-p*a*f+o*_*f+h*a*m-o*u*m,C=t*T+n*b+s*M+r*U;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/C;return e[0]=T*L,e[1]=(_*f*r-u*m*r-_*s*d+n*m*d+u*s*g-n*f*g)*L,e[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*g+n*c*g)*L,e[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*L,e[4]=b*L,e[5]=(h*m*r-p*f*r+p*s*d-t*m*d-h*s*g+t*f*g)*L,e[6]=(p*c*r-o*m*r-p*s*l+t*m*l+o*s*g-t*c*g)*L,e[7]=(o*f*r-h*c*r+h*s*l-t*f*l-o*s*d+t*c*d)*L,e[8]=M*L,e[9]=(p*u*r-h*_*r-p*n*d+t*_*d+h*n*g-t*u*g)*L,e[10]=(o*_*r-p*a*r+p*n*l-t*_*l-o*n*g+t*a*g)*L,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*d-t*a*d)*L,e[12]=U*L,e[13]=(h*_*s-p*u*s+p*n*f-t*_*f-h*n*m+t*u*m)*L,e[14]=(p*a*s-o*_*s-p*n*c+t*_*c+o*n*m-t*a*m)*L,e[15]=(o*u*s-h*a*s+h*n*c-t*u*c-o*n*f+t*a*f)*L,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,_=o*h,m=o*u,g=a*u,T=c*l,b=c*h,M=c*u,U=n.x,C=n.y,L=n.z;return s[0]=(1-(_+g))*U,s[1]=(d+M)*U,s[2]=(p-b)*U,s[3]=0,s[4]=(d-M)*C,s[5]=(1-(f+g))*C,s[6]=(m+T)*C,s[7]=0,s[8]=(p+b)*L,s[9]=(m-T)*L,s[10]=(1-(f+_))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=vs.set(s[0],s[1],s[2]).length();const o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],zn.copy(this);const l=1/r,h=1/o,u=1/a;return zn.elements[0]*=l,zn.elements[1]*=l,zn.elements[2]*=l,zn.elements[4]*=h,zn.elements[5]*=h,zn.elements[6]*=h,zn.elements[8]*=u,zn.elements[9]*=u,zn.elements[10]*=u,t.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=mi){const c=this.elements,l=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let d,p;if(a===mi)d=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===ea)d=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=mi){const c=this.elements,l=1/(t-e),h=1/(n-s),u=1/(o-r),f=(t+e)*l,d=(n+s)*h;let p,_;if(a===mi)p=(o+r)*u,_=-2*u;else if(a===ea)p=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const vs=new H,zn=new Je,Bp=new H(0,0,0),zp=new H(1,1,1),Ti=new H,ao=new H,yn=new H,mh=new Je,gh=new St;class Fn{constructor(e=0,t=0,n=0,s=Fn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gh.setFromEuler(this),this.setFromQuaternion(gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fn.DEFAULT_ORDER="XYZ";class Ud{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Hp=0;const _h=new H,xs=new St,oi=new Je,co=new H,gr=new H,Vp=new H,Gp=new St,vh=new H(1,0,0),xh=new H(0,1,0),yh=new H(0,0,1),Mh={type:"added"},Wp={type:"removed"},ys={type:"childadded",child:null},Ra={type:"childremoved",child:null};class Lt extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new H,t=new Fn,n=new St,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new st}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ud,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.multiply(xs),this}rotateOnWorldAxis(e,t){return xs.setFromAxisAngle(e,t),this.quaternion.premultiply(xs),this}rotateX(e){return this.rotateOnAxis(vh,e)}rotateY(e){return this.rotateOnAxis(xh,e)}rotateZ(e){return this.rotateOnAxis(yh,e)}translateOnAxis(e,t){return _h.copy(e).applyQuaternion(this.quaternion),this.position.add(_h.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vh,e)}translateY(e){return this.translateOnAxis(xh,e)}translateZ(e){return this.translateOnAxis(yh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?co.copy(e):co.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?oi.lookAt(gr,co,this.up):oi.lookAt(co,gr,this.up),this.quaternion.setFromRotationMatrix(oi),s&&(oi.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(oi),this.quaternion.premultiply(xs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mh),ys.child=e,this.dispatchEvent(ys),ys.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Wp),Ra.child=e,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mh),ys.child=e,this.dispatchEvent(ys),ys.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,Vp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Lt.DEFAULT_UP=new H(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hn=new H,ai=new H,Ca=new H,ci=new H,Ms=new H,bs=new H,bh=new H,La=new H,Pa=new H,Ia=new H,Da=new _t,Ua=new _t,Na=new _t;class Dn{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Hn.subVectors(e,t),s.cross(Hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Hn.subVectors(s,t),ai.subVectors(n,t),Ca.subVectors(e,t);const o=Hn.dot(Hn),a=Hn.dot(ai),c=Hn.dot(Ca),l=ai.dot(ai),h=ai.dot(Ca),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ci)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ci.x),c.addScaledVector(o,ci.y),c.addScaledVector(a,ci.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Da.setScalar(0),Ua.setScalar(0),Na.setScalar(0),Da.fromBufferAttribute(e,t),Ua.fromBufferAttribute(e,n),Na.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Da,r.x),o.addScaledVector(Ua,r.y),o.addScaledVector(Na,r.z),o}static isFrontFacing(e,t,n,s){return Hn.subVectors(n,t),ai.subVectors(e,t),Hn.cross(ai).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Hn.cross(ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Dn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;Ms.subVectors(s,n),bs.subVectors(r,n),La.subVectors(e,n);const c=Ms.dot(La),l=bs.dot(La);if(c<=0&&l<=0)return t.copy(n);Pa.subVectors(e,s);const h=Ms.dot(Pa),u=bs.dot(Pa);if(h>=0&&u<=h)return t.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ms,o);Ia.subVectors(e,r);const d=Ms.dot(Ia),p=bs.dot(Ia);if(p>=0&&d<=p)return t.copy(r);const _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(bs,a);const m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return bh.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(bh,a);const g=1/(m+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(Ms,o).addScaledVector(bs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},lo={h:0,s:0,l:0};function Fa(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class je{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=wl(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Fa(o,r,e+1/3),this.g=Fa(o,r,e),this.b=Fa(o,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){const n=Nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Gs(e.r),this.g=Gs(e.g),this.b=Gs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return dt.fromWorkingColorSpace(nn.copy(this),e),Math.round(Vt(nn.r*255,0,255))*65536+Math.round(Vt(nn.g*255,0,255))*256+Math.round(Vt(nn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(nn.copy(this),t);const n=nn.r,s=nn.g,r=nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(nn.copy(this),t),e.r=nn.r,e.g=nn.g,e.b=nn.b,e}getStyle(e=zt){dt.fromWorkingColorSpace(nn.copy(this),e);const t=nn.r,n=nn.g,s=nn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ai),this.setHSL(Ai.h+e,Ai.s+t,Ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ai),e.getHSL(lo);const n=Ur(Ai.h,lo.h,t),s=Ur(Ai.s,lo.s,t),r=Ur(Ai.l,lo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const nn=new je;je.NAMES=Nd;let Xp=0;class Tn extends rr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Xn(),this.name="",this.blending=Hs,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xc,this.blendDst=yc,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Hs&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xc&&(n.blendSrc=this.blendSrc),this.blendDst!==yc&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ys&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ut extends Tn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=_d,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new H,ho=new Ne;class Nt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=il,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ho.fromBufferAttribute(this,t),ho.applyMatrix3(e),this.setXY(t,ho.x,ho.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gn(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gn(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gn(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==il&&(e.usage=this.usage),e}}class Fd extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Od extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let qp=0;const Cn=new Je,Oa=new Lt,Ss=new H,Mn=new Mi,_r=new Mi,jt=new H;class It extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pd(e)?Od:Fd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Cn.makeRotationFromQuaternion(e),this.applyMatrix4(Cn),this}rotateX(e){return Cn.makeRotationX(e),this.applyMatrix4(Cn),this}rotateY(e){return Cn.makeRotationY(e),this.applyMatrix4(Cn),this}rotateZ(e){return Cn.makeRotationZ(e),this.applyMatrix4(Cn),this}translate(e,t,n){return Cn.makeTranslation(e,t,n),this.applyMatrix4(Cn),this}scale(e,t,n){return Cn.makeScale(e,t,n),this.applyMatrix4(Cn),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(jt.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(jt),jt.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(jt)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const n=this.boundingSphere.center;if(Mn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];_r.setFromBufferAttribute(a),this.morphTargetsRelative?(jt.addVectors(Mn.min,_r.min),Mn.expandByPoint(jt),jt.addVectors(Mn.max,_r.max),Mn.expandByPoint(jt)):(Mn.expandByPoint(_r.min),Mn.expandByPoint(_r.max))}Mn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)jt.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(e,l),jt.add(Ss)),s=Math.max(s,n.distanceToSquared(jt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Nt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new H,c[R]=new H;const l=new H,h=new H,u=new H,f=new Ne,d=new Ne,p=new Ne,_=new H,m=new H;function g(R,y,x){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,x),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,y),p.fromBufferAttribute(r,x),h.sub(l),u.sub(l),d.sub(f),p.sub(f);const v=1/(d.x*p.y-p.x*d.y);isFinite(v)&&(_.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(v),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(v),a[R].add(_),a[y].add(_),a[x].add(_),c[R].add(m),c[y].add(m),c[x].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,y=T.length;R<y;++R){const x=T[R],v=x.start,w=x.count;for(let S=v,D=v+w;S<D;S+=3)g(e.getX(S+0),e.getX(S+1),e.getX(S+2))}const b=new H,M=new H,U=new H,C=new H;function L(R){U.fromBufferAttribute(s,R),C.copy(U);const y=a[R];b.copy(y),b.sub(U.multiplyScalar(U.dot(y))).normalize(),M.crossVectors(C,y);const v=M.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,v)}for(let R=0,y=T.length;R<y;++R){const x=T[R],v=x.start,w=x.count;for(let S=v,D=v+w;S<D;S+=3)L(e.getX(S+0)),L(e.getX(S+1)),L(e.getX(S+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){const p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jt.fromBufferAttribute(e,t),jt.normalize(),e.setXYZ(t,jt.x,jt.y,jt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new Nt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new It,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new Je,ji=new ua,uo=new ei,wh=new H,fo=new H,po=new H,mo=new H,ka=new H,go=new H,Eh=new H,_o=new H;class vt extends Lt{constructor(e=new It,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){go.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(ka.fromBufferAttribute(u,e),o?go.addScaledVector(ka,h):go.addScaledVector(ka.sub(t),h))}t.add(go)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),ji.copy(e.ray).recast(e.near),!(uo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(uo,wh)===null||ji.origin.distanceToSquared(wh)>(e.far-e.near)**2))&&(Sh.copy(r).invert(),ji.copy(e.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],T=Math.max(m.start,d.start),b=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=T,U=b;M<U;M+=3){const C=a.getX(M),L=a.getX(M+1),R=a.getX(M+2);s=vo(this,g,e,n,l,h,u,C,L,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const T=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);s=vo(this,o,e,n,l,h,u,T,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){const m=f[p],g=o[m.materialIndex],T=Math.max(m.start,d.start),b=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=T,U=b;M<U;M+=3){const C=M,L=M+1,R=M+2;s=vo(this,g,e,n,l,h,u,C,L,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){const T=m,b=m+1,M=m+2;s=vo(this,o,e,n,l,h,u,T,b,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Yp(i,e,t,n,s,r,o,a){let c;if(e.side===on?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===vi,a),c===null)return null;_o.copy(a),_o.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(_o);return l<t.near||l>t.far?null:{distance:l,point:_o.clone(),object:i}}function vo(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,fo),i.getVertexPosition(c,po),i.getVertexPosition(l,mo);const h=Yp(i,e,t,n,fo,po,mo,Eh);if(h){const u=new H;Dn.getBarycoord(Eh,fo,po,mo,u),s&&(h.uv=Dn.getInterpolatedAttribute(s,a,c,l,u,new Ne)),r&&(h.uv1=Dn.getInterpolatedAttribute(r,a,c,l,u,new Ne)),o&&(h.normal=Dn.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new H,materialIndex:0};Dn.getNormal(fo,po,mo,f.normal),h.face=f,h.barycoord=u}return h}class us extends It{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(u,2));function p(_,m,g,T,b,M,U,C,L,R,y){const x=M/L,v=U/R,w=M/2,S=U/2,D=C/2,P=L+1,F=R+1;let z=0,k=0;const j=new H;for(let se=0;se<F;se++){const oe=se*v-S;for(let de=0;de<P;de++){const Ae=de*x-w;j[_]=Ae*T,j[m]=oe*b,j[g]=D,l.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[g]=C>0?1:-1,h.push(j.x,j.y,j.z),u.push(de/L),u.push(1-se/R),z+=1}}for(let se=0;se<R;se++)for(let oe=0;oe<L;oe++){const de=f+oe+P*se,Ae=f+oe+P*(se+1),W=f+(oe+1)+P*(se+1),ie=f+(oe+1)+P*se;c.push(de,Ae,ie),c.push(Ae,W,ie),k+=6}a.addGroup(d,k,y),d+=k,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new us(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qs(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function un(i){const e={};for(let t=0;t<i.length;t++){const n=Qs(i[t]);for(const s in n)e[s]=n[s]}return e}function jp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function kd(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const Kp={clone:Qs,merge:un};var $p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yi extends Tn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$p,this.fragmentShader=Zp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qs(e.uniforms),this.uniformsGroups=jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Bd extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=mi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new H,Th=new Ne,Ah=new Ne;class rn extends Bd{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Js*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Dr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Js*2*Math.atan(Math.tan(Dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-e/Ri.z)}getViewSize(e,t){return this.getViewBounds(e,Th,Ah),t.subVectors(Ah,Th)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Dr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ws=-90,Es=1;class Jp extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new rn(ws,Es,e,t);s.layers=this.layers,this.add(s);const r=new rn(ws,Es,e,t);r.layers=this.layers,this.add(r);const o=new rn(ws,Es,e,t);o.layers=this.layers,this.add(o);const a=new rn(ws,Es,e,t);a.layers=this.layers,this.add(a);const c=new rn(ws,Es,e,t);c.layers=this.layers,this.add(c);const l=new rn(ws,Es,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class zd extends Gt{constructor(e,t,n,s,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:js,super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Qp extends cs{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zd(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new us(5,5,5),r=new yi({name:"CubemapFromEquirect",uniforms:Qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Hi});r.uniforms.tEquirect.value=t;const o=new vt(s,r),a=t.minFilter;return t.minFilter===pi&&(t.minFilter=En),new Jp(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Ba=new H,em=new H,tm=new st;class es{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Ba.subVectors(n,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ba),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tm.getNormalMatrix(e),s=this.coplanarPoint(Ba).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new ei,xo=new H;class Tl{constructor(e=new es,t=new es,n=new es,s=new es,r=new es,o=new es){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=mi){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],_=s[10],m=s[11],g=s[12],T=s[13],b=s[14],M=s[15];if(n[0].setComponents(c-r,f-l,m-d,M-g).normalize(),n[1].setComponents(c+r,f+l,m+d,M+g).normalize(),n[2].setComponents(c+o,f+h,m+p,M+T).normalize(),n[3].setComponents(c-o,f-h,m-p,M-T).normalize(),n[4].setComponents(c-a,f-u,m-_,M-b).normalize(),t===mi)n[5].setComponents(c+a,f+u,m+_,M+b).normalize();else if(t===ea)n[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(xo.x=s.normal.x>0?e.max.x:e.min.x,xo.y=s.normal.y>0?e.max.y:e.min.y,xo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Hd(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function nm(i){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){const p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class On extends It{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const T=g*f-o;for(let b=0;b<l;b++){const M=b*u-r;p.push(M,-T,0),_.push(0,0,1),m.push(b/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let T=0;T<a;T++){const b=T+l*g,M=T+l*(g+1),U=T+1+l*(g+1),C=T+1+l*g;d.push(b,M,C),d.push(M,U,C)}this.setIndex(d),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new On(e.width,e.height,e.widthSegments,e.heightSegments)}}var im=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sm=`#ifdef USE_ALPHAHASH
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
#endif`,rm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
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
#endif`,hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,um=`#ifdef USE_BATCHING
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
#endif`,dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gm=`#ifdef USE_IRIDESCENCE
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
#endif`,_m=`#ifdef USE_BUMPMAP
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Em=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tm=`#define PI 3.141592653589793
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
} // validated`,Am=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rm=`vec3 transformedNormal = objectNormal;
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
#endif`,Cm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wm=`#ifdef USE_GRADIENTMAP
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
}`,Xm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,$m=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,eg=`PhysicalMaterial material;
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
#endif`,tg=`struct PhysicalMaterial {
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
}`,ng=`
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,og=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dg=`#if defined( USE_POINTS_UV )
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
#endif`,fg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`#ifdef USE_MORPHTARGETS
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
#endif`,xg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Eg=`#ifdef USE_NORMALMAP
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
#endif`,Tg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ag=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ug=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hg=`float getShadowMask() {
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
}`,Vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Wg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$g=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,o0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,a0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,l0=`#if DEPTH_PACKING == 3200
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
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,_0=`uniform vec3 diffuse;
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
}`,v0=`#define LAMBERT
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
}`,x0=`#define LAMBERT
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
}`,y0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,w0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,P0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,U0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:im,alphahash_pars_fragment:sm,alphamap_fragment:rm,alphamap_pars_fragment:om,alphatest_fragment:am,alphatest_pars_fragment:cm,aomap_fragment:lm,aomap_pars_fragment:hm,batching_pars_vertex:um,batching_vertex:dm,begin_vertex:fm,beginnormal_vertex:pm,bsdfs:mm,iridescence_fragment:gm,bumpmap_pars_fragment:_m,clipping_planes_fragment:vm,clipping_planes_pars_fragment:xm,clipping_planes_pars_vertex:ym,clipping_planes_vertex:Mm,color_fragment:bm,color_pars_fragment:Sm,color_pars_vertex:wm,color_vertex:Em,common:Tm,cube_uv_reflection_fragment:Am,defaultnormal_vertex:Rm,displacementmap_pars_vertex:Cm,displacementmap_vertex:Lm,emissivemap_fragment:Pm,emissivemap_pars_fragment:Im,colorspace_fragment:Dm,colorspace_pars_fragment:Um,envmap_fragment:Nm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:km,envmap_physical_pars_fragment:Km,envmap_vertex:Bm,fog_vertex:zm,fog_pars_vertex:Hm,fog_fragment:Vm,fog_pars_fragment:Gm,gradientmap_pars_fragment:Wm,lightmap_pars_fragment:Xm,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Ym,lights_pars_begin:jm,lights_toon_fragment:$m,lights_toon_pars_fragment:Zm,lights_phong_fragment:Jm,lights_phong_pars_fragment:Qm,lights_physical_fragment:eg,lights_physical_pars_fragment:tg,lights_fragment_begin:ng,lights_fragment_maps:ig,lights_fragment_end:sg,logdepthbuf_fragment:rg,logdepthbuf_pars_fragment:og,logdepthbuf_pars_vertex:ag,logdepthbuf_vertex:cg,map_fragment:lg,map_pars_fragment:hg,map_particle_fragment:ug,map_particle_pars_fragment:dg,metalnessmap_fragment:fg,metalnessmap_pars_fragment:pg,morphinstance_vertex:mg,morphcolor_vertex:gg,morphnormal_vertex:_g,morphtarget_pars_vertex:vg,morphtarget_vertex:xg,normal_fragment_begin:yg,normal_fragment_maps:Mg,normal_pars_fragment:bg,normal_pars_vertex:Sg,normal_vertex:wg,normalmap_pars_fragment:Eg,clearcoat_normal_fragment_begin:Tg,clearcoat_normal_fragment_maps:Ag,clearcoat_pars_fragment:Rg,iridescence_pars_fragment:Cg,opaque_fragment:Lg,packing:Pg,premultiplied_alpha_fragment:Ig,project_vertex:Dg,dithering_fragment:Ug,dithering_pars_fragment:Ng,roughnessmap_fragment:Fg,roughnessmap_pars_fragment:Og,shadowmap_pars_fragment:kg,shadowmap_pars_vertex:Bg,shadowmap_vertex:zg,shadowmask_pars_fragment:Hg,skinbase_vertex:Vg,skinning_pars_vertex:Gg,skinning_vertex:Wg,skinnormal_vertex:Xg,specularmap_fragment:qg,specularmap_pars_fragment:Yg,tonemapping_fragment:jg,tonemapping_pars_fragment:Kg,transmission_fragment:$g,transmission_pars_fragment:Zg,uv_pars_fragment:Jg,uv_pars_vertex:Qg,uv_vertex:e0,worldpos_vertex:t0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:o0,cube_frag:a0,depth_vert:c0,depth_frag:l0,distanceRGBA_vert:h0,distanceRGBA_frag:u0,equirect_vert:d0,equirect_frag:f0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:_0,meshlambert_vert:v0,meshlambert_frag:x0,meshmatcap_vert:y0,meshmatcap_frag:M0,meshnormal_vert:b0,meshnormal_frag:S0,meshphong_vert:w0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:L0,points_frag:P0,shadow_vert:I0,shadow_frag:D0,sprite_vert:U0,sprite_frag:N0},Oe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},$n={basic:{uniforms:un([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:un([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:un([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:un([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:un([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new je(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:un([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:un([Oe.points,Oe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:un([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:un([Oe.common,Oe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:un([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:un([Oe.sprite,Oe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:un([Oe.common,Oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:un([Oe.lights,Oe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};$n.physical={uniforms:un([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const yo={r:0,b:0,g:0},$i=new Fn,F0=new Je;function O0(i,e,t,n,s,r,o){const a=new je(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function p(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?t:e).get(b)),b}function _(T){let b=!1;const M=p(T);M===null?g(a,c):M&&M.isColor&&(g(M,1),b=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,b){const M=p(b);M&&(M.isCubeTexture||M.mapping===ca)?(h===void 0&&(h=new vt(new us(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:Qs($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),$i.copy(b.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler($i)),h.material.toneMapped=dt.getTransfer(M.colorSpace)!==Et,(u!==M||f!==M.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new vt(new On(2,2),new yi({name:"BackgroundMaterial",uniforms:Qs($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=dt.getTransfer(M.colorSpace)!==Et,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,f=M.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function g(T,b){T.getRGB(yo,kd(i)),n.buffers.color.setClear(yo.r,yo.g,yo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),c=b,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,g(a,c)},render:_,addToRenderList:m}}function k0(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(x,v,w,S,D){let P=!1;const F=u(S,w,v);r!==F&&(r=F,l(r.object)),P=d(x,S,w,D),P&&p(x,S,w,D),D!==null&&e.update(D,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,M(x,v,w,S),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function u(x,v,w){const S=w.wireframe===!0;let D=n[x.id];D===void 0&&(D={},n[x.id]=D);let P=D[v.id];P===void 0&&(P={},D[v.id]=P);let F=P[S];return F===void 0&&(F=f(c()),P[S]=F),F}function f(x){const v=[],w=[],S=[];for(let D=0;D<t;D++)v[D]=0,w[D]=0,S[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:w,attributeDivisors:S,object:x,attributes:{},index:null}}function d(x,v,w,S){const D=r.attributes,P=v.attributes;let F=0;const z=w.getAttributes();for(const k in z)if(z[k].location>=0){const se=D[k];let oe=P[k];if(oe===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(oe=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(oe=x.instanceColor)),se===void 0||se.attribute!==oe||oe&&se.data!==oe.data)return!0;F++}return r.attributesNum!==F||r.index!==S}function p(x,v,w,S){const D={},P=v.attributes;let F=0;const z=w.getAttributes();for(const k in z)if(z[k].location>=0){let se=P[k];se===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(se=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(se=x.instanceColor));const oe={};oe.attribute=se,se&&se.data&&(oe.data=se.data),D[k]=oe,F++}r.attributes=D,r.attributesNum=F,r.index=S}function _(){const x=r.newAttributes;for(let v=0,w=x.length;v<w;v++)x[v]=0}function m(x){g(x,0)}function g(x,v){const w=r.newAttributes,S=r.enabledAttributes,D=r.attributeDivisors;w[x]=1,S[x]===0&&(i.enableVertexAttribArray(x),S[x]=1),D[x]!==v&&(i.vertexAttribDivisor(x,v),D[x]=v)}function T(){const x=r.newAttributes,v=r.enabledAttributes;for(let w=0,S=v.length;w<S;w++)v[w]!==x[w]&&(i.disableVertexAttribArray(w),v[w]=0)}function b(x,v,w,S,D,P,F){F===!0?i.vertexAttribIPointer(x,v,w,D,P):i.vertexAttribPointer(x,v,w,S,D,P)}function M(x,v,w,S){_();const D=S.attributes,P=w.getAttributes(),F=v.defaultAttributeValues;for(const z in P){const k=P[z];if(k.location>=0){let j=D[z];if(j===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),j!==void 0){const se=j.normalized,oe=j.itemSize,de=e.get(j);if(de===void 0)continue;const Ae=de.buffer,W=de.type,ie=de.bytesPerElement,ee=W===i.INT||W===i.UNSIGNED_INT||j.gpuType===vl;if(j.isInterleavedBufferAttribute){const J=j.data,fe=J.stride,ge=j.offset;if(J.isInstancedInterleavedBuffer){for(let te=0;te<k.locationSize;te++)g(k.location+te,J.meshPerAttribute);x.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let te=0;te<k.locationSize;te++)m(k.location+te);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let te=0;te<k.locationSize;te++)b(k.location+te,oe/k.locationSize,W,se,fe*ie,(ge+oe/k.locationSize*te)*ie,ee)}else{if(j.isInstancedBufferAttribute){for(let J=0;J<k.locationSize;J++)g(k.location+J,j.meshPerAttribute);x.isInstancedMesh!==!0&&S._maxInstanceCount===void 0&&(S._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let J=0;J<k.locationSize;J++)m(k.location+J);i.bindBuffer(i.ARRAY_BUFFER,Ae);for(let J=0;J<k.locationSize;J++)b(k.location+J,oe/k.locationSize,W,se,oe*ie,oe/k.locationSize*J*ie,ee)}}else if(F!==void 0){const se=F[z];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(k.location,se);break;case 3:i.vertexAttrib3fv(k.location,se);break;case 4:i.vertexAttrib4fv(k.location,se);break;default:i.vertexAttrib1fv(k.location,se)}}}}T()}function U(){R();for(const x in n){const v=n[x];for(const w in v){const S=v[w];for(const D in S)h(S[D].object),delete S[D];delete v[w]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;const v=n[x.id];for(const w in v){const S=v[w];for(const D in S)h(S[D].object),delete S[D];delete v[w]}delete n[x.id]}function L(x){for(const v in n){const w=n[v];if(w[x.id]===void 0)continue;const S=w[x.id];for(const D in S)h(S[D].object),delete S[D];delete w[x.id]}}function R(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:y,dispose:U,releaseStatesOfGeometry:C,releaseStatesOfProgram:L,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function B0(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<l.length;p++)o(l[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_]*f[_];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function z0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(L){return!(L!==Un&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(L){const R=L===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==xi&&n.convert(L)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==Wn&&!R)}function c(L){if(L==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=p>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:U,maxSamples:C}}function H0(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new es,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const T=r?0:n,b=T*4;let M=g.clippingState||null;c.value=M,M=h(p,f,b,d);for(let U=0;U!==b;++U)M[U]=t[U];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,p!==!0||m===null){const g=d+_*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,M=d;b!==_;++b,M+=4)o.copy(u[b]).applyMatrix4(T,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function V0(i){let e=new WeakMap;function t(o,a){return a===Rc?o.mapping=js:a===Cc&&(o.mapping=Ks),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Rc||a===Cc)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Qp(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Al extends Bd{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Os=4,Rh=[.125,.215,.35,.446,.526,.582],ss=20,za=new Al,Ch=new je;let Ha=null,Va=0,Ga=0,Wa=!1;const ts=(1+Math.sqrt(5))/2,Ts=1/ts,Lh=[new H(-ts,Ts,0),new H(ts,Ts,0),new H(-Ts,0,ts),new H(Ts,0,ts),new H(0,ts,-Ts),new H(0,ts,Ts),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class Ph{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ha,Va,Ga),this._renderer.xr.enabled=Wa,e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===js||e.mapping===Ks?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ha=this._renderer.getRenderTarget(),Va=this._renderer.getActiveCubeFace(),Ga=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Zr,format:Un,colorSpace:fn,depthBuffer:!1},s=Ih(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ih(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G0(r)),this._blurMaterial=W0(r,e,t)}return s}_compileMaterial(e){const t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,za)}_sceneToCubeUV(e,t,n,s){const a=new rn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Ch),h.toneMapping=Vi,h.autoClear=!1;const d=new Ut({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),p=new vt(new us,d);let _=!1;const m=e.background;m?m.isColor&&(d.color.copy(m),e.background=null,_=!0):(d.color.copy(Ch),_=!0);for(let g=0;g<6;g++){const T=g%3;T===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):T===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));const b=this._cubeSize;Mo(s,T*b,g>2?b:0,b,b),h.setRenderTarget(s),_&&h.render(p,a),h.render(e,a)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===js||e.mapping===Ks;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new vt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Mo(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,za)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lh[(s-r-1)%Lh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new vt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ss-1),_=r/p,m=isFinite(r)?1+Math.floor(h*_):ss;m>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);const g=[];let T=0;for(let L=0;L<ss;++L){const R=L/_,y=Math.exp(-R*R/2);g.push(y),L===0?T+=y:L<m&&(T+=2*y)}for(let L=0;L<g.length;L++)g[L]=g[L]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:b}=this;f.dTheta.value=p,f.mipInt.value=b-n;const M=this._sizeLods[s],U=3*M*(s>b-Os?s-b+Os:0),C=4*(this._cubeSize-M);Mo(t,U,C,3*M,2*M),c.setRenderTarget(t),c.render(u,za)}}function G0(i){const e=[],t=[],n=[];let s=i;const r=i-Os+1+Rh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Os?c=Rh[o-i+Os-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,_=3,m=2,g=1,T=new Float32Array(_*p*d),b=new Float32Array(m*p*d),M=new Float32Array(g*p*d);for(let C=0;C<d;C++){const L=C%3*2/3-1,R=C>2?0:-1,y=[L,R,0,L+2/3,R,0,L+2/3,R+1,0,L,R,0,L+2/3,R+1,0,L,R+1,0];T.set(y,_*p*C),b.set(f,m*p*C);const x=[C,C,C,C,C,C];M.set(x,g*p*C)}const U=new It;U.setAttribute("position",new Nt(T,_)),U.setAttribute("uv",new Nt(b,m)),U.setAttribute("faceIndex",new Nt(M,g)),e.push(U),s>Os&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ih(i,e,t){const n=new cs(i,e,t);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function W0(i,e,t){const n=new Float32Array(ss),s=new H(0,1,0);return new yi({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Dh(){return new yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Uh(){return new yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function X0(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Rc||c===Cc,h=c===js||c===Ks;if(l||h){let u=e.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new Ph(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Ph(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function q0(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Cr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Y0(i,e,t,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);for(const p in f.morphAttributes){const _=f.morphAttributes[p];for(let m=0,g=_.length;m<g;m++)e.remove(_[m])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const p in d){const _=d[p];for(let m=0,g=_.length;m<g;m++)e.update(_[m],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,p=u.attributes.position;let _=0;if(d!==null){const T=d.array;_=d.version;for(let b=0,M=T.length;b<M;b+=3){const U=T[b+0],C=T[b+1],L=T[b+2];f.push(U,C,C,L,L,U)}}else if(p!==void 0){const T=p.array;_=p.version;for(let b=0,M=T.length/3-1;b<M;b+=3){const U=b+0,C=b+1,L=b+2;f.push(U,C,C,L,L,U)}}else return;const m=new(Pd(f)?Od:Fd)(f,1);m.version=_;const g=r.get(u);g&&e.remove(g),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function j0(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function l(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),t.update(d,n,p))}function h(f,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let m=0;for(let g=0;g<p;g++)m+=d[g];t.update(m,n,1)}function u(f,d,p,_){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<f.length;g++)l(f[g]/o,d[g],_[g]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,p);let g=0;for(let T=0;T<p;T++)g+=d[T]*_[T];t.update(g,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function K0(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function $0(i,e,t){const n=new WeakMap,s=new _t;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let y=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let b=0;d===!0&&(b=1),p===!0&&(b=2),_===!0&&(b=3);let M=a.attributes.position.count*b,U=1;M>e.maxTextureSize&&(U=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const C=new Float32Array(M*U*4*u),L=new Dd(C,M,U,u);L.type=Wn,L.needsUpdate=!0;const R=b*4;for(let x=0;x<u;x++){const v=m[x],w=g[x],S=T[x],D=M*U*4*x;for(let P=0;P<v.count;P++){const F=P*R;d===!0&&(s.fromBufferAttribute(v,P),C[D+F+0]=s.x,C[D+F+1]=s.y,C[D+F+2]=s.z,C[D+F+3]=0),p===!0&&(s.fromBufferAttribute(w,P),C[D+F+4]=s.x,C[D+F+5]=s.y,C[D+F+6]=s.z,C[D+F+7]=0),_===!0&&(s.fromBufferAttribute(S,P),C[D+F+8]=s.x,C[D+F+9]=s.y,C[D+F+10]=s.z,C[D+F+11]=S.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new Ne(M,U)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Z0(i,e,t,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}class Vd extends Gt{constructor(e,t,n,s,r,o,a,c,l,h=Vs){if(h!==Vs&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Vs&&(n=as),n===void 0&&h===Zs&&(n=$s),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Gd=new Gt,Nh=new Vd(1,1),Wd=new Dd,Xd=new Op,qd=new zd,Fh=[],Oh=[],kh=new Float32Array(16),Bh=new Float32Array(9),zh=new Float32Array(4);function or(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Xt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function da(i,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function J0(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Q0(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),Xt(t,e)}}function e_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),Xt(t,e)}}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),Xt(t,e)}}function n_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;zh.set(n),i.uniformMatrix2fv(this.addr,!1,zh),Xt(t,n)}}function i_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;Bh.set(n),i.uniformMatrix3fv(this.addr,!1,Bh),Xt(t,n)}}function s_(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if(Wt(t,n))return;kh.set(n),i.uniformMatrix4fv(this.addr,!1,kh),Xt(t,n)}}function r_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function o_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),Xt(t,e)}}function a_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),Xt(t,e)}}function c_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),Xt(t,e)}}function l_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function h_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),Xt(t,e)}}function u_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),Xt(t,e)}}function d_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),Xt(t,e)}}function f_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nh.compareFunction=Ld,r=Nh):r=Gd,t.setTexture2D(e||r,s)}function p_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xd,s)}function m_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||qd,s)}function g_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wd,s)}function __(i){switch(i){case 5126:return J0;case 35664:return Q0;case 35665:return e_;case 35666:return t_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return h_;case 36295:return u_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function v_(i,e){i.uniform1fv(this.addr,e)}function x_(i,e){const t=or(e,this.size,2);i.uniform2fv(this.addr,t)}function y_(i,e){const t=or(e,this.size,3);i.uniform3fv(this.addr,t)}function M_(i,e){const t=or(e,this.size,4);i.uniform4fv(this.addr,t)}function b_(i,e){const t=or(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function S_(i,e){const t=or(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function w_(i,e){const t=or(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function E_(i,e){i.uniform1iv(this.addr,e)}function T_(i,e){i.uniform2iv(this.addr,e)}function A_(i,e){i.uniform3iv(this.addr,e)}function R_(i,e){i.uniform4iv(this.addr,e)}function C_(i,e){i.uniform1uiv(this.addr,e)}function L_(i,e){i.uniform2uiv(this.addr,e)}function P_(i,e){i.uniform3uiv(this.addr,e)}function I_(i,e){i.uniform4uiv(this.addr,e)}function D_(i,e,t){const n=this.cache,s=e.length,r=da(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Gd,r[o])}function U_(i,e,t){const n=this.cache,s=e.length,r=da(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Xd,r[o])}function N_(i,e,t){const n=this.cache,s=e.length,r=da(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||qd,r[o])}function F_(i,e,t){const n=this.cache,s=e.length,r=da(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),Xt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Wd,r[o])}function O_(i){switch(i){case 5126:return v_;case 35664:return x_;case 35665:return y_;case 35666:return M_;case 35674:return b_;case 35675:return S_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return R_;case 5125:return C_;case 36294:return L_;case 36295:return P_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return F_}}class k_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=__(t.type)}}class B_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=O_(t.type)}}class z_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function Hh(i,e){i.seq.push(e),i.map[e.id]=e}function H_(i,e,t){const n=i.name,s=n.length;for(Xa.lastIndex=0;;){const r=Xa.exec(n),o=Xa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Hh(t,l===void 0?new k_(a,i,e):new B_(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new z_(a),Hh(t,u)),t=u}}}class jo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);H_(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Vh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const V_=37297;let G_=0;function W_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Gh=new st;function X_(i){dt._getMatrix(Gh,dt.workingColorSpace,i);const e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ha:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wh(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+W_(i.getShaderSource(e),o)}else return s}function q_(i,e){const t=X_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Y_(i,e){let t;switch(e){case Yf:t="Linear";break;case jf:t="Reinhard";break;case Kf:t="Cineon";break;case $f:t="ACESFilmic";break;case Jf:t="AgX";break;case Qf:t="Neutral";break;case Zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bo=new H;function j_(){dt.getLuminanceCoefficients(bo);const i=bo.x.toFixed(4),e=bo.y.toFixed(4),t=bo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Lr).join(`
`)}function $_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Z_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Lr(i){return i!==""}function Xh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const J_=/^[ \t]*#include +<([\w\d./]+)>/gm;function sl(i){return i.replace(J_,ev)}const Q_=new Map;function ev(i,e){let t=rt[e];if(t===void 0){const n=Q_.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return sl(t)}const tv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(tv,nv)}function nv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function iv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gd?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===hi&&(e="SHADOWMAP_TYPE_VSM"),e}function sv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case js:case Ks:e="ENVMAP_TYPE_CUBE";break;case ca:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rv(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ks:e="ENVMAP_MODE_REFRACTION";break}return e}function ov(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _d:e="ENVMAP_BLENDING_MULTIPLY";break;case Xf:e="ENVMAP_BLENDING_MIX";break;case qf:e="ENVMAP_BLENDING_ADD";break}return e}function av(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function cv(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=iv(t),l=sv(t),h=rv(t),u=ov(t),f=av(t),d=K_(t),p=$_(r),_=s.createProgram();let m,g,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Lr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Lr).join(`
`),g.length>0&&(g+=`
`)):(m=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Lr).join(`
`),g=[jh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Vi?Y_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,q_("linearToOutputTexel",t.outputColorSpace),j_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Lr).join(`
`)),o=sl(o),o=Xh(o,t),o=qh(o,t),a=sl(a),a=Xh(a,t),a=qh(a,t),o=Yh(o),a=Yh(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const b=T+m+o,M=T+g+a,U=Vh(s,s.VERTEX_SHADER,b),C=Vh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,U),s.attachShader(_,C),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function L(v){if(i.debug.checkShaderErrors){const w=s.getProgramInfoLog(_).trim(),S=s.getShaderInfoLog(U).trim(),D=s.getShaderInfoLog(C).trim();let P=!0,F=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(P=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,U,C);else{const z=Wh(s,U,"vertex"),k=Wh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+w+`
`+z+`
`+k)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(S===""||D==="")&&(F=!1);F&&(v.diagnostics={runnable:P,programLog:w,vertexShader:{log:S,prefix:m},fragmentShader:{log:D,prefix:g}})}s.deleteShader(U),s.deleteShader(C),R=new jo(s,_),y=Z_(s,_)}let R;this.getUniforms=function(){return R===void 0&&L(this),R};let y;this.getAttributes=function(){return y===void 0&&L(this),y};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,V_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G_++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=C,this}let lv=0;class hv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new uv(e),t.set(e,n)),n}}class uv{constructor(e){this.id=lv++,this.code=e,this.usedTimes=0}}function dv(i,e,t,n,s,r,o){const a=new Ud,c=new hv,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,x,v,w,S){const D=w.fog,P=S.geometry,F=y.isMeshStandardMaterial?w.environment:null,z=(y.isMeshStandardMaterial?t:e).get(y.envMap||F),k=z&&z.mapping===ca?z.image.height:null,j=p[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const se=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,oe=se!==void 0?se.length:0;let de=0;P.morphAttributes.position!==void 0&&(de=1),P.morphAttributes.normal!==void 0&&(de=2),P.morphAttributes.color!==void 0&&(de=3);let Ae,W,ie,ee;if(j){const it=$n[j];Ae=it.vertexShader,W=it.fragmentShader}else Ae=y.vertexShader,W=y.fragmentShader,c.update(y),ie=c.getVertexShaderID(y),ee=c.getFragmentShaderID(y);const J=i.getRenderTarget(),fe=i.state.buffers.depth.getReversed(),ge=S.isInstancedMesh===!0,te=S.isBatchedMesh===!0,le=!!y.map,pe=!!y.matcap,xe=!!z,B=!!y.aoMap,Ue=!!y.lightMap,he=!!y.bumpMap,Re=!!y.normalMap,Ie=!!y.displacementMap,N=!!y.emissiveMap,V=!!y.metalnessMap,A=!!y.roughnessMap,E=y.anisotropy>0,O=y.clearcoat>0,Z=y.dispersion>0,q=y.iridescence>0,X=y.sheen>0,_e=y.transmission>0,ve=E&&!!y.anisotropyMap,ce=O&&!!y.clearcoatMap,ke=O&&!!y.clearcoatNormalMap,me=O&&!!y.clearcoatRoughnessMap,Me=q&&!!y.iridescenceMap,Le=q&&!!y.iridescenceThicknessMap,De=X&&!!y.sheenColorMap,Pe=X&&!!y.sheenRoughnessMap,qe=!!y.specularMap,Ee=!!y.specularColorMap,Ge=!!y.specularIntensityMap,G=_e&&!!y.transmissionMap,ye=_e&&!!y.thicknessMap,ne=!!y.gradientMap,ue=!!y.alphaMap,Te=y.alphaTest>0,Ce=!!y.alphaHash,Qe=!!y.extensions;let pt=Vi;y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(pt=i.toneMapping);const At={shaderID:j,shaderType:y.type,shaderName:y.name,vertexShader:Ae,fragmentShader:W,defines:y.defines,customVertexShaderID:ie,customFragmentShaderID:ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:te,batchingColor:te&&S._colorsTexture!==null,instancing:ge,instancingColor:ge&&S.instanceColor!==null,instancingMorph:ge&&S.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:fn,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:pe,envMap:xe,envMapMode:xe&&z.mapping,envMapCubeUVHeight:k,aoMap:B,lightMap:Ue,bumpMap:he,normalMap:Re,displacementMap:f&&Ie,emissiveMap:N,normalMapObjectSpace:Re&&y.normalMapType===rp,normalMapTangentSpace:Re&&y.normalMapType===la,metalnessMap:V,roughnessMap:A,anisotropy:E,anisotropyMap:ve,clearcoat:O,clearcoatMap:ce,clearcoatNormalMap:ke,clearcoatRoughnessMap:me,dispersion:Z,iridescence:q,iridescenceMap:Me,iridescenceThicknessMap:Le,sheen:X,sheenColorMap:De,sheenRoughnessMap:Pe,specularMap:qe,specularColorMap:Ee,specularIntensityMap:Ge,transmission:_e,transmissionMap:G,thicknessMap:ye,gradientMap:ne,opaque:y.transparent===!1&&y.blending===Hs&&y.alphaToCoverage===!1,alphaMap:ue,alphaTest:Te,alphaHash:Ce,combine:y.combine,mapUv:le&&_(y.map.channel),aoMapUv:B&&_(y.aoMap.channel),lightMapUv:Ue&&_(y.lightMap.channel),bumpMapUv:he&&_(y.bumpMap.channel),normalMapUv:Re&&_(y.normalMap.channel),displacementMapUv:Ie&&_(y.displacementMap.channel),emissiveMapUv:N&&_(y.emissiveMap.channel),metalnessMapUv:V&&_(y.metalnessMap.channel),roughnessMapUv:A&&_(y.roughnessMap.channel),anisotropyMapUv:ve&&_(y.anisotropyMap.channel),clearcoatMapUv:ce&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ke&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:me&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:De&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(y.sheenRoughnessMap.channel),specularMapUv:qe&&_(y.specularMap.channel),specularColorMapUv:Ee&&_(y.specularColorMap.channel),specularIntensityMapUv:Ge&&_(y.specularIntensityMap.channel),transmissionMapUv:G&&_(y.transmissionMap.channel),thicknessMapUv:ye&&_(y.thicknessMap.channel),alphaMapUv:ue&&_(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Re||E),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:S.isPoints===!0&&!!P.attributes.uv&&(le||ue),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:fe,skinning:S.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:de,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&v.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&dt.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:N&&y.emissiveMap.isVideoTexture===!0&&dt.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===$t,flipSided:y.side===on,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Qe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Qe&&y.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function g(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const v in y.defines)x.push(v),x.push(y.defines[v]);return y.isRawShaderMaterial===!1&&(T(x,y),b(x,y),x.push(i.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function T(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function b(y,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),y.push(a.mask)}function M(y){const x=p[y.type];let v;if(x){const w=$n[x];v=Kp.clone(w.uniforms)}else v=y.uniforms;return v}function U(y,x){let v;for(let w=0,S=h.length;w<S;w++){const D=h[w];if(D.cacheKey===x){v=D,++v.usedTimes;break}}return v===void 0&&(v=new cv(i,x,y,r),h.push(v)),v}function C(y){if(--y.usedTimes===0){const x=h.indexOf(y);h[x]=h[h.length-1],h.pop(),y.destroy()}}function L(y){c.remove(y)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:g,getUniforms:M,acquireProgram:U,releaseProgram:C,releaseShaderCache:L,programs:h,dispose:R}}function fv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function pv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function $h(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u,f,d,p,_,m){let g=i[e];return g===void 0?(g={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:_,group:m},i[e]=g):(g.id=u.id,g.object=u,g.geometry=f,g.material=d,g.groupOrder=p,g.renderOrder=u.renderOrder,g.z=_,g.group=m),e++,g}function a(u,f,d,p,_,m){const g=o(u,f,d,p,_,m);d.transmission>0?n.push(g):d.transparent===!0?s.push(g):t.push(g)}function c(u,f,d,p,_,m){const g=o(u,f,d,p,_,m);d.transmission>0?n.unshift(g):d.transparent===!0?s.unshift(g):t.unshift(g)}function l(u,f){t.length>1&&t.sort(u||pv),n.length>1&&n.sort(f||Kh),s.length>1&&s.sort(f||Kh)}function h(){for(let u=e,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function mv(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new $h,i.set(n,[o])):s>=r.length?(o=new $h,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function gv(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new je};break;case"SpotLight":t={position:new H,direction:new H,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function _v(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let vv=0;function xv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function yv(i){const e=new gv,t=_v(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const s=new H,r=new Je,o=new Je;function a(l){let h=0,u=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,T=0,b=0,M=0,U=0,C=0,L=0;l.sort(xv);for(let y=0,x=l.length;y<x;y++){const v=l[y],w=v.color,S=v.intensity,D=v.distance,P=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)h+=w.r*S,u+=w.g*S,f+=w.b*S;else if(v.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(v.sh.coefficients[F],S);L++}else if(v.isDirectionalLight){const F=e.get(v);if(F.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){const z=v.shadow,k=t.get(v);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,n.directionalShadow[d]=k,n.directionalShadowMap[d]=P,n.directionalShadowMatrix[d]=v.shadow.matrix,T++}n.directional[d]=F,d++}else if(v.isSpotLight){const F=e.get(v);F.position.setFromMatrixPosition(v.matrixWorld),F.color.copy(w).multiplyScalar(S),F.distance=D,F.coneCos=Math.cos(v.angle),F.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),F.decay=v.decay,n.spot[_]=F;const z=v.shadow;if(v.map&&(n.spotLightMap[U]=v.map,U++,z.updateMatrices(v),v.castShadow&&C++),n.spotLightMatrix[_]=z.matrix,v.castShadow){const k=t.get(v);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=P,M++}_++}else if(v.isRectAreaLight){const F=e.get(v);F.color.copy(w).multiplyScalar(S),F.halfWidth.set(v.width*.5,0,0),F.halfHeight.set(0,v.height*.5,0),n.rectArea[m]=F,m++}else if(v.isPointLight){const F=e.get(v);if(F.color.copy(v.color).multiplyScalar(v.intensity),F.distance=v.distance,F.decay=v.decay,v.castShadow){const z=v.shadow,k=t.get(v);k.shadowIntensity=z.intensity,k.shadowBias=z.bias,k.shadowNormalBias=z.normalBias,k.shadowRadius=z.radius,k.shadowMapSize=z.mapSize,k.shadowCameraNear=z.camera.near,k.shadowCameraFar=z.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=P,n.pointShadowMatrix[p]=v.shadow.matrix,b++}n.point[p]=F,p++}else if(v.isHemisphereLight){const F=e.get(v);F.skyColor.copy(v.color).multiplyScalar(S),F.groundColor.copy(v.groundColor).multiplyScalar(S),n.hemi[g]=F,g++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==g||R.numDirectionalShadows!==T||R.numPointShadows!==b||R.numSpotShadows!==M||R.numSpotMaps!==U||R.numLightProbes!==L)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=m,n.point.length=p,n.hemi.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+U-C,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=L,R.directionalLength=d,R.pointLength=p,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=g,R.numDirectionalShadows=T,R.numPointShadows=b,R.numSpotShadows=M,R.numSpotMaps=U,R.numLightProbes=L,n.version=vv++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0;const m=h.matrixWorldInverse;for(let g=0,T=l.length;g<T;g++){const b=l[g];if(b.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(b.isRectAreaLight){const M=n.rectArea[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),p++}else if(b.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Zh(i){const e=new yv(i),t=[],n=[];function s(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Mv(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Zh(i),e.set(s,[a])):r>=o.length?(a=new Zh(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class bv extends Tn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sv extends Tn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`;function Tv(i,e,t){let n=new Tl;const s=new Ne,r=new Ne,o=new _t,a=new bv({depthPacking:sp}),c=new Sv,l={},h=t.maxTextureSize,u={[vi]:on,[on]:vi,[$t]:$t},f=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:wv,fragmentShader:Ev}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const p=new It;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new vt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gd;let g=this.type;this.render=function(C,L,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const y=i.getRenderTarget(),x=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),w=i.state;w.setBlending(Hi),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const S=g!==hi&&this.type===hi,D=g===hi&&this.type!==hi;for(let P=0,F=C.length;P<F;P++){const z=C[P],k=z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const j=k.getFrameExtents();if(s.multiply(j),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,k.mapSize.y=r.y)),k.map===null||S===!0||D===!0){const oe=this.type!==hi?{minFilter:dn,magFilter:dn}:{};k.map!==null&&k.map.dispose(),k.map=new cs(s.x,s.y,oe),k.map.texture.name=z.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const se=k.getViewportCount();for(let oe=0;oe<se;oe++){const de=k.getViewport(oe);o.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),w.viewport(o),k.updateMatrices(z,oe),n=k.getFrustum(),M(L,R,k.camera,z,this.type)}k.isPointLightShadow!==!0&&this.type===hi&&T(k,R),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(y,x,v)};function T(C,L){const R=e.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new cs(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(L,null,R,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(L,null,R,d,_,null)}function b(C,L,R,y){let x=null;const v=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(v!==void 0)x=v;else if(x=R.isPointLight===!0?c:a,i.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const w=x.uuid,S=L.uuid;let D=l[w];D===void 0&&(D={},l[w]=D);let P=D[S];P===void 0&&(P=x.clone(),D[S]=P,L.addEventListener("dispose",U)),x=P}if(x.visible=L.visible,x.wireframe=L.wireframe,y===hi?x.side=L.shadowSide!==null?L.shadowSide:L.side:x.side=L.shadowSide!==null?L.shadowSide:u[L.side],x.alphaMap=L.alphaMap,x.alphaTest=L.alphaTest,x.map=L.map,x.clipShadows=L.clipShadows,x.clippingPlanes=L.clippingPlanes,x.clipIntersection=L.clipIntersection,x.displacementMap=L.displacementMap,x.displacementScale=L.displacementScale,x.displacementBias=L.displacementBias,x.wireframeLinewidth=L.wireframeLinewidth,x.linewidth=L.linewidth,R.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const w=i.properties.get(x);w.light=R}return x}function M(C,L,R,y,x){if(C.visible===!1)return;if(C.layers.test(L.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===hi)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);const S=e.update(C),D=C.material;if(Array.isArray(D)){const P=S.groups;for(let F=0,z=P.length;F<z;F++){const k=P[F],j=D[k.materialIndex];if(j&&j.visible){const se=b(C,j,y,x);C.onBeforeShadow(i,C,L,R,S,se,k),i.renderBufferDirect(R,null,S,se,C,k),C.onAfterShadow(i,C,L,R,S,se,k)}}}else if(D.visible){const P=b(C,D,y,x);C.onBeforeShadow(i,C,L,R,S,P,null),i.renderBufferDirect(R,null,S,P,C,null),C.onAfterShadow(i,C,L,R,S,P,null)}}const w=C.children;for(let S=0,D=w.length;S<D;S++)M(w[S],L,R,y,x)}function U(C){C.target.removeEventListener("dispose",U);for(const R in l){const y=l[R],x=C.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Av={[Mc]:bc,[Sc]:Tc,[wc]:Ac,[Ys]:Ec,[bc]:Mc,[Tc]:Sc,[Ac]:wc,[Ec]:Ys};function Rv(i,e){function t(){let G=!1;const ye=new _t;let ne=null;const ue=new _t(0,0,0,0);return{setMask:function(Te){ne!==Te&&!G&&(i.colorMask(Te,Te,Te,Te),ne=Te)},setLocked:function(Te){G=Te},setClear:function(Te,Ce,Qe,pt,At){At===!0&&(Te*=pt,Ce*=pt,Qe*=pt),ye.set(Te,Ce,Qe,pt),ue.equals(ye)===!1&&(i.clearColor(Te,Ce,Qe,pt),ue.copy(ye))},reset:function(){G=!1,ne=null,ue.set(-1,0,0,0)}}}function n(){let G=!1,ye=!1,ne=null,ue=null,Te=null;return{setReversed:function(Ce){if(ye!==Ce){const Qe=e.get("EXT_clip_control");ye?Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.ZERO_TO_ONE_EXT):Qe.clipControlEXT(Qe.LOWER_LEFT_EXT,Qe.NEGATIVE_ONE_TO_ONE_EXT);const pt=Te;Te=null,this.setClear(pt)}ye=Ce},getReversed:function(){return ye},setTest:function(Ce){Ce?J(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Ce){ne!==Ce&&!G&&(i.depthMask(Ce),ne=Ce)},setFunc:function(Ce){if(ye&&(Ce=Av[Ce]),ue!==Ce){switch(Ce){case Mc:i.depthFunc(i.NEVER);break;case bc:i.depthFunc(i.ALWAYS);break;case Sc:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case wc:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Tc:i.depthFunc(i.GREATER);break;case Ac:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=Ce}},setLocked:function(Ce){G=Ce},setClear:function(Ce){Te!==Ce&&(ye&&(Ce=1-Ce),i.clearDepth(Ce),Te=Ce)},reset:function(){G=!1,ne=null,ue=null,Te=null,ye=!1}}}function s(){let G=!1,ye=null,ne=null,ue=null,Te=null,Ce=null,Qe=null,pt=null,At=null;return{setTest:function(it){G||(it?J(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(it){ye!==it&&!G&&(i.stencilMask(it),ye=it)},setFunc:function(it,qt,Ht){(ne!==it||ue!==qt||Te!==Ht)&&(i.stencilFunc(it,qt,Ht),ne=it,ue=qt,Te=Ht)},setOp:function(it,qt,Ht){(Ce!==it||Qe!==qt||pt!==Ht)&&(i.stencilOp(it,qt,Ht),Ce=it,Qe=qt,pt=Ht)},setLocked:function(it){G=it},setClear:function(it){At!==it&&(i.clearStencil(it),At=it)},reset:function(){G=!1,ye=null,ne=null,ue=null,Te=null,Ce=null,Qe=null,pt=null,At=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],p=null,_=!1,m=null,g=null,T=null,b=null,M=null,U=null,C=null,L=new je(0,0,0),R=0,y=!1,x=null,v=null,w=null,S=null,D=null;const P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,z=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=z>=1):k.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=z>=2);let j=null,se={};const oe=i.getParameter(i.SCISSOR_BOX),de=i.getParameter(i.VIEWPORT),Ae=new _t().fromArray(oe),W=new _t().fromArray(de);function ie(G,ye,ne,ue){const Te=new Uint8Array(4),Ce=i.createTexture();i.bindTexture(G,Ce),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qe=0;Qe<ne;Qe++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(ye,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,Te):i.texImage2D(ye+Qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Te);return Ce}const ee={};ee[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),ee[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ee[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),J(i.DEPTH_TEST),o.setFunc(Ys),he(!1),Re(Zl),J(i.CULL_FACE),B(Hi);function J(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function fe(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ge(G,ye){return u[G]!==ye?(i.bindFramebuffer(G,ye),u[G]=ye,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ye),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ye),!0):!1}function te(G,ye){let ne=d,ue=!1;if(G){ne=f.get(ye),ne===void 0&&(ne=[],f.set(ye,ne));const Te=G.textures;if(ne.length!==Te.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Ce=0,Qe=Te.length;Ce<Qe;Ce++)ne[Ce]=i.COLOR_ATTACHMENT0+Ce;ne.length=Te.length,ue=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ue=!0);ue&&i.drawBuffers(ne)}function le(G){return p!==G?(i.useProgram(G),p=G,!0):!1}const pe={[is]:i.FUNC_ADD,[Rf]:i.FUNC_SUBTRACT,[Cf]:i.FUNC_REVERSE_SUBTRACT};pe[Lf]=i.MIN,pe[Pf]=i.MAX;const xe={[If]:i.ZERO,[Df]:i.ONE,[Uf]:i.SRC_COLOR,[xc]:i.SRC_ALPHA,[zf]:i.SRC_ALPHA_SATURATE,[kf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[yc]:i.ONE_MINUS_SRC_ALPHA,[Bf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Hf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function B(G,ye,ne,ue,Te,Ce,Qe,pt,At,it){if(G===Hi){_===!0&&(fe(i.BLEND),_=!1);return}if(_===!1&&(J(i.BLEND),_=!0),G!==Af){if(G!==m||it!==y){if((g!==is||M!==is)&&(i.blendEquation(i.FUNC_ADD),g=is,M=is),it)switch(G){case Hs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFunc(i.ONE,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}T=null,b=null,U=null,C=null,L.set(0,0,0),R=0,m=G,y=it}return}Te=Te||ye,Ce=Ce||ne,Qe=Qe||ue,(ye!==g||Te!==M)&&(i.blendEquationSeparate(pe[ye],pe[Te]),g=ye,M=Te),(ne!==T||ue!==b||Ce!==U||Qe!==C)&&(i.blendFuncSeparate(xe[ne],xe[ue],xe[Ce],xe[Qe]),T=ne,b=ue,U=Ce,C=Qe),(pt.equals(L)===!1||At!==R)&&(i.blendColor(pt.r,pt.g,pt.b,At),L.copy(pt),R=At),m=G,y=!1}function Ue(G,ye){G.side===$t?fe(i.CULL_FACE):J(i.CULL_FACE);let ne=G.side===on;ye&&(ne=!ne),he(ne),G.blending===Hs&&G.transparent===!1?B(Hi):B(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),r.setMask(G.colorWrite);const ue=G.stencilWrite;a.setTest(ue),ue&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),N(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?J(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(G){x!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),x=G)}function Re(G){G!==wf?(J(i.CULL_FACE),G!==v&&(G===Zl?i.cullFace(i.BACK):G===Ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),v=G}function Ie(G){G!==w&&(F&&i.lineWidth(G),w=G)}function N(G,ye,ne){G?(J(i.POLYGON_OFFSET_FILL),(S!==ye||D!==ne)&&(i.polygonOffset(ye,ne),S=ye,D=ne)):fe(i.POLYGON_OFFSET_FILL)}function V(G){G?J(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function A(G){G===void 0&&(G=i.TEXTURE0+P-1),j!==G&&(i.activeTexture(G),j=G)}function E(G,ye,ne){ne===void 0&&(j===null?ne=i.TEXTURE0+P-1:ne=j);let ue=se[ne];ue===void 0&&(ue={type:void 0,texture:void 0},se[ne]=ue),(ue.type!==G||ue.texture!==ye)&&(j!==ne&&(i.activeTexture(ne),j=ne),i.bindTexture(G,ye||ee[G]),ue.type=G,ue.texture=ye)}function O(){const G=se[j];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _e(){try{i.texSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ve(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ke(){try{i.texStorage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{i.texStorage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function De(G){Ae.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),Ae.copy(G))}function Pe(G){W.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),W.copy(G))}function qe(G,ye){let ne=l.get(ye);ne===void 0&&(ne=new WeakMap,l.set(ye,ne));let ue=ne.get(G);ue===void 0&&(ue=i.getUniformBlockIndex(ye,G.name),ne.set(G,ue))}function Ee(G,ye){const ue=l.get(ye).get(G);c.get(ye)!==ue&&(i.uniformBlockBinding(ye,ue,G.__bindingPointIndex),c.set(ye,ue))}function Ge(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,se={},u={},f=new WeakMap,d=[],p=null,_=!1,m=null,g=null,T=null,b=null,M=null,U=null,C=null,L=new je(0,0,0),R=0,y=!1,x=null,v=null,w=null,S=null,D=null,Ae.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:J,disable:fe,bindFramebuffer:ge,drawBuffers:te,useProgram:le,setBlending:B,setMaterial:Ue,setFlipSided:he,setCullFace:Re,setLineWidth:Ie,setPolygonOffset:N,setScissorTest:V,activeTexture:A,bindTexture:E,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:q,texImage2D:Me,texImage3D:Le,updateUBOMapping:qe,uniformBlockBinding:Ee,texStorage2D:ke,texStorage3D:me,texSubImage2D:X,texSubImage3D:_e,compressedTexSubImage2D:ve,compressedTexSubImage3D:ce,scissor:De,viewport:Pe,reset:Ge}}function Jh(i,e,t,n){const s=Cv(n);switch(t){case Sd:return i*e;case Ed:return i*e;case Td:return i*e*2;case sr:return i*e/s.components*s.byteLength;case Ml:return i*e/s.components*s.byteLength;case Ad:return i*e*2/s.components*s.byteLength;case bl:return i*e*2/s.components*s.byteLength;case wd:return i*e*3/s.components*s.byteLength;case Un:return i*e*4/s.components*s.byteLength;case Sl:return i*e*4/s.components*s.byteLength;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Dc:return Math.max(i,16)*Math.max(e,8)/4;case Lc:case Ic:return Math.max(i,8)*Math.max(e,8)/2;case Uc:case Nc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yo:case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Rd:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case el:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cv(i){switch(i){case xi:case yd:return{byteLength:1,components:1};case Wr:case Md:case Zr:return{byteLength:2,components:1};case xl:case yl:return{byteLength:2,components:4};case as:case vl:case Wn:return{byteLength:4,components:1};case bd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Lv(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,E){return d?new OffscreenCanvas(A,E):Yr("canvas")}function _(A,E,O){let Z=1;const q=V(A);if((q.width>O||q.height>O)&&(Z=O/Math.max(q.width,q.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const X=Math.floor(Z*q.width),_e=Math.floor(Z*q.height);u===void 0&&(u=p(X,_e));const ve=E?p(X,_e):u;return ve.width=X,ve.height=_e,ve.getContext("2d").drawImage(A,0,0,X,_e),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+X+"x"+_e+")."),ve}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),A;return A}function m(A){return A.generateMipmaps}function g(A){i.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,E,O,Z,q=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let X=E;if(E===i.RED&&(O===i.FLOAT&&(X=i.R32F),O===i.HALF_FLOAT&&(X=i.R16F),O===i.UNSIGNED_BYTE&&(X=i.R8)),E===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.R8UI),O===i.UNSIGNED_SHORT&&(X=i.R16UI),O===i.UNSIGNED_INT&&(X=i.R32UI),O===i.BYTE&&(X=i.R8I),O===i.SHORT&&(X=i.R16I),O===i.INT&&(X=i.R32I)),E===i.RG&&(O===i.FLOAT&&(X=i.RG32F),O===i.HALF_FLOAT&&(X=i.RG16F),O===i.UNSIGNED_BYTE&&(X=i.RG8)),E===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RG8UI),O===i.UNSIGNED_SHORT&&(X=i.RG16UI),O===i.UNSIGNED_INT&&(X=i.RG32UI),O===i.BYTE&&(X=i.RG8I),O===i.SHORT&&(X=i.RG16I),O===i.INT&&(X=i.RG32I)),E===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGB8UI),O===i.UNSIGNED_SHORT&&(X=i.RGB16UI),O===i.UNSIGNED_INT&&(X=i.RGB32UI),O===i.BYTE&&(X=i.RGB8I),O===i.SHORT&&(X=i.RGB16I),O===i.INT&&(X=i.RGB32I)),E===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),O===i.UNSIGNED_INT&&(X=i.RGBA32UI),O===i.BYTE&&(X=i.RGBA8I),O===i.SHORT&&(X=i.RGBA16I),O===i.INT&&(X=i.RGBA32I)),E===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),E===i.RGBA){const _e=q?ha:dt.getTransfer(Z);O===i.FLOAT&&(X=i.RGBA32F),O===i.HALF_FLOAT&&(X=i.RGBA16F),O===i.UNSIGNED_BYTE&&(X=_e===Et?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function M(A,E){let O;return A?E===null||E===as||E===$s?O=i.DEPTH24_STENCIL8:E===Wn?O=i.DEPTH32F_STENCIL8:E===Wr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===as||E===$s?O=i.DEPTH_COMPONENT24:E===Wn?O=i.DEPTH_COMPONENT32F:E===Wr&&(O=i.DEPTH_COMPONENT16),O}function U(A,E){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==dn&&A.minFilter!==En?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function C(A){const E=A.target;E.removeEventListener("dispose",C),R(E),E.isVideoTexture&&h.delete(E)}function L(A){const E=A.target;E.removeEventListener("dispose",L),x(E)}function R(A){const E=n.get(A);if(E.__webglInit===void 0)return;const O=A.source,Z=f.get(O);if(Z){const q=Z[E.__cacheKey];q.usedTimes--,q.usedTimes===0&&y(A),Object.keys(Z).length===0&&f.delete(O)}n.remove(A)}function y(A){const E=n.get(A);i.deleteTexture(E.__webglTexture);const O=A.source,Z=f.get(O);delete Z[E.__cacheKey],o.memory.textures--}function x(A){const E=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let q=0;q<E.__webglFramebuffer[Z].length;q++)i.deleteFramebuffer(E.__webglFramebuffer[Z][q]);else i.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)i.deleteFramebuffer(E.__webglFramebuffer[Z]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const O=A.textures;for(let Z=0,q=O.length;Z<q;Z++){const X=n.get(O[Z]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),o.memory.textures--),n.remove(O[Z])}n.remove(A)}let v=0;function w(){v=0}function S(){const A=v;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),v+=1,A}function D(A){const E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function P(A,E){const O=n.get(A);if(A.isVideoTexture&&Ie(A),A.isRenderTargetTexture===!1&&A.version>0&&O.__version!==A.version){const Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(O,A,E);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+E)}function F(A,E){const O=n.get(A);if(A.version>0&&O.__version!==A.version){W(O,A,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+E)}function z(A,E){const O=n.get(A);if(A.version>0&&O.__version!==A.version){W(O,A,E);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+E)}function k(A,E){const O=n.get(A);if(A.version>0&&O.__version!==A.version){ie(O,A,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+E)}const j={[os]:i.REPEAT,[Bi]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},se={[dn]:i.NEAREST,[xd]:i.NEAREST_MIPMAP_NEAREST,[Rr]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[Vo]:i.LINEAR_MIPMAP_NEAREST,[pi]:i.LINEAR_MIPMAP_LINEAR},oe={[op]:i.NEVER,[dp]:i.ALWAYS,[ap]:i.LESS,[Ld]:i.LEQUAL,[cp]:i.EQUAL,[up]:i.GEQUAL,[lp]:i.GREATER,[hp]:i.NOTEQUAL};function de(A,E){if(E.type===Wn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===En||E.magFilter===Vo||E.magFilter===Rr||E.magFilter===pi||E.minFilter===En||E.minFilter===Vo||E.minFilter===Rr||E.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,j[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,j[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,j[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,se[E.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,se[E.minFilter]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,oe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===dn||E.minFilter!==Rr&&E.minFilter!==pi||E.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ae(A,E){let O=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",C));const Z=E.source;let q=f.get(Z);q===void 0&&(q={},f.set(Z,q));const X=D(E);if(X!==A.__cacheKey){q[X]===void 0&&(q[X]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),q[X].usedTimes++;const _e=q[A.__cacheKey];_e!==void 0&&(q[A.__cacheKey].usedTimes--,_e.usedTimes===0&&y(E)),A.__cacheKey=X,A.__webglTexture=q[X].texture}return O}function W(A,E,O){let Z=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=i.TEXTURE_3D);const q=Ae(A,E),X=E.source;t.bindTexture(Z,A.__webglTexture,i.TEXTURE0+O);const _e=n.get(X);if(X.version!==_e.__version||q===!0){t.activeTexture(i.TEXTURE0+O);const ve=dt.getPrimaries(dt.workingColorSpace),ce=E.colorSpace===Ui?null:dt.getPrimaries(E.colorSpace),ke=E.colorSpace===Ui||ve===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);let me=_(E.image,!1,s.maxTextureSize);me=N(E,me);const Me=r.convert(E.format,E.colorSpace),Le=r.convert(E.type);let De=b(E.internalFormat,Me,Le,E.colorSpace,E.isVideoTexture);de(Z,E);let Pe;const qe=E.mipmaps,Ee=E.isVideoTexture!==!0,Ge=_e.__version===void 0||q===!0,G=X.dataReady,ye=U(E,me);if(E.isDepthTexture)De=M(E.format===Zs,E.type),Ge&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,De,me.width,me.height):t.texImage2D(i.TEXTURE_2D,0,De,me.width,me.height,0,Me,Le,null));else if(E.isDataTexture)if(qe.length>0){Ee&&Ge&&t.texStorage2D(i.TEXTURE_2D,ye,De,qe[0].width,qe[0].height);for(let ne=0,ue=qe.length;ne<ue;ne++)Pe=qe[ne],Ee?G&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Pe.width,Pe.height,Me,Le,Pe.data):t.texImage2D(i.TEXTURE_2D,ne,De,Pe.width,Pe.height,0,Me,Le,Pe.data);E.generateMipmaps=!1}else Ee?(Ge&&t.texStorage2D(i.TEXTURE_2D,ye,De,me.width,me.height),G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me.width,me.height,Me,Le,me.data)):t.texImage2D(i.TEXTURE_2D,0,De,me.width,me.height,0,Me,Le,me.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ee&&Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,De,qe[0].width,qe[0].height,me.depth);for(let ne=0,ue=qe.length;ne<ue;ne++)if(Pe=qe[ne],E.format!==Un)if(Me!==null)if(Ee){if(G)if(E.layerUpdates.size>0){const Te=Jh(Pe.width,Pe.height,E.format,E.type);for(const Ce of E.layerUpdates){const Qe=Pe.data.subarray(Ce*Te/Pe.data.BYTES_PER_ELEMENT,(Ce+1)*Te/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,Ce,Pe.width,Pe.height,1,Me,Qe)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Pe.width,Pe.height,me.depth,Me,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ne,De,Pe.width,Pe.height,me.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?G&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ne,0,0,0,Pe.width,Pe.height,me.depth,Me,Le,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ne,De,Pe.width,Pe.height,me.depth,0,Me,Le,Pe.data)}else{Ee&&Ge&&t.texStorage2D(i.TEXTURE_2D,ye,De,qe[0].width,qe[0].height);for(let ne=0,ue=qe.length;ne<ue;ne++)Pe=qe[ne],E.format!==Un?Me!==null?Ee?G&&t.compressedTexSubImage2D(i.TEXTURE_2D,ne,0,0,Pe.width,Pe.height,Me,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,ne,De,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?G&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Pe.width,Pe.height,Me,Le,Pe.data):t.texImage2D(i.TEXTURE_2D,ne,De,Pe.width,Pe.height,0,Me,Le,Pe.data)}else if(E.isDataArrayTexture)if(Ee){if(Ge&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ye,De,me.width,me.height,me.depth),G)if(E.layerUpdates.size>0){const ne=Jh(me.width,me.height,E.format,E.type);for(const ue of E.layerUpdates){const Te=me.data.subarray(ue*ne/me.data.BYTES_PER_ELEMENT,(ue+1)*ne/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,me.width,me.height,1,Me,Le,Te)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Me,Le,me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,me.width,me.height,me.depth,0,Me,Le,me.data);else if(E.isData3DTexture)Ee?(Ge&&t.texStorage3D(i.TEXTURE_3D,ye,De,me.width,me.height,me.depth),G&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Me,Le,me.data)):t.texImage3D(i.TEXTURE_3D,0,De,me.width,me.height,me.depth,0,Me,Le,me.data);else if(E.isFramebufferTexture){if(Ge)if(Ee)t.texStorage2D(i.TEXTURE_2D,ye,De,me.width,me.height);else{let ne=me.width,ue=me.height;for(let Te=0;Te<ye;Te++)t.texImage2D(i.TEXTURE_2D,Te,De,ne,ue,0,Me,Le,null),ne>>=1,ue>>=1}}else if(qe.length>0){if(Ee&&Ge){const ne=V(qe[0]);t.texStorage2D(i.TEXTURE_2D,ye,De,ne.width,ne.height)}for(let ne=0,ue=qe.length;ne<ue;ne++)Pe=qe[ne],Ee?G&&t.texSubImage2D(i.TEXTURE_2D,ne,0,0,Me,Le,Pe):t.texImage2D(i.TEXTURE_2D,ne,De,Me,Le,Pe);E.generateMipmaps=!1}else if(Ee){if(Ge){const ne=V(me);t.texStorage2D(i.TEXTURE_2D,ye,De,ne.width,ne.height)}G&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Le,me)}else t.texImage2D(i.TEXTURE_2D,0,De,Me,Le,me);m(E)&&g(Z),_e.__version=X.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function ie(A,E,O){if(E.image.length!==6)return;const Z=Ae(A,E),q=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+O);const X=n.get(q);if(q.version!==X.__version||Z===!0){t.activeTexture(i.TEXTURE0+O);const _e=dt.getPrimaries(dt.workingColorSpace),ve=E.colorSpace===Ui?null:dt.getPrimaries(E.colorSpace),ce=E.colorSpace===Ui||_e===ve?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);const ke=E.isCompressedTexture||E.image[0].isCompressedTexture,me=E.image[0]&&E.image[0].isDataTexture,Me=[];for(let ue=0;ue<6;ue++)!ke&&!me?Me[ue]=_(E.image[ue],!0,s.maxCubemapSize):Me[ue]=me?E.image[ue].image:E.image[ue],Me[ue]=N(E,Me[ue]);const Le=Me[0],De=r.convert(E.format,E.colorSpace),Pe=r.convert(E.type),qe=b(E.internalFormat,De,Pe,E.colorSpace),Ee=E.isVideoTexture!==!0,Ge=X.__version===void 0||Z===!0,G=q.dataReady;let ye=U(E,Le);de(i.TEXTURE_CUBE_MAP,E);let ne;if(ke){Ee&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,qe,Le.width,Le.height);for(let ue=0;ue<6;ue++){ne=Me[ue].mipmaps;for(let Te=0;Te<ne.length;Te++){const Ce=ne[Te];E.format!==Un?De!==null?Ee?G&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,0,0,Ce.width,Ce.height,De,Ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,qe,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,0,0,Ce.width,Ce.height,De,Pe,Ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te,qe,Ce.width,Ce.height,0,De,Pe,Ce.data)}}}else{if(ne=E.mipmaps,Ee&&Ge){ne.length>0&&ye++;const ue=V(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ye,qe,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(me){Ee?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Me[ue].width,Me[ue].height,De,Pe,Me[ue].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,qe,Me[ue].width,Me[ue].height,0,De,Pe,Me[ue].data);for(let Te=0;Te<ne.length;Te++){const Qe=ne[Te].image[ue].image;Ee?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,0,0,Qe.width,Qe.height,De,Pe,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,qe,Qe.width,Qe.height,0,De,Pe,Qe.data)}}else{Ee?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,De,Pe,Me[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,qe,De,Pe,Me[ue]);for(let Te=0;Te<ne.length;Te++){const Ce=ne[Te];Ee?G&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,0,0,De,Pe,Ce.image[ue]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Te+1,qe,De,Pe,Ce.image[ue])}}}m(E)&&g(i.TEXTURE_CUBE_MAP),X.__version=q.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function ee(A,E,O,Z,q,X){const _e=r.convert(O.format,O.colorSpace),ve=r.convert(O.type),ce=b(O.internalFormat,_e,ve,O.colorSpace),ke=n.get(E),me=n.get(O);if(me.__renderTarget=E,!ke.__hasExternalTextures){const Me=Math.max(1,E.width>>X),Le=Math.max(1,E.height>>X);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,X,ce,Me,Le,E.depth,0,_e,ve,null):t.texImage2D(q,X,ce,Me,Le,0,_e,ve,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Re(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,q,me.__webglTexture,0,he(E)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,q,me.__webglTexture,X),t.bindFramebuffer(i.FRAMEBUFFER,null)}function J(A,E,O){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){const Z=E.depthTexture,q=Z&&Z.isDepthTexture?Z.type:null,X=M(E.stencilBuffer,q),_e=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=he(E);Re(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve,X,E.width,E.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,X,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,X,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,A)}else{const Z=E.textures;for(let q=0;q<Z.length;q++){const X=Z[q],_e=r.convert(X.format,X.colorSpace),ve=r.convert(X.type),ce=b(X.internalFormat,_e,ve,X.colorSpace),ke=he(E);O&&Re(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,ce,E.width,E.height):Re(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke,ce,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ce,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),P(E.depthTexture,0);const q=Z.__webglTexture,X=he(E);if(E.depthTexture.format===Vs)Re(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,q,0);else if(E.depthTexture.format===Zs)Re(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function ge(A){const E=n.get(A),O=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){const Z=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){const q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",q)};Z.addEventListener("dispose",q),E.__depthDisposeCallback=q}E.__boundDepthTexture=Z}if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");fe(E.__webglFramebuffer,A)}else if(O){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=i.createRenderbuffer(),J(E.__webglDepthbuffer[Z],A,!1);else{const q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=E.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,X)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),J(E.__webglDepthbuffer,A,!1);else{const Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function te(A,E,O){const Z=n.get(A);E!==void 0&&ee(Z.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ge(A)}function le(A){const E=A.texture,O=n.get(A),Z=n.get(E);A.addEventListener("dispose",L);const q=A.textures,X=A.isWebGLCubeRenderTarget===!0,_e=q.length>1;if(_e||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=E.version,o.memory.textures++),X){O.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer[ve]=[];for(let ce=0;ce<E.mipmaps.length;ce++)O.__webglFramebuffer[ve][ce]=i.createFramebuffer()}else O.__webglFramebuffer[ve]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){O.__webglFramebuffer=[];for(let ve=0;ve<E.mipmaps.length;ve++)O.__webglFramebuffer[ve]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(_e)for(let ve=0,ce=q.length;ve<ce;ve++){const ke=n.get(q[ve]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Re(A)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ve=0;ve<q.length;ve++){const ce=q[ve];O.__webglColorRenderbuffer[ve]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ve]);const ke=r.convert(ce.format,ce.colorSpace),me=r.convert(ce.type),Me=b(ce.internalFormat,ke,me,ce.colorSpace,A.isXRRenderTarget===!0),Le=he(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,Me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,O.__webglColorRenderbuffer[ve])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),J(O.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),de(i.TEXTURE_CUBE_MAP,E);for(let ve=0;ve<6;ve++)if(E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)ee(O.__webglFramebuffer[ve][ce],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,ce);else ee(O.__webglFramebuffer[ve],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);m(E)&&g(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(_e){for(let ve=0,ce=q.length;ve<ce;ve++){const ke=q[ve],me=n.get(ke);t.bindTexture(i.TEXTURE_2D,me.__webglTexture),de(i.TEXTURE_2D,ke),ee(O.__webglFramebuffer,A,ke,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,0),m(ke)&&g(i.TEXTURE_2D)}t.unbindTexture()}else{let ve=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ve=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ve,Z.__webglTexture),de(ve,E),E.mipmaps&&E.mipmaps.length>0)for(let ce=0;ce<E.mipmaps.length;ce++)ee(O.__webglFramebuffer[ce],A,E,i.COLOR_ATTACHMENT0,ve,ce);else ee(O.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,ve,0);m(E)&&g(ve),t.unbindTexture()}A.depthBuffer&&ge(A)}function pe(A){const E=A.textures;for(let O=0,Z=E.length;O<Z;O++){const q=E[O];if(m(q)){const X=T(A),_e=n.get(q).__webglTexture;t.bindTexture(X,_e),g(X),t.unbindTexture()}}}const xe=[],B=[];function Ue(A){if(A.samples>0){if(Re(A)===!1){const E=A.textures,O=A.width,Z=A.height;let q=i.COLOR_BUFFER_BIT;const X=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(A),ve=E.length>1;if(ve)for(let ce=0;ce<E.length;ce++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ce=0;ce<E.length;ce++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),ve){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ce]);const ke=n.get(E[ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ke,0)}i.blitFramebuffer(0,0,O,Z,0,0,O,Z,q,i.NEAREST),c===!0&&(xe.length=0,B.length=0,xe.push(i.COLOR_ATTACHMENT0+ce),A.depthBuffer&&A.resolveDepthBuffer===!1&&(xe.push(X),B.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ve)for(let ce=0;ce<E.length;ce++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,_e.__webglColorRenderbuffer[ce]);const ke=n.get(E[ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.TEXTURE_2D,ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function he(A){return Math.min(s.maxSamples,A.samples)}function Re(A){const E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ie(A){const E=o.render.frame;h.get(A)!==E&&(h.set(A,E),A.update())}function N(A,E){const O=A.colorSpace,Z=A.format,q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||O!==fn&&O!==Ui&&(dt.getTransfer(O)===Et?(Z!==Un||q!==xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),E}function V(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=S,this.resetTextureUnits=w,this.setTexture2D=P,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=k,this.rebindTextures=te,this.setupRenderTarget=le,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Re}function Pv(i,e){function t(n,s=Ui){let r;const o=dt.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yd)return i.BYTE;if(n===Md)return i.SHORT;if(n===Wr)return i.UNSIGNED_SHORT;if(n===vl)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Zr)return i.HALF_FLOAT;if(n===Sd)return i.ALPHA;if(n===wd)return i.RGB;if(n===Un)return i.RGBA;if(n===Ed)return i.LUMINANCE;if(n===Td)return i.LUMINANCE_ALPHA;if(n===Vs)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===sr)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===Ad)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===Go||n===Wo||n===Xo||n===qo)if(o===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Lc||n===Pc||n===Ic||n===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Uc||n===Nc||n===Fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Uc||n===Nc)return o===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oc||n===kc||n===Bc||n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===jc||n===Kc||n===$c)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Gc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$c)return o===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yo||n===Zc||n===Jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yo)return o===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rd||n===Qc||n===el||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Iv extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Nn extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dv={type:"move"};class qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dv)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Uv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`;class Fv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Gt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new yi({vertexShader:Uv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ov extends rr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null;const _=new Fv,m=t.getContextAttributes();let g=null,T=null;const b=[],M=[],U=new Ne;let C=null;const L=new rn;L.viewport=new _t;const R=new rn;R.viewport=new _t;const y=[L,R],x=new Iv;let v=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let ie=b[W];return ie===void 0&&(ie=new qa,b[W]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(W){let ie=b[W];return ie===void 0&&(ie=new qa,b[W]=ie),ie.getGripSpace()},this.getHand=function(W){let ie=b[W];return ie===void 0&&(ie=new qa,b[W]=ie),ie.getHandSpace()};function S(W){const ie=M.indexOf(W.inputSource);if(ie===-1)return;const ee=b[ie];ee!==void 0&&(ee.update(W.inputSource,W.frame,l||o),ee.dispatchEvent({type:W.type,data:W.inputSource}))}function D(){s.removeEventListener("select",S),s.removeEventListener("selectstart",S),s.removeEventListener("selectend",S),s.removeEventListener("squeeze",S),s.removeEventListener("squeezestart",S),s.removeEventListener("squeezeend",S),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",P);for(let W=0;W<b.length;W++){const ie=M[W];ie!==null&&(M[W]=null,b[W].disconnect(ie))}v=null,w=null,_.reset(),e.setRenderTarget(g),d=null,f=null,u=null,s=null,T=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(g=e.getRenderTarget(),s.addEventListener("select",S),s.addEventListener("selectstart",S),s.addEventListener("selectend",S),s.addEventListener("squeeze",S),s.addEventListener("squeezestart",S),s.addEventListener("squeezeend",S),s.addEventListener("end",D),s.addEventListener("inputsourceschange",P),m.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),T=new cs(d.framebufferWidth,d.framebufferHeight,{format:Un,type:xi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,ee=null,J=null;m.depth&&(J=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?Zs:Vs,ee=m.stencil?$s:as);const fe={colorFormat:t.RGBA8,depthFormat:J,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new cs(f.textureWidth,f.textureHeight,{format:Un,type:xi,depthTexture:new Vd(f.textureWidth,f.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function P(W){for(let ie=0;ie<W.removed.length;ie++){const ee=W.removed[ie],J=M.indexOf(ee);J>=0&&(M[J]=null,b[J].disconnect(ee))}for(let ie=0;ie<W.added.length;ie++){const ee=W.added[ie];let J=M.indexOf(ee);if(J===-1){for(let ge=0;ge<b.length;ge++)if(ge>=M.length){M.push(ee),J=ge;break}else if(M[ge]===null){M[ge]=ee,J=ge;break}if(J===-1)break}const fe=b[J];fe&&fe.connect(ee)}}const F=new H,z=new H;function k(W,ie,ee){F.setFromMatrixPosition(ie.matrixWorld),z.setFromMatrixPosition(ee.matrixWorld);const J=F.distanceTo(z),fe=ie.projectionMatrix.elements,ge=ee.projectionMatrix.elements,te=fe[14]/(fe[10]-1),le=fe[14]/(fe[10]+1),pe=(fe[9]+1)/fe[5],xe=(fe[9]-1)/fe[5],B=(fe[8]-1)/fe[0],Ue=(ge[8]+1)/ge[0],he=te*B,Re=te*Ue,Ie=J/(-B+Ue),N=Ie*-B;if(ie.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(N),W.translateZ(Ie),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),fe[10]===-1)W.projectionMatrix.copy(ie.projectionMatrix),W.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const V=te+Ie,A=le+Ie,E=he-N,O=Re+(J-N),Z=pe*le/A*V,q=xe*le/A*V;W.projectionMatrix.makePerspective(E,O,Z,q,V,A),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function j(W,ie){ie===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(ie.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let ie=W.near,ee=W.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(ee=_.depthFar)),x.near=R.near=L.near=ie,x.far=R.far=L.far=ee,(v!==x.near||w!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),v=x.near,w=x.far),L.layers.mask=W.layers.mask|2,R.layers.mask=W.layers.mask|4,x.layers.mask=L.layers.mask|R.layers.mask;const J=W.parent,fe=x.cameras;j(x,J);for(let ge=0;ge<fe.length;ge++)j(fe[ge],J);fe.length===2?k(x,L,R):x.projectionMatrix.copy(L.projectionMatrix),se(W,x,J)};function se(W,ie,ee){ee===null?W.matrix.copy(ie.matrixWorld):(W.matrix.copy(ee.matrixWorld),W.matrix.invert(),W.matrix.multiply(ie.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(ie.projectionMatrix),W.projectionMatrixInverse.copy(ie.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Js*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let oe=null;function de(W,ie){if(h=ie.getViewerPose(l||o),p=ie,h!==null){const ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(T,d.framebuffer),e.setRenderTarget(T));let J=!1;ee.length!==x.cameras.length&&(x.cameras.length=0,J=!0);for(let ge=0;ge<ee.length;ge++){const te=ee[ge];let le=null;if(d!==null)le=d.getViewport(te);else{const xe=u.getViewSubImage(f,te);le=xe.viewport,ge===0&&(e.setRenderTargetTextures(T,xe.colorTexture,f.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(T))}let pe=y[ge];pe===void 0&&(pe=new rn,pe.layers.enable(ge),pe.viewport=new _t,y[ge]=pe),pe.matrix.fromArray(te.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(te.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(le.x,le.y,le.width,le.height),ge===0&&(x.matrix.copy(pe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),J===!0&&x.cameras.push(pe)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")){const ge=u.getDepthInformation(ee[0]);ge&&ge.isValid&&ge.texture&&_.init(e,ge,s.renderState)}}for(let ee=0;ee<b.length;ee++){const J=M[ee],fe=b[ee];J!==null&&fe!==void 0&&fe.update(J,ie,l||o)}oe&&oe(W,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),p=null}const Ae=new Hd;Ae.setAnimationLoop(de),this.setAnimationLoop=function(W){oe=W},this.dispose=function(){}}}const Zi=new Fn,kv=new Je;function Bv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,kd(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,T,b,M){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(m,g):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,T,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const T=e.get(g),b=T.envMap,M=T.envMapRotation;b&&(m.envMap.value=b,Zi.copy(M),Zi.x*=-1,Zi.y*=-1,Zi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Zi.y*=-1,Zi.z*=-1),m.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(Zi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,T,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*T,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,T){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const T=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function zv(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){const M=b.program;n.uniformBlockBinding(T,M)}function l(T,b){let M=s[T.id];M===void 0&&(p(T),M=h(T),s[T.id]=M,T.addEventListener("dispose",m));const U=b.program;n.updateUBOMapping(T,U);const C=e.render.frame;r[T.id]!==C&&(f(T),r[T.id]=C)}function h(T){const b=u();T.__bindingPointIndex=b;const M=i.createBuffer(),U=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,U,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){const b=s[T.id],M=T.uniforms,U=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,L=M.length;C<L;C++){const R=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,x=R.length;y<x;y++){const v=R[y];if(d(v,C,y,U)===!0){const w=v.__offset,S=Array.isArray(v.value)?v.value:[v.value];let D=0;for(let P=0;P<S.length;P++){const F=S[P],z=_(F);typeof F=="number"||typeof F=="boolean"?(v.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,w+D,v.__data)):F.isMatrix3?(v.__data[0]=F.elements[0],v.__data[1]=F.elements[1],v.__data[2]=F.elements[2],v.__data[3]=0,v.__data[4]=F.elements[3],v.__data[5]=F.elements[4],v.__data[6]=F.elements[5],v.__data[7]=0,v.__data[8]=F.elements[6],v.__data[9]=F.elements[7],v.__data[10]=F.elements[8],v.__data[11]=0):(F.toArray(v.__data,D),D+=z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,w,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(T,b,M,U){const C=T.value,L=b+"_"+M;if(U[L]===void 0)return typeof C=="number"||typeof C=="boolean"?U[L]=C:U[L]=C.clone(),!0;{const R=U[L];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return U[L]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function p(T){const b=T.uniforms;let M=0;const U=16;for(let L=0,R=b.length;L<R;L++){const y=Array.isArray(b[L])?b[L]:[b[L]];for(let x=0,v=y.length;x<v;x++){const w=y[x],S=Array.isArray(w.value)?w.value:[w.value];for(let D=0,P=S.length;D<P;D++){const F=S[D],z=_(F),k=M%U,j=k%z.boundary,se=k+j;M+=j,se!==0&&U-se<z.storage&&(M+=U-se),w.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=M,M+=z.storage}}}const C=M%U;return C>0&&(M+=U-C),T.__size=M,T.__cache={},this}function _(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){const b=T.target;b.removeEventListener("dispose",m);const M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(const T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:g}}class Yd{constructor(e={}){const{canvas:t=Cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const p=new Uint32Array(4),_=new Int32Array(4);let m=null,g=null;const T=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=Vi,this.toneMappingExposure=1;const M=this;let U=!1,C=0,L=0,R=null,y=-1,x=null;const v=new _t,w=new _t;let S=null;const D=new je(0);let P=0,F=t.width,z=t.height,k=1,j=null,se=null;const oe=new _t(0,0,F,z),de=new _t(0,0,F,z);let Ae=!1;const W=new Tl;let ie=!1,ee=!1;const J=new Je,fe=new Je,ge=new H,te=new _t,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let pe=!1;function xe(){return R===null?k:1}let B=n;function Ue(I,K){return t.getContext(I,K)}try{const I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_l}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",Te,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),B===null){const K="webgl2";if(B=Ue(K,I),B===null)throw Ue(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let he,Re,Ie,N,V,A,E,O,Z,q,X,_e,ve,ce,ke,me,Me,Le,De,Pe,qe,Ee,Ge,G;function ye(){he=new q0(B),he.init(),Ee=new Pv(B,he),Re=new z0(B,he,e,Ee),Ie=new Rv(B,he),Re.reverseDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),N=new K0(B),V=new fv,A=new Lv(B,he,Ie,V,Re,Ee,N),E=new V0(M),O=new X0(M),Z=new nm(B),Ge=new k0(B,Z),q=new Y0(B,Z,N,Ge),X=new Z0(B,q,Z,N),De=new $0(B,Re,A),me=new H0(V),_e=new dv(M,E,O,he,Re,Ge,me),ve=new Bv(M,V),ce=new mv,ke=new Mv(he),Le=new O0(M,E,O,Ie,X,d,c),Me=new Tv(M,X,Re),G=new zv(B,N,Re,Ie),Pe=new B0(B,he,N),qe=new j0(B,he,N),N.programs=_e.programs,M.capabilities=Re,M.extensions=he,M.properties=V,M.renderLists=ce,M.shadowMap=Me,M.state=Ie,M.info=N}ye();const ne=new Ov(M,B);this.xr=ne,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const I=he.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=he.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(I){I!==void 0&&(k=I,this.setSize(F,z,!1))},this.getSize=function(I){return I.set(F,z)},this.setSize=function(I,K,ae=!0){if(ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,z=K,t.width=Math.floor(I*k),t.height=Math.floor(K*k),ae===!0&&(t.style.width=I+"px",t.style.height=K+"px"),this.setViewport(0,0,I,K)},this.getDrawingBufferSize=function(I){return I.set(F*k,z*k).floor()},this.setDrawingBufferSize=function(I,K,ae){F=I,z=K,k=ae,t.width=Math.floor(I*ae),t.height=Math.floor(K*ae),this.setViewport(0,0,I,K)},this.getCurrentViewport=function(I){return I.copy(v)},this.getViewport=function(I){return I.copy(oe)},this.setViewport=function(I,K,ae,re){I.isVector4?oe.set(I.x,I.y,I.z,I.w):oe.set(I,K,ae,re),Ie.viewport(v.copy(oe).multiplyScalar(k).round())},this.getScissor=function(I){return I.copy(de)},this.setScissor=function(I,K,ae,re){I.isVector4?de.set(I.x,I.y,I.z,I.w):de.set(I,K,ae,re),Ie.scissor(w.copy(de).multiplyScalar(k).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(I){Ie.setScissorTest(Ae=I)},this.setOpaqueSort=function(I){j=I},this.setTransparentSort=function(I){se=I},this.getClearColor=function(I){return I.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(I=!0,K=!0,ae=!0){let re=0;if(I){let $=!1;if(R!==null){const Se=R.texture.format;$=Se===Sl||Se===bl||Se===Ml}if($){const Se=R.texture.type,Fe=Se===xi||Se===as||Se===Wr||Se===$s||Se===xl||Se===yl,Ve=Le.getClearColor(),We=Le.getClearAlpha(),$e=Ve.r,tt=Ve.g,Xe=Ve.b;Fe?(p[0]=$e,p[1]=tt,p[2]=Xe,p[3]=We,B.clearBufferuiv(B.COLOR,0,p)):(_[0]=$e,_[1]=tt,_[2]=Xe,_[3]=We,B.clearBufferiv(B.COLOR,0,_))}else re|=B.COLOR_BUFFER_BIT}K&&(re|=B.DEPTH_BUFFER_BIT),ae&&(re|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",Te,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),ce.dispose(),ke.dispose(),V.dispose(),E.dispose(),O.dispose(),X.dispose(),Ge.dispose(),G.dispose(),_e.dispose(),ne.dispose(),ne.removeEventListener("sessionstart",kn),ne.removeEventListener("sessionend",ds),gn.stop()};function ue(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Te(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const I=N.autoReset,K=Me.enabled,ae=Me.autoUpdate,re=Me.needsUpdate,$=Me.type;ye(),N.autoReset=I,Me.enabled=K,Me.autoUpdate=ae,Me.needsUpdate=re,Me.type=$}function Ce(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Qe(I){const K=I.target;K.removeEventListener("dispose",Qe),pt(K)}function pt(I){At(I),V.remove(I)}function At(I){const K=V.get(I).programs;K!==void 0&&(K.forEach(function(ae){_e.releaseProgram(ae)}),I.isShaderMaterial&&_e.releaseShaderCache(I))}this.renderBufferDirect=function(I,K,ae,re,$,Se){K===null&&(K=le);const Fe=$.isMesh&&$.matrixWorld.determinant()<0,Ve=Zt(I,K,ae,re,$);Ie.setMaterial(re,Fe);let We=ae.index,$e=1;if(re.wireframe===!0){if(We=q.getWireframeAttribute(ae),We===void 0)return;$e=2}const tt=ae.drawRange,Xe=ae.attributes.position;let ut=tt.start*$e,xt=(tt.start+tt.count)*$e;Se!==null&&(ut=Math.max(ut,Se.start*$e),xt=Math.min(xt,(Se.start+Se.count)*$e)),We!==null?(ut=Math.max(ut,0),xt=Math.min(xt,We.count)):Xe!=null&&(ut=Math.max(ut,0),xt=Math.min(xt,Xe.count));const Rt=xt-ut;if(Rt<0||Rt===1/0)return;Ge.setup($,re,Ve,ae,We);let Jt,ft=Pe;if(We!==null&&(Jt=Z.get(We),ft=qe,ft.setIndex(Jt)),$.isMesh)re.wireframe===!0?(Ie.setLineWidth(re.wireframeLinewidth*xe()),ft.setMode(B.LINES)):ft.setMode(B.TRIANGLES);else if($.isLine){let Ye=re.linewidth;Ye===void 0&&(Ye=1),Ie.setLineWidth(Ye*xe()),$.isLineSegments?ft.setMode(B.LINES):$.isLineLoop?ft.setMode(B.LINE_LOOP):ft.setMode(B.LINE_STRIP)}else $.isPoints?ft.setMode(B.POINTS):$.isSprite&&ft.setMode(B.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)ft.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))ft.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const Ye=$._multiDrawStarts,An=$._multiDrawCounts,mt=$._multiDrawCount,Yt=We?Z.get(We).bytesPerElement:1,_n=V.get(re).currentProgram.getUniforms();for(let an=0;an<mt;an++)_n.setValue(B,"_gl_DrawID",an),ft.render(Ye[an]/Yt,An[an])}else if($.isInstancedMesh)ft.renderInstances(ut,Rt,$.count);else if(ae.isInstancedBufferGeometry){const Ye=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,An=Math.min(ae.instanceCount,Ye);ft.renderInstances(ut,Rt,An)}else ft.render(ut,Rt)};function it(I,K,ae){I.transparent===!0&&I.side===$t&&I.forceSinglePass===!1?(I.side=on,I.needsUpdate=!0,Be(I,K,ae),I.side=vi,I.needsUpdate=!0,Be(I,K,ae),I.side=$t):Be(I,K,ae)}this.compile=function(I,K,ae=null){ae===null&&(ae=I),g=ke.get(ae),g.init(K),b.push(g),ae.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),I!==ae&&I.traverseVisible(function($){$.isLight&&$.layers.test(K.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();const re=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const Se=$.material;if(Se)if(Array.isArray(Se))for(let Fe=0;Fe<Se.length;Fe++){const Ve=Se[Fe];it(Ve,ae,$),re.add(Ve)}else it(Se,ae,$),re.add(Se)}),b.pop(),g=null,re},this.compileAsync=function(I,K,ae=null){const re=this.compile(I,K,ae);return new Promise($=>{function Se(){if(re.forEach(function(Fe){V.get(Fe).currentProgram.isReady()&&re.delete(Fe)}),re.size===0){$(I);return}setTimeout(Se,10)}he.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let qt=null;function Ht(I){qt&&qt(I)}function kn(){gn.stop()}function ds(){gn.start()}const gn=new Hd;gn.setAnimationLoop(Ht),typeof self<"u"&&gn.setContext(self),this.setAnimationLoop=function(I){qt=I,ne.setAnimationLoop(I),I===null?gn.stop():gn.start()},ne.addEventListener("sessionstart",kn),ne.addEventListener("sessionend",ds),this.render=function(I,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ne.enabled===!0&&ne.isPresenting===!0&&(ne.cameraAutoUpdate===!0&&ne.updateCamera(K),K=ne.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,K,R),g=ke.get(I,b.length),g.init(K),b.push(g),fe.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),W.setFromProjectionMatrix(fe),ee=this.localClippingEnabled,ie=me.init(this.clippingPlanes,ee),m=ce.get(I,T.length),m.init(),T.push(m),ne.enabled===!0&&ne.isPresenting===!0){const Se=M.xr.getDepthSensingMesh();Se!==null&&qn(Se,K,-1/0,M.sortObjects)}qn(I,K,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(j,se),pe=ne.enabled===!1||ne.isPresenting===!1||ne.hasDepthSensing()===!1,pe&&Le.addToRenderList(m,I),this.info.render.frame++,ie===!0&&me.beginShadows();const ae=g.state.shadowsArray;Me.render(ae,I,K),ie===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=m.opaque,$=m.transmissive;if(g.setupLights(),K.isArrayCamera){const Se=K.cameras;if($.length>0)for(let Fe=0,Ve=Se.length;Fe<Ve;Fe++){const We=Se[Fe];dr(re,$,I,We)}pe&&Le.render(I);for(let Fe=0,Ve=Se.length;Fe<Ve;Fe++){const We=Se[Fe];Wi(m,I,We,We.viewport)}}else $.length>0&&dr(re,$,I,K),pe&&Le.render(I),Wi(m,I,K);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),I.isScene===!0&&I.onAfterRender(M,I,K),Ge.resetDefaultState(),y=-1,x=null,b.pop(),b.length>0?(g=b[b.length-1],ie===!0&&me.setGlobalState(M.clippingPlanes,g.state.camera)):g=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function qn(I,K,ae,re){if(I.visible===!1)return;if(I.layers.test(K.layers)){if(I.isGroup)ae=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(K);else if(I.isLight)g.pushLight(I),I.castShadow&&g.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||W.intersectsSprite(I)){re&&te.setFromMatrixPosition(I.matrixWorld).applyMatrix4(fe);const Fe=X.update(I),Ve=I.material;Ve.visible&&m.push(I,Fe,Ve,ae,te.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||W.intersectsObject(I))){const Fe=X.update(I),Ve=I.material;if(re&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),te.copy(I.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),te.copy(Fe.boundingSphere.center)),te.applyMatrix4(I.matrixWorld).applyMatrix4(fe)),Array.isArray(Ve)){const We=Fe.groups;for(let $e=0,tt=We.length;$e<tt;$e++){const Xe=We[$e],ut=Ve[Xe.materialIndex];ut&&ut.visible&&m.push(I,Fe,ut,ae,te.z,Xe)}}else Ve.visible&&m.push(I,Fe,Ve,ae,te.z,null)}}const Se=I.children;for(let Fe=0,Ve=Se.length;Fe<Ve;Fe++)qn(Se[Fe],K,ae,re)}function Wi(I,K,ae,re){const $=I.opaque,Se=I.transmissive,Fe=I.transparent;g.setupLightsView(ae),ie===!0&&me.setGlobalState(M.clippingPlanes,ae),re&&Ie.viewport(v.copy(re)),$.length>0&&Q($,K,ae),Se.length>0&&Q(Se,K,ae),Fe.length>0&&Q(Fe,K,ae),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function dr(I,K,ae,re){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[re.id]===void 0&&(g.state.transmissionRenderTarget[re.id]=new cs(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?Zr:xi,minFilter:pi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));const Se=g.state.transmissionRenderTarget[re.id],Fe=re.viewport||v;Se.setSize(Fe.z,Fe.w);const Ve=M.getRenderTarget();M.setRenderTarget(Se),M.getClearColor(D),P=M.getClearAlpha(),P<1&&M.setClearColor(16777215,.5),M.clear(),pe&&Le.render(ae);const We=M.toneMapping;M.toneMapping=Vi;const $e=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),g.setupLightsView(re),ie===!0&&me.setGlobalState(M.clippingPlanes,re),Q(I,ae,re),A.updateMultisampleRenderTarget(Se),A.updateRenderTargetMipmap(Se),he.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Xe=0,ut=K.length;Xe<ut;Xe++){const xt=K[Xe],Rt=xt.object,Jt=xt.geometry,ft=xt.material,Ye=xt.group;if(ft.side===$t&&Rt.layers.test(re.layers)){const An=ft.side;ft.side=on,ft.needsUpdate=!0,be(Rt,ae,re,Jt,ft,Ye),ft.side=An,ft.needsUpdate=!0,tt=!0}}tt===!0&&(A.updateMultisampleRenderTarget(Se),A.updateRenderTargetMipmap(Se))}M.setRenderTarget(Ve),M.setClearColor(D,P),$e!==void 0&&(re.viewport=$e),M.toneMapping=We}function Q(I,K,ae){const re=K.isScene===!0?K.overrideMaterial:null;for(let $=0,Se=I.length;$<Se;$++){const Fe=I[$],Ve=Fe.object,We=Fe.geometry,$e=re===null?Fe.material:re,tt=Fe.group;Ve.layers.test(ae.layers)&&be(Ve,K,ae,We,$e,tt)}}function be(I,K,ae,re,$,Se){I.onBeforeRender(M,K,ae,re,$,Se),I.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(M,K,ae,re,I,Se),$.transparent===!0&&$.side===$t&&$.forceSinglePass===!1?($.side=on,$.needsUpdate=!0,M.renderBufferDirect(ae,K,re,$,I,Se),$.side=vi,$.needsUpdate=!0,M.renderBufferDirect(ae,K,re,$,I,Se),$.side=$t):M.renderBufferDirect(ae,K,re,$,I,Se),I.onAfterRender(M,K,ae,re,$,Se)}function Be(I,K,ae){K.isScene!==!0&&(K=le);const re=V.get(I),$=g.state.lights,Se=g.state.shadowsArray,Fe=$.state.version,Ve=_e.getParameters(I,$.state,Se,K,ae),We=_e.getProgramCacheKey(Ve);let $e=re.programs;re.environment=I.isMeshStandardMaterial?K.environment:null,re.fog=K.fog,re.envMap=(I.isMeshStandardMaterial?O:E).get(I.envMap||re.environment),re.envMapRotation=re.environment!==null&&I.envMap===null?K.environmentRotation:I.envMapRotation,$e===void 0&&(I.addEventListener("dispose",Qe),$e=new Map,re.programs=$e);let tt=$e.get(We);if(tt!==void 0){if(re.currentProgram===tt&&re.lightsStateVersion===Fe)return en(I,Ve),tt}else Ve.uniforms=_e.getUniforms(I),I.onBeforeCompile(Ve,M),tt=_e.acquireProgram(Ve,We),$e.set(We,tt),re.uniforms=Ve.uniforms;const Xe=re.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Xe.clippingPlanes=me.uniform),en(I,Ve),re.needsLights=lt(I),re.lightsStateVersion=Fe,re.needsLights&&(Xe.ambientLightColor.value=$.state.ambient,Xe.lightProbe.value=$.state.probe,Xe.directionalLights.value=$.state.directional,Xe.directionalLightShadows.value=$.state.directionalShadow,Xe.spotLights.value=$.state.spot,Xe.spotLightShadows.value=$.state.spotShadow,Xe.rectAreaLights.value=$.state.rectArea,Xe.ltc_1.value=$.state.rectAreaLTC1,Xe.ltc_2.value=$.state.rectAreaLTC2,Xe.pointLights.value=$.state.point,Xe.pointLightShadows.value=$.state.pointShadow,Xe.hemisphereLights.value=$.state.hemi,Xe.directionalShadowMap.value=$.state.directionalShadowMap,Xe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Xe.spotShadowMap.value=$.state.spotShadowMap,Xe.spotLightMatrix.value=$.state.spotLightMatrix,Xe.spotLightMap.value=$.state.spotLightMap,Xe.pointShadowMap.value=$.state.pointShadowMap,Xe.pointShadowMatrix.value=$.state.pointShadowMatrix),re.currentProgram=tt,re.uniformsList=null,tt}function we(I){if(I.uniformsList===null){const K=I.currentProgram.getUniforms();I.uniformsList=jo.seqWithValue(K.seq,I.uniforms)}return I.uniformsList}function en(I,K){const ae=V.get(I);ae.outputColorSpace=K.outputColorSpace,ae.batching=K.batching,ae.batchingColor=K.batchingColor,ae.instancing=K.instancing,ae.instancingColor=K.instancingColor,ae.instancingMorph=K.instancingMorph,ae.skinning=K.skinning,ae.morphTargets=K.morphTargets,ae.morphNormals=K.morphNormals,ae.morphColors=K.morphColors,ae.morphTargetsCount=K.morphTargetsCount,ae.numClippingPlanes=K.numClippingPlanes,ae.numIntersection=K.numClipIntersection,ae.vertexAlphas=K.vertexAlphas,ae.vertexTangents=K.vertexTangents,ae.toneMapping=K.toneMapping}function Zt(I,K,ae,re,$){K.isScene!==!0&&(K=le),A.resetTextureUnits();const Se=K.fog,Fe=re.isMeshStandardMaterial?K.environment:null,Ve=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fn,We=(re.isMeshStandardMaterial?O:E).get(re.envMap||Fe),$e=re.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,tt=!!ae.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Xe=!!ae.morphAttributes.position,ut=!!ae.morphAttributes.normal,xt=!!ae.morphAttributes.color;let Rt=Vi;re.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Rt=M.toneMapping);const Jt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,ft=Jt!==void 0?Jt.length:0,Ye=V.get(re),An=g.state.lights;if(ie===!0&&(ee===!0||I!==x)){const cn=I===x&&re.id===y;me.setState(re,I,cn)}let mt=!1;re.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==An.state.version||Ye.outputColorSpace!==Ve||$.isBatchedMesh&&Ye.batching===!1||!$.isBatchedMesh&&Ye.batching===!0||$.isBatchedMesh&&Ye.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&Ye.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&Ye.instancing===!1||!$.isInstancedMesh&&Ye.instancing===!0||$.isSkinnedMesh&&Ye.skinning===!1||!$.isSkinnedMesh&&Ye.skinning===!0||$.isInstancedMesh&&Ye.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ye.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ye.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ye.instancingMorph===!1&&$.morphTexture!==null||Ye.envMap!==We||re.fog===!0&&Ye.fog!==Se||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==me.numPlanes||Ye.numIntersection!==me.numIntersection)||Ye.vertexAlphas!==$e||Ye.vertexTangents!==tt||Ye.morphTargets!==Xe||Ye.morphNormals!==ut||Ye.morphColors!==xt||Ye.toneMapping!==Rt||Ye.morphTargetsCount!==ft)&&(mt=!0):(mt=!0,Ye.__version=re.version);let Yt=Ye.currentProgram;mt===!0&&(Yt=Be(re,K,$));let _n=!1,an=!1,Rn=!1;const wt=Yt.getUniforms(),vn=Ye.uniforms;if(Ie.useProgram(Yt.program)&&(_n=!0,an=!0,Rn=!0),re.id!==y&&(y=re.id,an=!0),_n||x!==I){Ie.buffers.depth.getReversed()?(J.copy(I.projectionMatrix),Pp(J),Ip(J),wt.setValue(B,"projectionMatrix",J)):wt.setValue(B,"projectionMatrix",I.projectionMatrix),wt.setValue(B,"viewMatrix",I.matrixWorldInverse);const nt=wt.map.cameraPosition;nt!==void 0&&nt.setValue(B,ge.setFromMatrixPosition(I.matrixWorld)),Re.logarithmicDepthBuffer&&wt.setValue(B,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&wt.setValue(B,"isOrthographic",I.isOrthographicCamera===!0),x!==I&&(x=I,an=!0,Rn=!0)}if($.isSkinnedMesh){wt.setOptional(B,$,"bindMatrix"),wt.setOptional(B,$,"bindMatrixInverse");const cn=$.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),wt.setValue(B,"boneTexture",cn.boneTexture,A))}$.isBatchedMesh&&(wt.setOptional(B,$,"batchingTexture"),wt.setValue(B,"batchingTexture",$._matricesTexture,A),wt.setOptional(B,$,"batchingIdTexture"),wt.setValue(B,"batchingIdTexture",$._indirectTexture,A),wt.setOptional(B,$,"batchingColorTexture"),$._colorsTexture!==null&&wt.setValue(B,"batchingColorTexture",$._colorsTexture,A));const bi=ae.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&De.update($,ae,Yt),(an||Ye.receiveShadow!==$.receiveShadow)&&(Ye.receiveShadow=$.receiveShadow,wt.setValue(B,"receiveShadow",$.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(vn.envMap.value=We,vn.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&K.environment!==null&&(vn.envMapIntensity.value=K.environmentIntensity),an&&(wt.setValue(B,"toneMappingExposure",M.toneMappingExposure),Ye.needsLights&&kt(vn,Rn),Se&&re.fog===!0&&ve.refreshFogUniforms(vn,Se),ve.refreshMaterialUniforms(vn,re,k,z,g.state.transmissionRenderTarget[I.id]),jo.upload(B,we(Ye),vn,A)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(jo.upload(B,we(Ye),vn,A),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&wt.setValue(B,"center",$.center),wt.setValue(B,"modelViewMatrix",$.modelViewMatrix),wt.setValue(B,"normalMatrix",$.normalMatrix),wt.setValue(B,"modelMatrix",$.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const cn=re.uniformsGroups;for(let nt=0,Pt=cn.length;nt<Pt;nt++){const xn=cn[nt];G.update(xn,Yt),G.bind(xn,Yt)}}return Yt}function kt(I,K){I.ambientLightColor.needsUpdate=K,I.lightProbe.needsUpdate=K,I.directionalLights.needsUpdate=K,I.directionalLightShadows.needsUpdate=K,I.pointLights.needsUpdate=K,I.pointLightShadows.needsUpdate=K,I.spotLights.needsUpdate=K,I.spotLightShadows.needsUpdate=K,I.rectAreaLights.needsUpdate=K,I.hemisphereLights.needsUpdate=K}function lt(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(I,K,ae){V.get(I.texture).__webglTexture=K,V.get(I.depthTexture).__webglTexture=ae;const re=V.get(I);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ae===void 0,re.__autoAllocateDepthBuffer||he.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,K){const ae=V.get(I);ae.__webglFramebuffer=K,ae.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(I,K=0,ae=0){R=I,C=K,L=ae;let re=!0,$=null,Se=!1,Fe=!1;if(I){const We=V.get(I);if(We.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(B.FRAMEBUFFER,null),re=!1;else if(We.__webglFramebuffer===void 0)A.setupRenderTarget(I);else if(We.__hasExternalTextures)A.rebindTextures(I,V.get(I.texture).__webglTexture,V.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Xe=I.depthTexture;if(We.__boundDepthTexture!==Xe){if(Xe!==null&&V.has(Xe)&&(I.width!==Xe.image.width||I.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(I)}}const $e=I.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Fe=!0);const tt=V.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(tt[K])?$=tt[K][ae]:$=tt[K],Se=!0):I.samples>0&&A.useMultisampledRTT(I)===!1?$=V.get(I).__webglMultisampledFramebuffer:Array.isArray(tt)?$=tt[ae]:$=tt,v.copy(I.viewport),w.copy(I.scissor),S=I.scissorTest}else v.copy(oe).multiplyScalar(k).floor(),w.copy(de).multiplyScalar(k).floor(),S=Ae;if(Ie.bindFramebuffer(B.FRAMEBUFFER,$)&&re&&Ie.drawBuffers(I,$),Ie.viewport(v),Ie.scissor(w),Ie.setScissorTest(S),Se){const We=V.get(I.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+K,We.__webglTexture,ae)}else if(Fe){const We=V.get(I.texture),$e=K||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.__webglTexture,ae||0,$e)}y=-1},this.readRenderTargetPixels=function(I,K,ae,re,$,Se,Fe){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=V.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ve=Ve[Fe]),Ve){Ie.bindFramebuffer(B.FRAMEBUFFER,Ve);try{const We=I.texture,$e=We.format,tt=We.type;if(!Re.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Re.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=I.width-re&&ae>=0&&ae<=I.height-$&&B.readPixels(K,ae,re,$,Ee.convert($e),Ee.convert(tt),Se)}finally{const We=R!==null?V.get(R).__webglFramebuffer:null;Ie.bindFramebuffer(B.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(I,K,ae,re,$,Se,Fe){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=V.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ve=Ve[Fe]),Ve){const We=I.texture,$e=We.format,tt=We.type;if(!Re.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Re.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=I.width-re&&ae>=0&&ae<=I.height-$){Ie.bindFramebuffer(B.FRAMEBUFFER,Ve);const Xe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.bufferData(B.PIXEL_PACK_BUFFER,Se.byteLength,B.STREAM_READ),B.readPixels(K,ae,re,$,Ee.convert($e),Ee.convert(tt),0);const ut=R!==null?V.get(R).__webglFramebuffer:null;Ie.bindFramebuffer(B.FRAMEBUFFER,ut);const xt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Lp(B,xt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Xe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Se),B.deleteBuffer(Xe),B.deleteSync(xt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,K=null,ae=0){I.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,I=arguments[1]);const re=Math.pow(2,-ae),$=Math.floor(I.image.width*re),Se=Math.floor(I.image.height*re),Fe=K!==null?K.x:0,Ve=K!==null?K.y:0;A.setTexture2D(I,0),B.copyTexSubImage2D(B.TEXTURE_2D,ae,0,0,Fe,Ve,$,Se),Ie.unbindTexture()},this.copyTextureToTexture=function(I,K,ae=null,re=null,$=0){I.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,I=arguments[1],K=arguments[2],$=arguments[3]||0,ae=null);let Se,Fe,Ve,We,$e,tt,Xe,ut,xt;const Rt=I.isCompressedTexture?I.mipmaps[$]:I.image;ae!==null?(Se=ae.max.x-ae.min.x,Fe=ae.max.y-ae.min.y,Ve=ae.isBox3?ae.max.z-ae.min.z:1,We=ae.min.x,$e=ae.min.y,tt=ae.isBox3?ae.min.z:0):(Se=Rt.width,Fe=Rt.height,Ve=Rt.depth||1,We=0,$e=0,tt=0),re!==null?(Xe=re.x,ut=re.y,xt=re.z):(Xe=0,ut=0,xt=0);const Jt=Ee.convert(K.format),ft=Ee.convert(K.type);let Ye;K.isData3DTexture?(A.setTexture3D(K,0),Ye=B.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(A.setTexture2DArray(K,0),Ye=B.TEXTURE_2D_ARRAY):(A.setTexture2D(K,0),Ye=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,K.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,K.unpackAlignment);const An=B.getParameter(B.UNPACK_ROW_LENGTH),mt=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Yt=B.getParameter(B.UNPACK_SKIP_PIXELS),_n=B.getParameter(B.UNPACK_SKIP_ROWS),an=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Rt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Rt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,We),B.pixelStorei(B.UNPACK_SKIP_ROWS,$e),B.pixelStorei(B.UNPACK_SKIP_IMAGES,tt);const Rn=I.isDataArrayTexture||I.isData3DTexture,wt=K.isDataArrayTexture||K.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const vn=V.get(I),bi=V.get(K),cn=V.get(vn.__renderTarget),nt=V.get(bi.__renderTarget);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,cn.__webglFramebuffer),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let Pt=0;Pt<Ve;Pt++)Rn&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,V.get(I).__webglTexture,$,tt+Pt),I.isDepthTexture?(wt&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,V.get(K).__webglTexture,$,xt+Pt),B.blitFramebuffer(We,$e,Se,Fe,Xe,ut,Se,Fe,B.DEPTH_BUFFER_BIT,B.NEAREST)):wt?B.copyTexSubImage3D(Ye,$,Xe,ut,xt+Pt,We,$e,Se,Fe):B.copyTexSubImage2D(Ye,$,Xe,ut,xt+Pt,We,$e,Se,Fe);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else wt?I.isDataTexture||I.isData3DTexture?B.texSubImage3D(Ye,$,Xe,ut,xt,Se,Fe,Ve,Jt,ft,Rt.data):K.isCompressedArrayTexture?B.compressedTexSubImage3D(Ye,$,Xe,ut,xt,Se,Fe,Ve,Jt,Rt.data):B.texSubImage3D(Ye,$,Xe,ut,xt,Se,Fe,Ve,Jt,ft,Rt):I.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,$,Xe,ut,Se,Fe,Jt,ft,Rt.data):I.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,$,Xe,ut,Rt.width,Rt.height,Jt,Rt.data):B.texSubImage2D(B.TEXTURE_2D,$,Xe,ut,Se,Fe,Jt,ft,Rt);B.pixelStorei(B.UNPACK_ROW_LENGTH,An),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,mt),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Yt),B.pixelStorei(B.UNPACK_SKIP_ROWS,_n),B.pixelStorei(B.UNPACK_SKIP_IMAGES,an),$===0&&K.generateMipmaps&&B.generateMipmap(Ye),Ie.unbindTexture()},this.copyTextureToTexture3D=function(I,K,ae=null,re=null,$=0){return I.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,re=arguments[1]||null,I=arguments[2],K=arguments[3],$=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,K,ae,re,$)},this.initRenderTarget=function(I){V.get(I).__webglFramebuffer===void 0&&A.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?A.setTextureCube(I,0):I.isData3DTexture?A.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?A.setTexture2DArray(I,0):A.setTexture2D(I,0),Ie.unbindTexture()},this.resetState=function(){C=0,L=0,R=null,Ie.reset(),Ge.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}class Cl{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(e),this.near=t,this.far=n}clone(){return new Cl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class jd extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Kd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=il,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ln=new H;class jr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=yt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),n=yt(n,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new jr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $d extends Tn{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let As;const vr=new H,Rs=new H,Cs=new H,Ls=new Ne,xr=new Ne,Zd=new Je,So=new H,yr=new H,wo=new H,Qh=new Ne,Ya=new Ne,eu=new Ne;class Hv extends Lt{constructor(e=new $d){if(super(),this.isSprite=!0,this.type="Sprite",As===void 0){As=new It;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Kd(t,5);As.setIndex([0,1,2,0,2,3]),As.setAttribute("position",new jr(n,3,0,!1)),As.setAttribute("uv",new jr(n,2,3,!1))}this.geometry=As,this.material=e,this.center=new Ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rs.setFromMatrixScale(this.matrixWorld),Zd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Cs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rs.multiplyScalar(-Cs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Eo(So.set(-.5,-.5,0),Cs,o,Rs,s,r),Eo(yr.set(.5,-.5,0),Cs,o,Rs,s,r),Eo(wo.set(.5,.5,0),Cs,o,Rs,s,r),Qh.set(0,0),Ya.set(1,0),eu.set(1,1);let a=e.ray.intersectTriangle(So,yr,wo,!1,vr);if(a===null&&(Eo(yr.set(-.5,.5,0),Cs,o,Rs,s,r),Ya.set(0,1),a=e.ray.intersectTriangle(So,wo,yr,!1,vr),a===null))return;const c=e.ray.origin.distanceTo(vr);c<e.near||c>e.far||t.push({distance:c,point:vr.clone(),uv:Dn.getInterpolation(vr,So,yr,wo,Qh,Ya,eu,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Eo(i,e,t,n,s,r){Ls.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(xr.x=r*Ls.x-s*Ls.y,xr.y=s*Ls.x+r*Ls.y):xr.copy(Ls),i.copy(e),i.x+=xr.x,i.y+=xr.y,i.applyMatrix4(Zd)}const tu=new H,nu=new _t,iu=new _t,Vv=new H,su=new Je,To=new H,ja=new ei,ru=new Je,Ka=new ua;class Jd extends vt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=th,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Mi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingBox.expandByPoint(To)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ei),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,To),this.boundingSphere.expandByPoint(To)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(s),e.ray.intersectsSphere(ja)!==!1&&(ru.copy(s).invert(),Ka.copy(e.ray).applyMatrix4(ru),!(this.boundingBox!==null&&Ka.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ka)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new _t,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===th?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===ep?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;nu.fromBufferAttribute(s.attributes.skinIndex,e),iu.fromBufferAttribute(s.attributes.skinWeight,e),tu.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=iu.getComponent(r);if(o!==0){const a=nu.getComponent(r);su.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Vv.copy(tu).applyMatrix4(su),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Qd extends Lt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Jr extends Gt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=dn,h=dn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ou=new Je,Gv=new Je;class Ll{constructor(e=[],t=[]){this.uuid=Xn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Gv;ou.multiplyMatrices(a,t[r]),ou.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Ll(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Jr(t,e,e,Un,Wn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Qd),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class rl extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ps=new Je,au=new Je,Ao=[],cu=new Mi,Wv=new Je,Mr=new vt,br=new ei;class ef extends vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wv)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),cu.copy(e.boundingBox).applyMatrix4(Ps),this.boundingBox.union(cu)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ei),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ps),br.copy(e.boundingSphere).applyMatrix4(Ps),this.boundingSphere.union(br)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),e.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ps),au.multiplyMatrices(n,Ps),Mr.matrixWorld=au,Mr.raycast(e,Ao);for(let o=0,a=Ao.length;o<a;o++){const c=Ao[o];c.instanceId=r,c.object=this,t.push(c)}Ao.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jr(new Float32Array(s*this.count),s,this.count,sr,Wn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class fa extends Tn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ta=new H,na=new H,lu=new Je,Sr=new ua,Ro=new ei,$a=new H,hu=new H;class pa extends Lt{constructor(e=new It,t=new fa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ta.fromBufferAttribute(t,s-1),na.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ta.distanceTo(na);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,e.ray.intersectsSphere(Ro)===!1)return;lu.copy(s).invert(),Sr.copy(e.ray).applyMatrix4(lu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){const g=h.getX(_),T=h.getX(_+1),b=Co(this,e,Sr,c,g,T);b&&t.push(b)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(d),g=Co(this,e,Sr,c,_,m);g&&t.push(g)}}else{const d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){const g=Co(this,e,Sr,c,_,_+1);g&&t.push(g)}if(this.isLineLoop){const _=Co(this,e,Sr,c,p-1,d);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Co(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(ta.fromBufferAttribute(o,s),na.fromBufferAttribute(o,r),t.distanceSqToSegment(ta,na,$a,hu)>n)return;$a.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo($a);if(!(c<e.near||c>e.far))return{distance:c,point:hu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const uu=new H,du=new H;class tf extends pa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)uu.fromBufferAttribute(t,s),du.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+uu.distanceTo(du);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xv extends pa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class nf extends Tn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fu=new Je,ol=new ua,Lo=new ei,Po=new H;class qv extends Lt{constructor(e=new It,t=new nf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,e.ray.intersectsSphere(Lo)===!1)return;fu.copy(s).invert(),ol.copy(e.ray).applyMatrix4(fu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let p=f,_=d;p<_;p++){const m=l.getX(p);Po.fromBufferAttribute(u,m),pu(Po,m,c,s,e,t,this)}}else{const f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,_=d;p<_;p++)Po.fromBufferAttribute(u,p),pu(Po,p,c,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function pu(i,e,t,n,s,r,o){const a=ol.distanceSqToPoint(i);if(a<t){const c=new H;ol.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Qr extends Gt{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ti{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ne:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new H,s=[],r=[],o=[],a=new H,c=new Je;for(let d=0;d<=e;d++){const p=d/e;s[d]=this.getTangentAt(p,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const p=Math.acos(Vt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Vt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Pl extends ti{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ne){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Yv extends Pl{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Il(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const Io=new H,Za=new Il,Ja=new Il,Qa=new Il;class jv extends ti{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Io.subVectors(s[0],s[1]).add(s[0]),l=Io);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Io.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Io),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),Za.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,_,m),Ja.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,_,m),Qa.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(Za.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ja.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Qa.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Za.calc(c),Ja.calc(c),Qa.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function mu(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Kv(i,e){const t=1-i;return t*t*e}function $v(i,e){return 2*(1-i)*i*e}function Zv(i,e){return i*i*e}function Nr(i,e,t,n){return Kv(i,e)+$v(i,t)+Zv(i,n)}function Jv(i,e){const t=1-i;return t*t*t*e}function Qv(i,e){const t=1-i;return 3*t*t*i*e}function ex(i,e){return 3*(1-i)*i*i*e}function tx(i,e){return i*i*i*e}function Fr(i,e,t,n,s){return Jv(i,e)+Qv(i,t)+ex(i,n)+tx(i,s)}class sf extends ti{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(e,s.x,r.x,o.x,a.x),Fr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nx extends ti{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Fr(e,s.x,r.x,o.x,a.x),Fr(e,s.y,r.y,o.y,a.y),Fr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rf extends ti{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ix extends ti{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class of extends ti{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sx extends ti{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y),Nr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class af extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(mu(a,c.x,l.x,h.x,u.x),mu(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}}var gu=Object.freeze({__proto__:null,ArcCurve:Yv,CatmullRomCurve3:jv,CubicBezierCurve:sf,CubicBezierCurve3:nx,EllipseCurve:Pl,LineCurve:rf,LineCurve3:ix,QuadraticBezierCurve:of,QuadraticBezierCurve3:sx,SplineCurve:af});class rx extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gu[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new gu[s.type]().fromJSON(s))}return this}}class ox extends rx{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new rf(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new of(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new sf(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new af(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){const l=new Pl(e,t,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ma extends It{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Vt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new H,f=new Ne,d=new H,p=new H,_=new H;let m=0,g=0;for(let T=0;T<=e.length-1;T++)switch(T){case 0:m=e[T+1].x-e[T].x,g=e[T+1].y-e[T].y,d.x=g*1,d.y=-m,d.z=g*0,_.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:m=e[T+1].x-e[T].x,g=e[T+1].y-e[T].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),c.push(d.x,d.y,d.z),_.copy(p)}for(let T=0;T<=t;T++){const b=n+T*h*s,M=Math.sin(b),U=Math.cos(b);for(let C=0;C<=e.length-1;C++){u.x=e[C].x*M,u.y=e[C].y,u.z=e[C].x*U,o.push(u.x,u.y,u.z),f.x=T/t,f.y=C/(e.length-1),a.push(f.x,f.y);const L=c[3*C+0]*M,R=c[3*C+1],y=c[3*C+0]*U;l.push(L,R,y)}}for(let T=0;T<t;T++)for(let b=0;b<e.length-1;b++){const M=b+T*e.length,U=M,C=M+e.length,L=M+e.length+1,R=M+1;r.push(U,C,R),r.push(L,R,C)}this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("uv",new gt(a,2)),this.setAttribute("normal",new gt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ma(e.points,e.segments,e.phiStart,e.phiLength)}}class Dl extends ma{constructor(e=1,t=1,n=4,s=8){const r=new ox;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:s}}static fromJSON(e){return new Dl(e.radius,e.length,e.capSegments,e.radialSegments)}}class Ul extends It{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new H,h=new Ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=n+u/t*s;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(a,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ul(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Zn extends It{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let p=0;const _=[],m=n/2;let g=0;T(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new gt(u,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(d,2));function T(){const M=new H,U=new H;let C=0;const L=(t-e)/n;for(let R=0;R<=r;R++){const y=[],x=R/r,v=x*(t-e)+e;for(let w=0;w<=s;w++){const S=w/s,D=S*c+a,P=Math.sin(D),F=Math.cos(D);U.x=v*P,U.y=-x*n+m,U.z=v*F,u.push(U.x,U.y,U.z),M.set(P,L,F).normalize(),f.push(M.x,M.y,M.z),d.push(S,1-x),y.push(p++)}_.push(y)}for(let R=0;R<s;R++)for(let y=0;y<r;y++){const x=_[y][R],v=_[y+1][R],w=_[y+1][R+1],S=_[y][R+1];(e>0||y!==0)&&(h.push(x,v,S),C+=3),(t>0||y!==r-1)&&(h.push(v,w,S),C+=3)}l.addGroup(g,C,0),g+=C}function b(M){const U=p,C=new Ne,L=new H;let R=0;const y=M===!0?e:t,x=M===!0?1:-1;for(let w=1;w<=s;w++)u.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),p++;const v=p;for(let w=0;w<=s;w++){const D=w/s*c+a,P=Math.cos(D),F=Math.sin(D);L.x=y*F,L.y=m*x,L.z=y*P,u.push(L.x,L.y,L.z),f.push(0,x,0),C.x=P*.5+.5,C.y=F*.5*x+.5,d.push(C.x,C.y),p++}for(let w=0;w<s;w++){const S=U+w,D=v+w;M===!0?h.push(D,D+1,S):h.push(D+1,D,S),R+=3}l.addGroup(g,R,M===!0?1:2),g+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nl extends It{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const b=new H,M=new H,U=new H;for(let C=0;C<t.length;C+=3)d(t[C+0],b),d(t[C+1],M),d(t[C+2],U),c(b,M,U,T)}function c(T,b,M,U){const C=U+1,L=[];for(let R=0;R<=C;R++){L[R]=[];const y=T.clone().lerp(M,R/C),x=b.clone().lerp(M,R/C),v=C-R;for(let w=0;w<=v;w++)w===0&&R===C?L[R][w]=y:L[R][w]=y.clone().lerp(x,w/v)}for(let R=0;R<C;R++)for(let y=0;y<2*(C-R)-1;y++){const x=Math.floor(y/2);y%2===0?(f(L[R][x+1]),f(L[R+1][x]),f(L[R][x])):(f(L[R][x+1]),f(L[R+1][x+1]),f(L[R+1][x]))}}function l(T){const b=new H;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(T),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){const T=new H;for(let b=0;b<r.length;b+=3){T.x=r[b+0],T.y=r[b+1],T.z=r[b+2];const M=m(T)/2/Math.PI+.5,U=g(T)/Math.PI+.5;o.push(M,1-U)}p(),u()}function u(){for(let T=0;T<o.length;T+=6){const b=o[T+0],M=o[T+2],U=o[T+4],C=Math.max(b,M,U),L=Math.min(b,M,U);C>.9&&L<.1&&(b<.2&&(o[T+0]+=1),M<.2&&(o[T+2]+=1),U<.2&&(o[T+4]+=1))}}function f(T){r.push(T.x,T.y,T.z)}function d(T,b){const M=T*3;b.x=e[M+0],b.y=e[M+1],b.z=e[M+2]}function p(){const T=new H,b=new H,M=new H,U=new H,C=new Ne,L=new Ne,R=new Ne;for(let y=0,x=0;y<r.length;y+=9,x+=6){T.set(r[y+0],r[y+1],r[y+2]),b.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),C.set(o[x+0],o[x+1]),L.set(o[x+2],o[x+3]),R.set(o[x+4],o[x+5]),U.copy(T).add(b).add(M).divideScalar(3);const v=m(U);_(C,x+0,T,v),_(L,x+2,b,v),_(R,x+4,M,v)}}function _(T,b,M,U){U<0&&T.x===1&&(o[b]=T.x-1),M.x===0&&M.z===0&&(o[b]=U/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function g(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.vertices,e.indices,e.radius,e.details)}}class ar extends It{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let u=e;const f=(t-e)/s,d=new H,p=new Ne;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const g=r+m/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,h.push(p.x,p.y)}u+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let g=0;g<n;g++){const T=g+m,b=T,M=T+n+1,U=T+n+2,C=T+1;a.push(b,M,C),a.push(M,U,C)}}this.setIndex(a),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(l,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class er extends It{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new H,f=new H,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){const T=[],b=g/n;let M=0;g===0&&o===0?M=.5/t:g===n&&c===Math.PI&&(M=-.5/t);for(let U=0;U<=t;U++){const C=U/t;u.x=-e*Math.cos(s+C*r)*Math.sin(o+b*a),u.y=e*Math.cos(o+b*a),u.z=e*Math.sin(s+C*r)*Math.sin(o+b*a),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(C+M,1-b),T.push(l++)}h.push(T)}for(let g=0;g<n;g++)for(let T=0;T<t;T++){const b=h[g][T+1],M=h[g][T],U=h[g+1][T],C=h[g+1][T+1];(g!==0||o>0)&&d.push(b,M,C),(g!==n-1||c<Math.PI)&&d.push(M,U,C)}this.setIndex(d),this.setAttribute("position",new gt(p,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Fl extends Nl{constructor(e=1,t=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fl(e.radius,e.detail)}}class cr extends It{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new H,u=new H,f=new H;for(let d=0;d<=n;d++)for(let p=0;p<=s;p++){const _=p/s*r,m=d/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(p/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let p=1;p<=s;p++){const _=(s+1)*d+p-1,m=(s+1)*(d-1)+p-1,g=(s+1)*(d-1)+p,T=(s+1)*d+p;o.push(_,m,T),o.push(m,g,T)}this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Ol extends Tn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ni extends Ol{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ga extends Tn{static get type(){return"MeshToonMaterial"}constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.color=new je(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class ax extends Tn{static get type(){return"MeshMatcapMaterial"}constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.color=new je(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=la,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.flatShading=e.flatShading,this.fog=e.fog,this}}function Do(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function cx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lx(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function _u(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function cf(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class eo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class hx extends eo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ih:r=e,a=2*t-n;break;case sh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ih:o=e,c=2*n-t;break;case sh:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,T=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,b=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let U=0;U!==a;++U)r[U]=g*o[h+U]+T*o[l+U]+b*o[c+U]+M*o[u+U];return r}}class ux extends eo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}}class dx extends eo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class ii{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Do(t,this.TimeBufferType),this.values=Do(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Do(e.times,Array),values:Do(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ux(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Xr:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case xa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&cx(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{const u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=qr;class lr extends ii{constructor(e,t,n){super(e,t,n)}}lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=Xr;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;class lf extends ii{}lf.prototype.ValueTypeName="color";class tr extends ii{}tr.prototype.ValueTypeName="number";class fx extends eo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t);let l=e*a;for(let h=l+a;l!==h;l+=4)St.slerpFlat(r,0,o,l-a,o,l,c);return r}}class nr extends ii{InterpolantFactoryMethodLinear(e){return new fx(this.times,this.values,this.getValueSize(),e)}}nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;class hr extends ii{constructor(e,t,n){super(e,t,n)}}hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=Xr;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;class ir extends ii{}ir.prototype.ValueTypeName="vector";class px{constructor(e="",t=-1,n=[],s=tp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Xn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(gx(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(ii.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=lx(c);c=_u(c,1,h),l=_u(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new tr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let f=s[u];f||(s[u]=f=[]),f.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,p,_){if(d.length!==0){const m=[],g=[];cf(d,m,g,p),m.length!==0&&_.push(new u(f,m,g))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let p;for(p=0;p<f.length;p++)if(f[p].morphTargets)for(let _=0;_<f[p].morphTargets.length;_++)d[f[p].morphTargets[_]]=-1;for(const _ in d){const m=[],g=[];for(let T=0;T!==f[p].morphTargets.length;++T){const b=f[p];m.push(b.time),g.push(b.morphTarget===_?1:0)}s.push(new tr(".morphTargetInfluence["+_+"]",m,g))}c=d.length*o}else{const d=".bones["+t[u].name+"]";n(ir,d+".position",f,"pos",s),n(nr,d+".quaternion",f,"rot",s),n(ir,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function mx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return tr;case"vector":case"vector2":case"vector3":case"vector4":return ir;case"color":return lf;case"quaternion":return nr;case"bool":case"boolean":return lr;case"string":return hr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function gx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=mx(i.type);if(i.times===void 0){const t=[],n=[];cf(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const zi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class _x{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){const d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}}const vx=new _x;class ur{constructor(e){this.manager=e!==void 0?e:vx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ur.DEFAULT_MATERIAL_NAME="__DEFAULT";const li={};class xx extends Error{constructor(e,t){super(e),this.response=t}}class hf extends ur{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=zi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(li[e]!==void 0){li[e].push({onLoad:t,onProgress:n,onError:s});return}li[e]=[],li[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=li[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,p=d!==0;let _=0;const m=new ReadableStream({start(g){T();function T(){u.read().then(({done:b,value:M})=>{if(b)g.close();else{_+=M.byteLength;const U=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:d});for(let C=0,L=h.length;C<L;C++){const R=h[C];R.onProgress&&R.onProgress(U)}g.enqueue(M),T()}},b=>{g.error(b)})}}});return new Response(m)}else throw new xx(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(p=>d.decode(p))}}}).then(l=>{zi.add(e,l);const h=li[e];delete li[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=li[e];if(h===void 0)throw this.manager.itemError(e),l;delete li[e];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class yx extends ur{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=zi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Yr("img");function c(){h(),zi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Mx extends ur{constructor(e){super(e)}load(e,t,n,s){const r=new Gt,o=new yx(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class _a extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class al extends _a{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ec=new Je,vu=new H,xu=new H;class kl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tl,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new _t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(vu),xu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xu),t.updateMatrixWorld(),ec.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class bx extends kl{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Js*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Sx extends _a{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const yu=new Je,wr=new H,tc=new H;class wx extends kl{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new _t(2,1,1,1),new _t(0,1,1,1),new _t(3,1,1,1),new _t(1,1,1,1),new _t(3,0,1,1),new _t(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),wr.setFromMatrixPosition(e.matrixWorld),n.position.copy(wr),tc.copy(n.position),tc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(tc),n.updateMatrixWorld(),s.makeTranslation(-wr.x,-wr.y,-wr.z),yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu)}}class Ex extends _a{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Tx extends kl{constructor(){super(new Al(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bl extends _a{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new Tx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Or{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Ax extends ur{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=zi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return zi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),zi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});zi.add(e,c),r.manager.itemStart(e)}}const zl="\\[\\]\\.:\\/",Rx=new RegExp("["+zl+"]","g"),Hl="[^"+zl+"]",Cx="[^"+zl.replace("\\.","")+"]",Lx=/((?:WC+[\/:])*)/.source.replace("WC",Hl),Px=/(WCOD+)?/.source.replace("WCOD",Cx),Ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hl),Dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hl),Ux=new RegExp("^"+Lx+Px+Ix+Dx+"$"),Nx=["material","materials","bones","map"];class Fx{constructor(e,t,n){const s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Mt{constructor(e,t,n){this.path=t,this.parsedPath=n||Mt.parseTrackName(t),this.node=Mt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Mt.Composite(e,t,n):new Mt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){const t=Ux.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);Nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Mt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[s];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Mt.Composite=Fx;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_l}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_l);const Y={gravity:9.81,terminal:6.8,hz:480,clear:41,drop:15.4,smash:90,lift:30,net:5.96,drive:27,block:12.4,scissorRise:.115,jumpRise:.68,hang:1,apex:2.55,referenceLeg:.797,launchHeight:.905,load:.175,absorb:.093,gatherDip:.132,bow:18,heelKick:.14,whip:12,recoil:11,landingDip:.162,gatherLean:15,reachUp:17,drawBack:14,chopAcross:21,chopDown:17,landingFold:27,armLag:16,armSweep:42,bowTurn:12,bowTilt:13,lungeDip:.112,lungeLean:12,heelRock:2,stepLean:13,stepDrive:1,impactScale:1,landingPunch:.062,lungePunch:.03,shadowSquash:.58,swishTime:.034,swishWidth:.082,swishOpacity:.78,swishSpeed:8,burstTime:.15,burstSize:.62,dustTime:.5,dustSize:.24,ringSize:.82,trailScale:1,zoomPunch:.05,attackClearance:.18,racketWeight:1.6,turnover:.068,tumble:.28,cordLoss:.56,cork:.013,maxFrame:.045,halfSpeed:.5,speed:1,stop:.085,jumpStop:.04,perfectExtra:.022,jumpSlow:.66,slowSpan:.085,assist:.75,breath:.17,streak:.085,nudge:.095,ring:.19,cameraY:5.85,cameraZ:12.62,pitch:21,fov:56,shuttleScale:2.15,gather:8,callTime:.56,shakeFrequency:46,shakeDecay:13,volume:.44,follow:.25,damping:4,highLine:2.45,base:3.45,rearApproach:1.06,recovery:.91,approach:.67,clearance:.044,stride:1.28,step:.22,run:5.7,split:.116,stepHeight:.125,faceLimit:31,reach:.996,pin:.17,shaft:.475,liftShoulder:.5,burst:.12,settleHome:.06,flatOut:2.8,counter:.05,gather:.03,overshoot:.06,snapHold:.05,snapThrough:.042,kneeRelax:.78,standing:.955,deepAt:.58,kneeBlend:.14,kneeEase:.05,looseness:1,armSpring:4.2,armDamping:.42,armDrag:23,racketDrag:34,elbowDrag:.12,shoulderSwing:.36},Tt={half:6.7,wide:2.59,service:1.98,post:3.05,top:1.55,centre:1.524,line:.04},uf=i=>Tt.centre+(Tt.top-Tt.centre)*(i/Tt.post)**2;function Ox(i){if(!new URLSearchParams(location.search).has("tune"))return;const e=document.createElement("details");e.id="tune",e.innerHTML="<summary>Tune</summary>";for(const[t,n]of Object.entries(Y)){const s=document.createElement("label");s.textContent=t;const r=document.createElement("input");r.type="number",r.step=n>=10?1:n>=1?.05:.001,r.min=t==="hz"?240:t==="reach"?.98:n*.5,r.max=t==="reach"?.999:t==="volume"?1:n*1.6,r.value=n,r.onchange=()=>{const o=Y[t];r.value=Y[t]=Math.min(+r.max,Math.max(+r.min,+r.value)),i(t)===!1&&(r.value=Y[t]=o)},s.append(r),e.append(s)}document.body.append(e)}const Ni=[0,.714,-9,30,0,0,-7],Fi=[1,-6,.81,30,74],Oi=[47,-23,.77,29,-65],ki=[26,16,72,.25];function ot(i,e,t=Ni,n=Fi,s=Oi,r=ki,o=1){return{t:i,phase:e,v:[...t,...n,...s,...r],ease:o}}const ls=i=>ot(i,"Prepare",Ni,Fi,Oi,ki,0),hs=i=>ot(i,"Recover",Ni,Fi,Oi,ki,0),kr=[[-.45,.045,-21],[.45,-.045,21]],Kr=(i,e,t,n)=>[[-i,e,t],[i,-e,n]],Vl={};function to(i,e,t,n={}){const s=n.feet||kr;Vl[i]={name:i,group:e,keys:t,feet:s,plant:-.115,release:.12,travel:[0,0],before:Math.max(-t[0].t+.12,.83),after:Math.max(t.at(-1).t+.08,.79),...n}}function va(i,e,t=!1){const n=e==="drop",s=e==="smash",r=e==="round",o=e==="jump"||r,a=e==="scissor"||o,c=s||o,l=e==="clear"||e==="scissor",h=!t&&(c||l||n),u=c?1:n?.3:l?.6:1,f=a,d=t?[[.19,.4,99],[-.19,-.4,79]]:Kr(.29,-.29,-60,-22),p={hit:!0,high:!0,hard:c,hammer:h,force:u,kind:e,back:t,air:f,jump:o,feet:d,landing:Kr(.29,.34,9,38),plant:o?-.56:a?-.34:-.28,release:o?.49:a?.28:.19,travel:[t?.82:-.72,-1.55],before:o?1.49:1.26,after:o?1.22:1.14},_=[ls(-.86),ot(-.59,"Turn",[66,.84,91,13,-4,30,-21],[34,-16,.69,22,55],[52,-18,.76,33,-75],[28,-20,108,.25]),ot(-.34,"Load",[111,.78,144,14,-6,69,-32],[66,12,.55,66,34],[118,-10,.86,30,-70],[-5,-38,121,.32],.55),ot(-.16,"Drive",[103,.854,130,6,-6,56,-37],[71,42,.61,110,24],[124,-24,.8,28,-62],[-31,-50,125,.42]),ot(-.078,"Swing",[88,.91,107,0,-5,40,-37],[55,59,.81,115,31],[128,-36,.76,28,-64],[-26,-34,141,.65]),ot(0,"Contact",[68,.925,79,4,-3,25,-31],[29,68,.991,106,65],[150,-30,.82,28,-67],[c?17:n?4:-11,-19,174,.99]),ot(.1,n?"Hold":"Follow-through",[62,.89,62,12,0,16,-16],[n?29:18,n?54:24,.9,74,96],[146,-20,.9,26,-66],[n?23:69,-24,196,.64]),ot(.27,"Brake",[50,.813,39,19,3,7,-4],[12,n?30:-6,.76,42,99],[104,-34,.76,24,-66],[n?44:86,-15,153,.46]),hs(.74)],m=[ls(-.77),ot(-.56,"Prepare",[-38,.85,-59,6,-2,-8,-21],[-50,6,.68,47,83],[3,12,.77,24,-70],[9,27,79,.24]),ot(-.355,"Load",[-57,f?.71:.8,-81,-7,-3,-12,-36],[-114,32,.65,79,66],[-8,51,.93,27,-71],[-16,22,93,.25],.55),ot(-.213,"Drive",[-41,.939,-72,-13,-5,-9,-41],[-125,42,.74,112,47],[-11,53,.9,25,-71],[-48,15,88,.31]),ot(-.115,"Swing",[-12,.955,-47,-13,-9,-5,-42],[-97,57,.76,137,28],[-9,20,.75,22,-76],[-72,3,66,.4]),ot(-.059,"Whip",[5,.957,-22,-9,r?-22:-11,0,-40],[-50,71,.884,136,36],[4,-9,.63,29,-67],[-46,6,36,.57]),ot(0,"Contact",[18,.95,9,c?4:-2,r?-29:-9,r?9:-4,-29],[r?25:-12,r?71:74,.992,120,67],[9,-32,.6,36,-66],[c?17:n?4:-10,r?-17:11,0,1]),ot(.068,n?"Hold":"Follow-through",[26,.92,32,c?20:9,r?-19:-6,0,-10],[11,n?57:c?21:40,.94,76,108],[34,-42,.68,37,-72],[n?28:c?81:53,-7,-35,.75]),ot(.19,"Brake",[30,f?.93:.83,48,c?28:17,1,1,1],[33,n?19:c?-39:-12,.81,39,131],[74,-40,.75,41,-72],[n?63:c?119:88,-40,-48,.52],.6),ot(.36,"Land",[18,.754,22,21,5,0,-3],[31,-33,.7,24,112],[42,-41,.62,34,-65],[79,-33,1,.33]),hs(.74)];to(i,"Rear court",t?_:h?df(r,{a:1,b:1},!o,e==="scissor"?"clear":e):m,p)}function df(i,{a:e,b:t},n,s="smash"){const r=Math.atan2(t,e)*180/Math.PI,o=Math.hypot(e,t)/(e+t),a=(h,u,f)=>[h,r+u,o,0,f],c=(h,u,f,d,p,_,m,g=1)=>{const T=ot(h,u,f,d,p,_,g);return T.v.push(m),T},l=[c(-1.22,"Prepare",Ni,Fi,Oi,ki,145,0),c(-.97,"Drop step",[-34,.824,-49,7,-2,-12,-25],[-69,21,.73,24,76],[18,30,.82,19,-70],[14,14,-4,.22],167),c(-.783,"Approach",[-54,.85,-67,1,-2,-13,-34],[-116,r-7,.74,8,65],[23,43,.9,18,-72],[6,10,-67,.23],194,.72),c(-.622,"Track",[-59,.813,-74,-4,-1,-15,-38],[-126,r-4,.735,5,57],[24,54,.96,17,-73],[5,7,-82,.25],206),c(-.501,"Gather",[-65,.65,-79,4,-3,-14,-38],a(-129,-7,51),[24,46,.94,16,-75],[11,8,-87,.23],215,.56),c(-.406,"Drive",[-66,.69,-81,-4,-3,-14,-41],a(-132,-3,47),[25,53,.969,14,-76],[12,6,-91,.24],218),c(-.338,"Take-off",[-64,.905,-82,-16,-4,-14,-42],a(-135,0,43),[18,67,.977,13,-77],[10,7,-94,.26],222),c(-.236,"Loaded",[-56,.905,-80,-19,-6,-12,-45],a(-137,0,38),[19,62,.982,14,-78],[7,7,-95,.31],223,.52),c(-.183,"Bow",[-43,.905,-74,-22,-9,-9,-46],a(-138,3,33),[36,51,.964,15,-78],[-3,8,-93,.34],221,.53),c(-.148,"Elbow drive",[-32,.905,-63,-23,-10,-6,-46],[-131,r+7,.748,-38,27],[36,38,.917,18,-80],[-46,5,-86,.38],198),c(-.109,"Elbow lead",[-17,.905,-50,-21,-12,-3,-44],[-125,49,.668,-92,24],[30,17,.813,26,-79],[-124,1,-80,.44],152),c(-.081,"Racket drop",[-7,.905,-41,-18,i?-19:-14,-2,-43],[-110,57,.641,-104,26],[16,0,.724,31,-77],[-151,2,-77,.48],137,.54),c(-.044,"Drive up",[4,.905,-27,-12,i?-24:-16,0,-41],[-122,69,.81,-111,34],[-9,-17,.649,34,-74],[-125,5,-67,.56],132),c(-.021,"Extend",[12,.905,-13,-5,i?-28:-18,i?5:-2,-36],[i?-160:-147,69,.885,i?-158:-148,46],[-15,-28,.592,29,-71],[-70,i?-7:8,-44,.78],143),c(0,"Contact",[21,.905,6,9,i?-30:-16,i?10:-3,-30],[i?28:-12,i?69:71,.995,i?46:7,68],[-17,-36,.546,24,-68],[19,i?-16:9,0,1],207,1.26),c(.021,"Snap over",[27,.905,19,15,i?-25:-13,3,-22],[i?22:-3,70,.993,i?56:33,88],[0,-43,.586,31,-69],[86,i?-21:-5,32,.97],258),c(.048,"Hammer",[33,.905,33,26,i?-19:-9,2,-12],[i?20:1,62,.989,i?65:53,103],[28,-48,.625,37,-72],[121,-16,44,.89],292),c(.084,"Chop",[40,.905,48,41,i?-21:-15,2,-4],[i?22:10,45,.963,71,118],[66,-46,.712,42,-72],[143,-28,49,.74],313),c(.128,"Fold",[45,.905,62,54,i?-26:-19,1,3],[18,18,.909,65,131],[95,-33,.803,42,-74],[161,-49,46,.65],320),c(.194,"Fold through",[46,.905,71,58,i?-28:-23,0,7],[70,-28,.855,46,138],[113,-18,.92,35,-76],[189,-71,14,.53],302,.8),c(.253,"Across hip",[42,.905,63,51,i?-23:-18,0,6],[132,-51,.833,31,129],[112,-23,.913,33,-75],[211,-69,-27,.46],276),c(.338,"Land",[31,.905,42,41,-10,0,1],[72,-39,.754,32,111],[92,-36,.822,31,-69],[106,-44,7,.37],226),c(.42,"Step through",[21,.711,23,34,-5,0,-3],[22,-21,.75,27,93],[62,-39,.737,26,-68],[55,-13,46,.33],177),c(.548,"Run out",[5,.764,-8,29,-2,0,-7],[-8,-14,.771,24,81],[41,-36,.731,28,-66],[36,9,61,.28],151),c(.725,"Recover",[-7,.824,-16,19,-2,0,-6],[4,-18,.716,25,78],[13,-20,.703,27,-66],[22,14,70,.26],146),c(.946,"Base",Ni,Fi,Oi,ki,145,0)];if(n){const h=l.filter(u=>u.t>=-.236&&u.t<=.253);for(const u of h)u.v[1]=.94-.12*Math.min(1,Math.abs(u.t)/.25)**2;l.splice(0,l.length,c(-.77,"Prepare",Ni,Fi,Oi,ki,145,0),c(-.55,"Turn",[-39,.852,-57,9,-2,-8,-21],[-104,12,.7,18,70],[22,44,.91,19,-70],[16,6,-34,.22],167),c(-.35,"Plant",[-58,.8,-74,1,-4,-12,-37],a(-125,-6,51),[11,48,.94,16,-75],[11,8,-81,.23],205),...h,c(.384,"Recover",[21,.795,29,30,4,0,-2],[30,-30,.76,27,96],[94,-24,.85,26,-68],[70,-24,30,.34],192),c(.74,"Base",Ni,Fi,Oi,ki,145,0))}if(s==="clear"||s==="drop"){const h=l.find(u=>u.t===0).v;h[0]=18,h[2]=9,h[3]=-2,h[4]=-9,h[5]=-4,h[7]=-20,h[8]=67}if(s==="clear")for(const h of l)h.t===0&&(h.v[17]=-10),h.t>0&&h.t<.7&&(h.v[3]*=.6,h.t<.2?(h.v[8]+=14,h.v[9]=Math.min(.985,h.v[9]+.012),h.v[17]-=30):h.t<.36&&(h.v[8]+=22,h.v[9]=Math.min(.96,h.v[9]+.04)));if(s==="drop"){const h=l.find(u=>u.t===0);h.v[17]=4,l.splice(l.indexOf(h)+1,l.length,c(.03,"Snap over",[24,.92,20,8,-12,3,-18],[8,64,.975,38,84],[2,-40,.62,31,-69],[50,-15,10,.9],258),c(.08,"Hammer",[28,.91,26,12,-9,2,-12],[12,46,.94,48,96],[20,-42,.7,33,-72],[66,-17,16,.8],294),c(.2,"Check",[28,.85,28,15,-5,1,-8],[8,20,.85,46,92],[48,-34,.78,34,-70],[76,-10,34,.5],300,.6),c(.4,"Recover",[10,.79,6,22,0,0,-6],[8,0,.78,36,78],[40,-22,.74,30,-66],[38,14,60,.3],205),c(.74,"Base",Ni,Fi,Oi,ki,145,0))}for(const{v:h,t:u}of l)u>=0&&(h[7]-=180,h[8]=180-h[8],h[10]-=180);return l}const Uo=[[0,[-.24,0,-.27,-56,0],[.22,0,.423,-24,0]],[.085,[-.24,.17,-.407,-44,28],[.23,.15,.17,6,20]],[.18,[-.23,.39,-.539,-36,52],[.22,.34,-.25,14,45]],[.295,[-.22,.47,-.54,-10,60],[.21,.44,-.446,9,56]],[.395,[-.235,.506,-.508,-8,63],[.232,.482,-.447,8,59]],[.425,[-.24,.475,-.423,-9,58],[.239,.466,-.448,12,56]],[.493,[-.244,.284,-.173,-7,44],[.257,.278,-.263,10,44]],[.606,[-.252,.09,.246,-8,24],[.275,.076,.031,13,28]],[.733,[-.28,.071,.392,-12,9],[.303,.027,.093,17,14]],[.87,[-.345,.052,.39,-15,0],[.363,-.019,-.051,21,5]],[1,[-.439,.088,.28,-17,0],[.439,0,-.132,26,0]]];function No(i,e,t,n=!1,s=!1){const r=e==="lob",o=e==="block",a=e==="net",c=(t?1:-1)*(n?69:s?43:24),l=c+31,h=c+(t?53:28),u=s?.53:.583,f=c+(t?5:-9),d=s?-39:o?-21:r?-32:-19,p=t?159:21,_=t?-1:1,m=a?84:o?73:109,g=[f,d,s?.991:a?.877:.93,t?17:36,t?37:105],T={dir:c,lead:s?.598:.535,trail:Math.sqrt(.988**2-u*u)};to(i,n||s||e==="reach"?"Lunges":"Strokes",[ls(-.59),ot(-.38,"Prepare",[l*.47,.849,h*.65,16,c*-.09,c*.4,1],[f*.6,-9,.78,26,73],[46,-27,.74,33,-68],[19,_*32,t?111:52,.18]),ot(-.219,"Load",[l*.84,.763,h*.88,23,-c*.18,c*.7,6],[f+(t?19:-20),d+11,.85,t?22:40,t?48:85],[69,-21,.82,39,-78],[r?-26:-9,_*(m-14),p+_*21,.21]),ot(-.09,"Swing",[l,.636,h,s?34:27,-c*.25,c*.75,12],[f+(t?8:-8),d+4,.91,g[3],g[4]],[99,-16,.912,48,-79],[r?-43:-17,_*(m+3),p+_*9,.29]),ot(0,"Contact",[l,u,h,s?37:30,-c*.28,c*.78,15],g,[143,-9,.967,43,-81],[r?-33:a?-18:-9,_*m,p,r?.93:.61]),ot(.115,"Follow-through",[l,u+.037,h-7,s?34:27,-c*.27,c*.7,6],[f+(t?3:7),d+(r?39:a?5:12),.916,29,g[4]+_*8],[129,-17,.895,41,-76],[r?9:-12,_*(m-(r?47:a?7:17)),p-_*9,.49],.45),ot(.33,"Push",[l*.6,.752,h*.6,22,-c*.13,c*.32,-7],[f*.53,r?12:-16,.74,27,79],[55,-26,.72,34,-70],[27,_*36,t?115:43,.32]),hs(.63)],{hit:!0,back:t,lunge:!0,stretch:s,feet:T,plant:-.072,release:.105,travel:[Math.sin(c*Math.PI/180)*1.58,Math.cos(c*Math.PI/180)*1.58],before:1,after:1})}function nc(i,e,t=!1,n=!1){const s=e?1:-1,r=t?16:41,o=e?151:26,a=e?41:-38,c=e?-1:1,l=t?-32:1,h=e&&!t?62:0;to(i,t?"Service":"Strokes",[ls(t?-.8:-.49),ot(t?-.54:-.32,"Prepare",[a*.58,.86,a*.84,12,0,0,t?13:-4],[s*19,-15,.71,29,72],t?[-21,-17,.92,35,-67]:[30+h,-19,.74,34,-74],[17,c*43,e?120:46,.26]),ot(t?-.26:-.173,"Load",[a*.71,.81,a*1.1,13,3,0,t?19:0],[s*(r+(n?74:25)),l+5,.67,45,e?48:77],t?[-19,-24,.97,37,-88]:[44+h,-17,.81,35,-67],[-21,c*(t?106:53),o+c*22,.25]),ot(-.071,"Swing",[a*.25,.844,a*.66,11,2,0,t?12:0],[s*(r+13),l,.767,38,e?44:91],[35+h,-26,.76,33,-74],[-13,c*(t?108:72),o+c*15,.45]),ot(0,"Contact",[0,.875,e?18:4,13,3,s*13,t?6:1],[s*r,l,t?.83:.916,31,e?38:103],[56+h,-29,.8,29,-66],[t?n?-34:-17:2,c*(t?101:75),o,t&&!n?.55:1]),ot(.133,"Follow-through",[-a*.39,.89,-a*.58,16,-3,0,-7],[s*(t&&!n?14:3),t&&!n?-23:n?26:9,.83,26,e?58:112],[58+h*.8,-32,.74,28,-60],[32,c*(t&&!n?89:33),o-c*25,.54]),hs(.53)],{hit:!0,back:e,serve:t,feet:Kr(.32,e?.157:-.157,-21,23),travel:t?[0,0]:[s*.94,.22],plant:t?-.61:-.15,before:t?1.18:.87})}for(const i of[!1,!0]){const e=i?"-bh":"-fh";for(const t of["clear","drop","smash"])va(t+e,t,i);for(const t of["net","lob","block"])No(t+e,t,i);No("front-lunge"+e,"reach",i),No("side-lunge"+e,"reach",i,!0),No("full-stretch"+e,"reach",i,!1,!0),nc("drive"+e,i),nc("short-serve"+e,i,!0),nc("high-serve"+e,i,!0,!0)}va("jump-smash","jump");va("scissor-jump","scissor");va("round-the-head","round");for(const[i,e,t,n]of[["ready",0,0,0],["split-step",0,0,0],["side-steps",-2.1,0,-19],["running-back",-.7,-2.62,-41],["forward-steps",.48,2.38,11],["recovery",1.22,-1.68,16],["turn-and-step-back",-1,-1.86,-71]]){const s=i==="ready",r=i.startsWith("turn"),o=i==="split-step",a=t<0,c=!t,l=i==="forward-steps",h=a?-32:-3,u=[ls(-1.06),ot(-.84,"Read",[n*.26,.687,n*.12,28,2,n*.59,a?-21:-7]),ot(-.53,"Push",[n*.72,.737,n*.48,l?34:22,-5,n*.47,a?-25:-7],[h,-4,.71,27,73],[41,-18,.77,31,-73],[23,21,76,.28]),ot(-.245,"Stride",[n,.784,n*.94,a?15:24,1,n*.35,a?-27:-10],[a?-55:-7,a?17:-6,.735,33,68],[24,a?19:-12,.807,24,-70],[13,27,78,.28]),ot(-.015,"Brake",[n*.77,.666,n,a?19:31,5,n*.2,a?-18:-5],[h,a?13:0,.797,26,73],[35,-14,.743,33,-75],[19,12,74,.32]),ot(.24,"Reverse",[n*.24,.723,n*.63,32,1,-n*.3,-9],[2,-6,.8,34,81],[58,-17,.687,32,-66],[29,-2,68,.29]),ot(.56,"Recover",[-n*.33,.756,-n*.26,25,-4,-n*.2,-10],[14,-12,.74,31,76],[19,-13,.726,26,-67],[28,14,72,.24]),hs(1.03)];to(i,"Footwork",s||o?[ls(-1.06),ot(0,o?"Hop":"Track"),hs(1.03)]:u,{quiet:s,travel:[e,t],feet:r?Kr(.25,-.32,-65,-29):c?kr:Kr(.32,l?.23:-.23,-26,13),plant:0,release:.065,before:1.06,after:1.03})}for(const i of[!0,!1])to(i?"point-won":"point-lost","Reactions",[ls(-.7),ot(-.32,"Exhale",[-13,.828,-23,18,6,-14,8],[-46,-48,.74,32,78],[26,-36,.68,30,-70],[25,44,55,.38]),ot(0,i?"Fist pump":"Slump",i?[-6,.955,15,-5,-6,16,-23]:[6,.847,4,29,8,-9,36],i?[-36,56,.9,40,87]:[-46,-66,.88,40,87],i?[10,48,.65,79,-77]:[32,-68,.88,27,-59],[36,i?26:110,47,.44],.2),ot(.24,"Settle",[2,.912,9,i?4:26,3,13,i?-9:33],[-31,-42,.78,34,81],i?[2,12,.49,29,-86]:[29,-62,.86,23,-62],[34,68,46,.37]),hs(.86)],{quiet:!0,won:i,after:1});for(const i of Object.values(Vl)){if(i.hammer)continue;const e=i.group==="Footwork"?i.keys.map((t,n)=>[145,145,145,161,149,141,143,145][n]):i.high?i.back?[145,151,192,204,192,166,193,201,145]:[145,179,202,229,244,231,211,228,224,193,145]:i.lunge?i.back?[145,82,24,7,9,38,86,145]:[145,172,196,211,212,190,166,145]:i.hit?i.back?[145,96,44,21,17,51,145]:[145,171,210,212,204,181,145]:[145,157,166,159,145];i.keys.forEach((t,n)=>t.v.push(e[n]))}function ff(i,e){const t=i.keys;let n=0;for(;n<t.length-2&&t[n+1].t<e;)n++;const s=t[n-1],r=t[n],o=t[n+1],a=t[n+2],c=o.t-r.t,l=Math.max(0,Math.min(1,(e-r.t)/c));return r.v.map((h,u)=>{const f=i.hammer&&u===9,d=o.v[u],p=s&&!(f&&r.t===0)?r.ease*(d-s.v[u])/(o.t-s.t):0,_=a&&!(f&&o.t===0)?o.ease*(a.v[u]-h)/(a.t-r.t):0;return h+(d-h)*l*l*(3-2*l)+c*l*(1-l)*((1-l)*p-l*_)})}const Ze=(...i)=>new H(...i),Dt=Math.PI/180,He=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Ke=i=>He(i)**2*(3-2*He(i)),ic=i=>{const e=He(i);return e*e*e*(10+e*(6*e-15))},Mu=i=>i>0&&i<1?Math.sin(Math.PI*i)**2:0,cl=i=>Ze(Math.sin(i*Dt),0,Math.cos(i*Dt)),Er=i=>i===0?-1:1,Pr=(i,e)=>Ze(i,0,e);function Is(i,e,t){return e.map(([n,s,r])=>({p:i.clone().addScaledVector(Pr(n,s),t),yaw:r}))}function kx({clip:i,back:e,d:t,side:n,lead:s,urgent:r,fast:o,late:a,need:c,reach:l}){const h=(d,p,_=.55,m=.44)=>({name:d,beats:[[p,0,_],[1-p,m,1]]}),u=(d,p,_=.51)=>({name:d,beats:[[p,0,.37,_],[1-p,.234,.766],[p,.63,1]]}),f=d=>({name:"chasse",beats:[[d,0,.354,.505],[1-d,.156,.752,1,"close"],[d,.505,1]]});if(!c[0]&&!c[1])return{name:"hold",beats:[]};if(!c[0]||!c[1])return{name:e?"push back":i.lunge?"lunge":"reach",beats:[[c[0]?0:1,0,1]]};if(e){const d=i.air?1:i.lunge?0:i.high&&i.back?1:s;return t>2.55&&i.lunge?{name:"push and cross",beats:[[0,0,.435,.597],[1,.265,.781],[0,.562,1]]}:t>2.55&&i.hit?u("push and cross",d):i.high&&i.back?h("unwind",1,.6,.411):i.lunge?a&&t<1.02?h("push through",1,.55,.31):h(a?"drive out":"push back",0,.709,.442):i.jump?h("run out",1,.628,.326):n&&t>1.51?f(d):o&&a?h("push back",d,.62,.34):n||o?h("shuffle in",d,.67,.33):t>1.92?h("push and glide",i.name==="forward-steps"?0:d,.695,.329):h(a?"drive out":"push back",d,.57,.423)}return i.lunge?t>2.48?u("cross and lunge",0,.39):h("step and lunge",1,.526,n&&!i.back?.258:t>2.05?.276:.369):i.high&&i.back?l[1]<1.22?h("backhand pivot",1):u("backhand turn",1,.58):t>3.01?{name:"rear chase and plant",beats:[[0,0,.342,.308],[1,.161,.554,.59],[0,.405,.819],[1,.627,1]]}:i.jump&&t>1.3?u("drop and cross",0):n?t>1.48?f(s):h("side push",s,.61,.33):i.high||s===1?r&&t>1.63&&!i.high?f(0):t>1.86?u("drop and cross",0):h("turn and drop",1,.55,.42):t>1.9?u("forward cross",0):h("forward drive",1)}function Bx(i,e,t,n,s,r,o,a=!0,c={}){const l=i.leg,h=[[],[]],u=e.stretch&&e.back?[kr[0],[.45,-.185,25]]:kr,f=c.startFeet||Is(t,e.serve?e.feet:u,l),d=te=>{var le;return((le=h[te].at(-1))==null?void 0:le.to)||f[te]};function p(te,le,pe,xe,B,Ue,he){h[te].push({i:te,t:le,end:pe,from:d(te),to:xe,height:B*l,type:Ue,...he})}const _=e.lunge?[0,1].map(te=>{const le=e.feet,pe=e.keys.find(B=>B.t===0).v[0];return{p:n.clone().addScaledVector(cl(pe+90),Er(te)*i.hip).addScaledVector(cl(le.dir),(te?-le.trail:le.lead)*l),yaw:le.dir+(te?56:0)}}):Is(n,e.name.startsWith("drive")?e.feet.map(([te,le,pe])=>[te*1.35,le,pe]):e.feet,l),m=e.air?(e.jump?Y.jumpRise:Y.scissorRise)*l/Y.referenceLeg:0,g=Math.sqrt(2*m/Y.gravity)*Y.hang,T=-g,b=e.jump?T-Y.load:e.plant,M=e.jump?g+Y.absorb:e.release,U=te=>m?m*Math.max(0,1-Math.abs(te/g)**Y.apex):0,C=e.name==="split-step",L=!e.quiet&&!e.serve&&!C,R=Pr(He((n.x-t.x)/l*.072,-.1,.1),.115).multiplyScalar(e.jump?l:0),y=n.clone().sub(R),x=n.clone().add(R),v=(te,le)=>Is(te,le.slice(1).map(([pe,,xe,B])=>[pe,xe,B]),l),w=e.jump?v(y,Uo[0]):_,S=e.jump?v(x,Uo.at(-1)):e.air?Is(n,e.landing,l):w,D=e.jump?Math.min(.072,(o-g)*.16):0,P=e.jump?{p:S[0].p.clone().addScaledVector(Pr(-.022,-.043),l),yaw:-17}:null,F=Is(s,u,l),z=(te,le)=>te.p.distanceTo(le.p)<.58*l;if(L)for(const te of[0,1]){const le=te===0&&P?P:S[te];z(F[te],le)&&Math.abs(F[te].yaw-le.yaw)<65&&(F[te]=le,!c.startFeet&&t.equals(s)&&(f[te]=le))}const k=r+b,j=C?.158:Math.min(Y.split*1.24,k*.203),se=C?-.079:He((c.splitAt??-r+.12)-j*.56,-r+.014,b-j-.13),oe=se+j,de=!e.quiet&&!e.serve&&!c.received;if(de){const te=C?f:Is(t,[[-.499,.056,-24],[.499,u===kr?-.056:-.188,24]],l);for(const le of[0,1]){const xe=!C&&z(te[le],w[le])&&f[le].p.distanceTo(w[le].p)<.58*l&&Math.abs(w[le].yaw-f[le].yaw)<78?w[le]:te[le];p(le,se,oe,xe,.087,"split")}}const Ae=[];function W(te,le,pe,xe,B,Ue){const he=le.clone().sub(te),Re=he.length()/l,Ie=B-xe,N=Math.abs(he.x)>Math.abs(he.z)*1.25,V=N?he.x<0?0:1:he.z<0?1:0,A=Re*l>Ie*Y.run*.58,E=pe.map((Le,De)=>Le.p.distanceTo(d(De).p)/l),O=pe.map((Le,De)=>E[De]>.001||Math.abs(d(De).yaw-Le.yaw)>1),Z=c.fast??(e.hard||e.name.startsWith("drive")),q=c.late??(e.stretch||A),{name:X,beats:_e}=kx({clip:e,back:Ue,d:Re,side:N,lead:V,urgent:A,fast:Z,late:q,need:O,reach:E}),ve=X==="push and glide"||X==="shuffle in",ce=Ue?ve?.455+.098*Math.max(0,Re-1.5):(e.jump?.532:.561)+.152*Math.max(0,Re-1.6):.61+.103*Re,ke=Math.min(Ie,_e.length===1?.37:ce),me=Ue?xe:e.lunge?B-ke:Math.min(B-ke,xe+.068),Me={name:X,start:me,end:me+ke,source:te,target:le,back:Ue,d:Re,dir:he.normalize(),fast:Z,late:q,glide:ve,beats:[]};Ae.push(Me);for(const[Le,De,Pe,qe=1,Ee]of _e){const Ge=pe[Le],G=d(Le),ye=e.high&&e.back&&!Ue?67:Ue?Er(Le)*16:N?Er(Le)*18:he.z<0?-42:6,ne=qe===1?Ge:{p:G.p.clone().lerp(Ge.p,qe),yaw:ye},ue=z(G,ne)&&Math.abs(G.yaw-ne.yaw)>45,Ce=e.lunge&&!Ue&&Le===0&&qe===1?"heel":Ue?"push":"stride",Qe=ue?.035:Y.stepHeight*He(G.p.distanceTo(ne.p)/l*.72,.55,N?.81:ve?.9:1.19);p(Le,me+ke*De,me+ke*Pe,ne,Qe,Ce,{glide:ve,phase:Ue?"return":"out",pattern:X,role:ue?"pivot":Ee||(Pe===1?"brake":qe<1?"open":"drive")}),Me.beats.push(h[Le].at(-1))}return Me}let ie=null;if(L){const te=W(t,y,w,de?oe+.036:-r,b,!1);if(e.air)for(let pe=0;pe<2;pe++)p(pe,T,g,S[pe],0,"scissor");P&&p(0,g,g+D,P,0,"lower");const le=W(x,s,F,e.jump?g+.106:M,o,!0);if(e.jump){const pe=[0,1].map(B=>({keys:Uo.map(Ue=>({t:Ue[0],v:Ue[B+1],ease:.84}))})),xe=B=>n.clone().addScaledVector(R,B/g);ie={down:D,span:le.end-g,start:te.start,touch:x,centreAt:xe,kicks:pe}}}const ee=te=>te<.12?te*te/.2112:te>.88?1-(1-te)*(1-te)/.2112:(te-.06)/.88;function J(te,le){let pe=f[te],xe=0,B=-1;for(const[Ue,he]of h[te].entries()){if(le<he.t)break;if(le>=he.end){pe=he.to,B=Ue,xe=he.type==="heel"?-15*(1-Ke((le-he.end)/.068)):0;continue}const Re=(le-he.t)/(he.end-he.t),Ie=he.glide?ee(Re)+(he.role==="brake"?1:-1)*.045*Math.sin(Math.PI*Re)**2:he.pattern==="chasse"&&he.role!=="open"?Ke(Re)+(he.role==="close"?-.092:.092)*Math.sin(Math.PI*Re)**2:Ke(Re),N=he.from.p.clone().lerp(he.to.p,Ie);he.arc&&N.addScaledVector(he.arc,Math.sin(Math.PI*Re)**2);const V=he.type==="scissor",A=Math.sin(Math.PI*Re);if(V&&e.jump){const[O,Z,q,X,_e]=ff(ie.kicks[te],Re),ve=Ke((Re-.17)/.17)*Ke((.523-Re)/.106),ce=i.rest.R.thigh/l,ke=((a?Y.impactScale*Y.heelKick:0)-Math.max(0,ce-.51)*1.12)*ve;return N.copy(ie.centreAt(le)).addScaledVector(Ze(O,Z+ke,q),l),N.y+=U(le),{p:N,yaw:X,pitch:_e,plant:Re===0?Ue:null,type:he.type,u:Re}}if(he.type==="lower")return N.y=Uo.at(-1)[1][1]*l*(1-Re),{p:N,yaw:he.from.yaw+(he.to.yaw-he.from.yaw)*Ie,pitch:0,plant:null,type:he.type,u:Re};N.y=V?U(le)+l*A*(te?.085:.165):he.height*A**1.25,V&&(N.x+=Er(te)*l*.125*A);const E=V?A*(te?24:35):he.type==="heel"?12*A-15*Ie:A*12;return{p:N,yaw:he.from.yaw+(he.to.yaw-he.from.yaw)*Ie,pitch:E,plant:null,type:he.type,u:Re}}return{p:pe.p.clone(),yaw:pe.yaw,pitch:xe,plant:B}}for(const te of h.flat()){if(!["stride","push","heel"].includes(te.type))continue;const le=te.to.p.clone().sub(te.from.p),pe=Pr(-le.z,le.x).normalize();let xe=0;for(let B=1;B<12;B++){const Ue=B/12,he=te.t+(te.end-te.t)*Ue,Re=J(te.i,he).p.sub(J(1-te.i,he).p);if(Re.y=0,Re.length()>.405*l)continue;const Ie=Re.dot(pe),N=Math.sqrt(Math.max(0,(.463*l)**2-Re.lengthSq()+Ie*Ie)),V=(Math.sign(Ie||1)*N-Ie)/Math.sin(Math.PI*Ue)**2;Math.abs(V)>Math.abs(xe)&&(xe=He(V,-.33*l,.33*l))}xe&&(te.arc=pe.multiplyScalar(xe))}const fe=Ae.map(te=>{const le=Math.max(-r,te.start-.06),pe=te.back?Math.min(o,te.end+.06):Math.min(b,te.end+.05),xe=He((Y.flatOut-te.d*l/(te.end-te.start))/1.6),B=te.back?ie?0:-Y.settleHome:Y.burst;return{lo:le,hi:pe,shift:B*xe*(pe-le)}}).filter(te=>te.shift&&te.hi-te.lo>.12),ge=te=>{for(const{lo:le,hi:pe,shift:xe}of fe)if(te>le&&te<pe)return te+xe*Math.sin(Math.PI*(te-le)/(pe-le))**2;return te};return{tracks:h,passages:Ae,finish:F,before:r,after:o,launch:T,land:g,settle:b,release:M,rise:m,attack:ie,sample(te){const le=ge(te),pe=[J(0,le),J(1,le)],xe=t.clone(),B=Pr(0,0);let Ue=0,he=0,Re=0,Ie=0,N=0,V=0;for(const Z of Ae){const{start:q,end:X,source:_e,target:ve,back:ce,dir:ke,d:me}=Z,Me=ce&&ie?g:Math.max(-r,q-(ce?Z.glide?.052:.081:.063)),Le=Math.min(X+(ce?ie?0:.026:e.jump?.04:.066),ce?o:0),De=He((le-Me)/(Le-Me)),Pe=Ke(De)+(e.lunge&&ce?.057*Math.sin(De*Math.PI)**2:0);if(le>=Me&&xe.copy(_e).lerp(ve,Pe),!Z.beats.length)continue;const qe=He(me,.33,1);if(!ce){const ye=qe*(Z.late?.35:1),ne=Mu((le-Me+.1)/.2)*Ke((le+r)/.09),ue=Mu((le-Le+.13)/.34);xe.addScaledVector(ke,l*(ue*Y.overshoot*(ie?.4:1)*qe-ne*Y.counter*ye)),V+=ne*ye,B.addScaledVector(ke,ue*qe*.55-ne*ye*.5)}if(De===0||De===1)continue;const Ee=Math.sin(Math.PI*De)**2,Ge=Math.sin(Math.PI*He((De-.68)/.32))**2;Ue+=qe*(Ee-.67*Ge),he+=qe*Ge;for(const ye of Z.beats){if(ye.end===X||ye.role==="close")continue;const ne=Ke(1-Math.abs(le-ye.end-.028)/.153)*Ee;Ue-=.78*ne,Re+=Er(ye.i)*ne}ce&&Z.fast&&(Ie=Ee*(Z.late?1:.68)),!ce&&e.high&&(N=Ee*(e.back?1:-1));const G=He((ic(De+.02)-2*ic(De)+ic(De-.02))/4e-4/6,-1.1,1.1);B.addScaledVector(ke,qe*(G+.35*Ee))}const A=U(le);if(ie){if(le>=T&&le<=g)xe.copy(ie.centreAt(le));else if(le>b&&le<T){const Z=(le-b)/(T-b);xe.lerp(ie.centreAt(le),Ke(Z))}}const E=pe[0].type==="split"?Math.sin(pe[0].u*Math.PI)**1.5:0,O=de?Ke((le-oe+.024)/.085)*Ke((oe+.208-le)/.147):0;return{centre:xe,shoes:pe,jump:A,split:E,sink:O,drive:B,glide:Ue,brake:he,loadSide:Re,guard:Ie,open:N,gather:V}}}}const zx=i=>i==="jump-smash"||i==="round-the-head"?1:i.startsWith("smash")||i==="scissor-jump"?.72:i.startsWith("drive")?.42:0;function Hx(){const e=[];for(let s=0;s<11;s++){const r=s/11*Math.PI*2,o=s%2?.66:1,a=.11;e.push(Math.cos(r-a)*.3,Math.sin(r-a)*.3,0,Math.cos(r)*o,Math.sin(r)*o,0,Math.cos(r+a)*.3,Math.sin(r+a)*.3,0)}const t=new It;t.setAttribute("position",new gt(e,3));const n=new vt(t,new Ut({color:16774840,transparent:!0,depthWrite:!1,depthTest:!1,side:$t}));return n.renderOrder=10,n.frustumCulled=!1,n.visible=!1,n}let sc;function Vx(){if(!sc){const e=document.createElement("canvas");e.width=e.height=64;const t=e.getContext("2d"),n=t.createRadialGradient(32,32,2,32,32,31);n.addColorStop(0,"#fff"),n.addColorStop(.62,"#ffffffd0"),n.addColorStop(1,"#ffffff00"),t.fillStyle=n,t.fillRect(0,0,64,64),sc=new Qr(e)}const i=new Hv(new $d({map:sc,color:16511967,transparent:!0,depthWrite:!1}));return i.visible=!1,i}const bu=new WeakMap;function Gx(i){let e=bu.get(i);if(e)return e;const t=[],n=(o,a,c)=>{const{legs:l}=i.sample(o);for(const h of c)t.push({t:o,power:a,p:l[h].spot.clone().setY(0)})};i.clip.jump&&(n(i.steps.launch,.6,[0,1]),n(i.steps.land,1,[0,1]));const s=i.steps.tracks.flat().find(o=>o.type==="split");if(s&&!i.clip.quiet&&!i.bounce&&n(s.end,.34,[0,1]),i.clip.lunge){const o=i.steps.tracks.flat().find(a=>a.type==="heel");o&&n(o.end,.75,[0])}const r=zx(i.name);return e={floor:t,hit:r,bed:r?i.sample(0).bat.bed.clone():null},bu.set(i,e),e}function Wx(i){const e=Hx(),t=Array.from({length:32},Vx);return i.add(e,...t),(n,s)=>{e.visible=!1;for(const h of t)h.visible=!1;if(!s)return;const{floor:r,hit:o,bed:a}=Gx(s),c=n.t/Y.burstTime;o&&n.t>=0&&c<1&&(e.visible=!0,e.position.copy(a),e.scale.setScalar(Y.burstSize*o*(.45+.55*Math.sqrt(c))),e.rotation.z=.35*c,e.material.opacity=1-c*c);let l=0;for(const h of r){const u=(n.t-h.t)/Y.dustTime;if(u<0||u>=1)continue;const f=1-(1-u)**3;for(let d=0;d<8&&l<t.length;d++,l++){const p=t[l],_=d/8*Math.PI*2+.4,m=(.1+.46*f)*h.power;p.visible=!0,p.position.set(h.p.x+Math.cos(_)*m,.05+.13*f*(d%2?1:.55),h.p.z+Math.sin(_)*m),p.scale.setScalar(Y.dustSize*h.power*(.55+.8*f)*(d%3?1:1.25)),p.material.opacity=He(.85*(1-u)*h.power)}}}}function Ko(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new It;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Su(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const p=Su(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(p)}}return c}function Su(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const o=new e(r),a=new Nt(o,t,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/t;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<t;p++){const _=h.getComponent(f,p);a.setComponent(f+u,p,_)}}else o.set(h.array,c);c+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function wu(i,e){if(e===np)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===nl||e===Cd){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===nl)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class Gl extends ur{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Kx(t)}),this.register(function(t){return new $x(t)}),this.register(function(t){return new r1(t)}),this.register(function(t){return new o1(t)}),this.register(function(t){return new a1(t)}),this.register(function(t){return new Jx(t)}),this.register(function(t){return new Qx(t)}),this.register(function(t){return new e1(t)}),this.register(function(t){return new t1(t)}),this.register(function(t){return new jx(t)}),this.register(function(t){return new n1(t)}),this.register(function(t){return new Zx(t)}),this.register(function(t){return new s1(t)}),this.register(function(t){return new i1(t)}),this.register(function(t){return new qx(t)}),this.register(function(t){return new c1(t)}),this.register(function(t){return new l1(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=Or.extractUrlBase(e);o=Or.resolveURL(l,this.path)}else o=Or.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new hf(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===pf){try{o[ht.KHR_BINARY_GLTF]=new h1(e)}catch(u){s&&s(u);return}r=JSON.parse(o[ht.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new S1(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case ht.KHR_MATERIALS_UNLIT:o[u]=new Yx;break;case ht.KHR_DRACO_MESH_COMPRESSION:o[u]=new u1(r,this.dracoLoader);break;case ht.KHR_TEXTURE_TRANSFORM:o[u]=new d1;break;case ht.KHR_MESH_QUANTIZATION:o[u]=new f1;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function Xx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const ht={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class qx{constructor(e){this.parser=e,this.name=ht.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new je(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],fn);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bl(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ex(h),l.distance=u;break;case"spot":l=new Sx(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Yx{constructor(){this.name=ht.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){const s=[];e.color=new je(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],fn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,zt))}return Promise.all(s)}}class jx{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Kx{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(a,a)}return Promise.all(r)}}class $x{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Zx{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Jx{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new je(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],fn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,zt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Qx{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class e1{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new je().setRGB(a[0],a[1],a[2],fn),Promise.all(r)}}class t1{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class n1{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new je().setRGB(a[0],a[1],a[2],fn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,zt)),Promise.all(r)}}class i1{constructor(e){this.parser=e,this.name=ht.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class s1{constructor(e){this.parser=e,this.name=ht.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ni}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class r1{constructor(e){this.parser=e,this.name=ht.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class o1{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class a1{constructor(e){this.parser=e,this.name=ht.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class c1{constructor(e){this.name=ht.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){const d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}}class l1{constructor(e){this.name=ht.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const l of s.primitives)if(l.mode!==Pn.TRIANGLES&&l.mode!==Pn.TRIANGLE_STRIP&&l.mode!==Pn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(const p of u){const _=new Je,m=new H,g=new St,T=new H(1,1,1),b=new ef(p.geometry,p.material,f);for(let M=0;M<f;M++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,M),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,M),c.SCALE&&T.fromBufferAttribute(c.SCALE,M),b.setMatrixAt(M,_.compose(m,g,T));for(const M in c)if(M==="_COLOR_0"){const U=c[M];b.instanceColor=new rl(U.array,U.itemSize,U.normalized)}else M!=="TRANSLATION"&&M!=="ROTATION"&&M!=="SCALE"&&p.geometry.setAttribute(M,c[M]);Lt.prototype.copy.call(b,p),this.parser.assignFinalMaterial(b),d.push(b)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}}const pf="glTF",Tr=12,Eu={JSON:1313821514,BIN:5130562};class h1{constructor(e){this.name=ht.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Tr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==pf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Tr,r=new DataView(e,Tr);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Eu.JSON){const l=new Uint8Array(e,Tr+o,a);this.content=n.decode(l)}else if(c===Eu.BIN){const l=Tr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class u1{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ht.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=ll[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=ll[h]||h.toLowerCase();if(o[h]!==void 0){const f=n.accessors[e.attributes[h]],d=Ws[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(const p in d.attributes){const _=d.attributes[p],m=c[p];m!==void 0&&(_.normalized=m)}u(d)},a,l,fn,f)})})}}class d1{constructor(){this.name=ht.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class f1{constructor(){this.name=ht.KHR_MESH_QUANTIZATION}}class mf extends eo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-t,u=(n-t)/h,f=u*u,d=f*u,p=e*l,_=p-l,m=-2*d+3*f,g=d-f,T=1-m,b=g-f+u;for(let M=0;M!==a;M++){const U=o[_+M+a],C=o[_+M+c]*h,L=o[p+M+a],R=o[p+M]*h;r[M]=T*U+b*C+m*L+g*R}return r}}const p1=new St;class m1 extends mf{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return p1.fromArray(r).normalize().toArray(r),r}}const Pn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ws={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Tu={9728:dn,9729:En,9984:xd,9985:Vo,9986:Rr,9987:pi},Au={33071:Bi,33648:Qo,10497:os},rc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ll={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ci={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},g1={CUBICSPLINE:void 0,LINEAR:qr,STEP:Xr},oc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function _1(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Ol({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:vi})),i.DefaultMaterial}function Ji(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function di(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function v1(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){const f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){const f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function x1(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function y1(i){let e;const t=i.extensions&&i.extensions[ht.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+ac(t.attributes):e=i.indices+":"+ac(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+ac(i.targets[n]);return e}function ac(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function hl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function M1(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const b1=new Je;class S1{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Xx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Mx(this.options.manager):this.textureLoader=new Ax(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new hf(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ji(r,a,s),di(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ht.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Or.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=rc[s.type],a=Ws[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Nt(l,o,c))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=rc[s.type],l=Ws[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,m;if(d&&d!==u){const g=Math.floor(f/d),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let b=t.cache.get(T);b||(_=new l(a,g*d,s.count*d/h),b=new Kd(_,d/h),t.cache.add(T,b)),m=new jr(b,c,f%d/h,p)}else a===null?_=new l(s.count*c):_=new l(a,f,s.count*c),m=new Nt(_,c,p);if(s.sparse!==void 0){const g=rc.SCALAR,T=Ws[s.sparse.indices.componentType],b=s.sparse.indices.byteOffset||0,M=s.sparse.values.byteOffset||0,U=new T(o[1],b,s.sparse.count*g),C=new l(o[2],M,s.sparse.count*c);a!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let L=0,R=U.length;L<R;L++){const y=U[L];if(m.setX(y,C[L*c]),c>=2&&m.setY(y,C[L*c+1]),c>=3&&m.setZ(y,C[L*c+2]),c>=4&&m.setW(y,C[L*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const f=(r.samplers||{})[o.sampler]||{};return h.magFilter=Tu[f.magFilter]||En,h.minFilter=Tu[f.minFilter]||pi,h.wrapS=Au[f.wrapS]||os,h.wrapT=Au[f.wrapT]||os,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==dn&&h.minFilter!==En,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=s.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let p=f;t.isImageBitmapLoader===!0&&(p=function(_){const m=new Gt(_);m.needsUpdate=!0,f(m)}),t.load(Or.resolveURL(u,r.path),p,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),di(u,o),u.userData.mimeType=o.mimeType||M1(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ht.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[ht.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[ht.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new nf,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new fa,Tn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Ol}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[ht.KHR_MATERIALS_UNLIT]){const u=s[ht.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new je(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],fn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,zt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=$t);const h=r.alphaMode||oc.OPAQUE;if(h===oc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===oc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ut&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ne(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ut&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ut){const u=r.emissiveFactor;a.emissive=new je().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&o!==Ut&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,zt)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),di(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ji(s,u,r),u})}createUniqueName(e){const t=Mt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[ht.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ru(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=y1(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ht.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Ru(new It,l,t),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?_1(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,p=h.length;d<p;d++){const _=h[d],m=o[d];let g;const T=l[d];if(m.mode===Pn.TRIANGLES||m.mode===Pn.TRIANGLE_STRIP||m.mode===Pn.TRIANGLE_FAN||m.mode===void 0)g=r.isSkinnedMesh===!0?new Jd(_,T):new vt(_,T),g.isSkinnedMesh===!0&&g.normalizeSkinWeights(),m.mode===Pn.TRIANGLE_STRIP?g.geometry=wu(g.geometry,Cd):m.mode===Pn.TRIANGLE_FAN&&(g.geometry=wu(g.geometry,nl));else if(m.mode===Pn.LINES)g=new tf(_,T);else if(m.mode===Pn.LINE_STRIP)g=new pa(_,T);else if(m.mode===Pn.LINE_LOOP)g=new Xv(_,T);else if(m.mode===Pn.POINTS)g=new qv(_,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&x1(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),di(g,r),m.extensions&&Ji(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let d=0,p=u.length;d<p;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&Ji(s,u[0],r),u[0];const f=new Nn;r.extensions&&Ji(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,p=u.length;d<p;d++)f.add(u[d]);return f})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new rn(El.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Al(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),di(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const f=new Je;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ll(a,c)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){const d=s.channels[u],p=s.samplers[d.sampler],_=d.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,T=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",T)),l.push(p),h.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const f=u[0],d=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let T=0,b=f.length;T<b;T++){const M=f[T],U=d[T],C=p[T],L=_[T],R=m[T];if(M===void 0)continue;M.updateMatrix&&M.updateMatrix();const y=n._createAnimationTracks(M,U,C,L,R);if(y)for(let x=0;x<y.length;x++)g.push(y[x])}return new px(r,void 0,g)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,b1)});for(let d=0,p=u.length;d<p;d++)h.add(u[d]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Qd:l.length>1?h=new Nn:l.length===1?h=l[0]:h=new Lt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),di(h,r),r.extensions&&Ji(n,h,r),r.matrix!==void 0){const u=new Je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new Nn;n.name&&(r.name=s.createUniqueName(n.name)),di(r,n),n.extensions&&Ji(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[f,d]of s.associations)(f instanceof Tn||f instanceof Gt)&&u.set(f,d);return h.traverse(f=>{const d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,c=[];Ci[r.path]===Ci.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Ci[r.path]){case Ci.weights:l=tr;break;case Ci.rotation:l=nr;break;case Ci.position:case Ci.scale:l=ir;break;default:switch(n.itemSize){case 1:l=tr;break;case 2:case 3:default:l=ir;break}break}const h=s.interpolation!==void 0?g1[s.interpolation]:qr,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const p=new l(c[f]+"."+Ci[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(p),o.push(p)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=hl(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof nr?m1:mf;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function w1(i,e,t){const n=e.attributes,s=new Mi;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new H(c[0],c[1],c[2]),new H(l[0],l[1],l[2])),a.normalized){const h=hl(Ws[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new H,c=new H;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const f=t.json.accessors[u.POSITION],d=f.min,p=f.max;if(d!==void 0&&p!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(p[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(p[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(p[2]))),f.normalized){const _=hl(Ws[f.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new ei;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Ru(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(const o in n){const a=ll[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return dt.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${dt.workingColorSpace}" not supported.`),di(i,e),w1(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?v1(i,e.targets,t):i})}const Sn=(i,e,t)=>i+(e-i)*t,E1=i=>{const e=He(i);return e*e*e*(10+e*(6*e-15))},ia=(i,e,t)=>E1((i-e)/(t-e)),ct=(i,e,t,n,s)=>ia(i,e,t)*ia(i,s,n),Xs=Ze(1,0,0),gf=Ze(0,1,0),T1=Ze(0,0,1),gi=(i,e)=>new St().setFromAxisAngle(i,e*Dt);function A1(i){const e=i.length,t=i.map(o=>o.t),n=t.slice(1).map((o,a)=>o-t[a]),s=i.map(o=>o.v.map(()=>0)),r=(o,a)=>(i[o+1].v[a]-i[o].v[a])/n[o];for(let o=0;o<s[0].length;o++){const a=[0];for(let c=1;c<e-1;c++){const l=n[c],h=n[c-1],u=2*(l+h)-l*a[c-1];a[c]=h/u,s[c][o]=(3*(l*r(c-1,o)+h*r(c,o))-l*s[c-1][o])/u}for(let c=e-2;c>0;c--)s[c][o]-=a[c]*s[c+1][o]}return o=>{let a=0;for(;a<e-2&&o>t[a+1];)a++;const c=He((o-t[a])/n[a]);return i[a].v.map((l,h)=>Sn(l,i[a+1].v[h],Ke(c))+n[a]*c*(1-c)*((1-c)*s[a][h]-c*s[a+1][h]))}}function R1({a:i,b:e}){const t=o=>Math.acos(He((o*o*(i+e)**2-i*i-e*e)/(2*i*e),-1,1))/Dt,n=o=>Math.atan2(e*Math.sin(o*Dt),i+e*Math.cos(o*Dt))/Dt;return{flex:t,shoulder:n,reach:o=>Math.sqrt(i*i+e*e+2*i*e*Math.cos(o*Dt))/(i+e),upper:o=>gi(gf,o[7]).multiply(gi(Xs,-o[8])).multiply(gi(T1,-o[10])).multiply(gi(Xs,n(t(o[9]))))}}const sa=(i,e,t)=>ia(i,e-t,e+t),Kt=(i,e,t)=>sa(i,e,t)-sa(0,e,t);function C1(i,e){const{keys:t,high:n,back:s,lunge:r,serve:o,name:a}=i,c=t.findIndex(y=>y.t===0),l=t[c].v,h=t[c-(n&&!s?3:2)].v,u=t[c+1].v,f=a.startsWith("lob"),d=a.startsWith("net"),p=a.startsWith("drop"),_=s?-1:1,m=!r&&!n&&!o,g=e.upper(h),T=e.upper(l),b=e.upper(u),M=n?s?48:82:r?23:o?29:39,U=n?s?74:102:r?33:o?42:55,C=n?1:o?1.06:m?.85:.96,L=n?1:m?.88:o?1.06:1,R=n?p?47:85:f?54:d?17:r?25:m?48:a.startsWith("high")?68:31;return(y,x)=>{if(x<-.48||x>.34)return;const v=x/C,w=ct(x,-.48,-.265,.08,.34);y[0]=Sn(y[0],l[0]+_*M*Kt(v,r?-.165:-.142,r?.147:.19),w),y[2]=Sn(y[2],l[2]+_*U*Kt(v,-.098,.159),w);const S=ct(x,-.342,-.181,.097,.238);if(!S)return;const D=x/L,P=-Kt(D,-.057,n&&s?.063:m?.095:.115),F=Kt(D,.105,.17),z=T.clone().slerp(g,P);z.multiply(T.clone().invert().multiply(b).slerp(new St,1-F));const k=e.upper(y).slerp(z,S),j=e.flex(l[9])+(e.flex(h[9])-e.flex(l[9]))*-Kt(D,-.026,.061)+(e.flex(u[9])-e.flex(l[9]))*Kt(D,.107,.116);y[9]=Sn(y[9],e.reach(Math.max(11,j)),S),y[11]=Sn(y[11],l[11]+(l[11]-h[11])*Kt(D,-.057,.106),S),y[21]=Sn(y[21],l[21]+_*(n?59:m?49:o?72:29)*Kt(D,-.021,o?.045:.067),S);const se=Kt(D,0,p?.078:n?.104:o?.081:.094),oe=Kt(D,.098,.144),de=n?s?22:-16:_*(f?-36:-15);for(const[Ae,W,ie]of[[17,R,u[17]-l[17]-R*.44],[18,de*.46,de*.6],[19,_*(n?-57:-28),0]]){const ee=Kt(D,-.123,.133),J=l[Ae]-h[Ae]-.5*W;y[Ae]=Sn(y[Ae],l[Ae]+W*se+ie*oe+J*ee,S)}return k.multiply(gi(Xs,-e.shoulder(e.flex(y[9]))))}}function L1(i,e){const t=h=>i.keys.find(u=>u.phase===h).v,n=e.upper(t("Racket drop")),s=e.upper(t("Contact")),r=e.upper(t("Loaded")),o=e.upper(t("Hammer")),a=e.flex(t("Racket drop")[9]),c=e.flex(t("Contact")[9]),l=i.force??1;return(h,u,f)=>{const d=ct(u,-.32,-.185,.044,.18);h[0]=Sn(h[0],21+92*Kt(u,-.101,.175)+16*Kt(u,.086,.144),d);const p=i.jump?f:0;if(h[2]=Sn(h[2],6+(109+Y.bowTurn*p)*Kt(u,-.066,.116)+42*Kt(u,.071,.134),d),h[3]=Sn(h[3],9-11*(1-l)+(34*l+Y.bow*p)*Kt(u,-.061,.11),ct(u,-.22,-.138,-.035,.068)),u<-.218||u>=.077)return;const _=r.clone().premultiply(gi(gf,-Y.drawBack*p)).slerp(n,sa(u,-.122,.101));_.premultiply(gi(Xs,-5*ct(u,-.16,-.098,-.084,-.044)));const m=_.slerp(s,sa(u,-.039,.025)),g=ct(u,-.063,-.029,-.028,0);m.premultiply(gi(Xs,-8*g));const T=Kt(u,.019,.082)/Kt(.048,.019,.082);m.multiply(s.clone().invert().multiply(o).slerp(new St,1-T));const b=e.upper(h).slerp(m,ct(u,-.218,-.17,.023,.077)),M=He(1+u/.087),U=e.reach(Sn(a,c,1-(1-M**3.25)**2));return h[9]=Sn(h[9],U,ct(u,-.154,-.085,0,.043)),b.multiply(gi(Xs,-e.shoulder(e.flex(h[9]))))}}function P1(i,e,t){const{before:n,after:s,tracks:r}=e,{clock:o=0,period:a=n+s}=t,c=2*Math.PI*Math.max(1,Math.round(a/1.28))/a,l=r.flat().filter(u=>!["split","lower","scissor"].includes(u.type)),h=(u,f)=>{let d=0;for(const p of l){const _=p.end-p.t,m=Math.max(.157,_*.8),g=(u+f-(p.t+p.end)*.5)/m;Math.abs(g)<1&&(d+=(p.i?-1:1)*Math.min(1,_/.266)*(.5+.5*Math.cos(Math.PI*g)))}return d};return(u,f,d)=>{const p=c*(o+f),{jump:_,hit:m,quiet:g,serve:T}=i,b=i.group==="Reactions",M=g&&!b,U=i.name==="split-step",C=!m&&!g&&!U,L=Math.min(f+n,s-f),R=ia(L,0,.17),y=M?1:b?1-ct(f,-.69,-.32,.43,.86):m?1-ct(f,_?-.98:-.61,_?-.62:-.24,_?.4:.17,_?.83:.63):1,x=Math.sin(p),v=Math.cos(p),w=Sn(1,y,R),S=i.travel[0],D=i.travel[1],P=Math.sign(S||1),F=m?ct(f,-n,-n+.18,-.46,-.2):C?ct(f,-n,-n+.21,-.18,.24):0,z=h(f,.048)*R,k=h(f,0)*R,j=h(f,-.055)*R,se=t.impact===!1?0:Y.impactScale,oe=(m?y:1)*Y.stepDrive*(.67+.33*se),de=(.68+.32*se)*R*(m?y:1),Ae=d.drive.x*de,W=d.drive.z*de,ie=d.brake*de,ee=d.loadSide*de,J=d.split,fe=d.sink*(m?y:1),ge=m?_?11:T?0:8:C?19:0,te=m&&!_?ct(f,-.48,-.242,-.188,-.02):0,le=m&&!_?ct(f,.015,.152,.21,.53):0,pe=P*(te-le);if(u[0]+=w*5.7*x+oe*10*z+F*P*6,u[1]+=w*(.022*Math.sin(2*p-.7)+.014*v)-.071*fe+.072*J,u[2]+=w*6.8*Math.sin(p-.45)-oe*8*k,u[3]+=w*3.1*Math.cos(2*p)-5*J+6*fe,u[4]+=w*3.1*v+oe*4*k-3*pe,u[0]+=d.open*de*18,u[2]+=d.open*de*12,u[4]-=Y.stepLean*Ae+5*ee,u[3]+=Y.stepLean*W+4*ie,u[1]+=.071*d.glide*de-.016*ie-Y.gather*d.gather*de,u[3]+=5*d.gather*de,u[12]+=9*Ae,u[13]+=8*ie-6*W,u[5]+=w*8.4*Math.sin(p+.85)+P*ge*F+oe*4.2*z,u[6]+=w*3.2*Math.sin(2*p+.3)+oe*2.7*k+(D<0?-8:5)*F,u[7]+=w*6.7*Math.sin(p-.48)+oe*10*j,u[8]+=(i.hammer&&f>=0?-1:1)*(w*4*Math.cos(2*p-.42)-oe*11*j+5*J),u[8]+=d.guard*de*16,u[9]+=w*.029*Math.sin(p+.6)-oe*.053*j,u[12]+=w*10*Math.sin(p+.29)-oe*16*j+pe*8,u[13]+=w*6*Math.cos(2*p-.9)+oe*19*j+9*J,u[14]+=w*.05*v+oe*.069*j,u[15]+=oe*13*j,u[17]+=w*5*Math.cos(p-.5)-oe*6*j,u[18]+=w*6*Math.sin(p-.8)+oe*6*k,d.rock=w*Y.heelRock*(1-J)*(1-fe),d.beat=p,d.shift=w*.077*x+oe*.049*z+.061*pe,d.forward=w*.027*Math.sin(2*p+.7)+.044*le-.041*te,d.curve=w*3.6*v+oe*5*k+4*te-3*le,d.shoulder=oe*.11*j+.07*w*v,d.hipTilt=w*2.7*v+oe*4*k+3.5*pe,d.hipPitch=w*(2.5*x+2*Math.cos(2*p))+oe*4*j+4*fe+3*te,d.shift+=.037*Ae+.04*ee,d.hipTilt+=3*ee,d.forward+=.032*W,d.hipPitch+=5*ie,b){const xe=i.won,B=ct(f,-.57,-.23,-.17,.085),Ue=ct(f,-.16,.06,.22,.67);d.shift+=.14*(Ue-B),d.hipTilt+=6*(Ue-B),d.hipPitch+=8*B+(xe?-5:7)*Ue,u[0]+=(xe?13:-11)*Ue,d.curve+=B*6+Ue*(xe?-5:10),u[1]-=.078*B+(xe?0:.095*Ue),u[5]+=(xe?12:-16)*ct(f,-.46,-.17,.06,.64),u[6]+=(xe?-8:9)*ct(f,-.32,-.06,.14,.53),u[12]+=xe?16*B+21*Ue:23*Ue,u[13]+=xe?19*Ue:-8*B,u[14]+=xe?.237*ct(f,-.258,-.08,.017,.23):0}}}function Cu(i,e,t,n){const s=A1(e.keys),r=R1(i.rest.R),o=e.hammer?L1(e,r):e.hit?C1(e,r):null,a=P1(e,t,n);return(c,l,h)=>{const u=s(c);if(e.hammer){const d=ff(e,c);for(const p of[7,8,9,10,11,17,18,19,20,21])u[p]=d[p]}a(u,l,h);const f=n.impact===!1?0:Y.impactScale;if(h.compression=0,e.jump){const d=ct(l,t.launch-.09,-.216,-.116,-.005),p=ct(l,t.launch-.259,t.launch-.13,t.launch-.105,t.launch),_=ct(l,t.land,t.land+.078,t.land+.089,t.land+.217);u[3]+=f*(Y.gatherLean*p-Y.bow*d+Y.landingFold*_),u[4]-=f*Y.bowTilt*d,u[5]-=4*f*d,u[6]-=6*ct(l,t.launch-.42,t.launch-.127,t.launch-.079,t.launch+.09)+f*11*d,u[7]-=f*(.6*Y.armSweep*ct(l,t.launch-.372,t.launch-.135,t.launch-.115,t.launch+.035)+Y.drawBack*d),u[8]-=f*13*p,u[12]+=f*Y.armSweep*p,u[13]+=f*(Y.reachUp*d-23*p),u[14]+=f*.011*d,u[17]-=f*7*d,u[2]-=f*10*d,u[1]-=f*.04*_;const m=f*ct(l,t.land-.016,t.land+.093,t.land+.114,t.land+.25);u[8]+=m*Y.armLag,u[13]-=m*Y.armLag,h.squash=f*_,h.compression=f*(Y.gatherDip*p+Y.landingDip*_),h.curve+=f*(9*d+6*_),h.hipPitch+=f*(8*p-13*ct(l,t.launch-.064,-.238,-.21,0)+9*_),h.hipPitch+=12*ct(l,-.204,.012,.107,.336),h.shift*=1-ct(l,t.launch-.1,t.launch,t.land,t.land+.13),h.forward*=1-ct(l,t.launch-.1,t.launch,t.land,t.land+.13)}if(e.lunge){const d=ct(l,-.46,-.299,-.257,-.117),p=ct(l,-.179,-.055,-.05,0),_=ct(l,.015,.166,.202,.4),m=ct(l,-.46,-.25,-.16,.045),g=ct(l,-.223,-.044,.03,.225),T=e.back?-1:1;u[1]+=f*(-Y.gatherDip*d-Y.lungeDip*p+.064*_),u[3]+=f*(9*d-8*_)+Y.lungeLean*g,u[4]+=T*(f*8*d+8*g),u[7]-=T*f*16*d,u[12]+=f*(Y.armSweep*m-20*_+(e.back?48:13)*g),u[13]+=f*(24*g-28*d),h.squash=f*.55*g}if(e.hit){const d=f*(e.hammer?e.force??1:e.high?.72:e.serve?.29:.48),p=ct(l,.001,.076,.084,.19),_=ct(l,.068,.168,.184,.302);if(u[3]+=d*(Y.whip*p-Y.recoil*_),u[6]+=d*Y.recoil*(2*ct(l,.007,.098,.107,.194)-_),u[13]-=d*11*p,u[14]-=d*.087*p,e.hammer){const m=ct(l,.064,.148,.176,.269);u[7]+=d*Y.chopAcross*m,u[8]+=d*Y.chopDown*m,u[4]-=d*(e.jump?9:4)*p}u[17]+=d*6*_}return h.target=o==null?void 0:o(u,c,f),u}}const In=i=>{const e=He(i);return e*e*(3-2*e)},cc=new St;function Lu(i,e){const t=i.clone().multiply(e.clone().invert());t.w<0&&t.set(-t.x,-t.y,-t.z,-t.w);const n=Math.hypot(t.x,t.y,t.z);return n<1e-8?new H:new H(t.x,t.y,t.z).multiplyScalar(2*Math.atan2(n,t.w)/n)}const Pu=i=>{const e=i.length();return e<1e-8?new St:new St().setFromAxisAngle(i.clone().divideScalar(e),e)},Iu=(i,e)=>{const t=i.length();return t<1e-8?i:i.multiplyScalar(e*Math.tanh(t/e)/t)};function I1(i,e,t,n){const r=.004166666666666667,o=Math.ceil((e+t)*240)+1,a=n(-e),c=[[Y.armSpring,Y.armDamping,Y.armDrag*Math.PI/180],[Y.armSpring*.95,Y.armDamping,Y.armDrag*.55*Math.PI/180],[Y.armSpring*1.2,Y.armDamping*.85,Y.racketDrag*Math.PI/180]],l=a.q.map(f=>({q:f.clone(),w:new H})),h=a.e.map(f=>({x:f,v:0})),u=[];for(let f=0;f<o;f++){const d=Math.min(t,-e+f*r),p=f?n(d):a,_=i.hit?d<0?In((-d-.06)/.16):In((d-.012)/.09):1,m=In(Math.min(d+e,t-d)/.2)*Y.looseness,g=_*m,T=i.hit?m*(d<0?In((-d-.17)/.17):In((d-.012)/.1)):m,b=i.hammer?m*(d<0?In((-d-.36)/.16):In((d-.12)/.12)):g,M=i.hammer?m*(d<0?In((-d-.27)/.14):In((d-.02)/.09)):T*(i.lunge?.5:1),U=l.map((R,y)=>{const[x,v]=c[y],w=2*Math.PI*x,S=Lu(p.q[y],R.q).multiplyScalar(w*w).addScaledVector(R.w,-2*v*w);return R.w.addScaledVector(S,r),R.q.premultiply(Pu(R.w.clone().multiplyScalar(r))).normalize(),Pu(Iu(Lu(R.q,p.q[y]),c[y][2]).multiplyScalar(y===1?g:y===2?i.hammer?b:T:M))}),C=h.map((R,y)=>{const x=2*Math.PI*Y.armSpring*.9;return R.v+=((p.e[y]-R.x)*x*x-2*Y.armDamping*x*R.v)*r,R.x+=R.v*r,Y.elbowDrag*Math.tanh((R.x-p.e[y])/Y.elbowDrag)*(y===1?g:M)}),L=[0,1].map(R=>{const y=v=>new H(0,0,1).applyQuaternion(v),x=y(p.q[R]).sub(y(l[R].q));return Iu(x.multiplyScalar(Y.shoulderSwing),Y.shoulderSwing*.62).multiplyScalar(R===1?g*.65:M)});u.push({q:U,e:C,clav:L})}return f=>{const d=He((f+e)*240,0,o-1),p=Math.floor(d),_=Math.min(o-1,p+1),m=d-p,g=u[p],T=u[_];return{q:g.q.map((b,M)=>m?b.clone().slerp(T.q[M],m):b.clone()),e:g.e.map((b,M)=>b+(T.e[M]-b)*m),clav:g.clav.map((b,M)=>b.clone().lerp(T.clav[M],m))}}}function D1(i,e,t,n){const r=.008333333333333333,o=Math.ceil((i+e)*120)+1,a=h=>Y.kneeRelax*In((h-Y.deepAt)/Y.kneeBlend)*Math.max(0,Y.standing-h);let c=Array.from({length:o},(h,u)=>a(t(Math.min(e,-i+u*r))));const l=Math.round(Y.kneeEase*120);for(let h=0;h<2;h++)c=c.map((u,f)=>{let d=0;for(let p=f-l;p<=f+l;p++)d+=c[He(p,0,o-1)];return d/(l*2+1)});return h=>{const u=He((h+i)*120,0,o-1),f=Math.floor(u),d=Math.min(o-1,f+1),p=c[f]+(c[d]-c[f])*(u-f),_=In(Math.min(h+i,e-h)/.07)*(n?In(Math.abs(h)/.12):1);if(_>=1)return p;const m=a(t(He(h,-i,e)));return m+(p-m)*_}}const U1=()=>({q:[cc.clone(),cc.clone(),cc.clone()],e:[0,0],clav:[new H,new H]}),Gi=Ze(1,0,0),$o=Ze(0,1,0),ks=Ze(0,0,1),qs=(i,e)=>new St().setFromAxisAngle(i,e*Dt),pn=i=>qs($o,i),Ln=i=>qs(Gi,i),fi=i=>qs(ks,i),wn=(i,e)=>i.clone().sub(e),Br=(i,e)=>wn(e,i).normalize(),Qt=(i,e)=>i.clone().applyQuaternion(e),N1=(i,e,t=0)=>pn(i).multiply(Ln(-e)).multiply(fi(t));function zr(i,e){const t=i.clone().cross(e).normalize();return new St().setFromRotationMatrix(new Je().makeBasis(t.clone().cross(i),t,i))}const Du=(i,e,t=Gi)=>zr(e,t).multiply(zr(i,Gi).invert()),ul=["R","L"];function F1(i){const e={},t={};for(const[s,r]of Object.entries(i))e[s]=Ze().setFromMatrixPosition(r);const n=(s,r)=>e[s].distanceTo(e[r]);for(const s of ul){const r=h=>e[h+s],o=(h,u)=>Br(r(h),r(u)),a=o("hand","fingers"),l=wn(r("thumb"),r("hand")).addScaledVector(Ze().setFromMatrixColumn(i["thumb"+s],1),.064).cross(a).normalize().multiplyScalar(s==="R"?1:-1);t[s]={a:n("upperarm"+s,"forearm"+s),b:n("forearm"+s,"hand"+s),thigh:n("thigh"+s,"shin"+s),shin:n("shin"+s,"foot"+s),upper:zr(o("upperarm","forearm"),Gi).invert(),fore:zr(o("forearm","hand"),Gi).invert(),hand:zr(a,l).invert(),curl:a.clone().cross(l).normalize(),size:n("hand"+s,"fingers"+s),quad:o("thigh","shin"),calf:o("shin","foot")}}return{p:e,rest:t,leg:t.R.thigh+t.R.shin,hip:Math.abs(e.thighR.x),width:e.upperarmL.x-e.upperarmR.x}}function Uu(i,e){const[t,n,s,r]=i.slice(17);return{q:Ln(t).multiply(fi(n)).multiply(pn(s)),grip:r,thumb:e?Ke((s-80)/55):0}}function lc(i,e){const[t,n,,s]=i.slice(7+5*e);return N1(t,n,(e?1:-1)*s)}function Bs(i,e,t){const n=(i*i+t*t-e*e)/(2*t);return[n,Math.sqrt(Math.max(0,i*i-n*n))]}function O1(i,e){if(!i.hit||i.hammer)return e;const t=i.serve?.45:1;return e>-.46&&e<-.18?e-t*Y.snapHold*Math.sin(Math.PI*(e+.46)/.28)**2:e>.06&&e<.36?e+t*Y.snapThrough*Math.sin(Math.PI*(e-.06)/.3)**2:e}const hc=(i,e,t)=>O1(i,t<0?t*Math.max(1,-i.keys[0].t/e.before):t*Math.max(1,i.keys.at(-1).t/e.after));function Ds(i,e,t,n,s){var W,ie;const{p:r,leg:o,rest:a,width:c}=i,l={};function h(ee,J,fe){return l[ee]={q:J,p:fe},fe}function u(ee,J){return Qt(wn(r[J],r[ee]),l[ee].q).add(l[ee].p)}const f=hc(e,t,n),d=t.sample(n),p=t.perform(f,n,d),_=e.hit&&Math.abs(n)<1e-6;if(!_&&((W=t.loose)==null?void 0:W.for)!==t.perform){const ee=J=>{const fe=hc(e,t,J),ge=t.sample(J),te=t.perform(fe,J,ge);return{q:[(ge.target||lc(te,0)).clone(),lc(te,1),Uu(te,e.back).q],e:[te[9],te[14]]}};t.loose={for:t.perform,at:I1(e,t.before,t.after,ee)}}const m=_?U1():t.loose.at(n),[g,,T,b,M,U,C]=p;let L=p[1];if(e.jump){const ee=Math.abs(n)-t.land,J=n<0?Y.load*.59:Y.absorb,fe=t.rise*Y.apex/t.land*J/(2*o),ge=He(ee/J),te=Y.launchHeight-fe*(2*ge-ge*ge);L+=(te-L)*(1-Ke((ee-J)/.145))}const{centre:R,shoes:y,jump:x}=d,v=e.jump?Ke((n-t.settle+.45)/.42)*Ke((t.release+.5-n)/.42)*Ke(Math.min(n+t.before,t.after-n)/.3):0;if(((ie=t.relax)==null?void 0:ie.for)!==t.perform){const ee=J=>t.perform(hc(e,t,J),J,t.sample(J))[1];t.relax={for:t.perform,at:D1(t.before,t.after,ee,e.hit)}}L+=(1-v)*t.relax.at(n),L-=d.compression;const w=Ke(1-Math.abs(n)/Y.pin),S=(ee,J)=>Ln(b*J).multiply(fi(M*J)).multiply(pn(ee)),D=pn(g).multiply(Ln(d.hipPitch)).multiply(fi(d.hipTilt)),P=R.clone().addScaledVector(Ze(d.shift,0,d.forward),o),F=y.map(({p:ee,pitch:J,yaw:fe,plant:ge,type:te,u:le},pe)=>{var q;const xe=ul[pe],B=a[xe],Ue=r["foot"+xe],he=d.rock*(.5+.5*Math.sin(2*d.beat-.7+(pe?-.72:.72)))*Ke(1-ee.y/(.064*o))*Ke(1+J/3),Re=J+he,Ie=Re*Dt,N=(((q=r["toe"+xe])==null?void 0:q.z)??Ue.z+o*.13)-Ue.z,V=Re<0?-.115*o:N,A=pe?-41:41,E=pn(fe).multiply(Ln(Re)).multiply(pn(A)),O=Ze(0,Ue.y,-V).applyAxisAngle(Gi,Ie).add(Ze(0,0,V));return te==="scissor"&&e.jump&&(O.z=0),{ankle:Qt(O,pn(fe)).add(ee),q:E,dir:fe,S:xe,leg:B,angle:Re,shoeTurn:A,plant:ge,type:te,u:le,spot:ee,offset:Qt(wn(r["thigh"+xe],r.hips),D)}});for(let ee=0;ee<3;ee++)for(const J of F){const fe=wn(P,J.ankle).add(J.offset);fe.y=0;const ge=.89*(J.leg.thigh+J.leg.shin);fe.length()>ge&&P.addScaledVector(fe,ge/fe.length()-1)}P.y=r.footR.y+L*o+x-(r.thighR.y-r.hips.y);for(const ee of F){const J=wn(P,ee.ankle).add(ee.offset),fe=(ee.leg.thigh+ee.leg.shin)*.995,ge=ee.ankle.y-ee.offset.y+Math.sqrt(Math.max(0,fe*fe-J.x*J.x-J.z*J.z)),te=o*.115*Ke((Math.abs(n)-(e.jump?t.land:.08))/.126),le=Math.max(0,te-Math.abs(ge-P.y));P.y=Math.min(P.y,ge)-(te?le*le/(4*te):0)}h("hips",D,P);for(const ee of F){const{S:J,leg:fe,ankle:ge,dir:te,q:le,angle:pe}=ee,xe=u("hips","thigh"+J),B=wn(ge,xe),Ue=B.length();B.normalize();const[he,Re]=Bs(fe.thigh,fe.shin,Ue),N=cl(te).clone().cross(B).normalize(),V=B.clone().cross(N).normalize(),A=xe.clone().addScaledVector(B,he).addScaledVector(V,Re);if(h("thigh"+J,Du(fe.quad,Br(xe,A),N),xe),h("shin"+J,Du(fe.calf,Br(A,ge),N),A),h("foot"+J,le,ge),r["toe"+J]){const E=pe>0&&ee.type!=="scissor"?.68*Ke(1-ee.spot.y/(.1*o)):0,O=pn(te).multiply(Ln(pe*(1-E))).multiply(pn(ee.shoeTurn));h("toe"+J,O,u("foot"+J,"toe"+J))}Object.assign(ee,{hip:xe,knee:A,bend:V})}const z=Ln(b*.86+d.curve).multiply(fi(M*.74)).multiply(pn(.52*g+.48*T));h("spine",z,u("hips","spine"));const k=S(T,1);h("chest",k,u("spine","chest"));const j=u("chest","neck"),se=pn(U).multiply(Ln(C)).multiply(fi(M*.38));if(t.watch){const ee=t.watch(n).sub(j),J=Math.atan2(ee.x,Math.max(ee.z,.26))/Dt,fe=-Math.atan2(ee.y-.12,Math.hypot(ee.x,ee.z))/Dt,ge=pn(U+He(J-U,-31,31)).multiply(Ln(C+He(fe-C,-22,22))).multiply(fi(M*.38)),te=Ke(Math.min(n+t.before,t.after-n)/.185)*Ke((Math.abs(n)-.05)/.116);se.slerp(ge,.77*te)}h("neck",k.clone().slerp(se,.47),j);const oe=h("head",se,u("neck","head")),de=Uu(p,e.back);de.q.premultiply(m.q[2]),s&&de.q.premultiply(new St().slerp(s.turn,w));const Ae=ul.map((ee,J)=>{const{a:fe,b:ge,upper:te,fore:le,hand:pe,curl:xe,size:B}=a[ee],Ue=J?1:-1,[,he,Re,,Ie]=p.slice(7+J*5),N=J?Ie:p[21];let V=m.q[J].multiply(!J&&d.target?d.target:lc(p,J));const A="clavicle"+ee,E=Qt(ks,V).applyQuaternion(k.clone().invert()),O=he>90?180-he:he,Z=Y.liftShoulder*Ke((O+22)/95),q=.34*Ke((.5-Ue*E.x)/.9)*Ke((E.z+.1)/.7),X=wn(r["upperarm"+ee],r[A]).normalize(),_e=m.clav[J].clone().applyQuaternion(k.clone().invert()),ve=X.clone().add(Ze(0,Z+Ue*d.shoulder+_e.y,q+_e.z)).normalize(),ce=k.clone().multiply(new St().setFromUnitVectors(X,ve));h(A,ce,u("chest",A));const ke=u(A,"upperarm"+ee);let me=He(Re+m.e[J],.414,Y.reach)*(fe+ge);!J&&s&&(V.premultiply(new St().slerp(s.arm,w)),me+=(s.length-(fe+ge)*e.keys.find(it=>it.t===0).v[9])*w,me=He(me,(fe+ge)*.414,(fe+ge)*Y.reach));const[Me,Le]=Bs(fe,ge,me),De=Qt(ks,V),Pe=Qt($o,V).negate(),qe=ke.clone().addScaledVector(De,Me).addScaledVector(Pe,Le),Ee=ke.clone().addScaledVector(De,me),Ge=V.clone().multiply(Ln(Math.atan2(Le,Me)/Dt)).multiply(te),G=V.clone().multiply(Ln(-Math.atan2(Le,me-Me)/Dt)),ye=Ge.clone().multiply(qs(Br(r["upperarm"+ee],r["forearm"+ee]),Ue*Ie*.34));h("upperarm"+ee,ye,ke),r["bicep"+ee]&&h("bicep"+ee,Ge,u("upperarm"+ee,"bicep"+ee));const ne=it=>G.clone().multiply(fi(N*it)).multiply(le),ue=e.hammer?Ke((f+.44)/.18)*Ke((.39-f)/.15):0;h("forearm"+ee,ne(J?.16:.3+.11*ue),qe),h("twist"+ee,ne(J?.73:.65+.07*ue),u("forearm"+ee,"twist"+ee));const Te=G.clone().multiply(fi(N-90));if(!J){const it=(53+de.thumb*6+de.grip*3)*Dt,qt=Qt(Ze(0,Math.sin(it),Math.cos(it)),Te),Ht=Qt($o,de.q),kn=new St().setFromUnitVectors(qt,Ht),ds=62*Dt,gn=Math.min(1,ds/Math.max(1e-4,qt.angleTo(Ht)));if(Te.premultiply(new St().slerp(kn,gn)),e.hammer){const qn=de.q.clone().multiply(pn(90)).multiply(Ln(-48));Te.slerp(qn,Ke((f+.44)/.18)*Ke((.33-f)/.18))}else if(e.hit){t.bevel||(t.bevel=de.q.clone().invert().multiply(Te));const qn=Ke((f+.224)/.161)*Ke((.219-f)/.174);if(e.high&&!e.back)Te.slerp(de.q.clone().multiply(t.bevel),Ke((f+.693)/.203)*Ke((.3-f)/.194));else if(e.high){if(!t.wind&&f<0&&(t.wind=de.q.clone().invert().multiply(Te)),t.wind){const Wi=t.wind.clone().slerp(t.bevel,Ke((f+.43)/.396));Te.slerp(de.q.clone().multiply(Wi),Ke((f+.57)/.192)*Ke((.219-f)/.174))}}else Te.slerp(de.q.clone().multiply(t.bevel),qn)}}const Ce=Qt(ks,Te),Qe=Qt(Gi,Te),pt=Te.multiply(pe);h("hand"+ee,pt,Ee);const At=J?e.won?1.52*w:0:.26*de.grip;return h("fingers"+ee,pt.clone().multiply(qs(xe,((J?.3:1.75)+At)/Dt)),u("hand"+ee,"fingers"+ee)),h("thumb"+ee,pt.clone().multiply(qs(xe,J?12:51-32*de.thumb+10*de.grip)),u("hand"+ee,"thumb"+ee)),J||(de.p=Ee.clone().addScaledVector(Ce,B*.71).addScaledVector(Qe,B*.12),de.bed=de.p.clone().addScaledVector(Qt($o,de.q),Y.shaft),de.face=Qt(ks,de.q)),{shoulder:ke,elbow:qe,wrist:Ee,axis:De,bend:Pe}});return{bones:l,legs:F,arms:Ae,root:P,head:oe,bat:de,width:c,t:n,airHeight:x,squash:d.squash??0}}function Nu(i,e,t){const n=e.arms[0],s=n.shoulder,{a:r,b:o}=i.rest.R,a=wn(e.bat.bed,e.bat.p),c=wn(e.bat.p,n.wrist),l=wn(t,s),h=l.clone().normalize(),u=Br(s,e.bat.bed),f=new St().setFromUnitVectors(u,h),d=n.wrist.distanceTo(s);let p=d,_=f.clone();const m=Qt(a,f);m.addScaledVector(h,-m.dot(h)),m.length()<.001&&m.copy(Gi),m.normalize();const g=Qt(a,f).normalize(),T=c.clone();for(let b=0;b<6;b++){const M=l.clone().sub(Qt(T,_)),U=(r+o)*Y.reach,C=M.clone().addScaledVector(g,-Y.shaft);if(p=He(C.length(),(r+o)*.414,U),Math.abs(p-C.length())>1e-5||Math.abs(p-d)>.003&&e.arms[0].axis.y>.82){p=He(d,Math.abs(M.length()-Y.shaft),Math.min(M.length()+Y.shaft,U));const[v,w]=Bs(Y.shaft,p,M.length()),S=M.normalize(),D=m.clone().addScaledVector(S,-m.dot(S)).normalize();g.copy(S).multiplyScalar(v).addScaledVector(D,w).normalize()}const L=l.clone().sub(Qt(T,_)).addScaledVector(g,-Y.shaft).normalize();_.setFromUnitVectors(n.axis,L);const R=Math.atan2(Bs(r,o,p)[1],p-Bs(r,o,p)[0]),[y,x]=Bs(r,o,d);T.copy(c).applyAxisAngle(n.axis.clone().cross(n.bend).normalize(),Math.atan2(x,d-y)-R)}return{arm:_,turn:new St().setFromUnitVectors(a.normalize(),g),length:p}}function Hr(i,e,t={}){let n=Vl[e];const{before:s=n.before,after:r=n.after,from:o=Ze(),home:a=o,contact:c,outgoing:l}=t;let h=t.to||o.clone().addScaledVector(Ze(n.travel[0],0,n.travel[1]),i.leg);n.hammer&&(n={...n,keys:df(e==="round-the-head",i.rest.R,!n.jump,n.kind==="scissor"?"clear":n.kind)});const u=()=>{const M=Bx(i,n,o,h,a,s,r,t.impact,t);return M.watch=t.watch,M.perform=Cu(i,n,M,t),M};let f=u(),d=Ds(i,n,f,0);if(c&&!t.to){const M=wn(c,d.bat.bed);M.y=0,h=h.clone().add(M),f=u(),d=Ds(i,n,f,0)}if(n.jump){const{land:M,attack:U}=f,C=Math.min(1,M/.3);for(const L of n.keys){const R=Math.abs(L.t)-.338;Math.abs(L.t)<=.253?L.t*=C:R<=0?L.t=Math.sign(L.t)*M:L.t<0?L.t=-M-R*(-U.start-M)/.882:L.t=M+R*U.span/.608}}n.jump&&(f.perform=Cu(i,n,f,t)),n.high&&n.back&&Ds(i,n,f,-.338);const p=c||d.bat.bed;let _=c?Nu(i,d,c):null;if(_){const M=c.clone();for(let U=0;U<8;U++){const C=wn(c,Ds(i,n,f,0,_).bat.bed);if(C.lengthSq()<1e-10)break;_=Nu(i,d,M.add(C))}}let m=0;if(l){const M=Ds(i,n,f,0,_).bat.q,U=l.clone().applyQuaternion(M.clone().invert()),C=U.z<0?-1:1;m=He(Math.atan2(C*U.x,C*U.z)/Dt,-Y.faceLimit,Y.faceLimit)}const g=M=>{const U=Ds(i,n,f,M,_);return m&&(U.bat.q.multiply(pn(m*Ke(1-Math.abs(M)/Y.pin))),U.bat.face=Qt(ks,U.bat.q)),U},T=g(0).bat.bed.distanceTo(p),b=o.distanceTo(h);return{name:e,clip:n,steps:f,from:o,to:h,home:a,before:s,after:r,target:p,sample:g,error:T,reachable:T<.04&&b<=Y.run*(s+n.plant)+i.leg*.35}}const rs=1777737,_f=new Jr(new Uint8Array([145,203,255]),3,1,sr);_f.needsUpdate=!0;function k1(i,e=!1){const t=(n,s,r,o,a)=>{const c=new Bl(n,s);c.position.set(r,o,a),i.add(c)};e?(i.add(new al(16773340,6054568,1.3)),t(16770756,1.75,-5,9,4),t(16747069,1.9,8,3,-5),t(7310591,.8,-8,3,-2)):(i.add(new al(16776436,13885695,1.8)),t(16774621,1.62,-5,9,4))}function vf(i){const e=i.map(([t,n])=>{const s=t.index?t.toNonIndexed():t,r=s.attributes.position.count,o=new je(n),a=new Float32Array(3*r);for(let c=0;c<r;c++)o.toArray(a,c*3);return s.setAttribute("color",new Nt(a,3)),s});return new vt(Ko(e),new Ut({vertexColors:!0,side:$t}))}function Fu(i){const e=Y.shaft,t=Y.racketWeight,n=i?16737595:2348799,s=(o,a,c,l=0)=>new cr(1,o,6,40).scale(a,c,.11).translate(0,e,l),r=[[new Zn(.009*t,.011*t,e-.106,10).translate(0,(e-.106)*.5,0),rs],...[-1,1].map(o=>[new Zn(.004*t,.005*t,e-.255,8).translate(0,(e-.023)*.5,o*.007*t),n]),[new Zn(.016,.022,.184,10).translate(0,.01,0),rs],[new Zn(.02,.021,.017,10).translate(0,.092,0),16760115],[new Zn(.025,.025,.02,10).translate(0,-.08,0),n],[s(.115*t,.1,.129),rs],...[-1,1].map(o=>[s(.065*t,.1,.129,o*.012*t),n])];for(let o=-6;o<=6;o++){const a=o/7,c=Math.sqrt(1-a*a);r.push([new On(.003,.26*c).translate(.101*a,e,0),16777194],[new On(.202*c,.003).translate(0,e+.13*a,0),16777194])}return vf(r)}function B1(i){const t=new It,n=[],s=[],r=new Nt(new Float32Array(42),3);for(let c=0;c<=6;c++){const l=2*c;c<6&&n.push(l,l+1,l+2,l+2,l+1,l+3);for(let h=0;h<2;h++)s.push(1,1,1,(1-c/6)**1.4)}t.setIndex(n),t.setAttribute("position",r),t.setAttribute("color",new gt(s,4));const o=new Ut({color:14810111,vertexColors:!0,transparent:!0,depthWrite:!1,side:$t}),a=new vt(t,o);return a.name="racket-swish",a.frustumCulled=!1,a.visible=!1,i.add(a),(c,l)=>{a.visible=!1;const h=c.t;if(!l||h<-.095||h>=0||!(l.clip.high||l.name.startsWith("drive")))return;const u=l.sample(h-Y.swishTime),f=c.bat.bed.distanceTo(u.bat.bed)/Y.swishTime;if(!(f<=Y.swishSpeed)){a.visible=!0,o.opacity=Y.swishOpacity*Ke(f/Y.swishSpeed-1)*Ke(-h/.009);for(let d=0;d<=6;d++){const{bat:p}=d===0?c:d===6?u:l.sample(h-Y.swishTime*d/6),_=p.bed.clone().sub(p.p).normalize();for(let m=0;m<2;m++){const g=(m-.5)*2*Y.swishWidth*(1-d/6),T=p.bed.clone().addScaledVector(_,.047+g);r.setXYZ(2*d+m,T.x,T.y,T.z)}}r.needsUpdate=!0}}}let uc;function Zo(i,e,t){if(!uc){const n=document.createElement("canvas");n.width=n.height=64;const s=n.getContext("2d"),r=s.createRadialGradient(32,32,1,32,32,32);r.addColorStop(0,"#fff"),r.addColorStop(.58,"#ffffffaa"),r.addColorStop(1,"#ffffff00"),s.fillStyle=r,s.fillRect(0,0,64,64),uc=new Qr(n)}return new vt(new On(i,e).rotateX(-Math.PI/2),new Ut({map:uc,color:595252,transparent:!0,opacity:t,depthWrite:!1}))}const z1={vikram:new URL(""+new URL("vikram-DxwhJU8w.glb",import.meta.url).href,import.meta.url),keiko:new URL(""+new URL("keiko-DgRWY1jm.glb",import.meta.url).href,import.meta.url),callum:new URL(""+new URL("callum-CuQIEV84.glb",import.meta.url).href,import.meta.url),meena:new URL(""+new URL("meena-BWVdFtUi.glb",import.meta.url).href,import.meta.url),vikramOld:new URL(""+new URL("vikram-toon-B6f0XaLY.glb",import.meta.url).href,import.meta.url),keikoOld:new URL(""+new URL("keiko-toon-CKvNH8pU.glb",import.meta.url).href,import.meta.url)};async function H1(i,e="vikram",t=!1,n=!0){const s=new Nn,{scene:r}=await new Gl().loadAsync(z1[e].href);let o;r.traverse(b=>{b.isSkinnedMesh&&(o=b)});const{boneInverses:a,bones:c}=o.skeleton,l={},h=[];for(let b=0;b<c.length;b++){const M=c[b],U=M.name.replace(/[._]/g,""),C=l[U]=a[b].clone().invert();h.push({bone:M,name:U,q:new St().setFromRotationMatrix(C)}),s.add(M)}const u=F1(l),f=o.material.map;if(o.material=new ga({map:f,gradientMap:_f,emissive:16777215,emissiveMap:f,emissiveIntensity:.19}),t&&(o.material.onBeforeCompile=b=>{b.vertexShader=`varying vec3 rest;
`+b.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
rest=position;`),b.fragmentShader=`varying vec3 rest;
`+b.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        if (rest.y>.94 && rest.y<1.55 && diffuseColor.b > diffuseColor.r*1.35 && diffuseColor.g>.15) {
          float value=dot(diffuseColor.rgb,vec3(.22,.68,.10));
          diffuseColor.rgb=vec3(1.,.092,.025)*(.42+.7*value);
        }`)}),s.add(o),o.frustumCulled=!1,n){const b=new Ut({color:rs,side:on});b.onBeforeCompile=U=>{U.vertexShader=U.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 transformed+=normal*.005;`).replace("#include <project_vertex>",`#include <project_vertex>
 mvPosition.z-=.012;gl_Position=projectionMatrix*mvPosition;`)};const M=new Jd(o.geometry,b);M.bind(o.skeleton,o.bindMatrix),M.frustumCulled=!1,s.add(M)}let d=Fu(t),p=Y.shaft,_=Y.racketWeight;const m=[Zo(.41,.5,.5),Zo(.41,.5,.5),Zo(1.6,.76,.32)];s.add(d,...m);const g=B1(s),T=Wx(s);return i.add(s),{body:u,group:s,get bat(){return d},mesh:o,draw(b,M=!0,U){g(b,M&&U),T(b,M&&U),(p!==Y.shaft||_!==Y.racketWeight)&&(s.remove(d),d.geometry.dispose(),d.material.dispose(),p=Y.shaft,_=Y.racketWeight,d=Fu(t),s.add(d));for(const{bone:R,name:y,q:x}of h){const v=b.bones[y];R.position.copy(v.p),R.quaternion.multiplyQuaternions(v.q,x)}d.position.copy(b.bat.p),d.quaternion.copy(b.bat.q);for(let R=0;R<2;R++){const y=b.legs[R],x=m[R];x.position.copy(y.spot).setY(.006),x.rotation.y=y.dir*Math.PI/180,x.material.opacity=.52*Math.exp(-y.spot.y*7)}m[2].position.copy(b.root).setY(.005);const C=Math.min(1,b.airHeight/.56),L=M?Y.shadowSquash*b.squash:0;m[2].scale.set(1-.42*C+L,1,1-.42*C+.38*L),m[2].material.opacity=.32-.16*C}}}const et=i=>document.getElementById(i),Ou=new URLSearchParams(location.search),Vn=Ou.has("touch")?Ou.get("touch")!=="0":matchMedia("(pointer:coarse)").matches;document.body.classList.toggle("touch",Vn);function V1(i=!1){const e=new jd,t=new rn(42,1,.04,65),n=new Yd({canvas:et("scene"),antialias:!0,alpha:!0,powerPreference:"high-performance"});k1(e,i);function s(){const{clientWidth:r,clientHeight:o}=n.domElement;n.setPixelRatio(Math.min(window.devicePixelRatio,Vn?1.45:2)),n.setSize(r,o,!1),t.aspect=r/o,t.updateProjectionMatrix()}return window.addEventListener("resize",s),s(),{scene:e,camera:t,renderer:n,resize:s}}function G1(i){console.error(i),et("loading").hidden=!1,et("loading").textContent=i.message+" • Check local assets and WebGL 2."}const Us=(i,e)=>i.setAttribute("aria-pressed",String(e));function Qi(i,e){i.dataset.playing=e,i.ariaLabel=i.title=e?"Pause":"Play"}const W1=i=>Math.abs(i.x)<=Tt.wide&&Math.abs(i.z)<=Tt.half,dl=(i,e,t)=>i+(e-i)*t;function fl(i,e,t,n,s=!1){const r=Y.gravity,o=r/Y.terminal**2,a=1/Math.max(240,Y.hz);let c=0,l=i.y,h=Math.cos(n)*t,u=Math.sin(n)*t,f=0,d=l,p=null,_=!1,m=!1;const g=[],T=()=>i.clone().addScaledVector(e,c).setY(l),b=()=>g.push({p:T(),v:e.clone().multiplyScalar(h).setY(u),t:f});s&&b();for(let C=0;C<8/a;C++){const L=o*Math.hypot(h,u),R=h-L*h*a*.5,y=u-(r+L*u)*a*.5,x=o*Math.hypot(R,y),v=c,w=l;if(c+=R*a,l+=y*a,f+=a,h-=x*R*a,u-=(r+x*y)*a,d=Math.max(d,l),s&&!p&&(i.z+e.z*c)*i.z<=0){const S=-i.z/e.z,D=i.x+e.x*S,P=uf(D),F=dl(w,l,(S-v)/(c-v));p={x:D,y:F,space:F-P,t:f-a+(S-v)/R},Math.abs(D)<=Tt.post&&F<P+Y.cork&&(F>=P-Y.cork?(_=!0,h*=Y.cordLoss,u=Math.abs(u)*Y.cordLoss+.45):(m=!0,h*=-.06,u=Math.min(0,u)*.16,c=S-Y.cork))}if(l<=0){const S=w/(w-l);f-=a*(1-S),c=dl(v,c,S),l=0,s&&b();break}s&&b()}if(!s)return c;const M=T();function U(C){const L=He(Math.floor(C/a),0,g.length-2),R=g[L],y=g[L+1],x=He((C-R.t)/(y.t-R.t));return{p:R.p.clone().lerp(y.p,x),v:R.v.clone().lerp(y.v,x)}}return{samples:g,dt:a,peak:d,speed:t,angle:n,landing:M,cord:_,blocked:m,crossing:p,duration:f,in:!m&&W1(M),sample:U}}function mn(i,e,t,n=Y[t]){const s=e.clone().sub(i).setY(0),r=s.length();s.normalize();const o=["clear","lift","net","block"].includes(t),a=f=>fl(i,s,n,f);let c=-1.52,l=1.565,h=.4;for(let f=0;f<14;f++){let d=-.8,p=1.35;for(let _=0;_<14;_++){const m=(2*d+p)/3,g=(d+2*p)/3;a(m)<a(g)?d=m:p=g}if(h=(d+p)*.5,a(h)>=r)break;n*=1.08}o?c=h:l=h;for(let f=0;f<26;f++){const d=(c+l)*.5;a(d)<r!==o?c=d:l=d}const u=fl(i,s,n,(c+l)*.5,!0);return u.style=t,u}function xf(i,e){let t=mn(i,e,"smash");if(t.crossing.space>=Y.attackClearance)return t;let n=Y.smash*.48,s=Y.smash;for(let r=0;r<12;r++){const o=(n+s)*.5,a=mn(i,e,"smash",o);a.crossing.space<Y.attackClearance?s=o:(t=a,n=o)}return t}function pl(i,e){const t=i.samples;for(let n=t.length-1;n>0;n--)if(t[n-1].p.y>=e){const s=dl(t[n-1].t,t[n].t,(e-t[n-1].p.y)/(t[n].p.y-t[n-1].p.y));return{...i.sample(s),t:s}}return null}function X1(i,e,t){const n=Ze(0,-1,0),s=i.sample(e).v.normalize(),r=new St().setFromUnitVectors(n,s);return t&&e<Y.turnover&&r.slerp(new St().setFromUnitVectors(n,t.clone().normalize()),1-Ke(e/Y.turnover)),i.style==="net"&&e<Y.tumble&&r.multiply(new St().setFromAxisAngle(Ze(1,0,0),2*Math.PI*Ke(e/Y.tumble))),r}function yf(i,e,t,n=Y[t]){const s=mn(i,e,t,n),r=e.clone().sub(i).setY(0).normalize();for(let o=1;o<90;o++){const a=fl(i,r,s.speed,s.angle-.025*o,!0);if(a.blocked)return a.style=t,a}return null}const Ft=(i,e)=>Ze(i.x*e,i.y,i.z*e),q1={serve:()=>["high-serve-fh","lift"],short:()=>["short-serve-fh","drop",8.6],clear:i=>["clear"+i,"clear"],drop:i=>["drop"+i,"drop"],smash:i=>["smash"+i,"smash"],jump:i=>[i==="-fh"?"jump-smash":"round-the-head","smash"],lift:i=>["lob"+i,"lift"],dig:i=>["block"+i,"lift"],block:i=>["block"+i,"block"],net:i=>["net"+i,"net"],drive:i=>["drive"+i,"drive"]},ns=-1,Jn=1,Y1=[{server:Jn,end:"miss",shots:[["serve",-1.2,5.6],["clear",1.3,4.7],["clear",-1.3,5.8],["drop",1.4,1.5],["net",-.9,1.35],["lift",1.3,5.7],["smash",-1.3,5.1],["dig",1.2,5.5],["jump",1.3,5.1,!0],["block",-1.4,1.7],["lift",-1.2,5.8],["smash",1.4,4.9],["dig",-1.1,5.6],["jump",1.95,5,!0]]},{server:Jn,end:"miss",shots:[["short",.7,2.5],["lift",-1.3,4.7],["smash",1.3,5.1],["block",-1.3,1.6],["net",1,1.35],["lift",-1.3,5.7],["jump",-1.2,5.1,!0],["dig",1.3,5.6],["drop",-1.4,1.5],["net",1,1.35],["lift",1.2,5.7],["clear",-1.2,5.8],["jump",-1.95,4.9,!0]]},{server:ns,end:"miss",shots:[["short",-.7,2.5],["lift",1.2,4.7],["drop",-1.3,1.5],["lift",-1.2,5.7],["smash",1.3,5],["dig",-1.2,5.5],["smash",-1.3,5],["block",1.3,1.6],["net",-1,1.35],["lift",-1.2,5.6],["jump",1.5,4.6,!0],["dig",-1,5.9],["drop",1.75,1.35,!0]]}],j1=[{server:Jn,end:"early",call:"Too early!",why:"Swung before the shuttle arrived",shots:[["serve",.9,5.5],["clear",-1.2,4.7],["clear",1,5.5]]},{server:Jn,end:"net",call:"Into the net!",why:"Hit it flat and too soft",shots:[["short",.6,2.4],["lift",-1,4.7],["drop",1.2,1.5],["net",-.8,1.35]]},{server:Jn,end:"out",call:"Way out!",why:"Swung far too hard",shots:[["serve",-.9,5.5],["clear",1.1,4.7],["drop",-1.2,1.5],["lift",1.1,5.6],["clear",-1,5.7],["clear",.9,8.1]]},{server:Jn,end:"leave",call:"It was in!",why:"Stood and watched it drop",shots:[["short",-.6,2.4],["lift",1.1,4.7],["drop",-1.2,1.5],["lift",-1.1,5.6],["clear",1.6,5.95]]}],K1=i=>(i+540)%360-180;function Jo(i,e,t){const n=(o,a)=>o.clone().lerp(a,t),s=(o,a)=>o.clone().slerp(a,t),r={};for(const o in e.bones)r[o]={p:n(i.bones[o].p,e.bones[o].p),q:s(i.bones[o].q,e.bones[o].q)};return{...e,bones:r,root:n(i.root,e.root),airHeight:i.airHeight+(e.airHeight-i.airHeight)*t,bat:{p:n(i.bat.p,e.bat.p),q:s(i.bat.q,e.bat.q),bed:n(i.bat.bed,e.bat.bed),face:n(i.bat.face,e.bat.face).normalize()},legs:e.legs.map((o,a)=>({...o,spot:n(i.legs[a].spot,o.spot),dir:i.legs[a].dir+K1(o.dir-i.legs[a].dir)*t}))}}function Mf(i,e){if(e<=0)return i;const t=s=>s.clone().setY(s.y+e),n={};for(const s in i.bones)n[s]={p:t(i.bones[s].p),q:i.bones[s].q};return{...i,bones:n,root:t(i.root),airHeight:i.airHeight+e,bat:{...i.bat,p:t(i.bat.p),bed:t(i.bat.bed)},legs:i.legs.map(s=>({...s,spot:t(s.spot)}))}}function $1(i,e){var R,y,x;const t=v=>i[v===ns?0:1],{server:n,end:s}=e,r=e.shots.length,o=e.shots.map(([v,w,S,D],P)=>{const F=n*(P%2?-1:1),z=P&&e.shots[P-1][1]*F>.15?"-bh":"-fh",[k,j,se]=q1[v](z);return{i:P,sign:F,kind:v,name:k,style:j,speed:se,x:w,z:S,perfect:D}}),a=o[r-1],c=s==="net"||s==="out"?-a.sign:a.sign;let l=null;if(s==="miss"||s==="early"){const v=-a.sign,w=a.x*v>.15?"-bh":"-fh";l={i:r,sign:v,ghost:!0,name:(s==="miss"?"full-stretch":"clear")+w,style:s==="miss"?"lift":"clear"}}const h=l?[...o,l]:o,u=h.map(v=>Hr(t(v.sign),v.name)),f=u.map(v=>v.target.clone().sub(v.to)),d={[n]:Ze(-.45,0,-3.05),[-n]:Ze(.25,0,-3.4)};let p=Ft(d[n].clone().add(f[0]),n),_=0;for(const v of o){const w=Ze(v.x,0,v.z*v.sign),S=v.i===r-1,D=v.speed??Y[v.style];let P;if(S&&s==="net"?P=yf(p,w,v.style,D):P=v.style==="smash"?xf(p,w):mn(p,w,v.style,D),!(S&&s==="net"))for(let z=1;z<=12&&((R=P.crossing)==null?void 0:R.space)<Y.clearance;z++)P=mn(p,w,v.style,D*(1+(v.style==="drop"?-.025:.04)*z));if(!P||!(S&&s==="net")&&P.blocked)throw Error("No flight for shot "+v.i+" "+v.name);Object.assign(v,{start:p,flight:P,at:_}),v.i||(v.to=d[v.sign].clone());const F=o[v.i+1];if(F){const z=pl(P,f[v.i+1].y);if(!z||z.p.z*v.sign<0)throw Error("No contact for shot "+F.i+" "+F.name);F.to=Ft(z.p,F.sign).sub(f[F.i]).setY(0),v.dt=z.t,p=z.p,_+=v.dt}else v.dt=P.duration}const m=a.at+a.flight.duration;if(l){const v=pl(a.flight,f[r].y)||{t:a.flight.duration*.8,...a.flight.sample(a.flight.duration*.8)};l.at=a.at+v.t-(s==="early"?.24:0),l.start=a.flight.sample(v.t).p,l.to=Ft(l.start,l.sign).sub(f[r]).setY(0),l.flight=a.flight}const g=Ze(0,0,-Y.base);for(const v of h){h[v.i-2]||(v.before=void 0);const S=h[v.i+2],D=h[v.i+1];if(v.ghost)continue;if(!S){v.after=1,v.home=v.to.clone().lerp(g,.6);continue}if(S.ghost){const oe=S.at-v.at;v.after=Math.max(.34,Math.min(oe-.5,v.dt-.095,.8)),S.before=oe-v.after,S.splitAt=-Math.max(.2,S.at-D.at),v.home=v.to.clone().lerp(g,.75);const de=v.home.clone().sub(S.to),Ae=de.length();s==="miss"&&Ae>.01?S.to.addScaledVector(de.normalize(),Math.min(Ae*.5,.55)):S.to.x+=.12;continue}const P=v.dt+D.dt,F=v.name==="jump-smash"||v.name==="round-the-head",z=D.style==="smash",k=S.to.z<-5;v.fast=v.style==="smash"||v.style==="drive",v.late=v.name.startsWith("full-stretch")||(((y=h[v.i-1])==null?void 0:y.dt)??2)<.74,v.after=He(v.dt-.095,F?.755:.66,P-(z?.62:k?Y.rearApproach:Y.approach)),S.before=P-v.after,S.received=F&&v.dt<.5,S.splitAt=-D.dt-(z?.045:0);const j=v.fast?.58:.79,se=Y.run*Math.max(.06,v.after-(F?.385:.28))*(F?.41:.55);if(v.home=v.to.clone().lerp(g,Math.min(j,se/Math.max(.001,v.to.distanceTo(g)))),v.kind==="serve"||v.kind==="short"){v.home=v.to.clone(),S.before=P-v.after;continue}if(z){const oe=u[S.i].steps.sample(0).shoes[1].p;v.home.copy(S.to).add(oe).sub(u[S.i].to).addScaledVector(Ze(-.47,0,.056),t(v.sign).leg)}else{const oe=Math.max(se,v.to.distanceTo(v.home)),de=Math.min(1.9,Y.run*(S.before-(k?.32:.2))*(k?.48:.6));v.home.distanceTo(S.to)>de&&v.home.lerp(S.to,1-de/Math.max(.001,v.home.distanceTo(S.to)));const Ae=v.home.distanceTo(v.to);Ae>oe&&v.home.lerp(v.to,1-oe/Ae)}}const T={[ns]:[],[Jn]:[]};for(const v of h){const w=t(v.sign),S=T[v.sign],D=S.at(-1),P=h[v.i-1],F=D?D.home.clone():d[v.sign].clone(),k={watch:se=>Ft(se<0&&P?P.flight.sample(He(v.at+se-P.at+.041,0,P.flight.duration)).p:v.flight.sample(Math.min(v.ghost?v.at-a.at+se:se,v.flight.duration)).p,v.sign),to:v.to,from:F,home:v.home||v.to,startFeet:D==null?void 0:D.motion.steps.finish,splitAt:v.splitAt,received:v.received,fast:v.fast,late:v.ghost?!0:v.late,before:v.before,after:v.after,clock:v.at+10,period:1e3};if(v.ghost||Object.assign(k,{contact:Ft(v.start,v.sign),outgoing:Ft(v.flight.samples[0].v,v.sign)}),v.motion=Hr(w,v.name,k),v.run=F.distanceTo(v.motion.to)/w.leg,!v.ghost&&!v.motion.reachable)throw Error("Unreachable "+v.i+" "+v.name+" gap "+v.motion.error.toFixed(3));v.incoming=P==null?void 0:P.flight.sample(v.ghost?v.at-P.at:P.dt).v,v.lead=(P==null?void 0:P.dt)??1;const j={h:v,motion:v.motion,at:v.at,begin:v.at-v.motion.before,home:v.home||v.to};S.push(j)}a.grade=s==="net"?"Net":s==="out"?"Long":void 0,l&&(l.grade=s==="early"?"Too early":"Missed");for(const v of[ns,Jn]){const w=T[v],S=w.at(-1),D=v===c?"point-won":"point-lost",P=S.home.clone(),F=Math.max(m+.78,S.at+1.05),z=Hr(t(v),D,{from:P,to:P,home:P,startFeet:S.motion.steps.finish,before:.7,after:1.3,clock:F+10,period:1e3}),k={i:r+1,sign:v,name:D,style:null,motion:z,start:S.h.start,flight:a.flight,lead:1};w.push({h:k,motion:z,at:F,begin:Math.max(F-.7,S.at+.42),home:P,reaction:!0})}const b=(v,w)=>v.motion.sample(He(w-v.at,-v.motion.before,v.motion.after));function M(v,w){var j;const S=T[v];let D=0;for(;D+1<S.length&&S[D+1].begin<=w;)D++;const P=S[D];let F=b(P,w);const z=P.reaction?.34:.2,k=(w-Math.max(P.begin,((j=S[D-1])==null?void 0:j.begin)??-99))/z;if(D&&k<1&&(F=Jo(b(S[D-1],w),F,Ke(k))),P.reaction&&v===c){const se=(w-P.at+.24)/.48;se>0&&se<1&&(F=Mf(F,.24*Math.sin(Math.PI*se)))}return{h:P.h,pose:F}}const U=[...o.map(v=>({t:v.at,kind:"hit",h:v})),{t:m,kind:"land"}];s==="early"&&U.push({t:l.at+.05,kind:"call"}),s==="net"&&U.push({t:a.at+(((x=a.flight.crossing)==null?void 0:x.t)??.2),kind:"call"}),U.sort((v,w)=>v.t-w.t);const C=Math.max(...[ns,Jn].map(v=>T[v].at(-1).at))+1.35,L=(v,w,S)=>v>w&&v<S;return{hits:o,ghost:l,end:s,winner:c,landing:m,duration:C,events:U,call:e.call,why:e.why,begin:-o[0].motion.before+.05,peak:Math.max(...o.map(v=>v.flight.peak)),tempo(v){return s==="early"?L(v,l.at-.3,l.at+.34)?.38:1:s==="net"?L(v,a.at-.12,a.at+.5)?.42:1:s==="miss"&&L(v,a.at+.06,m)?a.style==="smash"?.36:.5:L(v,m,m+.22)?.45:1},state(v){const w=o.findLast(k=>k.at<=v+1e-9)||o[0],S=v-w.at,D=[M(ns,v),M(Jn,v)],P=v>=m-1e-9;let{p:F,v:z}=w.flight.sample(He(S,0,w.flight.duration));return S<0&&(F=Ft(D[n===ns?0:1].pose.bones.handL.p,n).lerp(w.start,Ke((S+.2)/.2))),{t:v,shot:w,age:S,next:o[w.i+1],players:D,p:F,v:z,over:P,sinceEnd:v-m}}}}const Ct=[-1,1,-1,1],ra={early:.28,late:.07},ku={clear:5.7,drop:1.5,smash:4.7,net:1.25,lift:5.5,block:1.65,drive:4.2};function Z1(i,e){const t=i.map(()=>new Map);return{bodies:i,doubles:e,wide:e?3.05:Tt.wide,players:e?[0,1,2,3]:[0,1],anchor(n,s){let r=t[n].get(s);if(!r){const o=Hr(i[n],s);r=o.target.clone().sub(o.to),t[n].set(s,r)}return r}}}const J1=i=>i==="lift"||i==="clear"?"high":i==="smash"?"attack":"low";function Q1(i,e,t){return e==="smash"?"defend":e==="drive"?"drive":e==="clear"||e==="lift"?Math.abs(i.landing.z)>2.9?"over":"drive":t||Math.abs(i.landing.z)<3.2?"front":"drive"}function Bu(i,e,t,n){return i==="over"?n?t==="-fh"?"jump-smash":"round-the-head":(e==="drop"?"drop":e==="smash"?"smash":"clear")+t:e==="smash"&&i!=="drive"?"drive"+t:i==="front"?(e==="lob"?"lob":"net")+t:i==="defend"?"block"+t:"drive"+t}function dc(i,e){return e==="lob"?i==="over"?"clear":"lift":i==="over"?e==="drop"?"drop":e==="smash"?"smash":"clear":e==="smash"?"drive":i==="front"?"net":i==="defend"||e==="drop"?"block":"drive"}const zu={friendly:{miss:1.9,attack:.26,fake:0,perfect:.04,good:.45,away:.25},tough:{miss:1,attack:.5,fake:.1,perfect:.2,good:.6,away:.6},ruthless:{miss:.42,attack:.7,fake:.2,perfect:.45,good:.85,away:.85}};function ey(i,e){const{server:t,score:n,human:s,level:r=1}=e,o=e.random||Math.random,a=N=>Ct[N]>0&&zu[e.skill]||zu.tough,c=Object.fromEntries(i.players.map(N=>[N,{k:N,sign:Ct[N],segs:[]}])),l=[],h=[],u=[],f=[];let d=0,p=null,_=!1,m=0,g,T,b=1/0,M=null;const U={live:!0,hits:h,events:u,duration:1/0,begin:0,end:"live"},C=N=>l.findLast(V=>V.t0<=N)||l[0],L={},R=N=>{const V=C(N);return V?V.flight.sample(He(N-V.t0,0,V.flight.duration)).p:Ft(L[t],Ct[t])},y=(N,V)=>A=>Ft(R(Math.min(V+A,d+.05)),Ct[N]),x=1.35,v=.25;function w(N,V){const A=N.motion,E=A.before+A.after-v,O=((V*x+N.phase*.4)%E+E)%E-A.before;let Z=A.sample(O);const q=(O+A.before)/v;return q<1&&(Z=Jo(A.sample(O+E),Z,Ke(q))),N.still??(N.still=A.sample(-A.before+.3)),Jo(N.still,Z,.55)}const S=(N,V)=>N.bounce?w(N,V):N.motion.sample(D(N,V)),D=(N,V)=>{const A=N.motion;if(N.idle)return-A.before+.06*(1+Math.sin(V*3.1+N.phase));let E=V-N.at;return N.hold&&!N.swung&&E>-.14&&(E=-.14+Math.max(0,E-.22)),He(E,-A.before,A.after)};function P(N,V){const A=c[N].segs;let E=A.length-1;for(;E>0&&A[E].begin>V;)E--;const O=A[E];let Z=S(O,V);const q=(V-O.begin)/(O.span??.22);if(E&&q<1&&q>=0&&(Z=Jo(S(A[E-1],V),Z,Ke(q))),O.cheer){const X=(V-O.at+.24)/.48;X>0&&X<1&&(Z=Mf(Z,.24*Math.sin(Math.PI*X)))}return{h:O.h,pose:Z}}function F(N,V){const A=c[N].segs;for(;A.length&&A.at(-1).begin>=V.begin-1e-9;)A.pop();A.push(V),A.length>3&&A.shift()}const z=N=>{const V=P(N,d).pose;return{from:V.root.clone().setY(0),feet:V.legs.map(A=>({p:A.spot.clone().setY(0),yaw:A.dir}))}},k=(N,V,A)=>Hr(i.bodies[N],V,{clock:d+10,period:1e3,...A});function j(N,V,A=-9){const E=k(N,"split-step",{from:V,to:V,home:V});E.bounce=!0,F(N,{motion:E,at:1/0,begin:A,idle:!0,bounce:!0,phase:N*1.7,span:.4,h:{style:null,motion:E,name:"ready"}})}function se(N,V){if(!c[N])return;const{from:A,feet:E}=z(N),O=V.clone().sub(A),Z=O.length();if(Z<.35)return;const q=O.z>Math.abs(O.x)?"forward-steps":O.z<-Math.abs(O.x)?"running-back":"side-steps",X=He(Z/(Y.run*.45),.55,1.1);Z>Y.run*.7*X&&(V=A.clone().addScaledVector(O,Y.run*.7*X/Z));const _e=k(N,q,{from:A,to:V,home:V,startFeet:E,before:X,after:.7,splitAt:-X,watch:y(N,d+X)});F(N,{motion:_e,at:d+X,begin:d,h:{style:null,motion:_e,name:q}})}const oe=Ct[t],de=n[oe<0?0:1]%2?1:-1,Ae=i.players.filter(N=>Ct[N]!==oe),W=e.receiver??Ae[0];for(const N of i.players){const V=Ct[N]===oe,A=N===(V?t:W);if(L[N]=Ze(A?de*.85:-de*1.25,0,A?V?-2.5:-3.3:V?-4.4:-3.7),N===t){const E=L[N],O=k(N,"short-serve-fh",{from:E,to:E,home:E});F(N,{motion:O,at:1/0,begin:-9,idle:!0,phase:0,h:{style:null,motion:O,name:"serve"}})}else j(N,L[N])}let ie=s(t)?1/0:.8;const ee=N=>{var V;return((V=e.armed)==null?void 0:V.call(e,N))??null};function J(N,V){if(p||_||l.length)return!1;const A=(V?"high":"short")+"-serve"+(N==="back"?"-bh":"-fh"),E=L[t],O=k(t,A,{from:E,to:E,home:E}),Z=d+.72;return F(t,{motion:O,at:Z,begin:d,h:{style:V?"lift":"net",motion:O,name:A,start:Ft(O.target,oe),lead:1,perfect:!1,flight:{landing:Ze()}}}),p={serve:!0,k:t,t:Z,p:Ft(O.target,oe),high:V,motion:O,name:A},u.push({t:Z,kind:"contact"}),!0}function fe(N,V,A){const E=i.players.filter(q=>Ct[q]===N);if(E.length<2)return E[0];const O=Ft(V.sample(A).p,N),Z=q=>{const{from:X}=z(q);return Math.hypot(X.x-O.x,(X.z-O.z)*.9)};return E.sort((q,X)=>Z(q)-Z(X))[0]}function ge(N,V,A){for(const E of N.samples)if(!(E.p.z*V>=0)&&(Ft(E.p,V).z<=A||E.p.y<=.65&&E.v.y<0))return E.p.y>.3&&E.p.y<2.1&&E.t>.12?{t:E.t,p:E.p.clone()}:null;return null}function te(N,V,A){const{k:E,flight:O,t0:Z,zone:q}=N,X=Ct[E],{from:_e,feet:ve}=z(E),ke=Ft(O.sample(O.duration*.75).p,X).x-_e.x>(q==="over"?.45:.1),me=q==="over"&&A?A==="back"?"-bh":"-fh":ke?"-bh":"-fh",Me=De=>{const Pe=Bu(q,V,me,De),qe=i.anchor(E,Pe);let Ee=q==="defend"||q==="drive"?ge(O,X,_e.z+qe.z):null;if(Ee=Ee||pl(O,qe.y),!Ee||Ee.p.z*X>0||Ee.t<.12){const ne=O.duration*(q==="front"?.72:.66);Ee={t:ne,p:O.sample(ne).p}}const Ge=Z+Ee.t-d,G=Ft(Ee.p,X).sub(qe).setY(0),ye=Y.run*(q==="defend"?.66:.85)*Math.max(0,Ge)+.6;return{name:Pe,c:Ee,ttc:Ge,to:G,far:_e.distanceTo(G)/ye,jump:De}};let Le=Me(!1);if(q==="over"&&V==="smash"){const De=Me(!0);De.ttc>.78&&De.far<=1&&(Le=De)}return{...Le,sfx:me,from:_e,feet:ve,back:ke}}function le(N,V,A){var Me;const E=N.zone==="over"&&((Me=e.disguise)==null?void 0:Me.call(e,N.k)),O=te(N,E?"smash":V,A),Z=Ct[N.k];if(N.motion&&(N.t0+O.c.t<d+.18||O.far>1.05&&!N.impossible))return;const q=Ze(i.doubles?O.to.x*.35:0,0,-(i.doubles?3.5:Y.base)),X=Math.max(O.ttc+.02,.42),_e={from:O.from,home:q,startFeet:O.feet,before:X,after:.85,splitAt:-Math.max(.2,O.ttc),received:O.jump&&O.ttc<.9,fast:N.zone==="defend"||N.zone==="drive",late:O.far>.75,watch:y(N.k,N.t0+O.c.t)},ve=O.far>1.05;let ce;if(ve){const Le=O.to.clone().sub(O.from);ce=k(N.k,"full-stretch"+(O.back?"-bh":"-fh"),{..._e,to:O.from.clone().addScaledVector(Le,.9/O.far)})}else ce=k(N.k,O.name,{..._e,contact:Ft(O.c.p,Z)});Object.assign(N,{name:O.name,motion:ce,t:N.t0+O.c.t,p:O.c.p,sfx:O.sfx,jump:O.jump,impossible:ve,shotPlanned:V,pressPlanned:A});const ke={style:dc(N.zone,V),name:O.name,motion:ce,start:O.c.p,flight:N.flight,lead:N.flight.duration,perfect:!1,i:h.length};F(N.k,{motion:ce,at:N.t,begin:d,h:ke,hold:s(N.k)&&!O.jump,swung:!!A});const me=u.find(Le=>Le.kind==="contact");me?me.t=N.t:u.push({t:N.t,kind:"contact"})}function pe(N,V){const A=o(),E=N.zone,O=a(N.k);N.shot=E==="over"?A<O.attack?"smash":A<O.attack+.24?"drop":null:E==="front"?A<.45?"lob":null:E==="defend"?A<.4?"lob":null:A<.2?"lob":A<.32?"drop":null,N.fake=N.shot==="smash"&&o()<O.fake;const{from:Z}=z(N.k),q=Z.distanceTo(Ft(V.flight.landing,Ct[N.k]));let X=.025+(V.style==="smash"?.16+(V.perfect?.14:0)+(V.jump?.08:0):0)+(V.fake?.45:0)+(V.style==="drop"&&q>2.6?.12:0)+(q>3.6?.1:0)+(V.weak?-.02:0)+Math.max(0,h.length-7)*.024;N.miss=o()<He(X*r*O.miss,0,.85)}function xe(N,V,A){if(!i.doubles)return;const E=Ct[N],O=i.players.find(X=>X!==N&&Ct[X]===E),Z=i.players.find(X=>X!==A&&Ct[X]!==E),{from:q}=z(N);if(J1(V)==="high"){const X=q.x>0?1:-1;f.push(()=>se(O,Ze(-1.45*X,0,-4))),f.push(()=>se(Z,Ze(q.x>0?-.3:.3,0,-1.9)))}else{f.push(()=>se(O,Ze(0,0,q.z<-3.4?-1.9:-4.4)));const{from:X}=z(A??Z);f.push(()=>se(Z,Ze(X.x>0?-1.45:1.45,0,-3.9)))}}function B(N,V,A,E){l.push({t0:d,flight:N,style:V,by:A,sign:Ct[A],...E});const O=-Ct[A];if(p=null,b=d+N.duration,u.push({t:b,kind:"end"}),N.blocked)return;const Z=Q1(N,V,E.serve),q=fe(O,N,N.duration*.72),X=Math.abs(N.landing.x)>i.wide||Math.abs(N.landing.z)>Tt.half,_e={k:q,flight:N,t0:d,zone:Z,out:X,shot:null,press:null,released:null,style:V},ve={flight:N,style:V,...E};s(q)||(pe(_e,ve),X&&o()>.07&&(_e.leave=!0)),p=_e,e.drill&&!s(q)&&(_e.leave=!0),s(q)&&(_e.shot=ee(q)),_e.leave?j(q,z(q).from,d):le(_e,_e.shot,null),xe(A,V,q)}const Ue=(N,V)=>{const A=i.wide-(V==="perfect"?.32:V==="good"?.5:.7),E=V==="perfect"?.08:V==="good"?.18:.42;return(N===null?(o()-.5)*i.wide*.9:N*A)+(o()-.5)*2*E};function he(N,V,A,E,O,Z){var ve;const q=Ze(E,0,O*V);if(A==="smash"){let ce=xf(N,q);if(Z==="plain"){const ke=mn(N,q,"smash",ce.speed*.78);((ve=ke.crossing)==null?void 0:ve.space)>Y.attackClearance*.5&&(ce=ke)}return ce.style="smash",ce}let X=mn(N,q,A);for(let ce=1;ce<=12&&X.crossing&&X.crossing.space<Y.clearance;ce++)X=mn(N,q,A,Y[A]*(1+(A==="drop"?-.025:.04)*ce));const _e=ce=>{var ke;return((ke=ce.crossing)==null?void 0:ke.space)>=Y.clearance};if(A==="drive"&&!_e(X)){for(let ce=Y.drive*.9;ce>9&&!_e(X);ce*=.88)X=mn(N,q,A,ce);_e(X)||(X=mn(N,q,"block"),X.style=A)}return X}function Re(){var De,Pe,qe;const N=p,V=[];if(N.serve){const Ee=oe,Ge=N.p,G=-Ge.x*(.7+o()*.6),ye=Ze(He(G,-i.wide+.4,i.wide-.4),0,(N.high?i.doubles?5:5.5:2.4)*Ee);let ne;if(N.high)ne=mn(Ge,ye,"lift");else{let Te=8.6;ne=mn(Ge,ye,"drop",Te);for(let Ce=0;Ce<8&&((De=ne.crossing)==null?void 0:De.space)<Y.clearance;Ce++)ne=mn(Ge,ye,"drop",Te*=.96);(ne.blocked||ne.crossing.space<0)&&(ne=mn(Ge,ye,"net"))}const ue={i:0,sign:Ee,name:N.name,style:N.high?"lift":"net",perfect:!1,start:Ge,flight:ne,motion:N.motion,dt:ne.duration};return h.push(ue),B(ne,ue.style,N.k,{serve:!0}),[{kind:"hit",h:ue}]}const A=s(N.k),E=Ct[N.k],O=A?N.press:N.miss?null:N.sfx==="-bh"?"back":"fore";if(!O||N.impossible)return M={k:N.k,by:N.impossible?"reach":A?"none":"miss",out:N.out},p=null,A&&!N.out&&V.push({kind:"note",text:N.impossible?"Out of reach":"No swing"}),V;const Z=c[N.k].segs.at(-1);Z.swung=!0;let q="plain";if(A){const Ee=N.released===null?null:N.released-d,Ge=((Pe=e.timing)==null?void 0:Pe.call(e,N.k))||{perfect:.096,good:.2,held:"good"};q=Ee===null?Ge.held:Ee>-Ge.perfect?"perfect":Ee>-Ge.good?"good":"plain"}else q=o()<a(N.k).perfect?"perfect":o()<a(N.k).good?"good":"plain";const X=N.zone!=="over"&&O!==(N.sfx==="-bh"?"back":"fore");if(A&&((qe=e.auto)!=null&&qe.call(e,N.k))){const Ee=i.players.some(Ge=>Ct[Ge]!==E&&Math.abs(z(Ge).from.z)<2.4);N.shot=N.zone==="over"?q==="plain"?null:"smash":N.zone==="front"&&Ee?"lob":null}let _e=dc(N.zone,N.shot),ve=!1;N.fake&&_e==="smash"&&(_e="drop",ve=!0),_e==="smash"&&N.sfx==="-bh"&&!N.jump&&(q="plain");let ce=ku[_e]+(o()-.5)*(q==="plain"?.7:.3),ke=Ue(A?N.aim??0:o()<.5?-1:o()<.5?1:null,X?"plain":q);if(!A){const Ee=i.players.filter(G=>Ct[G]!==E),Ge=Ft(z(Ee[0]).from,-E).x;o()<a(N.k).away&&(ke=(Ge>0?-1:1)*(i.wide-.55)*(.55+o()*.45))}X&&(_e="lift",ce=3.4,q="plain");const me=N.p;let Me=null;!A&&o()<.035*r*a(N.k).miss&&(o()<.5?Me=yf(me,Ze(ke,0,ce*E),_e==="smash"?"drop":_e):ce=7.4),Me=Me||he(me,E,_e,ke,ce,q);const Le={i:h.length,sign:E,name:N.name,style:_e,perfect:q==="perfect",start:me,flight:Me,motion:N.motion,dt:Me.duration,grade:q,wrong:X,fake:ve,jump:N.jump,mine:A};return Z.h={...Z.h,style:_e,perfect:Le.perfect,flight:Me,grade:X?"Wrong side":ve?"Fake!":q==="perfect"?"Perfect":q==="good"?"Good":"OK"},h.push(Le),B(Me,_e,N.k,{perfect:Le.perfect,fake:ve,jump:N.jump,weak:X}),V.push({kind:"hit",h:Le}),V}function Ie(){if(e.drill)return p=null,[];const N=l.at(-1),V=N.flight,A=N.sign,E=!V.blocked&&Math.abs(V.landing.x)<=i.wide&&Math.abs(V.landing.z)<=Tt.half&&V.landing.z*A>0;m=E?A:-A,_=!0,p=null;const O=m<0,Z=N.style==="smash"?Math.round(V.speed*3.6)+" km/h ":"";g=O?"POINT!":"THEIR POINT",T=V.blocked?"Into the net":E?N.fake?"Fooled by the fake":Z?Z+"winner":(M==null?void 0:M.by)==="none"?"No swing":"Unreturned":M!=null&&M.out?"Left it: out":"Out",U.duration=d+2;for(const q of i.players)f.push(()=>{const{from:X,feet:_e}=z(q),ve=Ct[q]===m,ce=ve?"point-won":"point-lost",ke=k(q,ce,{from:X,to:X,home:X,startFeet:_e,before:.7,after:1.3});F(q,{motion:ke,at:d+.72,begin:d,span:.34,cheer:ve,h:{style:null,motion:ke,name:ce}})});return[{kind:"land"}]}return Object.defineProperties(U,Object.getOwnPropertyDescriptors({server:t,get winner(){return m},get call(){return g},get why(){return T},get landing(){return b},get pending(){return p},get over(){return _},get waiting(){return!l.length&&!p&&s(t)},peak:7.4,step(N){var A;d=N,ie<=N&&(ie=1/0,J(o()<.25?"back":"fore",e.high??o()<.3)),(A=f.shift())==null||A();const V=p;if(V&&!V.serve&&!V.braced&&V.shot==="smash"&&V.zone==="over"&&V.t-N<.45){V.braced=!0;for(const E of i.players)if(Ct[E]!==Ct[V.k]){const{from:O}=z(E);f.push(()=>se(E,Ze(O.x,0,Math.max(-5.3,O.z-.75))))}}},resolve(N){return u.splice(u.indexOf(N),1),d=N.t,N.kind==="contact"&&p?Re():N.kind==="end"?Math.abs(N.t-b)>1e-6?[]:Ie():[]},preview(N,V,A){const E=p&&p.k===N&&!p.serve?p:null,O=E!=null&&E.fake?"drop":V,Z=E?dc(E.zone,O):O==="smash"?"smash":O==="drop"?"drop":"clear";return{style:Z,x:A*(i.wide-.32),z:ku[Z]*Ct[N]}},press(N,V,A){if(_)return;if(!l.length&&N===t){J(V,ee(N)==="lob");return}const E=p;if(!E||E.serve||E.k!==N)return;E.press=V,E.released=null,E.aim=A;const O=c[N].segs.at(-1);O.swung=!0,E.zone==="over"&&(V==="back"?"-bh":"-fh")!==E.sfx&&E.t-d>.3&&le(E,E.shot,V)},release(N,V,A){const E=p;!E||E.serve||E.k!==N||E.press!==V||E.released!==null||(E.released=d,E.aim=A)},aim(N,V){p&&p.k===N&&(p.aim=V)},arm(N,V){var O;const A=p;if(!A||A.serve||A.k!==N)return null;const E=A.t-d;return A.shot==="smash"&&V==="drop"&&A.zone==="over"&&E<ra.early?E<=ra.late?"late":(A.fake=!0,A.released!==null&&(A.released=d),"fake"):(A.shot=V,A.fake=!1,A.zone==="over"&&((O=e.disguise)!=null&&O.call(e,N))||E>.24&&(A.zone==="over"||Bu(A.zone,V,A.sfx)!==A.name)&&le(A,V,A.press),null)},state(N){const V=C(N);let A,E,O,Z;if(V){const q=l.indexOf(V);A={...h[q],flight:V.flight,dt:p&&!p.serve&&!p.leave?p.t-V.t0:V.flight.duration,incoming:q?l[q-1].flight.sample(V.t0-l[q-1].t0).v:void 0},E=N-V.t0,{p:O,v:Z}=V.flight.sample(He(E,0,V.flight.duration))}else{const q=c[t].segs.at(-1),X=Ft(q.motion.target,oe),_e=Ft(P(t,N).pose.bones.handL.p,oe),ve=p?Ke((N-p.t+.2)/.2):0;O=_e.lerp(X,ve),Z=Ze(0,-1,0),E=-1,A={style:"serve",start:X,dt:1,perfect:!1,motion:q.motion,sign:oe,name:"serve",flight:{duration:0,landing:X,sample:()=>({p:X.clone(),v:Ze(0,-1,0)})}}}return{t:N,shot:A,age:E,next:void 0,players:i.players.map(q=>P(q,N)),p:O,v:Z,over:_,sinceEnd:_?N-b:-1}},tempo(N){const V=p;if(V&&!V.serve&&s(V.k)&&V.t-N<.42&&V.t-N>-.05)return V.jump?.92:.82;const A=l.at(-1);return A&&A.style==="smash"&&!V&&!_&&b-N<.3?.5:1}}))}function ty(i){const e=new Map,t=new Map,n=i.clone();return bf(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function bf(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)bf(i.children[n],e.children[n],t)}const sn=(i=0,e=0,t=0)=>new H(i,e,t),jn=()=>new St,ny=sn(0,1,0),Yn=sn(1,0,0),Hu=sn(1,1,1),Vu=(()=>{const i=sn(),e=sn(),t=sn(),n=new Je;return(s,r,o=jn())=>(e.copy(s).normalize(),i.copy(r).addScaledVector(e,-r.dot(e)),i.lengthSq()<1e-6&&i.set(0,0,1).addScaledVector(e,-e.z),i.normalize(),o.setFromRotationMatrix(n.makeBasis(i,e,t.crossVectors(i,e))))})(),Li=(i,e,t,n)=>Vu(t,n).multiply(Vu(i,e).invert());function Gu(i,e,t,n,s){const r=e.clone().sub(i),o=El.clamp(r.length(),Math.abs(t-n)+.01,t+n-.002);r.normalize();const a=(t*t-n*n+o*o)/(2*o),c=s.clone().addScaledVector(r,-s.dot(r)).normalize();return i.clone().addScaledVector(r,a).addScaledVector(c,Math.sqrt(Math.max(t*t-a*a,0)))}function iy(i){i.updateMatrixWorld(!0);const e={},t={};i.traverse(b=>{if(!b.isBone)return;const M=b.name.replace(/[._]/g,""),U=sn(),C=jn(),L=sn();b.matrixWorld.decompose(U,C,L),e[M]=b,b.userData.home=b.position.clone(),b.userData.q0=b.quaternion.clone(),t[M]={p:U,q:C}});const n=e.hips.parent.matrixWorld.clone(),s=(b,M)=>t[M].p.clone().sub(t[b].p).normalize(),r=(b,M)=>t[b].p.distanceTo(t[M].p),o={},a=b=>o[e[b].parent.name.replace(/[._]/g,"")]||n,c=new Je,l=new Je,h=sn(),u=b=>e[b].userData.home.clone().applyMatrix4(a(b)),f=(b,M,U)=>{const C=e[b],L=U||u(b);return(o[b]??(o[b]=new Je)).compose(L,M.clone().multiply(t[b].q),Hu),l.copy(c.copy(a(b)).invert()).multiply(o[b]),l.decompose(C.position,C.quaternion,h),L},d={};for(const b of["R","L"]){const M=s("hand"+b,"fingers"+b),U=t["thumb"+b].p.clone().addScaledVector(sn(0,1,0).applyQuaternion(t["thumb"+b].q),.07).sub(t["hand"+b].p);U.addScaledVector(M,-U.dot(M)).normalize();const C=b==="R"?U.clone().cross(M):M.clone().cross(U);d[b]={along:M,palm:C.normalize(),roll:0}}const p=sn(0,1,0),_=sn(0,0,1),m={hips:t.hips.p.y,shoulder:t.upperarmL.p.clone(),head:t.head.p.y,ankle:t.footL.p.clone(),arm:r("upperarmL","forearmL")+r("forearmL","handL"),thigh:t.thighL.p.clone(),leg:r("thighL","shinL")+r("shinL","footL")};function g(b){const M=L=>sn(Math.cos(L),0,-Math.sin(L)),U=L=>sn(0,Math.cos(L),Math.sin(L));f("hips",Li(p,Yn,U(b.lean*.25),Yn),b.hips),f("spine",Li(p,Yn,U(b.lean*.8),M(b.twist*.4))),f("chest",Li(p,Yn,U(b.lean),M(b.twist)));const C=jn().setFromEuler(new Fn(b.nod*.4+b.lean*.4,b.twist+b.look*.35,0,"YXZ"));f("neck",C),f("head",jn().setFromEuler(new Fn(b.nod,b.twist+b.look,0,"YXZ")));for(const L of["R","L"]){const R=L==="L"?1:-1,y=b.hands[L],x=d[L],v=u("clavicle"+L),w=o.chest.clone().multiply(c.compose(sn(),t.chest.q,Hu).invert()),S=jn().setFromRotationMatrix(w),D=El.clamp((y.at.y-m.shoulder.y+(t.hips.p.y-b.hips.y))/.4,0,1);f("clavicle"+L,jn().setFromAxisAngle(_,R*D*.3).multiply(S),v);const P=u("upperarm"+L),F=r("upperarm"+L,"forearm"+L),z=r("forearm"+L,"hand"+L),k=Gu(P,y.at,F,z,y.pole),j=k.clone().sub(P),se=k.clone().add(y.at.clone().sub(k).setLength(z)),oe=se.clone().sub(k),de=se.clone().sub(P).normalize(),Ae=y.pole.clone().addScaledVector(de,-y.pole.dot(de)).normalize().cross(de);f("upperarm"+L,Li(s("upperarm"+L,"forearm"+L),Yn,j,Ae),P);const W=Li(s("forearm"+L,"hand"+L),Yn,oe,Ae),ie=oe.clone().normalize(),ee=pe=>pe.addScaledVector(ie,-pe.dot(ie)),J=ee(x.palm.clone().applyQuaternion(W)).normalize(),fe=ee(y.palm.clone());if(fe.length()>.25){fe.normalize();const pe=Math.atan2(ie.dot(J.clone().cross(fe)),J.dot(fe));let xe=x.roll+Math.atan2(Math.sin(pe-x.roll),Math.cos(pe-x.roll));Math.abs(xe)>2.8&&(xe-=Math.sign(xe)*Math.PI*2),x.roll+=(xe-x.roll)*.35}const ge=pe=>jn().setFromAxisAngle(ie,x.roll*pe).multiply(W);f("forearm"+L,ge(.2),k),f("twist"+L,ge(.7));const te=Li(x.along,x.palm,y.point,y.palm);f("hand"+L,te);const le=x.along.clone().cross(x.palm).normalize();f("fingers"+L,te.clone().multiply(jn().setFromAxisAngle(le,y.curl))),f("thumb"+L,te.clone().multiply(jn().setFromAxisAngle(le,y.curl*.4)))}for(const L of["R","L"]){const R=b.feet[L],y=u("thigh"+L),x=Gu(y,R.at,r("thigh"+L,"shin"+L),r("shin"+L,"foot"+L),R.pole);f("thigh"+L,Li(s("thigh"+L,"shin"+L),Yn,x.clone().sub(y),Yn),y),f("shin"+L,Li(s("shin"+L,"foot"+L),Yn,R.at.clone().sub(x),Yn),x),f("foot"+L,jn(),x.clone().add(R.at.clone().sub(x).setLength(r("shin"+L,"foot"+L))))}}return{sizes:m,pose:g,handAt:(b,M=sn())=>M.setFromMatrixPosition(o["hand"+b]),up:ny}}const oa=(i,e,t)=>Math.max(e,Math.min(t,i)),sy=i=>(i=oa(i,0,1),i*i*(3-2*i)),Wu=(i,e,t)=>i+oa(Math.atan2(Math.sin(e-i),Math.cos(e-i)),-t,t);function Xu(i){const e=[];let t=0;for(let n=1;n<i.length;n++){const[s,r]=i[n-1],[o,a]=i[n],c=Math.hypot(o-s,a-r);e.push({ax:s,az:r,dx:(o-s)/c,dz:(a-r)/c,from:t,d:c}),t+=c}return{long:t,at(n){const s=e.find(o=>n<=o.from+o.d)||e[e.length-1],r=n-s.from;return{x:s.ax+s.dx*r,z:s.az+s.dz*r,yaw:Math.atan2(s.dx,s.dz)}}}}const qu=.3,Yu=.095,Fo=(i,e,t,n)=>({x:i+Math.cos(t)*Yu*n,z:e-Math.sin(t)*Yu*n});function ry(i,e,t){const n={x:i,z:e,yaw:t,feet:[1,-1].map(h=>({side:h,...Fo(i,e,t,h),y:0}))};let s=null,r=1,o=null,a=0,c=0,l=null;return n.go=(h,u)=>{o=h,a=0,l=u},n.put=(h,u,f,d)=>{Object.assign(n,{x:h,z:u,yaw:f}),o=null,s=null,c=0,l=f,n.feet.forEach((p,_)=>Object.assign(p,(d==null?void 0:d[_])??Fo(h,u,f,p.side),{y:0}))},n.walking=()=>!!o,n.settled=()=>!o&&!s,n.update=(h,u=1.05)=>{let f=null;if(o){const p=o.long-a,_=o.at(a),m=Math.abs(Math.atan2(Math.sin(_.yaw-n.yaw),Math.cos(_.yaw-n.yaw))),g=u*oa(1.25-m,.15,1)*oa(p/.35+.25,0,1);c+=(g-c)*(1-Math.exp(-5*h)),a=Math.min(o.long,a+c*h);const T=o.at(a);n.x=T.x,n.z=T.z,n.yaw=Wu(n.yaw,T.yaw,4.2*h),f=o.at(Math.min(o.long,a+c*qu*1.5)),a>=o.long-1e-4&&(o=null,c=0,f=null)}else l!==null&&(n.yaw=Wu(n.yaw,l,3.2*h));const d=p=>f?Fo(f.x,f.z,f.yaw,p.side):Fo(n.x,n.z,n.yaw,p.side);if(!s){const p=n.feet.map(m=>{const g=d(m);return Math.hypot(g.x-m.x,g.z-m.z)});let _=o?1-r:p[0]>p[1]?0:1;o&&p[_]<.05&&(_=p[0]>p[1]?0:1),p[_]>(o?.07:.11)&&(s={i:_,k:0,from:{x:n.feet[_].x,z:n.feet[_].z}})}if(s){const p=n.feet[s.i],_=d(p);s.k=Math.min(1,s.k+h/qu);const m=sy(s.k);p.x=s.from.x+(_.x-s.from.x)*m,p.z=s.from.z+(_.z-s.from.z)*m,p.y=Math.sin(Math.PI*s.k)*.075,s.k>=1&&(p.y=0,r=s.i,s=null)}return n.speed=c,n},n}const oy=Math.PI,ze=(i=0,e=0,t=0)=>new H(i,e,t),Ir=(i,e,t)=>Math.max(e,Math.min(t,i)),fc=i=>(i=Ir(i,0,1),i*i*(3-2*i)),Pi=(i,e)=>i+Math.random()*(e-i),Ns=[["L",1],["R",-1]],ay=(i,e)=>e?4:i>=10?3:i>=7?2:i>=4?1:0,cy=2.8,ju=new je(16748410),Ku=new je(16777215),pc={y:.792,z:.36,x:.11},ly=.9,$u=.9,hn=(i,e,t,n,s=.25)=>({at:i,point:e.normalize(),palm:t.normalize(),pole:n.normalize(),curl:s});function hy(i){const e=new Nn,t=new Zn(.042,.036,.095,16),n=new cr(.025,.008,8,16).translate(-.048,0,0);for(const s of[t,n])e.add(new vt(s,i.toon(16052454)),new vt(i.hull(s,.006),i.inkMat));return e}function uy(i,e,t,n,s){const r=new Nn;r.position.set(t.x,0,t.z),r.rotation.y=t.yaw,i.add(r);const o=s.mark();if(o.position.y=t.head+.4,r.add(o),t.seated){const y=new Nn;y.position.set(t.x,0,t.z),y.rotation.y=t.yaw,y.scale.y=ly,s.chair(y),i.add(y)}const a=t.seated?null:hy(s);a&&r.add(a);const c={...t,group:r,here:!1,angryFor:0,face:t.yaw};let l=null,h=null;e.loadAsync(t.url).then(y=>{const x=ty(y.scene);l=iy(x);let v=null;x.traverse(S=>{S.isSkinnedMesh&&(v=S)});const w=v.material.map;h=new ga({map:w,gradientMap:s.ramp,emissive:16777215,emissiveMap:w,emissiveIntensity:.18}),v.material=h,v.frustumCulled=!1,r.add(x),c.here=!0}).catch(y=>console.warn("Colleague did not load",t.model,y));function u(y,x){const v=l.sizes,w=t.seated?ze(0,.575+x,-.05):ze(0,v.hips-.006,0),S=P=>ze(P*Math.abs(v.shoulder.x),w.y+(v.shoulder.y-v.hips),w.z+Math.sin(y)*.34);return{s:v,hips:w,shoulder:S,from:(P,F,z,k)=>S(P).add(ze(P*F,z,k))}}function f(y,x,v){const{from:w}=v,S={};for(const[D,P]of Ns){const F=ze(P*.8,-1,-.5),z=ze(P,-.25,-.35);if(y==="type")S[D]=hn(ze(P*pc.x,pc.y,pc.z),ze(-P*.15,-.2,1),ze(0,-1,0),F,.35);else if(y==="lap")S[D]=hn(ze(P*.12,v.hips.y+.105,.14),ze(-P*.2,-.2,1),ze(0,-1,0),F,.35);else if(y==="stretch")S[D]=hn(w(P,.1,.4,-.06),ze(P*.1,1,-.5),ze(0,.3,1),z,.1);else if(y==="cheer"){const k=Math.sin(x*10+n*1.7+(P>0?0:1.2));S[D]=hn(w(P,.17+k*.05,.37+k*.03,.07),ze(P*.15+k*.25,1,0),ze(0,0,1),z,.05)}else if(y==="clap"){const k=Math.abs(Math.sin(x*12+n));S[D]=hn(ze(P*(.028+k*.08),v.shoulder(P).y-.08,.28),ze(-P*.1,.65,.75),ze(-P,0,0),ze(P,-.8,-.2),.05)}else if(y==="fist"||y==="shake"){const k=Math.sin(x*(y==="fist"?13:22));P>0?S[D]=f(t.seated?"lap":"mug",x,v).L:y==="fist"?S[D]=hn(w(P,.1,.27+k*.08,.14),ze(0,1,.1),ze(1,0,0),ze(-1,-.7,0),1.5):S[D]=hn(w(P,.22,.2+k*.07,.25+k*.05),ze(k*.35,1,.25),ze(.5,0,-1),ze(-1,-1,0),1.5)}else if(y==="mug"||y==="sip"){const k=y==="sip"?v.s.head-v.s.hips+v.hips.y+.02:v.shoulder(P).y-.19;S[D]=hn(ze(P*.075,k,y==="sip"?.19:.2),ze(-P*.85,.15,.5),ze(-P,0,-.25),ze(P*.7,-1,-.2),.8)}else if(y==="down"){const k=Math.sin(x)*P;S[D]=hn(w(P,.05,-.43+Math.abs(k)*.02,.02+k*.13),ze(0,-1,.12+k*.2),ze(-P,0,0),ze(P*.3,-.2,-1),.45)}else if(y==="crossed")S[D]=hn(ze(-P*.075,v.shoulder(P).y-.19-(P>0?0:.035),.15+(P>0?.02:0)),ze(-P,.1,.05),ze(0,0,-1),ze(P,-.55,.25),.4);else if(y==="hips")S[D]=hn(ze(P*.165,v.hips.y+.07,.02),ze(-P*.5,-.85,.2),ze(-P,0,0),ze(P,0,-.45),.35);else if(y==="mouth")S[D]=hn(ze(P*.052,v.s.head-v.s.hips+v.hips.y-.05,.16),ze(-P*.25,1,.05),ze(-P*.3,0,-1),ze(P*.55,-1,.1),.2);else if(y==="head")S[D]=hn(ze(P*.11,v.s.head-v.s.hips+v.hips.y+.11,.03),ze(-P,.45,0),ze(-P*.5,-1,0),ze(P,.15,.1),.25);else if(y==="toast"){const k=Math.sin(x*10);S[D]=P<0?hn(w(P,.12,.28+k*.07,.13),ze(.3,.5,.8),ze(1,0,0),z,.9):hn(w(P,.18,.36-k*.05,.06),ze(P*.15,1,0),ze(0,0,1),z,.05)}}return S}const d={burst:Pi(0,3),glance:Pi(1,4),glancing:0,aside:Pi(6,14),asideFor:0,cheer:0,seen:0},p=Math.atan2(-t.x,-t.z),_={lean:0,nod:0,look:0,hop:0,swivel:0,together:1,hands:null},m={state:"home",up:t.seated?0:1,waited:0,stride:0,react:0,mood:null},g=Xu([[t.x,t.z],...t.path]),T=Xu([...t.path].reverse().concat([[t.x,t.z]])),b=()=>[1,-1].map(y=>{const x=y*.13,v=.36;return{x:t.x+Math.cos(t.yaw)*x+Math.sin(t.yaw)*v,z:t.z-Math.sin(t.yaw)*x+Math.cos(t.yaw)*v}}),M=ry(t.x,t.z,t.yaw),U=y=>Math.atan2(y.ball.x*.4-M.x,y.ball.z*.4-M.z);function C(y,x){m.waited=x.gather?m.waited+y:0,m.state==="home"&&x.gather&&m.waited>n*.55&&!c.angryFor?(m.state=t.seated?"rising":"out",t.seated?M.put(t.x,t.z,t.yaw,b()):(M.put(t.x,t.z,r.rotation.y),M.go(g,Math.atan2(-t.post[0],-t.post[1])))):m.state==="rising"?(m.up=Math.min(1,m.up+y/$u),m.up>=1&&(m.state="out",M.go(g,Math.atan2(-t.post[0],-t.post[1])))):m.state==="out"&&!M.walking()?m.state="there":m.state==="there"&&!x.gather&&!m.react?(m.state="back",M.go(T,t.yaw)):m.state==="back"&&!M.walking()&&Math.abs(Math.atan2(Math.sin(t.yaw-M.yaw),Math.cos(t.yaw-M.yaw)))<.05?m.state=t.seated?"sitting":"home":m.state==="sitting"&&(m.up=Math.max(0,m.up-y/$u),m.up<=0&&(m.state="home",_.hands=null))}function L(y,x,v){M.update(y),m.stride+=M.speed*y;const w=m.state==="there",S=m.up,D=fc((S-.2)/.8);r.position.set(M.x,0,M.z),r.rotation.y=M.yaw,c.face=M.yaw;const P=l.sizes,F=M.walking(),z=ze(0,.575+(P.hips-.012-.575)*D,-.05*(1-D)),k=Math.cos(M.yaw),j=Math.sin(M.yaw),se={};let oe=z.y;for(const[xe,B]of Ns){const Ue=M.feet.find(A=>A.side===B),he=Ue.x-M.x,Re=Ue.z-M.z;let Ie=k*he-j*Re,N=j*he+k*Re,V=Ue.y;if(m.state==="rising"||m.state==="sitting"){const A=fc(S/.35);Ie=B*(.13+(.095-.13)*A),N=.36+(0-.36)*A,V=Math.sin(Math.PI*A)*.04}else{const A=(Ie-B*Math.abs(P.thigh.x))**2+(N-z.z)**2,E=Math.sqrt(Math.max((P.leg-.004)**2-A,.2));oe=Math.min(oe,P.ankle.y+V+E-(P.thigh.y-P.hips))}se[xe]={at:ze(Ie,P.ankle.y+V,N),pole:ze(B*.12,1-D,.6+D)}}z.y=oe;const de=xe=>ze(xe*Math.abs(P.shoulder.x),z.y+(P.shoulder.y-P.hips),z.z),Ae={s:P,hips:z,shoulder:de,from:(xe,B,Ue,he)=>de(xe).add(ze(xe*B,Ue,he))};v.points!==d.seen&&(v.points>d.seen&&w&&(m.react=2.1+n*.12,m.mood=v.winner==="you"?n===1?"clap":"cheer":n===1?"cheer":"head"),d.seen=v.points),m.react=Math.max(0,m.react-y);const W=v.live&&v.rally>=10;let ie=a?"mug":"down";w&&(ie=a?W?"sip":"mug":W&&n===0?"mouth":n===0?"crossed":"hips"),v.over&&w?ie=a?"toast":"cheer":m.react>0&&(ie=a&&m.mood==="cheer"?"toast":m.mood),c.angryFor>0&&(ie="shake");const ee=ie==="cheer"||ie==="toast",J=f(ie==="sip"&&!W?"mug":ie,ie==="down"?m.stride*5.4:x,Ae);_.hands??(_.hands=J);const fe=1-Math.exp(-(F?14:9)*y),ge={};for(const[xe,B]of Ns){const Ue=_.hands[xe],he=J[xe];Ue.at.lerp(he.at,fe);for(const Re of["point","palm","pole"])Ue[Re].lerp(he[Re],fe).normalize();Ue.curl+=(he.curl-Ue.curl)*fe,ge[xe]={...Ue,at:Ue.at.clone()}}const te=.04+Math.sin(Math.PI*S)*(S<1?.34:0)+(w&&W?.14:0)+(F?.05:0);_.lean+=(te-_.lean)*(1-Math.exp(-8*y));const le=w?Ir(Math.atan2(Math.sin(U(v)-M.yaw),Math.cos(U(v)-M.yaw)),-1,1):0;_.look+=(le-_.look)*(1-Math.exp(-8*y)),_.nod+=((w?.07:.02)-_.nod)*(1-Math.exp(-6*y));const pe=ee&&w?Math.max(0,Math.sin(x*10+n*2))*.05:0;_.hop+=(pe-_.hop)*(1-Math.exp(-18*y)),r.position.y=_.hop;for(const[xe]of Ns)se[xe].at.y-=Math.min(_.hop,.012);l.pose({hips:z,lean:_.lean+Math.sin(x*1.9+n*2)*.008,twist:_.look*.18,nod:_.nod,look:_.look*.82,hands:ge,feet:se}),a&&(_.together+=((ie==="toast"?0:1)-_.together)*(1-Math.exp(-9*y)),R())}function R(){const y=l.handAt("R"),x=l.handAt("L"),v=y.clone().add(x).multiplyScalar(.5).add(ze(0,.02,.055)),w=y.clone().add(ze(.035,.065,.045));a.position.copy(w.lerp(v,fc(_.together)))}return c.update=(y,x,v)=>{const w=c.angryFor;c.angryFor=Math.max(0,w-y);const S=w>0?Ir((cy-c.angryFor)/.18,0,1)*Ir(c.angryFor/.45,0,1):0,D=ay(v.top,v.over);if(l&&C(y,v),m.state!=="home"){L(y,x,v),o.visible=S>.15,h.color.copy(Ku).lerp(ju,S*.7);return}t.seated||r.position.set(t.x,r.position.y,t.z),v.points!==d.seen&&(v.points>d.seen&&D>=2&&(d.cheer=[0,0,1.3,1.9,99][D]+n*.08),d.seen=v.points,D<4&&(d.cheer=Math.min(d.cheer,2.2))),d.cheer=Math.max(0,d.cheer-y),d.burst-=y,d.burst<-Pi(.6,2.2)&&(d.burst=Pi(1.6,4.5)),d.glance-=y,d.glance<=0&&(d.glancing=Pi(1.2,2.8),d.glance=d.glancing+Pi(2.5,6)),d.glancing=Math.max(0,d.glancing-y),d.aside-=y,d.aside<=0&&(d.asideFor=2.4,d.aside=Pi(9,18)),d.asideFor=Math.max(0,d.asideFor-y);const P=D>=2||D===1&&d.glancing>0,F=t.seated&&!P&&d.burst>0&&d.asideFor<=0,z={lean:0,nod:.05,look:0,hop:0,swivel:[0,.2,.7,1,1][D],pose:t.seated?"type":"mug"};if(D===1&&d.glancing<=0&&(z.swivel=0),t.seated?(z.lean=.17,F?z.nod=.2+Math.sin(x*2.3+n)*.04:(z.nod=.08,z.look=Math.sin(x*.8+n*2)*.22),!P&&d.asideFor>0&&(z.pose="stretch",z.lean=-.14,z.nod=-.25)):P||(d.asideFor>.3?(z.pose="sip",z.nod=-.1):z.look=Math.sin(x*.6)*.3),P){const W=t.yaw+Math.atan2(Math.sin(p-t.yaw),Math.cos(p-t.yaw))*z.swivel,ie=Math.atan2(v.ball.x-t.x,v.ball.z-t.z);z.look=Ir(Math.atan2(Math.sin(ie-W),Math.cos(ie-W)),-1.1,1.1),z.nod=.06,D===1&&(z.lean=t.seated?.1:0),D>=2&&(z.lean=D===2?.2:.28,t.seated&&(z.pose="lap")),D===3&&(z.hop=Math.max(0,Math.sin(x*5+n*2))*.018)}d.cheer>0&&D>=2&&D<4&&(t.seated?D===2?z.pose="clap":(z.pose="fist",z.hop=Math.max(0,Math.sin(x*11))*.05):(z.pose="toast",z.hop=Math.max(0,Math.sin(x*11))*.04*(D-1)),z.lean=.04),D===4&&(z.pose=t.seated?"cheer":"toast",z.lean=-.04,z.nod=-.18,z.hop=Math.max(0,Math.sin(x*8+n*2.2))*(t.seated?.06:.11)),S&&(z.swivel=S,z.pose="shake",z.lean=.18,z.look=0,z.hop=Math.abs(Math.sin(x*11))*.05);const k=W=>1-Math.exp(-W*y);for(const W of["lean","nod","look"])_[W]+=(z[W]-_[W])*k(8);if(_.hop+=(z.hop-_.hop)*k(18),_.swivel+=(z.swivel-_.swivel)*k(S?9:3),_.together+=((z.pose==="toast"||z.pose==="shake"?0:1)-_.together)*k(9),c.face=t.yaw+Math.atan2(Math.sin(p-t.yaw),Math.cos(p-t.yaw))*_.swivel,r.rotation.y=c.face,t.seated||(r.position.y=_.hop),o.visible=S>.15,!l)return;const j=u(_.lean,t.seated?_.hop:0),se=f(z.pose,x,j);_.hands??(_.hands=se);const oe=k(D===4||S?12:8),de={};for(const[W,ie]of Ns){const ee=_.hands[W],J=se[W];ee.at.lerp(J.at,oe);for(const ge of["point","palm","pole"])ee[ge].lerp(J[ge],oe).normalize();ee.curl+=(J.curl-ee.curl)*oe;const fe=de[W]={...ee,at:ee.at.clone()};if(F&&z.pose==="type"){const ge=Math.max(0,Math.sin(x*13+(ie>0?0:oy)+n));fe.at.y+=ge*.014,fe.curl+=Math.sin(x*17+ie+n)*.14}}const Ae={};for(const[W,ie]of Ns){const ee=j.s.ankle;Ae[W]=t.seated?{at:ze(ie*.13,ee.y,.36),pole:ze(ie*.15,1,.6)}:{at:ze(ie*Math.abs(ee.x),ee.y,ee.z),pole:ze(0,0,1)}}l.pose({hips:j.hips,lean:_.lean+Math.sin(x*1.9+n*2)*.008,twist:_.look*.18,nod:_.nod,look:_.look*.82,hands:de,feet:Ae}),a&&R(),h.color.copy(Ku).lerp(ju,S*.7)},c.where=()=>ze(r.position.x,m.state==="home"?t.head:1.45,r.position.z),c.arrived=()=>m.state==="there",c.trip=()=>m.state,c.feet=()=>M.feet,c}const dy=`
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
}`;function Wl(i){return i.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vMood;
`+e.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vMood=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=dy+`
`+e.fragmentShader.replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb*=mood(vMood);`)},i.customProgramCacheKey=()=>"mood",i}const fy=1251906,bn=Math.PI,py=(i,e,t)=>new H(i,e,t),Xl=new Jr(new Uint8Array([165,215,255]),3,1,sr);Xl.needsUpdate=!0;const my=(i,e=.14)=>new ga({color:i,gradientMap:Xl,emissive:i,emissiveIntensity:e}),gy=new Ut({color:fy,side:on}),_y=(i,e,t,n=.03)=>new us(i,e,t);function vy(i,e,t,n=.02){const s=Math.min(n,t/2.5,i/2,e/2),r=t/2,o=s*.3,a=[[0,-r],[e-s,-r],[e-o,-r+o],[e,-r+s],[i,r-s],[i-o,r-o],[i-s,r],[0,r]];return new ma(a.map(([c,l])=>new Ne(c,l)),8)}function Zu(){const i=new Map,e=[],t=(n,s,r,o,a,{ry:c=0,rx:l=0,rz:h=0,ink:u=.011}={})=>{const f=n.index?n.toNonIndexed():n;if(l&&f.rotateX(l),h&&f.rotateZ(h),c&&f.rotateY(c),f.translate(r,o,a),i.has(s)||i.set(s,[]),i.get(s).push(f),u&&n.type==="BoxGeometry"){const{width:d,height:p,depth:_}=n.parameters,m=new us(d+u*2,p+u*2,_+u*2).toNonIndexed();m.rotateX(l).rotateZ(h).rotateY(c).translate(r,o,a),e.push(m)}};return{box:(n,s,r,o,a,c,l,h={})=>t(_y(n,s,r,h.r),o,a,c,l,h),drum:(n,s,r,o,a,c,l,h)=>t(vy(n,s,r),o,a,c,l,h),ball:(n,s,r,o,a,c)=>t(new er(n,10,7),s,r,o,a,c),pill:(n,s,r,o,a,c,l)=>t(new Dl(n,s,3,10),r,o,a,c,l),ring:(n,s,r,o,a,c,l)=>t(new cr(n,s,5,12),r,o,a,c,l),leaf(n,s,r,o,a,c,l){const h=new er(n,7,5);h.scale(.42,1,.16),h.computeVertexNormals(),t(h,s,r,o,a,{rz:c,ry:l,ink:.009})},into(n){const s=[];for(const[o,a]of i){const c=Ko(a),l=new je(o),h=c.attributes.position.count,u=new Float32Array(3*h);for(let f=0;f<h;f++)l.toArray(u,3*f);c.setAttribute("color",new Nt(u,3)),s.push(c)}const r=my(16777215,.025);r.vertexColors=!0,Wl(r),n.add(new vt(Ko(s),r)),n.add(new vt(Ko(e),gy))}}}function ql(i,e,t){const n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);const s=new Qr(n);return s.colorSpace=zt,s.anisotropy=8,s}const Yl=i=>()=>(i=i*16807%2147483647)/2147483647;function xy(){const i=ql(512,512,(e,t,n)=>{const s=Yl(11),r=["#d7ad82","#d1a477","#deb88d"];for(let o=0;o<8;o++)for(let a=-s()*300;a<n;){const c=220+s()*260;e.fillStyle=r[Math.floor(s()*r.length)],e.fillRect(o*64,a,64,c),e.fillStyle="rgba(19,26,66,.38)",e.fillRect(o*64,a,64,3),e.fillRect(o*64,a,2.5,c),e.fillStyle="rgba(255,240,215,.14)",e.fillRect(o*64+3,a+3,7,c-6),a+=c}});return i.wrapS=i.wrapT=os,i.repeat.set(9,9),i}function yy(){return ql(2048,320,(i,e,t)=>{const n=i.createLinearGradient(0,0,0,t);for(const[o,a]of[[0,"#4a4f8c"],[.38,"#a86f9e"],[.66,"#f4906a"],[1,"#ffd28a"]])n.addColorStop(o,a);i.fillStyle=n,i.fillRect(0,0,e,t);const s=i.createRadialGradient(e*.57,t*.62,6,e*.57,t*.62,210);for(const[o,a]of[[0,"#fff6cf"],[.13,"#ffe08a"],[.16,"#ffbb6ecc"],[1,"#ff9a5a00"]])s.addColorStop(o,a);i.fillStyle=s,i.fillRect(0,0,e,t);const r=Yl(5);i.fillStyle="#ffb99a";for(let o=0;o<9;o++){const a=r()*e,c=30+r()*70;for(const[l,h]of[[0,24],[28,32],[62,22]])i.beginPath(),i.arc(a+l,c,h,bn,0),i.fill()}i.strokeStyle="#26234a",i.lineWidth=3;for(const[o,a]of[[["#76598a","#8a6590"],190],[["#3b3763","#453a68","#353c66"],115]])for(let c=-20;c<e;){const l=60+r()*90,h=50+r()*a;i.fillStyle=o[Math.floor(r()*o.length)],i.beginPath(),i.roundRect(c,t-h,l,h+10,8),i.fill(),i.stroke();for(let u=t-h+14;u<t-14;u+=22)for(let f=c+10;f<c+l-14;f+=18)i.fillStyle=r()<.3?"#ffd77a":"rgba(255,205,170,.16)",i.fillRect(f,u,8,11);c+=l+8+r()*30}})}const at={top:14862754,steel:8226713,dark:4015448,screen:10474464,coral:14250074,teal:5216916,leaf:6134626,leaf2:7910251,pot:13994596,cream:15853782,wall:14471096,sky:8365782,mustard:14263873,plum:9202336},jl=(i,e,t)=>{const n=Math.sin(t),s=Math.cos(t);return(r,o,a=0)=>[i+n*r+s*a,o,e+s*r-n*a]};function mc(i,e,t,n){const s=jl(e,t,n),r={ry:n};i.box(1.16,.065,.62,at.top,...s(.62,.665),r);for(const o of[-.5,.5])i.box(.07,.65,.07,at.steel,...s(.4,.325,o),r),i.box(.07,.65,.07,at.steel,...s(.82,.325,o),r);i.box(.54,.34,.045,at.dark,...s(.8,.985),r),i.box(.47,.27,.02,at.screen,...s(.772,.99),{ry:n,ink:0}),i.drum(.025,.03,.12,at.steel,...s(.82,.765)),i.drum(.1,.11,.025,at.steel,...s(.82,.71)),i.box(.36,.028,.14,at.cream,...s(.47,.71),r),i.drum(.048,.042,.11,at.coral,...s(.52,.755,.37)),i.ring(.028,.01,at.coral,...s(.52,.755,.43),{ry:n,ink:.006}),i.box(.2,.05,.27,at.teal,...s(.62,.723,-.4),{ry:n+.3}),i.box(.18,.04,.25,at.mustard,...s(.62,.767,-.4),{ry:n-.1})}function gc(i,e,t,n){const s=jl(e,t,n),r={ry:n};i.box(.48,.09,.46,at.dark,...s(0,.47),{ry:n,r:.045}),i.box(.44,.5,.09,at.dark,...s(-.25,.82),{ry:n,r:.045}),i.box(.08,.26,.04,at.steel,...s(-.25,.55),r),i.drum(.035,.035,.34,at.steel,...s(0,.26));for(let o=0;o<5;o++){const a=n+o/5*bn*2;i.box(.05,.045,.28,at.dark,e+Math.sin(a)*.13,.085,t+Math.cos(a)*.13,{ry:a}),i.ball(.035,at.dark,e+Math.sin(a)*.27,.04,t+Math.cos(a)*.27)}}function My(i,e,t,n){const s=jl(e,t,n),r={ry:n};for(const o of[-.4,.4])i.box(.07,1.04,.07,at.steel,...s(0,.52,o),r),i.box(.09,.05,.46,at.dark,...s(0,.03,o),r);i.box(.98,.06,.46,at.top,...s(0,1.07),r),i.box(.38,.025,.26,at.steel,...s(-.02,1.115),r),i.box(.38,.25,.025,at.dark,...s(.13,1.25),{ry:n,rx:0}),i.box(.33,.2,.012,at.screen,...s(.115,1.255),{ry:n,ink:0})}function Oo(i,e,t,n=1){i.drum(.25*n,.17*n,.42*n,at.pot,e,.21*n,t),i.drum(.275*n,.27*n,.07*n,at.pot,e,.43*n,t);const s=Yl(Math.round(Math.abs(e*97+t*31))+3);for(let r=0;r<11;r++){const o=r/11*bn*2+s(),a=.2+s()*.75,c=(.27+s()*.13)*n,l=Math.sin(a)*c;i.leaf(c,r%2?at.leaf:at.leaf2,e+Math.cos(o)*l,(.45+s()*.12)*n+Math.cos(a)*c,t+Math.sin(o)*l,-a,-o)}}function by(i){const s=a=>ql(960,1984,(c,l,h)=>{c.translate(l/2,h/2),c.scale(128,128);const u=(p,_,m,g)=>{c.fillStyle=g,c.beginPath(),c.roundRect(-p/2,-_/2,p,_,m),c.fill()};u(7.5,15.5,.18,"#162548"),u(7.4,15.4,.15,"#334775"),u(6.66,14.74,.06,"#122951"),u(6.56,14.64,.04,"#167f8c"),u(5.18,13.4,0,"#1c9a98"),c.fillStyle="#199292";for(const p of[-1,1])c.fillRect(-a,p*Tt.service,2*a,-p*Tt.service);c.strokeStyle="#fffbda",c.lineWidth=Tt.line;const f=a-Tt.line/2,d=Tt.half-Tt.line/2;c.strokeRect(-f,-d,f*2,d*2);for(const p of[-1,1]){if(c.beginPath(),c.moveTo(-f,p*Tt.service),c.lineTo(f,p*Tt.service),c.moveTo(0,p*Tt.service),c.lineTo(0,p*d),c.stroke(),a>Tt.wide){const _=Tt.wide-Tt.line/2;c.strokeRect(-_,-d,_*2,d*2)}c.save(),c.translate(p*3.51,0),c.rotate(p*bn/2),c.fillStyle="#a1bedc",c.font="600 .18px Fredoka",c.textAlign="center",c.scale(.01,.01),c.font="600 18px Fredoka",c.fillText("4 T H   F L O O R      •      W E L L N E S S",0,6);for(const _ of[-1,1])c.fillRect(_*245-53,-4,106,7);c.restore()}}),r=new vt(new On(7.5,15.5),Wl(new Ut({map:s(Tt.wide),transparent:!0,alphaTest:.5})));r.rotation.x=-bn/2,r.material.transparent=!1,i.add(r);const o={};return a=>{o.false=o.false||r.material.map,r.material.map=o[!!a]=o[!!a]||s(a?3.05:Tt.wide)}}function Sy(i,e){for(const r of[-1,1]){const o=r*Tt.post;e.drum(.042,.05,Tt.top,2371935,o,Tt.top/2,0),e.drum(.049,.049,.12,16760118,o,1.489,0),e.box(.25,.11,.44,2438247,o,.056,0),e.box(.23,.025,.42,16760118,o,.118,0)}const t=new On(Tt.post*2,.76,36,1),n=t.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,n.getY(r)+uf(n.getX(r))-.38);const s=new vt(t,new yi({transparent:!0,depthWrite:!1,side:$t,uniforms:{racket:{value:py(0,0,0)}},vertexShader:`varying vec2 coord;
    void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec2 coord;uniform vec3 racket;
    void main(){
      vec2 s=coord*vec2(144.,18.);
      vec2 grid=abs(fract(s-.5)-.5)/max(fwidth(s),vec2(.01));
      float a=1.-smoothstep(.0,.8,min(grid.x,grid.y));
      float tape=step(.945,coord.y);
      float open=smoothstep(.15,.55,length(gl_FragCoord.xy-racket.xy)/racket.z);
      gl_FragColor=vec4(mix(vec3(.045,.1,.24),vec3(1.,.98,.86),tape),
         mix(.06+.31*a,.97,tape)*mix(.13,1.,open));
    }`}));return s.renderOrder=3,i.add(s),(r,o,a)=>{const c=a.clone().project(r);s.material.uniforms.racket.value.set((c.x+1)*o.width/2,(c.y+1)*o.height/2,o.height*.5*r.projectionMatrix.elements[5]/r.position.distanceTo(a))}}function wy(i){i.background=new je(2435666),i.fog=new Cl(2895704,19,44);const e=new vt(new On(44,40),Wl(new Ut({map:xy()})));e.rotation.x=-bn/2,e.position.y=-.018,i.add(e);const t=by(i),n=Zu(),s=Sy(i,n),r=new vt(new On(26,7.5),new Ut({map:yy(),fog:!1}));r.position.set(0,4.35,-11.5),i.add(r);for(let c=-6;c<=6;c++)n.box(.073,8,.12,4215148,c*2.15,4,-11.39);for(const c of[.64,3.8,7.6])n.box(26,.13,.14,4215148,0,c,-11.34);n.box(26,.67,.3,at.wall,0,.33,-11.27);for(const c of[-1,1]){n.box(.23,9,24,9940411,c*11,4.5,0),n.box(.25,.5,24,5663105,c*10.98,.25,0);for(const l of[-9,-3,3,9])n.box(.47,9,.61,6848922,10.75*c,4.5,l);for(const l of[-6.6,-4.7,-2.8,-.9,1,2.9,4.8,6.7])n.box(.05,.46,1.72,3492990,c*4.3,.27,l),n.box(.06,.046,1.47,9090262,c*4.3,.396,l,{ink:0});for(const l of[1,3,5,7])n.box(1.91,.54,.11,3360629,l*c,.31,-8.32),n.box(1.62,.057,.12,9746130,l*c,.425,-8.32,{ink:0});Oo(n,c*4.55,-7.95,1.35),Oo(n,c*7.9,-1.7,1.36),Oo(n,c*6.8,3.1),mc(n,5.08*c,-4.15,c*bn/2+.24),mc(n,6.4*c,-7.6,c*bn/2-.16),gc(n,6.4*c,-7.6,c*bn/2-.16),My(n,8.35*c,-5.7,-c*.44),gc(n,7.08*c,.47,bn),mc(n,7.08*c,.47,bn);for(let l=0;l<6;l++){const h=-2-l*.72;n.box(.65,1.96,.68,l%3?at.sky:at.teal,9.98*c,.98,h);for(const u of[1.73,1.82])n.box(.03,.034,.35,at.dark,9.644*c,u,h,{ink:0});n.box(.04,.18,.054,at.cream,9.64*c,.94,h+.21)}n.box(2.5,.4,.86,at.coral,c*3.67,.32,-10.07),n.box(2.5,.62,.22,at.coral,c*3.67,.78,-10.41);for(const l of[-1,1])n.box(.21,.6,.87,at.coral,c*3.67+l*1.22,.42,-10.07);Oo(n,c*1.97,-10.25);for(let l=0;l<3;l++)n.drum(.16,.16,1.14,[at.mustard,at.plum,at.teal][l],c*(5.2+.33*l),.16,1.8,{rx:bn/2});n.ball(.48,at.sky,5.83*c,.47,2.99)}n.into(i);const o=[],a=[new URL(""+new URL("worker-a-fsnvh2AF.glb",import.meta.url).href,import.meta.url),new URL(""+new URL("worker-b-BBtwXgTw.glb",import.meta.url).href,import.meta.url)];for(let c=0;c<2;c++){const l=c*2-1,h=[[4.89*l,-3.38],[4.74*l,-1.93]],u={x:5.08*l,z:-4.15,yaw:l*bn/2+.24,head:1.12,seated:!0,path:h,post:h.at(-1),url:a[c].href};o.push(uy(i,new Gl,u,c,{ramp:Xl,mark:()=>new Nn,chair:f=>{const d=Zu();gc(d,0,0,0),d.into(f)}}))}return{clear:s,lines:t,update(c,l,h,u){for(const f of o)f.update(c,performance.now()/1e3,{ball:h,top:u?l:0,rally:l,points:0,live:u,gather:u&&l>=Y.gather})}}}function Ju(i,e){let t=0,n=0;const s=Math.max(...e.hits.map(r=>r.flight.peak));return(r,o,a=0,c=0,l)=>{const h=l?Math.max(-2.6,Math.min(2.6,l.x)):0;if(t+=(-o.root.x*Y.follow+h*.1-t)*(1-Math.exp(-r*Y.damping)),i.aspect<.8){const U=(e.wide||2.59)+.16,C=Math.max(.5,U/Math.hypot(6.2,13.8-4)/i.aspect)*(e.buttons?1.12:1),L=Math.atan2(6.2,13.8-6.7)-Math.atan((e.buttons?.3:.62)*C);n+=(o.root.x*.35+h*.13-n)*(1-Math.exp(-r*Y.damping)),i.fov=2*Math.atan(C)/Dt*(1-c),i.position.set(n,6.2+a,13.8),i.rotation.set(-L,0,0),i.updateProjectionMatrix(),i.updateMatrixWorld();return}const u=Y.cameraY,f=Y.cameraZ+Math.max(0,1-i.aspect)*3,d=i.aspect>1&&globalThis.innerHeight<500,p=d?Math.min(s,3.6):s,_=Math.atan2(Math.max(0,p+.35-u),f-4)/Dt,m=Math.atan2(u,f-7.1)/Dt,g=Math.atan2(3.21,(f-6.7)*i.aspect)/Dt,T=Math.min(Y.pitch,(m-_)*.5);i.fov=Math.max(d?0:Y.fov,2*Math.max(m-T+1.4,T+_+1.4,g))*(1-c),i.position.set(t,u+a,f),i.rotation.set(-T*Dt,0,0),i.updateProjectionMatrix(),i.updateMatrixWorld()}}const Qu=(i,e)=>`<kbd class="mouse" title="${e}"><svg viewBox="0 0 24 34" aria-label="${e}">
  <path class="lit" d="${i==="l"?"M12 2C6 2 2 6 2 12v2h10z":"M12 2c6 0 10 4 10 10v2H12z"}"/>
  <rect x="2" y="2" width="20" height="30" rx="10"/><path d="M2 14h20M12 2v12"/></svg></kbd>`,Ey=`
<div class="hud-shots">
  <div class="pad" data-k="lob"><span>Lob</span><kbd>W</kbd></div>
  <div class="pad" data-k="drop"><span>Drop</span><kbd>A</kbd></div>
  <div class="pad" data-k="smash"><span>Smash</span><kbd>S</kbd></div>
</div>
<div class="hud-sides">
  <div class="pad" data-k="back"><span>Back</span>${Qu("l","Left click or J")}</div>
  <div class="pad" data-k="fore"><span>Fore</span>${Qu("r","Right click or L")}</div>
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
<div class="hud-dot" hidden></div>`;function Ty(i,e){const t=document.createElement("div");t.id="hud",t.hidden=!0,t.innerHTML=Ey,document.body.append(t);const n=R=>t.querySelector(R),s=Object.fromEntries([...t.querySelectorAll(".pad")].map(R=>[R.dataset.k,R])),r=n(".hud-ring"),o=n(".hud-tag"),a=n(".hud-grade"),c=n(".hud-hint"),l=t.querySelectorAll(".hud-aim i"),h=R=>{const y=Ze().copy(R).project(i);return{x:e.clientWidth*(y.x+1)/2,y:e.clientHeight*(1-y.y)/2}},u=(R,y)=>{R.style.left=y.x+"px",R.style.top=y.y+"px"};let f={text:"",until:0,bad:!1,perfect:!1,side:"fore"};const d=n(".hud-guide"),p=n(".hud-fake"),_=n(".hud-dot"),m=n(".hud-high"),g=n(".hud-goal"),T=n(".hud-target"),b=n(".hud-stick"),M=b.querySelector("i"),U={swipe:'<b data-k="lob">↑ High</b><b data-k="smash">↓ Smash</b><b data-k="drop">• Soft</b><b>↔ Aim</b>',tap:"<b>Tap as the ring closes</b>"};let C=null;const L=R=>{R.hidden=!1,R.style.animation="none",R.offsetWidth,R.style.animation=""};return{set on(R){t.hidden=!R},finger(R){u(_,R),L(_)},grade(R,y,{bad:x=!1,perfect:v=!1}={}){f={text:R,side:y||f.side,bad:x,perfect:v,until:performance.now()+850}},update(R,y){var Ae;if(t.hidden)return;const x=y.scheme!=="buttons";t.classList.toggle("gest",x),C!==y.scheme&&(C=y.scheme,d.innerHTML=U[y.scheme]||"");const v=y.stick?y.stick.shot:y.armed;for(const W of d.children)W.classList.toggle("on",!!v&&W.dataset.k===v);if(b.hidden=!y.stick,y.stick){const{from:W,to:ie,shot:ee}=y.stick,J={x:He(W.x,70,innerWidth-70),y:He(W.y,96,innerHeight-96)};u(b,J),M.style.translate=He(ie.x-W.x,-90,90)+"px "+He(ie.y-W.y,-64,64)+"px";for(const fe of b.querySelectorAll("b"))fe.classList.toggle("on",fe.dataset.k===ee)}const w=R.p&&h(R.p);if(m.hidden=!w||w.y>0,m.hidden||(m.style.left=He(w.x,20,e.clientWidth-20)+"px"),g.hidden=!y.goal,y.goal){const{x:W,z:ie}=y.goal,ee=h(Ze(W,.02,ie)),J=h(Ze(W+.75,.02,ie));u(g,ee),g.style.setProperty("--w",Math.max(52,Math.abs(J.x-ee.x)*2).toFixed(0)+"px")}for(const W in s)s[W].classList.toggle("teach",!!((Ae=y.teach)!=null&&Ae.includes(W)));if(T.hidden=!y.target,y.target){const{x:W,z:ie,name:ee,style:J}=y.target,fe=h(Ze(W,.02,ie)),ge=h(Ze(W+.5,.02,ie));u(T,fe),T.style.setProperty("--w",Math.max(34,Math.abs(ge.x-fe.x)*2).toFixed(0)+"px"),T.dataset.k=J,T.firstChild.textContent=ee}const S=y.pending,D=S&&S.k===0&&!S.serve,P=D?S.t-y.now:0,F=D?S.sfx==="-bh"?"back":"fore":null,z=D&&S.zone==="over";for(const[W,ie]of Object.entries(s))ie.classList.toggle("armed",W===y.armed),ie.classList.toggle("held",W===y.held),ie.classList.toggle("ready",W==="smash"&&z&&y.armed!=="smash");const k=y.stick?y.stick.shot==="smash":y.armed==="smash",j=z&&k&&!y.faked&&P<ra.early&&P>ra.late;s.drop.classList.toggle("fake",j),s.drop.querySelector("span").textContent=j?"Fake!":"Drop",p.hidden=!(j&&y.scheme==="swipe");const se=Math.abs(y.aim)<.2?0:Math.sign(y.aim);for(const W of l)W.classList.toggle("on",+W.dataset.a===se);n(".hud-aim em").textContent=se<0?"Left":se>0?"Right":"Middle";const oe=D&&P<.8&&P>0&&!S.impossible;if(r.hidden=!oe,oe&&(u(r,h(R.p)),r.style.setProperty("--size",(34+76*He(P/.8)).toFixed(1)+"px"),r.classList.toggle("now",P<.09),r.classList.toggle("fake",j)),o.hidden=!D||P<=0||x&&S.zone!=="over"&&!S.impossible,!o.hidden){const W=h(Ze(S.p.x,.02,S.p.z));W.y=Math.min(W.y,e.clientHeight-78),y.you&&Math.abs(W.x-y.you.x)<80&&Math.abs(W.y-y.you.y)<30&&(W.y=y.you.y-74),u(o,W),o.textContent=S.impossible?"Too far":S.zone==="over"?"Overhead":F==="back"?"Back":"Fore"}for(const W of["back","fore"])s[W].classList.toggle("call",D&&S.zone!=="over"&&F===W&&!S.press&&P>0);const de=f.until-performance.now();if(a.hidden=de<=0,de>0){const W=(x?d:s[f.side]).getBoundingClientRect();u(a,{x:W.left+W.width/2,y:W.top-(x?12:18)}),a.textContent=f.text,a.classList.toggle("perfect",f.perfect),a.classList.toggle("bad",f.bad),a.style.opacity=He(de/200)}c.hidden=!y.waiting,y.waiting&&(c.textContent=y.scheme==="swipe"?"Your serve: tap, or drag up for high":y.scheme==="tap"?"Your serve: tap anywhere":y.armed==="lob"?"High serve: press Back or Fore":"Your serve: Back or Fore (Lob first for high)")}}}const aa={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},ed="ob-tips",Sf="ob-played",ml=()=>+aa.get(Sf)||0,Ay=()=>aa.set(Sf,ml()+1),td=(i,e)=>`<div class="team ${i}">
  <div class="row"><span class="name"></span><span class="serve" aria-hidden="true"></span><b>0</b></div>
  <div class="pips" aria-hidden="true">${"<i></i>".repeat(e)}</div></div>`;function Ry(i,e,t,{touch:n=!1,target:s=11}={}){const r=Math.min(15,s),o=document.createElement("div");o.id="court-hud",o.hidden=!0,o.innerHTML=`<div id="me" hidden><b>You</b></div>
  <div id="me-head" aria-hidden="true" hidden><i></i></div>
  <div id="scoreboard">${td("us",r)}<div id="rally"><b>0</b><span>rally</span></div>${td("them",r)}</div>
  <div id="msg" role="status"><h2></h2><p></p></div>
  <div id="keys"></div>`,document.body.append(o);const a=R=>o.querySelector(R),c=a("#me"),l=a("#me-head"),h=a("#msg"),u=a("#rally"),f=a("#keys"),d=[".us",".them"].map(R=>a(R)),p=new vt(new ar(.34,.43,48),new Ut({color:7130367,transparent:!0,opacity:.9,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.renderOrder=2,p.visible=!1,i.add(p);const _=new H,m=(R,y,x)=>(_.set(R,y,x).project(e),{x:t.clientWidth*(_.x+1)/2,y:t.clientHeight*(1-_.y)/2});let g=0,T=0,b=0,M=!1;const U=[null,null],C=()=>{f.innerHTML=M?"Start · pause<br>LB back · RB fore<br>Y lob · X drop · A smash":"P · pause and menu<br>H · shuttle guides<br>M · sound",f.hidden=n||ml()>=3};C();const L=(R,y="",x="",v=2.2)=>{b=performance.now(),h.querySelector("h2").textContent=R,h.querySelector("p").textContent=y,h.className="on "+x,clearTimeout(T),T=setTimeout(()=>h.classList.remove("on"),v*1e3)};return{say:L,tip(R,y,x,v="",w=2.6){const S=(aa.get(ed)||"").split(",");S.includes(R)||performance.now()-b<3e3||(aa.set(ed,[...S.filter(Boolean),R].join(",")),L(y,x,v,w+(ml()<3?.8:0)))},pad(R){M=R,C()},set on(R){o.hidden=!R,R||(p.visible=!1)},match({names:R}){d.forEach((y,x)=>y.querySelector(".name").textContent=R[x]),U.fill(null),g=-1,h.className="",C()},score(R,y){d.forEach((x,v)=>{if(x.classList.toggle("serving",y===v),U[v]===R[v])return;const w=x.querySelector("b");w.textContent=R[v],U[v]!==null&&(w.classList.remove("flip"),w.offsetWidth,w.classList.add("flip")),U[v]=R[v],x.querySelectorAll(".pips i").forEach((S,D)=>S.classList.toggle("on",D<R[v]))})},rally(R){if(R===g)return;g=R;const y=u.querySelector("b");y.textContent=R,y.style.color=R>11?"var(--bad-ink)":R>5?"var(--warn-ink)":"",u.classList.remove("bump"),u.offsetWidth,u.classList.add("bump")},you(R){if(c.hidden=p.visible=!R,c.hidden=!R,p.visible=!!R,l.hidden=!R||!R.between,!R)return;p.position.set(R.x,.012,R.z),p.material.opacity=R.mine?.95:.45;const y=t.clientWidth,x=t.clientHeight,v=m(R.x,0,R.z),w=Math.max(v.y,...R.feet.map(P=>m(P.x,0,P.z).y)),S=He(v.x,44,y-44),D=Math.min(w+12,x-(n?64:92));if(c.style.transform=`translate(${S}px, ${D}px) translateX(-50%)`,c.classList.toggle("waiting",!R.mine),R.between&&R.head){const P=m(R.head.x,R.head.y+.32,R.head.z);l.style.transform=`translate(${P.x}px, ${P.y}px)`}return{x:S,y:D}}}}const Kn={vikram:{name:"Vikram",word:"Steady",line:"IT desk. Has never missed a lunch break."},meena:{name:"Meena",word:"Quick",line:"Finance. Closes the books and the rally."},callum:{name:"Callum",word:"Strong",line:"Sales. Hits everything like a quarter end."},keiko:{name:"Keiko",word:"Tricky",line:"Design. Looks left, goes right."}},ui=Object.keys(Kn),Cy={vikram:new URL(""+new URL("vikram-DxwhJU8w.glb",import.meta.url).href,import.meta.url),meena:new URL(""+new URL("meena-BWVdFtUi.glb",import.meta.url).href,import.meta.url),callum:new URL(""+new URL("callum-CuQIEV84.glb",import.meta.url).href,import.meta.url),keiko:new URL(""+new URL("keiko-DgRWY1jm.glb",import.meta.url).href,import.meta.url)},ko={get(i){try{return localStorage.getItem(i)}catch{return null}},set(i,e){try{localStorage.setItem(i,e)}catch{}}},nd="ob-settings";function Ly(i){const e=matchMedia("(prefers-reduced-motion: reduce)").matches,t={controls:ko.get("ob-controls")||(i?"swipe":"buttons"),level:"tough",speed:1,sound:!0,fx:!e,aids:!0,buzz:!0,text:"normal",motion:e?"calm":"full",mode:"singles",you:"vikram",partner:"keiko",opponent:"callum"};let n={};try{n=JSON.parse(ko.get(nd))||{}}catch{}const s={...t,...n};for(const r of["you","partner","opponent"])Kn[s[r]]||(s[r]=t[r]);return s.save=()=>{ko.set(nd,JSON.stringify(s)),ko.set("ob-controls",s.controls)},s}async function Py(i){const e=new Yd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});e.setSize(200,200);const t=new Jr(new Uint8Array([165,215,255]),3,1,sr);t.needsUpdate=!0;for(const n of ui)try{const s=new jd;s.add(new al(15134200,5654330,1));const r=new Bl(16773856,1.8);r.position.set(-1.5,3,2.5),s.add(r);const o=(await new Gl().loadAsync(Cy[n].href)).scene;let a=null;o.traverse(h=>{if(h.isBone&&h.name==="head"&&(a=h),h.isMesh){const u=h.material.map;u&&(h.material=new ga({map:u,gradientMap:t,emissive:16777215,emissiveMap:u,emissiveIntensity:.18})),h.frustumCulled=!1}}),s.add(o),o.updateMatrixWorld(!0);const c=a.getWorldPosition(new H),l=new rn(22,1,.1,10);l.position.set(c.x+.25,c.y+.08,c.z+1.5),l.lookAt(c.x,c.y+.02,c.z),e.render(s,l),i(n,e.domElement.toDataURL())}catch(s){console.warn("No portrait for "+n,s)}e.dispose(),e.forceContextLoss()}const id=`<svg class="racket" viewBox="0 0 196 291" aria-hidden="true">
<g stroke="#1b2049" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
<path d="M70 158 88 188H108L126 158" fill="#ff6d4a"/>
<rect x="90" y="182" width="16" height="46" fill="#c3cbe0"/>
<rect x="84" y="222" width="28" height="62" rx="9" fill="#ff8a6e"/>
<path d="M84 238l28-10M84 254l28-10M84 270l28-10" stroke-width="4" fill="none"/>
<ellipse cx="98" cy="86" rx="88" ry="80" fill="#ff6d4a"/>
<ellipse cx="98" cy="86" rx="70" ry="62" fill="#2f54c9"/>
</g>
<g stroke="#fff6e3" stroke-width="2" opacity=".45">
<path d="M44 46V126M62 31V141M80 26V146M98 24V148M116 26V146M134 31V141M152 46V126M36 52H160M30 70H166M28 88H168M30 106H166M38 122H158"/>
</g></svg>`,sd='<svg viewBox="0 0 56 60" aria-hidden="true"><g fill="#fff6e3" stroke="#1b2049" stroke-width="3.3" stroke-linejoin="round"><path d="M7 35 14 4 25 10 34 8 39 17 51 20 24 47Z"/><path d="M14 37 25 10M19 41 39 17M6 38 24 48"/><path fill="#ffd23f" d="M8 33C-9 49 14 66 25 45Z"/></g></svg>',rd=i=>`<svg viewBox="0 0 52 36" aria-hidden="true"><rect x="9" y="6" width="34" height="24" rx="3" fill="#1f7f79"/><path d="M26 4 V32" stroke="#fff6e3"/>${i}</svg>`,Fs=(i,e,t)=>`<circle cx="${i}" cy="${e}" r="4.5" fill="${t}"/>`,Iy=[["controls","Controls",[["swipe","Swipe"],["tap","One tap"],["buttons","Buttons"]]],["speed","Game speed",[[.85,"Relaxed"],[1,"Normal"]]],["sound","Sound",[[!0,"On"],[!1,"Off"]]],["fx","Crowd and impacts",[[!0,"On"],[!1,"Off"]]],["aids","Shuttle guides",[[!0,"On"],[!1,"Off"]]],["buzz","Vibration",[[!0,"On"],[!1,"Off"]],"touch"],["text","Text size",[["normal","Normal"],["large","Large"]]],["motion","Motion",[["full","Full"],["calm","Reduced"]]]],Dy={swipe:"<b>Swipe:</b> one thumb, anywhere. Hold and drag: up is high, down smashes, level is soft. Left or right aims. Let go as the ring closes.",tap:"<b>One tap:</b> the shot is chosen for you. Tap as the ring closes; tap left, middle or right to aim.",buttons:"<b>Buttons:</b> Back or Fore to swing, held and let go as the ring closes. Lob, Drop and Smash load the next shot."},Uy=i=>`
<h3>The game</h3><div class="grid">
<div class="card"><b>First to 11</b>Win by two. Every rally scores, and the winner of it serves next.</div>
<div class="card" style="--c:var(--ok)"><b>In or out</b>The shuttle must clear the net and land inside the lines. Let a long one drop.</div>
<div class="card" style="--c:var(--gold)"><b>Your feet</b>They move on their own. You choose the shot, the side and the moment.</div></div>
<h3>Your shots</h3><div class="grid">
<div class="card"><b>Lob</b>High and deep. Buys time and pushes them back.</div>
<div class="card" style="--c:var(--ok)"><b>Drop</b>Soft, just over the net. Best when they are deep.</div>
<div class="card" style="--c:var(--bad)"><b>Smash</b>Only from a high shuttle. Wait for a proper one and you jump.</div>
<div class="card" style="--c:var(--gold)"><b>Fake</b>Load a smash, then switch to Drop just before you hit. They brace, you tap it short.</div></div>
<h3>Controls</h3><div class="grid">${i?`
<div class="card"><b>Swipe</b>Hold and drag anywhere: up high, down smash, level soft, sideways to aim. Lift as the ring closes.</div>
<div class="card"><b>One tap</b>Tap as the ring closes. The shot is chosen for you.</div>
<div class="card"><b>Buttons</b>Hold Back or Fore, slide to aim, let go on the ring.</div>`:`
<div class="card"><b>Mouse</b>Left click backhand, right click forehand. Hold, let go as the ring closes. Point to aim.</div>
<div class="card"><b>Keys</b>W lob, A drop, S smash. J and L swing, arrows aim. P pause, H guides, M sound.</div>
<div class="card"><b>Controller</b>LB back, RB fore, Y lob, X drop, A smash, Start pause.</div>`}</div>`;function Ny(i,{touch:e=!1,win:t=11,actions:n,games:s=null}){const r=document.getElementById("panel"),o=document.getElementById("hop"),a={},c=v=>`<img data-face="${v}" ${a[v]?`src="${a[v]}"`:""} alt="">`;o.innerHTML=`<i>${sd}</i>`,r.innerHTML=`
<section class="screen" data-screen="home" hidden>
  <div class="logo"><div class="tape">Lunch break, 4th floor</div>
    <h1 class="word">${sd}<span><small>Office</small>Badminton!</span></h1>
    <p>Your feet move on their own. You pick the shot, the side and the moment.</p></div>
  ${s?`<a class="back-games button-tag" href="${s}">‹ Office Games</a>`:""}
  <div class="things">
    <button type="button" class="thing paddle primary" data-do="select">${id}<span class="label">Play</span></button>
    <div class="pile">
      <button type="button" class="thing note" data-do="learn"><span class="label">Learn to play</span><small>2 minutes, by doing</small></button>
      <button type="button" class="thing wboard" data-do="watch"><svg viewBox="0 0 54 36" aria-hidden="true"><path d="M4 18Q27-4 50 18Q27 40 4 18Z"/><circle cx="27" cy="18" r="7"/></svg>Watch</button>
      <button type="button" class="thing wboard" data-do="help"><svg viewBox="0 0 54 36" aria-hidden="true"><path d="M13 9 H41 L50 29 H4 Z M10 19 H44 M27 9 V29"/></svg>Rules</button>
      <button type="button" class="thing clip" data-do="settings"><svg viewBox="0 0 44 38" aria-hidden="true"><path d="M5 8 H39 M5 19 H39 M5 30 H39" fill="none"/><circle cx="29" cy="8" r="5"/><circle cx="14" cy="19" r="5"/><circle cx="25" cy="30" r="5"/></svg>Settings</button>
    </div>
  </div>
  <div class="nameplate"><span></span></div>
  <div class="by"><img src="./ui/studio-mark.png" width="219" height="220" alt="">Ultimate<br>Pudding</div>
</section>

<section class="screen" data-screen="select" hidden>
  <div id="s-roster" role="group" aria-label="Your player"></div>
  <div class="desk">
    <h2 class="tape">Who plays?</h2>
    <div class="toggle" id="s-mode" role="group" aria-label="Match type">
      <button type="button" data-mode="singles">${rd(Fs(6,18,"#6cccff")+Fs(46,18,"#ff6d4a"))}Singles</button>
      <button type="button" data-mode="doubles">${rd(Fs(6,11,"#6cccff")+Fs(6,25,"#6cccff")+Fs(46,11,"#ff6d4a")+Fs(46,25,"#ff6d4a"))}Doubles</button></div>
    <div id="s-card" aria-live="polite"><div id="s-name"></div><em id="s-word"></em><p id="s-line"></p></div>
    <div class="snaps"><h3 id="s-role"></h3><div id="s-others" role="group" aria-labelledby="s-role"></div><p id="s-versus"></p></div>
    <div class="serve-up"><div class="side">
      <h3 id="s-hard">How tough?</h3>
      <div id="s-rivals" role="group" aria-labelledby="s-hard"><button type="button" data-level="friendly">Friendly</button><button type="button" data-level="tough">Tough</button><button type="button" data-level="ruthless">Ruthless</button></div>
      <button type="button" class="tag" data-do="home">Back</button></div>
      <button type="button" class="thing paddle primary" data-do="start">${id}<span class="label">Start match</span></button></div>
  </div>
</section>

<section class="screen" data-screen="pause" hidden>
  <div class="hanger"><div class="sign"><h2>Paused</h2><p>Gone for coffee</p>
    <div class="stack">
      <button type="button" class="primary plain" data-do="resume">Resume</button>
      <button type="button" class="plain" data-do="settings">Settings</button>
      <button type="button" class="plain" data-do="help">Rules</button>
      <button type="button" class="plain" data-do="quit">Main menu</button></div></div></div>
</section>

<section class="screen" data-screen="result" hidden>
  <div class="gazette">
    <div class="masthead">The Lunch Break Times</div>
    <div class="dateline"><span>4th floor edition</span><span>Free with coffee</span></div>
    <h2 id="r-title"></h2>
    <div class="shot"><img id="r-face" alt=""><div><b id="r-score"></b><span id="r-line"></span></div></div>
    <div class="stack">
      <button type="button" class="primary" data-do="start">Play again</button>
      <button type="button" class="plain" data-do="select">Change players</button>
      <button type="button" class="plain" data-do="quit">Main menu</button></div>
  </div>
</section>

<section class="screen" data-screen="learned" hidden>
  <div class="diploma">
    <div class="kicker">Certificate of lunch break readiness</div>
    <h2 id="l-title">You’re ready</h2><b id="l-name"></b>
    <p id="l-line">Read the ring. Pick your shot. Smash the high ones.</p>
    <div class="stack" style="margin-top:18px">
      <button type="button" class="primary" data-do="select">Play a match</button>
      <button type="button" class="plain" data-do="learn">Practise again</button>
      <button type="button" class="plain" data-do="quit">Main menu</button></div>
  </div>
</section>

<section class="screen" data-screen="settings" hidden>
  <div class="sheet"><div class="clipboard"><div class="page">
    <button type="button" class="primary back" data-do="back">Done</button>
    <h2 class="head">Settings</h2>
    <div id="settings">${Iy.map(([v,w,S,D])=>D==="touch"&&!e?"":`
      <div class="option"><span>${w}</span><div role="group" aria-label="${w}">${S.map(([P,F])=>`<button type="button" data-set="${v}" data-value='${JSON.stringify(P)}'>${F}</button>`).join("")}</div></div>`).join("")}
      <p id="s-how"></p></div>
  </div></div></div>
</section>

<section class="screen" data-screen="help" hidden>
  <div class="sheet"><div class="whiteboard">
    <button type="button" class="primary back" data-do="back">Done</button>
    <h2 class="head">Rules</h2>${Uy(e)}
  </div></div>
</section>`;const l=v=>r.querySelector(v);let h=null,u="home",f=0;function d(){var P,F,z,k;const v=i.mode==="doubles";l(".nameplate span").textContent=Kn[i.you].name;for(const j of r.querySelectorAll("#s-roster .tile"))j.setAttribute("aria-pressed",j.dataset.id===i.you);for(const j of r.querySelectorAll("#s-mode button"))j.setAttribute("aria-pressed",j.dataset.mode===i.mode);for(const j of r.querySelectorAll("#s-rivals button"))j.setAttribute("aria-pressed",j.dataset.level===i.level);for(const j of r.querySelectorAll("[data-set]"))j.setAttribute("aria-pressed",JSON.parse(j.dataset.value)===i[j.dataset.set]);l("#s-how").innerHTML=Dy[i.controls];const w=Kn[i.you];l("#s-name").textContent=w.name,l("#s-word").textContent=w.word,l("#s-line").textContent=w.line,l("#s-role").textContent=v?"Your partner":"Your opponent";const S=v?"partner":"opponent",D=(z=(F=(P=document.activeElement)==null?void 0:P.closest)==null?void 0:F.call(P,"#s-others button"))==null?void 0:z.dataset.id;l("#s-others").innerHTML=ui.filter(j=>j!==i.you).map(j=>`<button type="button" class="them" data-slot="${S}" data-id="${j}" aria-pressed="${i[S]===j}">${c(j)}<span><b>${Kn[j].name}</b><span>${Kn[j].word}</span></span></button>`).join(""),D&&((k=l(`#s-others [data-id="${D}"]`))==null||k.focus({preventScroll:!0})),l("#s-versus").textContent=v?"Against you: "+ui.filter(j=>j!==i.you&&j!==i.partner).map(j=>Kn[j].name).join(" and "):""}l("#s-roster").innerHTML=ui.map(v=>`<button type="button" class="tile" data-slot="you" data-id="${v}">
    <span class="pass">Staff pass</span>${c(v)}<b>${Kn[v].name}</b><em>${Kn[v].word}</em><i class="bars" aria-hidden="true"></i></button>`).join("");function p(){const v=()=>ui.filter(w=>w!==i.you);for(const w of["partner","opponent"])i[w]===i.you&&(i[w]=v()[0])}let _=null;function m(v){if(!v||v.closest(".sheet")||!v.getClientRects().length){o.classList.remove("on"),_=null;return}const w=v.getBoundingClientRect(),S=v.classList.contains("paddle"),D=S&&!!v.closest(".serve-up"),P=v.matches(".thing,.tile,.them"),F=D?w.left+w.width*.94:P?w.left+w.width/2:w.left+3,z=D?w.top+w.height*.26:P?w.top+(S?w.height*.07:4):w.top+w.height/2+15,k=o.classList.contains("on")&&_!==v?o.dataset.at.split(",").map(Number):null;o.getAnimations().forEach(j=>j.cancel()),o.dataset.at=[F,z],o.style.transform=`translate(${F}px, ${z}px)`,o.classList.add("on"),k&&i.motion!=="calm"&&o.animate([{transform:`translate(${k[0]}px, ${k[1]}px)`,easing:"ease-out"},{transform:`translate(${(k[0]+F)/2}px, ${Math.max(34,Math.min(k[1],z)-70)}px)`,easing:"ease-in"},{transform:`translate(${F}px, ${z}px)`}],{duration:340}),_=v}let g=0;const T=()=>{clearTimeout(g),o.classList.remove("on"),g=setTimeout(()=>{h&&m(r.querySelector(`[data-screen="${h}"] .primary`))},520)},b=v=>{const w=v.target.closest("button");w&&w!==_&&performance.now()-f>520&&m(w)};r.addEventListener("pointerover",b),r.addEventListener("focusin",b),addEventListener("resize",()=>{_&&h&&m(_)});function M(v){var w,S;if(v!==h){(v==="settings"||v==="help")&&h!=="settings"&&h!=="help"&&(u=h||"home"),h=v,f=performance.now(),r.hidden=!1,r.scrollTop=0;for(const D of r.querySelectorAll(".screen"))D.hidden=D.dataset.screen!==v;document.body.classList.add("in-menu"),document.body.classList.toggle("paused-menu",v==="pause"||(v==="settings"||v==="help")&&u==="pause"),p(),d(),T(),(w=l(`[data-screen="${v}"] .primary`))==null||w.focus({preventScroll:!0}),(S=n.shown)==null||S.call(n,v)}}function U(){var v,w;h=null,r.hidden=!0,clearTimeout(g),o.classList.remove("on"),document.body.classList.remove("in-menu","paused-menu"),(w=(v=document.activeElement)==null?void 0:v.blur)==null||w.call(v)}const C=()=>{if(h==="settings"||h==="help"){u==="closed"?U():M(u);return}if(h==="select"){M("home");return}h==="pause"&&n.resume()};r.addEventListener("click",v=>{var se;const w=v.target.closest("button");if(!w)return;n.blip();const{do:S,mode:D,level:P,set:F,value:z,slot:k,id:j}=w.dataset;if(F){i[F]=JSON.parse(z),i.save(),d(),n.changed(F);return}if(D){i.mode=D,i.save(),d();return}if(P){i.level=P,i.save(),d();return}if(k){i[k]=j,p(),i.save(),d();return}if(S==="back"){C();return}if(S==="home"||S==="select"||S==="settings"||S==="help"){M(S);return}S==="start"?n.play():(se=n[S])==null||se.call(n)}),addEventListener("keydown",v=>{if(h){if(v.code==="Escape"||v.code==="KeyP"&&h==="pause"){v.preventDefault(),v.stopImmediatePropagation(),C();return}h==="select"&&(v.code==="ArrowLeft"||v.code==="ArrowRight")&&(v.preventDefault(),i.you=ui[(ui.indexOf(i.you)+(v.code==="ArrowRight"?1:ui.length-1))%ui.length],p(),i.save(),d(),l(`#s-roster [data-id="${i.you}"]`).focus())}},!0);const L=[];let R=0;function y(v,w){const S=[...r.querySelectorAll("button,a[href]")].filter(se=>se.getClientRects().length);if(!S.length)return;const D=document.activeElement;if(!S.includes(D)){(S.find(se=>se.matches(".primary"))||S[0]).focus();return}const P=D.getBoundingClientRect(),F=P.left+P.width/2,z=P.top+P.height/2;let k=null,j=1/0;for(const se of S){if(se===D)continue;const oe=se.getBoundingClientRect(),de=oe.left+oe.width/2-F,Ae=oe.top+oe.height/2-z,W=de*v+Ae*w,ie=Math.abs(de*w-Ae*v);W<=2||W+ie*2.2<j&&(j=W+ie*2.2,k=se)}k==null||k.focus(),k==null||k.scrollIntoView({block:"nearest"})}function x(){var k,j,se;const v=(k=navigator.getGamepads)==null?void 0:k.call(navigator).find(Boolean);if(!v)return;const w=v.axes[0]||0,S=v.axes[1]||0,D=oe=>{var de;return!!((de=v.buttons[oe])!=null&&de.pressed)},P=[D(0),D(1),D(9),D(12)||S<-.55,D(13)||S>.55,D(14)||w<-.55,D(15)||w>.55],F=oe=>P[oe]&&!L[oe],z=h;if(z){const oe=performance.now(),de=[[3,0,-1],[4,0,1],[5,-1,0],[6,1,0]];for(const[Ae,W,ie]of de)(F(Ae)||P[Ae]&&oe>R)&&(y(W,ie),R=oe+(F(Ae)?380:160));F(0)?(se=(j=document.activeElement)==null?void 0:j.click)==null||se.call(j):F(1)?C():F(2)&&(z==="pause"||z==="settings"||z==="help")&&n.resume()}P.forEach((oe,de)=>{L[de]=oe})}return Py((v,w)=>{a[v]=w;for(const S of r.querySelectorAll(`img[data-face="${v}"]`))S.src=w;l("#r-face").dataset.id===v&&(l("#r-face").src=w)}),{show:M,hide:U,pad:x,get screen(){return h},get open(){return!!h},paint:d,result({title:v,score:w,line:S,face:D}){l("#r-title").textContent=v,l("#r-score").textContent=w,l("#r-line").textContent=S,l("#r-face").dataset.id=D,a[D]&&(l("#r-face").src=a[D]),M("result")},learned(v){l("#l-title").textContent=v?"Lesson skipped":"You’re ready",l("#l-name").textContent=Kn[i.you].name,l("#l-line").textContent=v?"Learn to play is on the front page whenever you like.":"Read the ring. Pick your shot. Smash the high ones.",M("learned")}}}const Fy=i=>i==="smash"?"smash":/lift|lob/.test(i)?"lob":i==="drop"?"drop":null,Oy=i=>i.endsWith("-bh")?"back":"fore",od=(i,e)=>`<kbd class="mouse" title="${e}"><svg viewBox="0 0 24 34" aria-label="${e}">
  <path class="lit" d="${i==="l"?"M12 2C6 2 2 6 2 12v2h10z":"M12 2c6 0 10 4 10 10v2H12z"}"/>
  <rect x="2" y="2" width="20" height="30" rx="10"/><path d="M2 14h20M12 2v12"/></svg></kbd>`,ky=`
<div class="hud-score"><b>YOU <i class="hud-you">0</i></b><span>–</span><b class="rival"><i class="hud-rival">0</i> RIVAL</b><small>Shot <i class="hud-n">0</i></small></div>
<div class="hud-shots">
  <div class="pad" data-k="lob"><span>Lob</span><kbd>W</kbd></div>
  <div class="pad" data-k="drop"><span>Drop</span><kbd>A</kbd></div>
  <div class="pad" data-k="smash"><span>Smash</span><kbd>S</kbd></div>
</div>
<div class="hud-sides">
  <div class="pad" data-k="back"><span>Back</span>${od("l","Left click or J")}</div>
  <div class="pad" data-k="fore"><span>Fore</span>${od("r","Right click or L")}</div>
</div>
<div class="hud-aim"><i data-a="-1">◀</i><em>Aim</em><i data-a="1">▶</i></div>
<div class="hud-ring"></div>
<div class="hud-tag"></div>
<div class="hud-grade"></div>
<div class="hud-touch"></div><div class="hud-touch"></div>`;function By(i,e){const t=document.createElement("div");t.id="hud-watch",t.hidden=!0,t.innerHTML=ky,document.body.append(t);const n=p=>t.querySelector(p),s=Object.fromEntries([...t.querySelectorAll(".pad")].map(p=>[p.dataset.k,p])),r=n(".hud-ring"),o=n(".hud-tag"),a=n(".hud-grade"),c=t.querySelectorAll(".hud-touch"),l=t.querySelectorAll(".hud-aim i"),h=n(".hud-n"),u=p=>{const _=Ze().copy(p).project(i);return{x:e.clientWidth*(_.x+1)/2,y:e.clientHeight*(1-_.y)/2}},f=(p,_)=>{p.style.left=_.x+"px",p.style.top=_.y+"px"};function d(p,_,m){if(p.hidden=!_,!_)return;const g=_.getBoundingClientRect();f(p,{x:g.left+g.width*.55,y:g.top+g.height*.55}),p.style.setProperty("--ripple",He(m/.3).toFixed(2))}return{set on(p){t.hidden=!p},update(p,_,m,g){if(t.hidden)return;const{pose:T,h:b}=p.players[0],M=T.t,U={dt:b.lead??1},C=-Math.min(.8,U.dt*.85),L=-Math.min(.46,U.dt*.62),R=Fy(b.style),y=Oy(b.name),x=R&&M>=C&&M<.04,v=!!b.style&&M>=L&&M<-.008,w=!!b.style&&M>=-.008&&M<.55,S=b.style&&b.start.y>2.2&&M>=C-.1&&M<0;for(const[F,z]of Object.entries(s))z.classList.toggle("armed",x&&F===R),z.classList.toggle("down",v&&F===y||x&&F===R&&M<C+.16),z.classList.toggle("ready",F==="smash"&&S);d(c[0],x&&M<C+.2?s[R]:null,M-C),d(c[1],v?s[y]:null,M-L);const D=v||w&&M<.2?b.flight.landing.x>.7?1:b.flight.landing.x<-.7?-1:0:null;for(const F of l)F.classList.toggle("on",D!==null&&D!==0&&+F.dataset.a===D);n(".hud-aim em").textContent=D===0?"Middle":D===null?"Aim":D>0?"Right":"Left";const P=!!b.style&&M>=C&&M<0;if(r.hidden=!P,P){f(r,u(p.p));const F=He(M/C);r.style.setProperty("--size",(34+76*F).toFixed(1)+"px"),r.classList.toggle("now",M>-.09)}if(o.hidden=!P,P){const F=u(Ze(b.start.x,.02,b.start.z));F.y=Math.min(F.y,e.clientHeight-78),f(o,F),o.textContent=y==="back"?"Back":"Fore"}if(a.hidden=!w,w){const F=s[y].getBoundingClientRect();f(a,{x:F.left+F.width/2,y:F.top-18}),a.textContent=b.grade??(b.perfect?"Perfect":"Good"),a.classList.toggle("perfect",!!b.perfect),a.classList.toggle("bad",!!b.grade),a.style.opacity=He((.55-M)/.2)}h.textContent=m,n(".hud-you").textContent=g[0],n(".hud-rival").textContent=g[1]}}}const ad=34,cd=90,zy=i=>i<-ad?"lob":i>ad?"smash":"drop",ld=(i,e)=>Math.abs(i)<10?0:He(i/e,-1,1);function Hy({press:i,release:e,shot:t,aim:n,pause:s,active:r,scheme:o,start:a,drag:c,gesture:l}){const h={KeyJ:"back",KeyL:"fore"},u={KeyW:"lob",KeyA:"drop",KeyS:"smash",Space:"smash"},f={0:"back",2:"fore"};let d=0,p=0,_=0,m=0,g="mouse";const T=()=>g==="pad"?_:g==="key"?p:g==="touch"?m:d,b=()=>n(T()),M=w=>w<-.28?-1:w>.28?1:0,U=w=>M(2*w/innerWidth-1),C=w=>{const S=(2*w/innerWidth-1)*1.6;return Math.abs(S)<.14?0:He(S,-1,1)},L=w=>w.target.closest("button,a,input,select,summary,details,#menu");addEventListener("keydown",w=>{!r()||w.target.matches("input")||(h[w.code]?(w.repeat||i(h[w.code],T()),w.preventDefault()):u[w.code]?(w.repeat||t(u[w.code]),w.preventDefault()):w.code==="ArrowLeft"||w.code==="ArrowRight"?(p=w.code==="ArrowLeft"?-1:1,g="key",b(),w.preventDefault()):w.code==="ArrowDown"||w.code==="ArrowUp"?(p=0,g="key",b(),w.preventDefault()):!w.repeat&&(w.code==="KeyP"||w.code==="Escape")&&(s(),w.preventDefault()))}),addEventListener("keyup",w=>{h[w.code]&&e(h[w.code],T())}),addEventListener("mousemove",w=>{g==="touch"||o()!=="buttons"||(d=C(w.clientX),g="mouse",b())});let R="mouse";addEventListener("pointerdown",w=>{R=w.pointerType},!0),addEventListener("mousedown",w=>{o()!=="buttons"||R!=="mouse"||!r()||L(w)||(g="mouse",d=C(w.clientX),f[w.button]?i(f[w.button],T()):w.button===1&&t("drop"),w.preventDefault())}),addEventListener("mouseup",w=>{o()==="buttons"&&R==="mouse"&&f[w.button]&&e(f[w.button],T())}),addEventListener("wheel",w=>{r()&&w.deltaY&&o()==="buttons"&&t(w.deltaY<0?"lob":"smash")},{passive:!0}),addEventListener("contextmenu",w=>{r()&&w.preventDefault()});const y=new Map;addEventListener("pointerdown",w=>{if(!r())return;if(o()!=="buttons"){if(L(w)||w.button>0)return;w.preventDefault();const P={x:w.clientX,y:w.clientY};if(o()==="tap"){g="touch",m=U(w.clientX),a(m,P),l(null,m);return}if([...y.values()].some(F=>F.stick))return;g="touch",m=0,y.set(w.pointerId,{stick:!0,x:w.clientX,y:w.clientY,shot:"drop"}),a(0,P),c("drop",0,P,P);return}if(w.pointerType==="mouse")return;const S=w.target.closest("#hud .pad");if(!S)return;w.preventDefault();const D=S.dataset.k;D==="back"||D==="fore"?(g="touch",m=0,y.set(w.pointerId,{k:D,x:w.clientX}),i(D,0)):t(D)}),addEventListener("pointermove",w=>{const S=y.get(w.pointerId);if(!S)return;const D=w.clientX-S.x;if(S.k){m=ld(D,cd),g="touch",b();return}S.shot=zy(w.clientY-S.y),m=ld(D,cd),g="touch",c(S.shot,m,{x:S.x,y:S.y},{x:w.clientX,y:w.clientY})});const x=w=>{const S=y.get(w.pointerId);S&&(y.delete(w.pointerId),S.k?e(S.k,T()):l(S.shot,m))};addEventListener("pointerup",x),addEventListener("pointercancel",x),addEventListener("blur",()=>{e("back",0),e("fore",0),y.clear()});const v=[];return{aim:T,poll(){var F;const w=(F=navigator.getGamepads)==null?void 0:F.call(navigator).find(Boolean);if(!w)return;const S=z=>{var k;return(k=w.buttons[z])==null?void 0:k.pressed},D=M(w.axes[0]||0);D!==_&&(_=D,g="pad",b()),[S(4)||S(6),S(5)||S(7),S(3),S(2),S(0),S(1),S(9)].forEach((z,k)=>{z!==!!v[k]&&(v[k]=z,z&&(g="pad"),k<2?(z?i:e)(k?"fore":"back",T()):z&&k===6?s():z&&r()&&t(["lob","drop","smash",null][k-2]))})}}}const Vy="ob-taught",Gy=()=>{try{localStorage.setItem(Vy,"1")}catch{}};function Wy(i,e){const t=s=>e?s==="back"?"Back":"Fore":s==="back"?"Left click":"Right click",n={id:"serve",feed:null,reps:1};return i==="swipe"?[{...n,show:"tap",title:"Tap to serve",hint:"Anywhere on the screen."},{id:"high",feed:"short",want:"lob",stop:!0,reps:1,show:"up",title:"Drag up, let go",hint:"High and deep. It buys you time."},{id:"soft",feed:"high",want:"drop",stop:!0,reps:1,show:"tap",title:"Just tap: soft",hint:"It drops just over the net."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"down",title:"Drag down: smash!",hint:"For a high shuttle."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:"Slide onto the gold ring",hint:"Hold, drag sideways, let go."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"tap",title:"Let go as the ring closes",hint:"On time flies faster and closer to the line."},{id:"fake",feed:"high",fake:!0,stop:!0,reps:1,slow:.7,show:"back",title:"Fake the smash",hint:"Drag down and hold. Pull back when told."}]:i==="tap"?[{...n,show:"tap",title:"Tap to serve",hint:"Anywhere on the screen."},{id:"hit",feed:"short",stop:!0,reps:1,show:"tap",title:"Tap as the ring closes",hint:"The shot is picked for you."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"tap",title:"High one: tap on time",hint:"Good timing smashes it."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:s=>"Tap the "+(s.side>0?"right":"left")+" side",hint:"It goes where you tap."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"tap",title:"Now with the clock running",hint:"Tap when the ring is nearly closed."}]:[{...n,show:"fore",title:t("fore")+" to serve",hint:e?"The big button on the right.":"The right mouse button, or L."},{id:"sides",feed:"short",stop:!0,sides:!0,reps:2,show:s=>s.hand,title:s=>t(s.hand)+": "+(s.hand==="back"?"backhand":"forehand"),hint:"Hit on the side the shuttle is on."},{id:"high",feed:"short",want:"lob",stop:!0,reps:1,show:"lob",title:e?"Lob, then hit":"W, then hit",hint:"High and deep. It buys you time."},{id:"smash",feed:"high",want:"smash",stop:!0,reps:1,show:"smash",title:e?"Smash, then hit":"S, then hit: smash!",hint:e?"Drop works the same way.":"A arms a drop the same way."},{id:"aim",feed:"high",aim:!0,stop:!0,reps:2,show:"side",title:"Aim at the gold ring",hint:e?"Hold a hit button and slide.":"Move the mouse, or use the arrows."},{id:"time",feed:"mix",timing:!0,reps:2,slow:.55,show:"fore",title:"Let go as the ring closes",hint:"Hold first, release on time."},{id:"fake",feed:"high",fake:!0,stop:!0,reps:1,slow:.7,show:"smash",title:e?"Fake: Smash, then Drop":"Fake: S, then A",hint:"Arm the smash, hold hit, switch when told."}]}const Xy={lob:["lift","clear"],drop:["drop","net","block"],smash:["smash"]};function qy(i){const e=document.createElement("div");e.id="coach",e.hidden=!0,e.setAttribute("role","status"),e.setAttribute("aria-live","polite"),e.innerHTML='<div class="plate"><div class="glyph" aria-hidden="true"><i></i><b></b></div><div><div class="dots"></div><div class="title"></div><p class="hint"></p></div></div><button type="button">Skip the lesson</button>',document.body.append(e);const t=x=>e.querySelector(x);let n=!1,s=[],r=0,o=0,a=!1,c=!1,l=!1,h=null,u=0,f=0,d="buttons";const p={side:1,hand:"fore"},_=()=>s[r],m=x=>typeof x=="function"?x(p):x;function g(x,v,w=""){t(".title").textContent=x,t(".hint").textContent=v,e.dataset.tone=w}function T(){const x=_();g(m(x.title),m(x.hint)+(x.reps>1?`  (${o}/${x.reps})`:""));const v=m(x.show),w=t(".glyph");w.dataset.show=v;const S=d!=="buttons"?"":i.touch?{fore:"Fore",back:"Back",lob:"Lob",smash:"Smash",side:"◀ ▶"}[v]:{fore:"Right click",back:"Left click",lob:"W",smash:"S",side:"◀ ▶"}[v];w.classList.toggle("key",!!S),t(".glyph b").textContent=S||"",t(".dots").innerHTML=s.map((D,P)=>`<i class="${P<r?"done":P===r?"now":""}"></i>`).join("")}const b=(x,v)=>{u=x,h=v};function M(){c=l=!1,p.side=o%2?-1:1,T();const x=_();i.feed(x.feed==="mix"?o%2?"short":"high":x.feed)}function U(){n=!1,e.hidden=!0,h=null,document.body.classList.remove("lesson")}function C(x){n&&(Gy(),U(),i.done(x))}t("button").onclick=()=>C(!0);function L(x,v){l=!0,a=!0,g(x,v,"bad"),b(2,M)}function R(){l=!0,a=!1,o++;const x=_();g(o>=x.reps?"Nice.":"Yes. Again.",x.reps>1?`${o}/${x.reps}`:"","good"),b(1.4,()=>{if(o<x.reps)return M();if(r===s.length-1)return C(!1);r++,o=0,M()})}function y(x,v){return g(x,v,"bad"),f=1.6,!1}return{get on(){return n},start(x){n=!0,d=x,s=Wy(x,i.touch),r=o=0,a=c=l=!1,h=null,p.side=1,p.hand="fore",e.hidden=!1,document.body.classList.add("lesson"),T()},stop:U,feed:()=>_().feed==="mix"?o%2?"short":"high":_().feed,allow({shot:x,aim:v,side:w}){const S=_();return!n||l||S.id==="serve"?!0:S.sides&&w&&w!==p.hand?y("Other side",`This one is your ${p.hand==="back"?"backhand":"forehand"}.`):S.fake&&!i.faked()?d==="swipe"?y("Keep holding","Drag down, then pull back when told."):x!=="smash"?y("Arm the smash first",i.touch?"Tap Smash, then hold a hit button.":"Press S, then hold a hit button."):!0:S.want&&d!=="tap"&&!S.fake&&x!==S.want?y("Not that one",m(S.title)+"."):S.aim&&d!=="buttons"&&v*p.side<.55?y("Onto the gold ring",p.side>0?"It is on the right.":"It is on the left."):(c=!0,!0)},pace(){if(!n)return 1;const x=_(),v=i.pending();let w=!1;if(v&&v.k===0&&!v.serve&&!l&&(x.stop||a)){const S=x.fake||d==="tap"?.2:x.want?.3:x.timing&&d==="buttons"?.14:.2,D=!x.aim||d!=="buttons"||i.aim()*p.side>=.55;w=v.t-i.clock()<=S&&!(x.fake?i.faked():c&&D)}return e.classList.toggle("stopped",w),w?0:x.slow||.85},hit(x){if(!n||l)return;const v=_();if(!x)return L("Too late",d==="buttons"?"Press sooner.":"Touch sooner, let go as the ring closes.");if(v.id==="serve")return R();if(x.wrong)return L("Other side","Use the other hit button.");if(v.fake)return x.fake?R():L("That one was not a fake","Switch just before you hit.");if(v.want&&!Xy[v.want].includes(x.style))return L("Not quite",m(v.title)+".");if(v.aim&&x.flight.landing.x*p.side<.8)return L("Just off the ring","Aim further over.");if(v.timing&&x.grade==="plain")return L("Too early","Wait until the ring is nearly closed.");R()},goal(x){return!n||l||!_().aim?null:{x:p.side*i.wide()*.8,z:x??-4.2}},teach(){if(!n||l||d!=="buttons")return[];const x=_();return x.id==="serve"?["fore"]:x.sides?[p.hand]:x.want?i.armed()===x.want?["fore","back"]:[x.want]:x.fake?i.armed()==="smash"?i.held()?["drop"]:["fore","back"]:["smash"]:["fore","back"]},frame(x){if(!n)return;const v=i.pending();if(_().sides&&!l&&v&&v.k===0&&!v.serve&&v.sfx){const w=v.sfx==="-bh"?"back":"fore";w!==p.hand&&(p.hand=w,T())}if(h&&(u-=x)<=0){const w=h;h=null,w()}else f>0&&(f-=x)<=0&&!l&&T()}}}const Ar={perfect:{glow:16723837,core:16775106,width:.25,time:.19,alpha:.95},smash:{glow:16741399,core:16773544,width:.22,time:.17,alpha:.92},drive:{glow:1227246,core:16777215,width:.13,time:.15,alpha:.8},high:{glow:5209599,core:16777215,width:.11,time:.3,alpha:.68},soft:{glow:1690011,core:16777215,width:.085,time:.26,alpha:.66}},Yy=i=>i.style==="smash"?i.perfect?Ar.perfect:Ar.smash:/drive/.test(i.style)?Ar.drive:/clear|lift|serve|lob/.test(i.style)?Ar.high:Ar.soft;function hd(i,e){const t=new It,n=[];for(let r=0;r<e;r++){const o=2*r;n.push(o,o+1,o+2,o+2,o+1,o+3)}t.setIndex(n),t.setAttribute("position",new Nt(new Float32Array(6*(e+1)),3)),t.setAttribute("color",new Nt(new Float32Array(8*(e+1)),4));const s=new vt(t,new Ut({vertexColors:!0,transparent:!0,depthWrite:!1,side:$t}));return s.frustumCulled=!1,s.renderOrder=8,i.add(s),{mesh:s,n:e}}const ud=i=>{const e=new vt(new ar(.74,1,40),new Ut({color:16777215,transparent:!0,depthWrite:!1,side:$t}));return e.renderOrder=9,e.visible=!1,i.add(e),e};function dd(i,e){const t=new It;t.setAttribute("position",new Nt(new Float32Array(6*e),3));const n=new tf(t,new fa({color:16774328,transparent:!0,depthWrite:!1}));return n.frustumCulled=!1,n.renderOrder=11,i.add(n),n}function jy(i){const e=hd(i,26),t=hd(i,26),n=[0,1,2].map(()=>ud(i)),s=ud(i),r=dd(i,16),o=dd(i,7),a=new je;function c(l,h,u,f,d,p,_){const m=l.mesh.geometry.attributes.position,g=l.mesh.geometry.attributes.color;a.set(f);for(let T=0;T<=l.n;T++){const b=T/l.n,M=h(b),C=h(Math.max(0,b-.02)).clone().sub(h(Math.min(1,b+.02))).cross(u.position.clone().sub(M)).normalize(),L=Math.max(1,u.position.distanceTo(M)/11),R=d*L*(_?.3+.7*Math.sin(Math.PI*Math.min(1,.18+b*.82)):1)*(1-b)**.6/2;for(let y=0;y<2;y++){const x=M.clone().addScaledVector(C,y?R:-R);m.setXYZ(2*T+y,x.x,x.y,x.z),g.setXYZW(2*T+y,a.r,a.g,a.b,p*(1-b)**1.25)}}m.needsUpdate=g.needsUpdate=!0}return(l,h,u)=>{const{age:f,shot:d}=l,p=d.flight;for(const U of[e.mesh,t.mesh,r,o,s,...n])U.visible=!1;if(!u)return;const _=Yy(d),m=d.style==="smash",g=p.sample(f).p.distanceTo(p.sample(Math.max(0,f-.02)).p)/.02,T=Math.min(f,_.time*Y.trailScale);if(T>.004){const U=L=>p.sample(f-T*L).p,C=He(g/7,.45,1);e.mesh.visible=t.mesh.visible=!0,c(e,U,h,_.glow,_.width*Y.trailScale,_.alpha*C,!0),c(t,U,h,_.core,_.width*Y.trailScale*.34,C,!1)}if(!m&&f<.17){const U=f/.17;s.visible=!0,s.position.copy(d.start),s.quaternion.copy(h.quaternion),s.scale.setScalar(.08+.3*Ke(U)),s.material.color.set(_.core),s.material.opacity=.9*(1-U)}if(!m)return;n.forEach((U,C)=>{const L=.028+.05*C,R=(f-L)/.24;if(R<0||R>=1)return;const y=p.sample(L).p,x=p.sample(L+.02).p;U.visible=!0,U.position.copy(y),U.lookAt(x),U.scale.setScalar((.14+.5*Ke(R))*(1-.18*C)),U.material.color.set(C===1?16777215:_.glow),U.material.opacity=.85*(1-R)});const b=Ze(1,0,0).applyQuaternion(h.quaternion),M=Ze(0,1,0).applyQuaternion(h.quaternion);if(f<.22){const U=f/.22,C=r.geometry.attributes.position,L=C.count/2;for(let R=0;R<L;R++){const y=R/L*Math.PI*2+R%3*.17,x=(R%2?.55:.9)*(1-(1-U)**3),v=b.clone().multiplyScalar(Math.cos(y)).addScaledVector(M,Math.sin(y)),w=d.start.clone().addScaledVector(v,.1+x*.55),S=d.start.clone().addScaledVector(v,.16+x);C.setXYZ(2*R,w.x,w.y,w.z),C.setXYZ(2*R+1,S.x,S.y,S.z)}C.needsUpdate=!0,r.visible=!0,r.material.opacity=1-U*U}if(f>.03&&g>11){const U=o.geometry.attributes.position;for(let C=0;C<U.count/2;C++){const L=C*2.4,R=.09+.035*(C%3),y=b.clone().multiplyScalar(Math.cos(L)*R).addScaledVector(M,Math.sin(L)*R),x=p.sample(Math.max(0,f-.008*(C%4))).p.clone().add(y),v=p.sample(Math.max(0,f-.05-.011*(C%3))).p.clone().add(y);U.setXYZ(2*C,x.x,x.y,x.z),U.setXYZ(2*C+1,v.x,v.y,v.z)}U.needsUpdate=!0,o.visible=!0,o.material.opacity=.8*He((g-11)/14)}}}function Ky(){const i=[[new er(.015,12,8),16764470],[new Zn(.016,.014,.009,14).translate(0,.01,0),rs],[new Zn(.029,.013,.046,16,1,!0).translate(0,.037,0),16776160],[new cr(.031,.002,5,16).rotateX(Math.PI/2).translate(0,.069,0),rs]];for(let e=0;e<12;e++){const t=new er(1,5,4).scale(.009,.028,.002);i.push([t.rotateX(.34).translate(0,.05,.024).rotateY(e*Math.PI/6),e%2?16777215:14281471])}return vf(i)}const Bo=(i,e)=>new vt(new ar(e,1,44),new Ut({transparent:!0,depthWrite:!1,color:i,side:$t}));function $y(i,e){const t=new It;t.setAttribute("position",new Nt(new Float32Array(3*i),3));const n=new pa(t,new fa({transparent:!0,depthWrite:!1,color:e}));return n.frustumCulled=!1,n}function Zy(i){const e=Ky(),t=Zo(.33,.33,.74),n=$y(2,16774320),s=Bo(16768834,.86),r=Bo(rs,.7),o=Bo(16775079,.865),a=Bo(16776675,.932);i.add(e,t,n,s,r,a,o);const c=jy(i);e.material.transparent=!0,e.material.depthTest=!1,e.renderOrder=12;for(const h of[s,r,a])h.rotation.x=-Math.PI/2;o.renderOrder=9;const l=new St().setFromAxisAngle(Ze(0,0,1),1.75);return function(u,f,d,p){const{p:_,age:m,shot:g}=u,T=g.flight;if(e.position.copy(_),e.quaternion.copy(X1(T,m,g.incoming)),e.scale.setScalar(Y.shuttleScale*Math.max(.84,f.position.distanceTo(_)/11)),u.over&&(e.quaternion.slerp(l,Ke((u.sinceEnd-.12)/.3)),e.position.y=Math.max(_.y,.04*Ke((u.sinceEnd-.12)/.3))),t.position.copy(_).setY(.014),t.material.opacity=.8-.045*_.y,n.visible=p&&_.y>Y.highLine,n.visible){const M=n.geometry.attributes.position;M.setXYZ(0,_.x,.03,_.z),M.setXYZ(1,_.x,_.y-.1,_.z),M.needsUpdate=!0,n.material.opacity=.43*Ke((_.y-Y.highLine)/.7)}const b=He(m/g.dt);for(const M of[s,r,a])M.visible=p&&!u.over&&m>=0,M.position.copy(T.landing).setY(M===r?.009:.013),M.scale.setScalar(M===r?.247:M===a?.237+.27*(1-b):.229),M.material.opacity=M===a?.66:.9;o.visible=d&&g.style==="smash"&&m>=0&&m<Y.ring&&!u.over,o.visible&&(o.position.copy(g.start),o.quaternion.copy(f.quaternion),o.scale.setScalar(.16+Y.ringSize*Ke(m/Y.ring)),o.material.opacity=1-m/Y.ring),c(u,f,d&&m>=0&&!u.over)}}function Jy(i){const e=(c,l)=>{const h=new vt(c,new Ut({color:l,transparent:!0,depthWrite:!1,side:$t}));return h.rotation.x=-Math.PI/2,h.visible=!1,h.renderOrder=8,i.add(h),h},t=[16774840,16765503,16742981].map(c=>e(new ar(.86,1,48),c)),n=e(new Ul(1,32),16777215),s=new ef(new Fl(.055),new Ut({transparent:!0,depthWrite:!1}),44),r=[16765503,16739658,7130367,16774883].map(c=>new je(c));for(let c=0;c<s.count;c++)s.setColorAt(c,r[c%4]);s.frustumCulled=!1,s.visible=!1,i.add(s);const o=new Lt,a=[...t,n,s];return(c,l,h)=>{for(const u of a)u.visible=!1;if(!(c<0||c>1.5)){for(let u=0;u<t.length;u++){const f=t[u],d=(c-.07*u)/(.42+.1*u);d<0||d>=1||(f.visible=!0,f.position.set(l.x,.02+.002*u,l.z),f.scale.setScalar(.12+(1.15+.45*u)*h*(1-(1-d)**3)),f.material.opacity=(1-d)*.95)}c<.13&&(n.visible=!0,n.position.set(l.x,.025,l.z),n.scale.setScalar(.2+.6*h*c/.13),n.material.opacity=.9*(1-c/.13)),s.visible=!0,s.material.opacity=He((1.5-c)/.6);for(let u=0;u<s.count;u++){const f=u*2.39996,d=(.55+.11*(u%9))*h,p=(2.1+.33*(u%7))*h,_=Math.min(c,2*p/9.8);o.position.set(l.x+Math.cos(f)*d*_*1.7,.04+p*_-4.9*_*_,l.z+Math.sin(f)*d*_*1.7),o.rotation.set(f+_*9,_*13,f),o.scale.setScalar(h>1?1.5:u<30||h>.8?1:0),o.updateMatrix(),s.setMatrixAt(u,o.matrix)}s.instanceMatrix.needsUpdate=!0}}}let Ot,gl,Qn;function zo(i){if(i&&!Ot){Ot=new AudioContext,Qn=Ot.createGain(),Qn.connect(Ot.destination),gl=Ot.createBuffer(1,Ot.sampleRate,Ot.sampleRate);const e=gl.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}Ot&&(i&&Ot.resume(),Qn.gain.value=i?Y.volume:0)}function bt(i,e,t,n,s=0,r=!1){const o=Ot.currentTime+s,a=r?Ot.createBufferSource():Ot.createOscillator(),c=Ot.createGain();let l;r?(a.buffer=gl,l=Ot.createBiquadFilter(),l.type="bandpass",a.connect(l).connect(c)):a.connect(c);const h=(l||a).frequency;h.setValueAtTime(i,o),h.exponentialRampToValueAtTime(e,o+t),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(n,o+.004),c.gain.exponentialRampToValueAtTime(1e-4,o+t),c.connect(Qn),a.start(o),a.stop(o+t)}function Qy(){!Ot||!Qn.gain.value||bt(720,1080,.07,.16)}function eM(){!Ot||!Qn.gain.value||(bt(124,48,.24,.63),bt(640,1310,.144,.13,.048),bt(1820,1090,.15,.24,.072,!0))}function tM(i,e){if(!Ot||!Qn.gain.value)return;const t=i.style==="smash";if(bt(4500,950,t?.19:.106,t?2.3:.85,0,!0),bt(t?510:830,155,.085,t?.66:.24),i.perfect&&bt(1568,1568,.26,.23,.039),i.motion.clip.stretch&&(bt(130,53,.28,.7),bt(770,1320,.18,.19,.04)),e>=Y.gather){const n=Math.min(.57,.054*(e-Y.gather+1));bt(670,930,.91,n,.09,!0),bt(920,560,.79,n,.23,!0)}}let fd=0;function nM(i,e){if(!(!Ot||!Qn.gain.value||Ot.currentTime-fd<.07)&&(fd=Ot.currentTime,bt(230,85,.075,.5*e,0,!0),i)){const t=1800+Math.random()*900;bt(t,t*1.32,.07,.11*e,.006),bt(t*1.02,t*1.4,.05,.06*e,.045)}}function _c(i){if(!(!Ot||!Qn.gain.value||i<3))if(i===3)bt(7200,1800,.065,1.6,0,!0),bt(185,42,.31,.95,.105),bt(1200,220,.25,1.1,.12,!0);else{bt(98,29,.54,1.3),bt(460,82,.33,1.5,.015,!0);for(let e=0;e<3;e++)bt(3200-e*640,610,.09,.65-e*.15,.075+e*.052,!0)}}function pd(i){!Ot||!Qn.gain.value||(bt(240,60,.16,1.1),bt(2600,420,.12,1.4,0,!0),i?(bt(560,900,1.1,.62,.12,!0),bt(980,620,1.25,.5,.34,!0),bt(523,523,.18,.2,.3),bt(659,659,.18,.2,.43),bt(784,784,.42,.24,.56)):(bt(330,277,.3,.26,.42),bt(262,165,.62,.3,.74)))}const iM=.135,sM=1.2,$r=Math.PI*2,vc=[0,.24,.34,.54,1.1],rM=[0,.018,.045,.115,.14],oM=[0,0,.022,.055,.05],Vr="#121432",Di="#fff6e3",zs="#ff5036",Gr="#ffd23f";function aM(){const i=document.createElement("canvas");i.width=i.height=128;const e=i.getContext("2d");e.fillStyle=Gr,e.fillRect(0,0,128,128),e.fillStyle=zs,e.beginPath(),e.arc(64,64,59,0,$r),e.fill(),e.fillStyle=Di,e.beginPath(),e.arc(75,54,60,0,$r),e.fill();const t=new Qr(i);return t.colorSpace=zt,new ax({matcap:t,fog:!1,toneMapped:!1})}function cM(){const i=document.createElement("canvas");i.width=i.height=384;const e=i.getContext("2d");e.translate(192,192);let t=11;const n=()=>(t=t*16807%2147483647)/2147483647;function s(o,...a){e.fillStyle=o,e.beginPath(),e.moveTo(a[0],a[1]);for(let c=2;c<a.length;c+=2)e.lineTo(a[c],a[c+1]);e.fill()}for(let o=0;o<10;o++){e.rotate($r/10);const a=112+n()*72,c=12+n()*13,l=10+n()*20;s(Vr,0,-34,57,-12,80,-l,74,-9,a,6,69,4,50,c,0,32),s(Vr,49,9,83,10,a*.77,45,77,21),s(zs,4,-12,55,-7,72,-19,66,-4,a*.83,4,57,0,24,16),s(Gr,19,-7,57,-4,45,4),s(Di,73,4,a,6,84,9),s(Vr,97,-22,118,-31,104,-14)}const r=new Qr(i);return r.colorSpace=zt,r}function lM(i,e,t,n){const s=document.createElement("canvas");s.id="impact",s.hidden=!0,t.domElement.after(s);const r=s.getContext("2d"),o=new vt(new On(3.25,3.25).rotateX(-Math.PI/2),new Ut({map:cM(),transparent:!0,depthWrite:!1}));o.visible=!1,o.renderOrder=7,i.add(o);const a=aM(),c=new je(Vr),l=[],h=new H,u=new H,f=new H,d={shake:0,zoom:0};let p=0,_=0,m=0,g=-9,T=1,b=!1;const M=()=>(T=T*16807%2147483647)/2147483647;function U(v,w,S,D,P,F,z,k){const j=Math.hypot(S,D);r.fillStyle=z,r.beginPath();for(let se=0;se<F;se++){const oe=(se+M()*.8)/F*Math.PI*2,de=(.004+M()*.016)*k,Ae=P*(1+M()*1.5);r.moveTo(v+Math.cos(oe-de)*j,w+Math.sin(oe-de)*j),r.lineTo(v+Math.cos(oe)*Ae,w+Math.sin(oe)*Ae),r.lineTo(v+Math.cos(oe+de)*j,w+Math.sin(oe+de)*j)}r.fill()}function C(v,w,S){r.fillStyle=S;for(let D=0;D<2;D++){r.beginPath(),r.arc(0,0,v,.12,2.94);const P=v*(1-w);r.bezierCurveTo(-v*.89,P*.71,-v*.49,P,0,P),r.bezierCurveTo(v*.52,P,v*.94,P*.65,v*Math.cos(.12),v*Math.sin(.12)),r.fill(),r.rotate(Math.PI)}}function L(v){r.scale(v,v);for(let w=0;w<14;w++){const S=w===0?2.45:w===7?1.6:.55+M()*.66;r.fillStyle=w%2?zs:Gr,r.beginPath(),r.moveTo(0,-.17),r.lineTo(S,0),r.lineTo(0,.17),r.fill(),r.rotate($r/14)}r.fillStyle=Di,r.beginPath(),r.moveTo(-1.1,0),r.lineTo(-.12,-.1),r.lineTo(0,-.83),r.lineTo(.11,-.09),r.lineTo(1.95,0),r.lineTo(.11,.09),r.lineTo(0,.83),r.lineTo(-.12,.1),r.fill()}function R(v){v.visible&&(v.visible=!1,l.push(v))}function y(){l.length=0;const v=n();e:for(const D of i.children){for(const P of v)if(P.group===D)continue e;R(D)}for(const D of v)for(const P of D.group.children)P!==D.mesh&&P!==D.bat&&!P.isBone&&R(P);const{background:w,overrideMaterial:S}=i;i.background=c,i.overrideMaterial=a,t.render(i,e),i.background=w,i.overrideMaterial=S;for(const D of l)D.visible=!0}function x(v){const w=t.domElement.clientWidth,S=t.domElement.clientHeight,D=Math.min(window.devicePixelRatio||1,1.5);(s.width!==Math.round(w*D)||s.height!==Math.round(S*D))&&(s.width=Math.round(w*D),s.height=Math.round(S*D)),s.hidden=!1,r.setTransform(D,0,0,D,0,0),r.clearRect(0,0,w,S),f.copy(h).project(e);const P=w*(1+f.x)/2,F=S*(1-f.y)/2,z=Math.min(w,S);f.copy(u).project(e);const k=Math.atan2(S*(1-f.y)/2-F,w*(1+f.x)/2-P);if(T=977,v){U(P,F,w,S,z*.23,58,"#373467",1.65),U(P,F,w,S,z*.17,32,zs,.72),U(P,F,w,S,z*.14,44,Gr,.32),r.translate(P,F),r.rotate(k),C(z*.125,.22,zs),C(z*.125,.09,Di),L(z*.105);return}const j=He((_-m)/(vc[p]-m)),se=1-(1-j)**3;r.globalAlpha=1-j,p>1&&U(P,F,w,S,z*(.29+.28*se),p===3?48:26,Di,p===3?.65:.38),r.translate(P,F),r.rotate(k),r.scale(.74,1);const oe=z*(.035+.115*p*se);if(C(oe,.22*(1-j),Vr),C(oe,.15*(1-j),p===1?Di:Gr),p>1){C(oe*.84,.054*(1-j),Di);for(let de=0;de<16;de++){r.rotate($r/16);const Ae=oe*(.86+M()*.56);r.fillStyle=de%3?Di:zs,r.beginPath(),r.moveTo(Ae,0),r.lineTo(Ae-oe*.19,-oe*.018),r.lineTo(Ae-oe*.13,oe*.02),r.fill()}}r.globalAlpha=1}return{play(v,w,S,D=!1,P=!1){const F=performance.now()/1e3;return(v===3||P)&&F-g<sM&&(P=!1,v=Math.min(v,2)),(v===3||P)&&(g=F),m=v===3?iM:P?.085:0,p=v,_=0,b=D,h.copy(w),u.copy(S||w),v===4&&(o.position.set(w.x,.012,w.z),o.rotation.y=w.x*3.1),p},clear(){p=0,o.visible=!1,s.hidden=!0,document.body.classList.remove("beat")},kick(){const v=_-m;return d.shake=v>0?rM[p]*Math.sin(56*v)*Math.exp(-v*11):0,d.zoom=oM[p]*Math.exp(-Math.max(0,v)*8),d},pace:()=>!b&&p===4&&_<.55?.5:1,get floorAge(){return p===4?_:-1},get origin(){return h},render(v,w){const S=p>0&&_<m;document.body.classList.toggle("beat",S),o.visible=p===4,o.visible&&(o.material.opacity=He((vc[4]-_)/.35),o.scale.setScalar(1-.7*(1-He(_/.115))**3)),S?y():t.render(i,e),p&&p!==4?x(S):s.hidden=!0,_+=b?w:v,_>=vc[p]&&(p=0)}}}const Ii={vikram:"Vikram",callum:"Callum",meena:"Meena",keiko:"Keiko"},Ho=Object.keys(Ii),md={clear:"High",lift:"Lob",drop:"Drop",smash:"Smash",drive:"Drive",net:"Net",block:"Soft"};async function hM(){const{scene:i,camera:e,renderer:t}=V1(!0),n=new URLSearchParams(location.search),s=["vikram","callum","keiko","meena"],r=(Q,be)=>{const Be=s.indexOf(be);Be<0||(s[Be]=s[Q],s[Q]=be)};["you","rival","partner"].forEach(Q=>{const be=n.get(Q);Ho.includes(be)&&r({you:0,rival:1,partner:2}[Q],be)});let o=n.has("noob");const a=Ly(Vn),c=["swipe","tap","buttons"];c.includes(n.get("controls"))&&(a.controls=n.get("controls")),c.includes(a.controls)||(a.controls=Vn?"swipe":"buttons");let l=a.controls;n.has("you")||r(0,a.you),n.has("rival")||r(1,a.opponent);let h=0,u=0,f=0;const d=Math.max(1,Math.min(30,Math.round(+n.get("to"))||11)),p=d+4,_=new Map,m=(Q,be)=>{const Be=Q+(be?"-far":"");return _.has(Be)||_.set(Be,H1(i,Q,be,!Vn).then(we=>(we.group.rotation.y=be?0:Math.PI,i.remove(we.group),we)).catch(we=>{throw _.delete(Be),we})),_.get(Be)};let g=[];async function T(Q){const be=await Promise.all(Array.from({length:Q},(Be,we)=>m(s[we],Ct[we]>0)));for(const Be of g)i.remove(Be.group);for(const Be of be)i.add(Be.group);g=be}await T(2),await document.fonts.load("600 18px Fredoka");const b=wy(i),M=Zy(i),U=Jy(i),C=lM(i,e,t,()=>g);let L=null;const R=Ty(e,t.domElement),y=By(e,t.domElement),x=Ry(i,e,t.domElement,{touch:Vn,target:d}),v=Ze();let w="watch",S,D,P=0,F=0,z=0,k=0,j=[0,0],se=!0,oe=0;const de=[0,0,0,0];let Ae=new Map,W=0,ie,ee=0,J=[0,1],fe=!1,ge=null,te=!1,le=null,pe=null,xe=null,B=null,Ue=!1;const he={fx:a.fx,sound:!1,aids:a.aids,slow:!1,player:n.has("player")},Re=()=>{const Q=w!=="watch";R.on=Q,x.on=Q,y.on=!Q&&he.player,document.body.classList.toggle("playing-view",Q||he.player),document.body.classList.toggle("live",Q)},Ie=()=>{P=S.begin,F=z=k=0,de.fill(0),ge=le=pe=B=null,te=!1,et("call").hidden=!0,L=null,C.clear()},N=()=>o?j1:Y1;function V(Q){const be=(Q%N().length+N().length)%N().length,Be=(o?"n":"r")+be;return Ae.has(Be)||Ae.set(Be,$1(g.map(we=>we.body),N()[be])),Ae.get(Be)}function A(Q){W=Q,S=V(Q),D=Ju(e,{hits:[{flight:{peak:Math.max(S.peak,7.4)}}]}),Ie()}const E=Q=>(Q+2)%4;function O(){const Q=ce.on?ce.feed():null;ce.on&&(ee=Q?1:0);const be=ee%2,Be=j[be]%2,we=1-be,en=w==="doubles"?Be?E(J[we]):J[we]:we;S=ey(ie,{server:ee,receiver:en,score:j,level:o?2.2:1,skill:a.level,drill:ce.on,high:Q?Q==="high":void 0,human:Zt=>Zt===0,armed:Zt=>Zt===0?ge:null,disguise:Zt=>Zt===0&&l!=="buttons",auto:Zt=>Zt===0&&l==="tap",timing:()=>l==="buttons"?null:{perfect:.145,good:.31,held:"plain"}}),D=Ju(e,{hits:[{flight:{peak:S.peak}}],wide:ie.wide,buttons:l==="buttons"}),Ie(),ce.on||Z()}function Z(){const[Q,be]=j,Be=w==="doubles";Q+be===0?x.say(ee%2?Be?"They serve":Ii[s[1]]+" serves":"You serve","First to "+d+", win by two.","",2.4):Q>=d-1&&be>=d-1&&Q===be?x.say("All square","Two clear to win.","warn"):Q>=d-1&&Q>be?x.say("Game point","One more wins it.","good"):be>=d-1&&be>Q&&x.say(Be?"Their game point":"Game point to "+Ii[s[1]],"Keep it in.","warn")}function q(Q){ce.on||(Q.mine&&Q.wrong?x.tip("side","Wrong side",l==="buttons"?"Back for your backhand side, Fore for your forehand. Watch the word under the ring.":"Watch which side the shuttle is on.","bad"):Q.mine&&Q.grade==="plain"?x.tip("timing","Timing",l==="buttons"?"Let go as the ring closes for a faster shot.":l==="tap"?"Tap as the ring closes for a faster shot.":"Lift your finger as the ring closes.","good"):!Q.mine&&Q.sign>0&&Q.style==="smash"&&x.tip("smashed","Smash coming","Stand your ground: just get the racket on it.","warn"))}function X(){const Q=S.winner<0?0:1,be=ee%2;w==="doubles"?Q===be?J[Q]=E(J[Q]):ee=j[Q]%2?E(J[Q]):J[Q]:ee=Q,O()}const _e=()=>Math.max(...j)>=p||Math.max(...j)>=d&&Math.abs(j[0]-j[1])>=2;async function ve(Q){const be=Q==="doubles"?4:2;et("loading").hidden=!1;try{await T(be)}finally{et("loading").hidden=!0}w=Q,j=[0,0],Ae=new Map,fe=!1,h=u=0,b.lines(w==="doubles"),x.match({names:w==="doubles"?["Us","Them"]:[Ii[s[0]],Ii[s[1]]]}),w==="watch"?A(0):(ie=Z1(g.map(Be=>Be.body),w==="doubles"),ee=0,J=[0,1],O()),Re()}const ce=qy({touch:Vn,pending:()=>S.pending,clock:()=>P,wide:()=>ie.wide,armed:()=>ge,faked:()=>te,held:()=>le,aim:()=>Ht.aim(),feed:()=>{Ue=!1,O()},done(Q){fe=!0,se=!1,Ee.learned(Q)}});async function ke(){ue||(ce.start(l),await Te("singles"))}const me=()=>{var Q,be,Be;Vn&&!document.fullscreenElement&&((Be=(be=(Q=document.documentElement).requestFullscreen)==null?void 0:be.call(Q,{navigationUI:"hide"}))==null||Be.catch(()=>{}))};let Me=null;const Le=async()=>{var Q;try{(!Me||Me.released)&&(Me=await((Q=navigator.wakeLock)==null?void 0:Q.request("screen")))}catch{}},De=Q=>{var be,Be;Vn&&a.buzz&&((be=navigator.userActivation)==null?void 0:be.hasBeenActive)!==!1&&((Be=navigator.vibrate)==null||Be.call(navigator,Q))};function Pe(){r(0,a.you),a.mode==="doubles"?r(2,a.partner):r(1,a.opponent)}function qe(){document.body.classList.toggle("calm",a.motion==="calm"),document.body.classList.toggle("big-text",a.text==="large"),he.fx=a.fx,he.aids=a.aids,Us(et("fx"),he.fx),Us(et("aids"),he.aids),zo(he.sound&&he.fx)}const Ee=Ny(a,{touch:Vn,win:d,games:null,actions:{blip:()=>Qe(),play(){Ce(a.sound),me(),Le(),ce.stop(),Pe(),Te(a.mode)},learn(){Ce(a.sound),me(),Le(),Pe(),ke()},async watch(){Ce(a.sound),ce.stop(),Pe(),await Te("watch")},resume(){G()},quit(){ye()},shown(Q){document.body.classList.remove("lesson")},changed(Q){Q==="controls"&&l!==a.controls&&(l=a.controls,ge=le=pe=B=null,te=!1,ce.on&&ce.start(l)),Q==="sound"&&Ce(a.sound),qe()}}});function Ge(){if(!(Ee.open||performance.now()-f<300)){if(w==="watch"){se=!se,Qi(et("play"),se);return}se=!1,Qi(et("play"),!1),Ee.show("pause")}}function G(){f=performance.now(),Ee.hide(),se=!0,Qi(et("play"),!0),Le(),document.body.classList.toggle("lesson",ce.on)}async function ye(){ce.stop(),w!=="watch"&&await ve("watch"),se=!0,Qi(et("play"),!0),Ee.show("home")}function ne(){Us(et("noob"),o),et("noob").textContent=o?"Noob player: on":"Noob player: off",et("you").textContent="You: "+Ii[s[0]],et("rival").textContent="Rival: "+Ii[s[1]]}let ue=!1;async function Te(Q){if(!ue){ue=!0;try{Ee.hide(),await ve(Q),se=!0,Qi(et("play"),!0),document.body.classList.toggle("lesson",ce.on),ne()}catch(be){console.error(be),Ee.show("home"),et("loading").textContent="That did not load. Try again."}ue=!1}}document.addEventListener("visibilitychange",()=>{document.hidden&&w!=="watch"&&!Ee.open&&!fe&&Ge()}),et("menubtn").onclick=()=>{Ee.open||(w!=="watch"&&!fe?Ge():ye())};function Ce(Q){he.sound=Q,Us(et("sound"),Q),zo(he.sound&&he.fx)}function Qe(){a.sound&&!he.sound&&Ce(!0),Qy()}et("play").onclick=()=>{w==="watch"?(se=!se,Qi(et("play"),se)):Ge()},Qi(et("play"),!0);for(const Q in he){const be=et(Q);Us(be,he[Q]),be.onclick=()=>{he[Q]=!he[Q],Us(be,he[Q]),(Q==="sound"||Q==="fx"||Q==="aids")&&(a[Q]=he[Q],a.save()),Q==="player"&&Re(),(Q==="sound"||Q==="fx")&&zo(he.sound&&he.fx)}}et("noob").onclick=()=>{o=!o,ne(),Ae=new Map,j=[0,0],A(0)},["you","rival"].forEach((Q,be)=>et(Q).onclick=async()=>{if(ue)return;ue=!0;const Be=[...s];r(be,Ho[(Ho.indexOf(s[be])+1)%Ho.length]);try{await T(2),ne(),Ae=new Map,j=[0,0],A(0)}catch(we){s.splice(0,4,...Be),console.error(we)}ue=!1});const pt=()=>w!=="watch"&&!Ee.open&&se&&performance.now()-f>250,At=()=>{const Q=S.pending;return Q&&Q.k===0&&!Q.serve?Q:null},it=Q=>Q.sfx==="-bh"?"back":"fore";function qt(){const Q=At();if(!(!B||!Q)){if(Q.press||S.press(0,it(Q),B.aim),B.for!==Q&&(B.for=Q,B.sent=null),B.sent!==B.shot){B.sent=B.shot;const be=S.arm(0,B.shot);te=be==="fake",ge=be?"smash":B.shot,be==="late"&&R.grade("Too late to fake",null,{bad:!0})}S.aim(0,B.aim)}}const Ht=Hy({active:pt,scheme:()=>l,pause:()=>{w!=="watch"&&Ge()},start(Q,be){if(!pt())return;l==="tap"&&R.finger(be);const Be=At();if(ce.on&&!Be&&!(S.waiting&&S.server===0)){Ue=!0;return}if(ce.on&&Be&&l==="tap"&&!ce.allow({aim:Q})){Ue=!0;return}Be?Be.press||S.press(0,it(Be),Q):S.waiting&&S.server===0||(pe={side:null,aim:Q,at:performance.now(),released:!1})},drag(Q,be,Be,we){pt()&&(B={for:null,sent:null,...B,shot:Q,aim:be,from:Be,to:we},qt())},gesture(Q,be){const Be=B;if(B=null,!pt())return;if(Ue){Ue=!1;return}if(S.waiting&&S.server===0){ge=Q==="lob"?"lob":null,S.press(0,"fore",be);return}const we=At();if(!we){pe&&(pe.released=!0,ge=Q);return}Be&&(B={...Be,shot:Q,aim:be},qt(),B=null),!(ce.on&&l==="swipe"&&!ce.allow({shot:Q,aim:be}))&&(we.press||S.press(0,it(we),be),S.release(0,we.press,be))},press(Q,be){pt()&&(ce.on&&!(S.waiting&&S.server===0)&&(!At()||!ce.allow({shot:ge,aim:be,side:Q}))||(le=Q,At()||S.waiting&&S.server===0?S.press(0,Q,be):pe={side:Q,aim:be,at:performance.now(),released:!1}))},release(Q,be){w!=="watch"&&(le===Q&&(le=null),(pe==null?void 0:pe.side)===Q&&(pe.released=!0),S.release(0,Q,be))},aim(Q){w!=="watch"&&S.aim(0,Q)},shot(Q){if(!pt())return;const be=At();if(be&&ge==="smash"&&Q==="drop"&&be.zone==="over"){const Be=S.arm(0,"drop");if(Be==="fake"){te=!0;return}if(Be==="late"){R.grade("Too late to fake","fore",{bad:!0});return}ge="drop";return}ge=Q&&ge!==Q?Q:null,te=!1,be&&S.arm(0,ge)}});window.addEventListener("keydown",Q=>{if(!(Q.repeat||Q.target.matches("input"))&&!Ee.open){if(w!=="watch"){Q.code==="KeyM"&&Ce(!he.sound),Q.code==="KeyH"&&et("aids").click();return}Q.code==="KeyV"&&et("player").click(),Q.code==="KeyN"&&et("noob").click(),!Q.target.matches("button,summary")&&["Space","KeyP","Escape"].includes(Q.code)&&(Ge(),Q.preventDefault())}}),addEventListener("gamepadconnected",()=>{x.pad(!0),x.tip("pad","Controller on","LB and RB swing. Y lob, X drop, A smash.","good",4)}),addEventListener("gamepaddisconnected",()=>x.pad(!1)),Ox(Q=>{if(Q==="volume"&&zo(he.sound&&he.fx),w!=="watch")return;const be=Ae;try{Ae=new Map,A(0),j=[0,0],et("loading").hidden=!0}catch{return Ae=be,et("loading").textContent="Unreachable return. Previous value restored.",et("loading").hidden=!1,setTimeout(()=>{et("loading").hidden=!0},1800),!1}});const kn=(Q,be,Be,we=!1)=>{et("call").classList.toggle("boom",we),et("word").textContent=Q,et("speed").textContent=be,et("call").classList.toggle("big",Be),et("call").hidden=!1,oe=P},ds={perfect:"Perfect",good:"Good",plain:"OK"};function gn(Q){const{fx:be}=he,Be=w!=="watch";if(Q.kind==="note")return ce.hit(null),R.grade(Q.text,le||"fore",{bad:!0});if(Q.kind==="hit"){const we=Q.h,en=we.style==="smash";if(k++,Be&&(h=Math.max(h,k),we.mine&&we.style==="smash"&&(u=Math.max(u,Math.round(we.flight.speed*3.6)))),(we.mine||we.i===0&&S.server===0)&&ce.hit(we),Be)if(q(we),we.mine){const Zt=we.name.endsWith("-bh")?"back":"fore";R.grade(we.wrong?"Wrong side":we.fake?"Fake!":md[we.style]+(ce.on?"":" · "+ds[we.grade]),Zt,{bad:we.wrong,perfect:we.perfect||we.fake}),De(we.perfect||we.fake?[18,40,32]:14),ge=null,te=!1}else S.server===0&&we.i===0&&(ge=null);if(L=null,be){const Zt=!Be&&we.i===S.hits.length-1&&S.end==="miss";en&&(F=Y.stop+(we.motion.clip.jump?Y.jumpStop:0)+(we.perfect?Y.perfectExtra:0)+(Zt?.09:0)),tM(we,k);let kt=0;if(en){const lt=we.jump??we.motion.clip.jump,I=lt&&we.perfect?3:lt||we.perfect?2:1,K=I===2&&lt&&we.grade==="good";kt=C.play(I,we.start,we.flight.landing,!1,K),lt&&(L=we),kt===3?(F=Math.max(F,.205),_c(3)):K&&(F=Math.max(F,.14))}we.fake?kn("FAKE!","soft drop",!1):(en||we.perfect&&(!Be||we.mine))&&kn(kt===3?"THUNDER!":we.perfect?"PERFECT!":kt===2?"JUMP SMASH!":"SMASH!",en?Math.round(we.flight.speed*3.6)+" km/h":"",!1,kt===3)}}else if(Q.kind==="land"){j[S.winner<0?0:1]++;const we=be&&L&&L===S.hits.at(-1)&&S.winner===L.sign;if(we&&(C.play(4,L.flight.landing),_c(4)),Be){be&&pd(S.winner<0),De(S.winner<0?[30,50,60]:60);const en=w==="doubles";kn(we?"BOOM!":S.winner<0?"POINT!":en?"THEIR POINT":"RIVAL POINT",we?(S.winner<0?"Point to you":"Point to them")+" · "+Math.round(L.flight.speed*3.6)+" km/h":S.why,!0,we)}else if(be&&pd(!S.call),S.call)kn(S.call,S.why,!0);else{const en=S.hits.at(-1),Zt=en.style==="smash"?" · "+Math.round(en.flight.speed*3.6)+" km/h winner":" · winner";kn(we?"BOOM!":"POINT!",(S.winner<0?"You":"Rival")+Zt,!0,we)}}else kn(S.call,S.why,!0)}let qn=performance.now();function Wi(Q){var vn,bi,cn;const be=Math.max(0,Math.min(Y.maxFrame,(Q-qn)/1e3)),Be=se?be:0;qn=Q;const{fx:we,slow:en,aids:Zt}=he,kt=w!=="watch";if(Ee.pad(),Ht.poll(),kt&&se){S.step(P);const nt=At();if(nt!==xe&&(xe=nt,te=!1,nt&&nt.zone==="over"&&!ce.on&&k>1&&x.tip("high","High shuttle",l==="buttons"?Vn?"Tap Smash, then hold Back or Fore.":"Press S to load a smash, then swing.":l==="swipe"?"Drag down to smash it.":"Time it well and it is smashed for you.","good")),pe&&Q-pe.at>600&&(pe=null),pe&&(nt&&!nt.press||pe.side&&S.waiting&&S.server===0)){const Pt=pe.side||(nt?it(nt):"fore");S.press(0,Pt,Ht.aim()),nt&&l==="swipe"&&ge&&!B&&S.arm(0,ge),pe.released&&nt&&S.release(0,Pt,Ht.aim()),pe=null}qt()}let lt=S.state(P),I=(en&&!kt?Y.halfSpeed:1)*Y.speed*(kt?a.speed:1);ce.on&&se&&(ce.frame(Be),I*=ce.pace(),lt=S.state(P)),we&&(I*=S.tempo(P)*C.pace(),kt||((vn=lt.next)!=null&&vn.perfect&&lt.next.motion.clip.jump&&lt.shot.dt-lt.age<Y.slowSpan&&(I*=Y.jumpSlow),lt.shot.motion.clip.stretch&&lt.age>0&&lt.age<Y.breath&&(I*=Y.assist))),we||(F=0,C.clear(),L=null);const K=se?Be+z:0;let ae=Math.max(0,K-F)*I;F=Math.max(0,F-K),se&&(z=0);let re;for(const nt of S.events)nt.t>P-(kt?.5:-1e-9)&&(!re||nt.t<re.t)&&(re=nt);if(re&&se&&ae>=re.t-P)if(z=Math.max(0,ae-(re.t-P))/I,ae=Math.max(0,re.t-P),kt){P=Math.max(P,re.t);for(const nt of S.resolve(re))gn(nt)}else{P=re.t+1e-8;for(const nt of S.events)Math.abs(nt.t-re.t)<1e-8&&gn(nt)}else P+=ae;if(P>=S.duration){if(!kt)A(W+1);else if(!_e())X();else if(!fe){fe=!0,Ay();const nt=j[0]>j[1];se=!1;const Pt=w==="doubles";Ee.result({title:nt?Pt?"Your team takes it":"You take it":Pt?"They take it":Ii[s[1]]+" takes it",score:j[0]+" – "+j[1],line:"Longest rally "+h+" shots"+(u?" · your fastest smash "+u+" km/h":""),face:s[nt?0:1]})}}lt=S.state(P);const{shot:$,age:Se,players:Fe}=lt,Ve=$.style==="smash"&&Se>=0&&!lt.over;g.forEach((nt,Pt)=>{const{pose:xn,h:Xi}=Fe[Pt],Kl=Xi.motion.steps.land;if(we&&Xi.motion.clip.jump&&de[Pt]<Kl&&xn.t>=Kl&&eM(),we&&se&&xn.t>de[Pt]&&xn.t-de[Pt]<.12){const fr=Xi.motion.steps.tracks.flat().find($l=>$l.end>de[Pt]&&$l.end<=xn.t);fr&&nM(fr.type==="heel"||fr.role==="brake"||fr.type==="lower"||fr.type==="split",(xn.root.z<0?1:.5)*(Xi.motion.bounce?.3:1))}de[Pt]=xn.t,nt.draw(xn,we,Xi.motion)});const We=we&&Ve?Y.nudge*Math.sin(Y.shakeFrequency*Se)*Math.exp(-Se*Y.shakeDecay):0,$e=Fe[0],tt=$e.pose.t-$e.h.motion.steps.land,Xe=we&&$e.h.motion.clip.jump&&tt>0&&tt<.17?Y.landingPunch*Math.sin(Math.PI*tt/.17)**2:0,ut=$e.h.motion.clip.lunge&&$e.h.motion.steps.tracks.flat().find(nt=>nt.type==="heel"),xt=ut?$e.pose.t-ut.end:-1,Rt=we&&xt>0&&xt<.13?Y.lungePunch*Math.sin(Math.PI*xt/.13)**2:0,Jt=$.motion.clip.jump?1:.6;let ft=we&&Ve?Y.zoomPunch*Jt*Math.exp(-Se*11):0,Ye=0;if(we&&lt.over){const nt=kt?1:S.call?.3:1;C.floorAge<0&&(Ye=.16*nt*Math.sin(52*lt.sinceEnd)*Math.exp(-lt.sinceEnd*9)),ft+=.07*Math.min(1,Math.max(0,lt.sinceEnd-.25)/.9)}const An={drive:.024,clear:.018,lift:.018,block:.012,drop:.012,net:.01}[$.style];we&&An&&Se>=0&&!lt.over&&(ft+=An*Math.exp(-Se*13));const mt=C.kick();D(Be,$e.pose,We*Jt+Ye-Xe-Rt+mt.shake,ft+mt.zoom,we?lt.p:null);const Yt=et("streak"),_n=kt&&we&&!ce.on&&!lt.over&&k>=4?k:0;_n!==+Yt.dataset.n&&(Yt.dataset.n=_n,Yt.hidden=!_n,_n&&(Yt.textContent="Rally "+_n,Yt.classList.toggle("hot",_n>=Y.gather),Yt.getAnimations().forEach(nt=>{nt.cancel(),nt.play()}))),b.clear(e,t.domElement,Fe[1].pose.bat.bed),b.update(ae,k,lt.p,we),M(lt,e,we,Zt);const an=L&&S.winner===L.sign;C.floorAge>=0?U(C.floorAge,C.origin,1.25):U(we&&lt.over&&!an?lt.sinceEnd:-1,((bi=S.hits.at(-1))==null?void 0:bi.flight.landing)??lt.p,!kt&&S.call?.5:1),et("count").textContent=String(k).padStart(2,"0"),et("score-you").textContent=j[0],et("score-rival").textContent=j[1],!et("call").classList.contains("big")&&P-oe>Y.callTime&&(et("call").hidden=!0),et("fade").style.opacity=fe?0:Math.max(0,1-(P-S.begin)/.22,(P-S.duration+.22)/.22).toFixed(2),C.render(Be,be);const Rn=!kt||lt.over?null:B?S.preview(0,B.shot,B.aim):l==="buttons"&&At()?S.preview(0,ge,Ht.aim()):null;let wt=null;if(kt){const nt=Fe[0].pose,Pt=Ft(nt.root,Ct[0]);(cn=g[0].group.getObjectByName("head"))==null||cn.getWorldPosition(v);const xn=S.pending;wt=x.you(lt.over&&lt.sinceEnd>2?null:{x:Pt.x,z:Pt.z,head:v,feet:nt.legs.map(Xi=>Ft(Xi.spot,Ct[0])),mine:xn?xn.k===0:S.waiting&&S.server===0,between:lt.over||lt.age<0}),x.score(j,S.server%2),x.rally(k)}kt?R.update(lt,{pending:S.pending,now:P,armed:ge,faked:te,held:le,aim:Ht.aim(),stick:B,target:Rn&&{...Rn,name:te?"Fake drop":md[Rn.style]},goal:ce.goal(Rn==null?void 0:Rn.z),teach:ce.teach(),waiting:S.waiting&&S.server===0,scheme:l,you:wt}):y.update(lt,S,k,j),requestAnimationFrame(Wi)}A(0),Re(),ne(),qe(),et("loading").hidden=!0;const dr=n.get("play");n.has("learn")?await ke():["singles","doubles","watch"].includes(dr)?await ve(dr):(await ve("watch"),Ee.show("home")),requestAnimationFrame(Wi),window.rallyView={seek(Q,be){be!==void 0&&be!==W&&A(be),P=Q,F=z=0,se=!1,oe=Q},fire(Q){for(const be of S.events)be.t<=Q&&gn(be)},fx(Q){if(!he.fx||!Number.isInteger(Q)||Q<1||Q>4)return 0;const be=S.state(P).p.clone();Q===4&&(be.y=0);const Be=C.play(Q,be,be.clone().multiply({x:-.5,y:0,z:-1}),!0);return _c(Be),Be},open:ve,menu:Ee,get state(){return{mode:w,clock:P,score:[...j],server:ee,armed:ge,faked:te,playing:se,matchOver:fe,pending:S.pending&&{k:S.pending.k,t:S.pending.t,serve:!!S.pending.serve,sfx:S.pending.sfx,zone:S.pending.zone,press:S.pending.press}}},get point(){return S},get playing(){return se},get count(){return k},info:t.info.render}}hM().catch(G1);
