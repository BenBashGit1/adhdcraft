var Gu=Object.defineProperty;var Vu=s=>{throw TypeError(s)};var Wu=(s,t,e)=>t in s?Gu(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var w=(s,t,e)=>Wu(s,typeof t!="symbol"?t+"":t,e);var Ns=(s,t,e)=>t.has(s)?Vu("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(s):t.set(s,e);function Xu(s,t){for(var e=0;e<t.length;e++){const n=t[e];if(typeof n!="string"&&!Array.isArray(n)){for(const i in n)if(i!=="default"&&!(i in s)){const r=Object.getOwnPropertyDescriptor(n,i);r&&Object.defineProperty(s,i,r.get?r:{enumerable:!0,get:()=>n[i]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Bi="ADHDCraft",Ft=80,ci=40,he=80,ge=16,ur=1.62,$u=.6,ll=1.8,qu=4.4,Yu=6.6,ju=8.4,Ma=26,Tn=100,Ku=3,Ro=15,hl=5,Po=6,Zu=10,Xn=0,dl=1,ul="adhdcraft-",Ju="Oak Forest Valley",Qu="Desert Canyon",tf="Biome Border";function us(s){const t=Ft/2,e=Math.max(0,Math.min(1,(s-(t-8))/16));return 1-e*e*(3-2*e)}function ef(s){const t=us(s);return t>.66?Ju:t<.34?Qu:tf}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bc="172",nf=0,fl=1,sf=2,Yh=1,jh=2,Wn=3,Mi=0,Ke=1,Cn=2,gi=0,_s=1,pl=2,ml=3,gl=4,rf=5,Ni=100,of=101,af=102,cf=103,lf=104,hf=200,df=201,uf=202,ff=203,Sa=204,ba=205,pf=206,mf=207,gf=208,_f=209,vf=210,xf=211,yf=212,Mf=213,Sf=214,Ta=0,Ea=1,wa=2,Ss=3,Ca=4,Aa=5,Ra=6,Pa=7,Tc=0,bf=1,Tf=2,_i=0,Ef=1,wf=2,Cf=3,Kh=4,Af=5,Rf=6,Pf=7,Zh=300,bs=301,Ts=302,La=303,Da=304,Mo=306,Qn=1e3,qn=1001,Ia=1002,Oe=1003,Lf=1004,fr=1005,ln=1006,Lo=1007,ui=1008,ti=1009,Jh=1010,Qh=1011,er=1012,Ec=1013,Hi=1014,Yn=1015,ir=1016,wc=1017,Cc=1018,Es=1020,td=35902,ed=1021,nd=1022,An=1023,id=1024,sd=1025,vs=1026,ws=1027,rd=1028,Ac=1029,od=1030,Rc=1031,Pc=1033,Wr=33776,Xr=33777,$r=33778,qr=33779,ka=35840,Ua=35841,Na=35842,Fa=35843,Oa=36196,Ba=37492,za=37496,Ha=37808,Ga=37809,Va=37810,Wa=37811,Xa=37812,$a=37813,qa=37814,Ya=37815,ja=37816,Ka=37817,Za=37818,Ja=37819,Qa=37820,tc=37821,Yr=36492,ec=36494,nc=36495,ad=36283,ic=36284,sc=36285,rc=36286,Df=3200,If=3201,Lc=0,kf=1,kn="",Re="srgb",Cs="srgb-linear",so="linear",ae="srgb",Yi=7680,_l=519,Uf=512,Nf=513,Ff=514,cd=515,Of=516,Bf=517,zf=518,Hf=519,vl=35044,xl="300 es",jn=2e3,ro=2001;class Ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jr=Math.PI/180,oc=180/Math.PI;function sr(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[s&255]+ze[s>>8&255]+ze[s>>16&255]+ze[s>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function $t(s,t,e){return Math.max(t,Math.min(e,s))}function Gf(s,t){return(s%t+t)%t}function Do(s,t,e){return(1-e)*s+e*t}function Fs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Qe(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,i,r,o,a,c,l){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],T=i[1],b=i[4],S=i[7],L=i[2],A=i[5],C=i[8];return r[0]=o*_+a*T+c*L,r[3]=o*m+a*b+c*A,r[6]=o*p+a*S+c*C,r[1]=l*_+h*T+d*L,r[4]=l*m+h*b+d*A,r[7]=l*p+h*S+d*C,r[2]=u*_+f*T+g*L,r[5]=u*m+f*b+g*A,r[8]=u*p+f*S+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=u*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Io.makeScale(t,e)),this}rotate(t){return this.premultiply(Io.makeRotation(-t)),this}translate(t,e){return this.premultiply(Io.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Io=new Nt;function ld(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function oo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Vf(){const s=oo("canvas");return s.style.display="block",s}const yl={};function fs(s){s in yl||(yl[s]=!0,console.warn(s))}function Wf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Xf(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $f(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ml=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sl=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qf(){const s={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ae&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ae&&(i.r=xs(i.r),i.g=xs(i.g),i.b=xs(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?so:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Cs]:{primaries:t,whitePoint:n,transfer:so,toXYZ:Ml,fromXYZ:Sl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:t,whitePoint:n,transfer:ae,toXYZ:Ml,fromXYZ:Sl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}}),s}const ee=qf();function Zn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function xs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ji;class Yf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=oo("canvas")),ji.width=t.width,ji.height=t.height;const n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Zn(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jf=0;class hd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=sr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ko(i[o].image)):r.push(ko(i[o]))}else r=ko(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ko(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Yf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kf=0;class We extends Ds{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=qn,i=qn,r=ln,o=ui,a=An,c=ti,l=We.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=sr(),this.name="",this.source=new hd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Ia:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Ia:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Zh;We.DEFAULT_ANISOTROPY=1;class ce{constructor(t=0,e=0,n=0,i=1){ce.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(l+1)/2,S=(f+1)/2,L=(p+1)/2,A=(h+u)/4,C=(d+_)/4,D=(g+m)/4;return b>S&&b>L?b<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(b),i=A/n,r=C/n):S>L?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=A/i,r=D/i):L<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(L),n=C/r,i=D/r),this.set(n,i,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(d-_)/T,this.z=(u-h)/T,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this.w=$t(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this.w=$t(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zf extends Ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ce(0,0,t,e),this.scissorTest=!1,this.viewport=new ce(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new We(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new hd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gi extends Zf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class dd extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jf extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rr{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*_,T=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const L=Math.sqrt(b),A=Math.atan2(L,p*T);m=Math.sin(m*A)/L,a=Math.sin(a*A)/L}const S=a*T;if(c=c*m+u*S,l=l*m+f*S,h=h*m+g*S,d=d*m+_*S,m===1-a){const L=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=L,l*=L,h*=L,d*=L}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($t(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=$t(this.x,t.x,e.x),this.y=$t(this.y,t.y,e.y),this.z=$t(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=$t(this.x,t,e),this.y=$t(this.y,t,e),this.z=$t(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar($t(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uo.copy(this).projectOnVector(t),this.sub(Uo)}reflect(t){return this.sub(Uo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos($t(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uo=new I,bl=new rr;class or{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Os),mr.subVectors(this.max,Os),Ki.subVectors(t.a,Os),Zi.subVectors(t.b,Os),Ji.subVectors(t.c,Os),ei.subVectors(Zi,Ki),ni.subVectors(Ji,Zi),wi.subVectors(Ki,Ji);let e=[0,-ei.z,ei.y,0,-ni.z,ni.y,0,-wi.z,wi.y,ei.z,0,-ei.x,ni.z,0,-ni.x,wi.z,0,-wi.x,-ei.y,ei.x,0,-ni.y,ni.x,0,-wi.y,wi.x,0];return!No(e,Ki,Zi,Ji,mr)||(e=[1,0,0,0,1,0,0,0,1],!No(e,Ki,Zi,Ji,mr))?!1:(gr.crossVectors(ei,ni),e=[gr.x,gr.y,gr.z],No(e,Ki,Zi,Ji,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new I,new I,new I,new I,new I,new I,new I,new I],yn=new I,pr=new or,Ki=new I,Zi=new I,Ji=new I,ei=new I,ni=new I,wi=new I,Os=new I,mr=new I,gr=new I,Ci=new I;function No(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ci.fromArray(s,r);const a=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),c=t.dot(Ci),l=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Qf=new or,Bs=new I,Fo=new I;class So{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Qf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bs.subVectors(t,this.center);const e=Bs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Bs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bs.copy(t.center).add(Fo)),this.expandByPoint(Bs.copy(t.center).sub(Fo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new I,Oo=new I,_r=new I,ii=new I,Bo=new I,vr=new I,zo=new I;class ud{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Oo.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),ii.copy(this.origin).sub(Oo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(_r),a=ii.dot(this.direction),c=-ii.dot(_r),l=ii.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Oo).addScaledVector(_r,u),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const n=Bn.dot(this.direction),i=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,i,r){Bo.subVectors(e,t),vr.subVectors(n,t),zo.crossVectors(Bo,vr);let o=this.direction.dot(zo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ii.subVectors(this.origin,t);const c=a*this.direction.dot(vr.crossVectors(ii,vr));if(c<0)return null;const l=a*this.direction.dot(Bo.cross(ii));if(l<0||c+l>o)return null;const h=-a*ii.dot(zo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,i,r,o,a,c,l,h,d,u,f,g,_,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,u,f,g,_,m)}set(t,e,n,i,r,o,a,c,l,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Qi.setFromMatrixColumn(t,0).length(),r=1/Qi.setFromMatrixColumn(t,1).length(),o=1/Qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tp,t,ep)}lookAt(t,e,n){const i=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),si.crossVectors(n,on),si.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),si.crossVectors(n,on)),si.normalize(),xr.crossVectors(on,si),i[0]=si.x,i[4]=xr.x,i[8]=on.x,i[1]=si.y,i[5]=xr.y,i[9]=on.y,i[2]=si.z,i[6]=xr.z,i[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],T=n[3],b=n[7],S=n[11],L=n[15],A=i[0],C=i[4],D=i[8],M=i[12],y=i[1],R=i[5],G=i[9],z=i[13],X=i[2],q=i[6],$=i[10],J=i[14],V=i[3],rt=i[7],pt=i[11],Et=i[15];return r[0]=o*A+a*y+c*X+l*V,r[4]=o*C+a*R+c*q+l*rt,r[8]=o*D+a*G+c*$+l*pt,r[12]=o*M+a*z+c*J+l*Et,r[1]=h*A+d*y+u*X+f*V,r[5]=h*C+d*R+u*q+f*rt,r[9]=h*D+d*G+u*$+f*pt,r[13]=h*M+d*z+u*J+f*Et,r[2]=g*A+_*y+m*X+p*V,r[6]=g*C+_*R+m*q+p*rt,r[10]=g*D+_*G+m*$+p*pt,r[14]=g*M+_*z+m*J+p*Et,r[3]=T*A+b*y+S*X+L*V,r[7]=T*C+b*R+S*q+L*rt,r[11]=T*D+b*G+S*$+L*pt,r[15]=T*M+b*z+S*J+L*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*f-n*c*f)+_*(+e*c*f-e*l*u+r*o*u-i*o*f+i*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],T=d*m*l-_*u*l+_*c*f-a*m*f-d*c*p+a*u*p,b=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,S=h*_*l-g*d*l+g*a*f-o*_*f-h*a*p+o*d*p,L=g*d*c-h*_*c-g*a*u+o*_*u+h*a*m-o*d*m,A=e*T+n*b+i*S+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return t[0]=T*C,t[1]=(_*u*r-d*m*r-_*i*f+n*m*f+d*i*p-n*u*p)*C,t[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*p+n*c*p)*C,t[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*f-n*c*f)*C,t[4]=b*C,t[5]=(h*m*r-g*u*r+g*i*f-e*m*f-h*i*p+e*u*p)*C,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*C,t[7]=(o*u*r-h*c*r+h*i*l-e*u*l-o*i*f+e*c*f)*C,t[8]=S*C,t[9]=(g*d*r-h*_*r-g*n*f+e*_*f+h*n*p-e*d*p)*C,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*C,t[12]=L*C,t[13]=(h*_*i-g*d*i+g*n*u-e*_*u-h*n*m+e*d*m)*C,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*m-e*a*m)*C,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,_=o*h,m=o*d,p=a*d,T=c*l,b=c*h,S=c*d,L=n.x,A=n.y,C=n.z;return i[0]=(1-(_+p))*L,i[1]=(f+S)*L,i[2]=(g-b)*L,i[3]=0,i[4]=(f-S)*A,i[5]=(1-(u+p))*A,i[6]=(m+T)*A,i[7]=0,i[8]=(g+b)*C,i[9]=(m-T)*C,i[10]=(1-(u+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Qi.set(i[0],i[1],i[2]).length();const o=Qi.set(i[4],i[5],i[6]).length(),a=Qi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Mn.copy(this);const l=1/r,h=1/o,d=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=jn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(a===jn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ro)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=jn){const c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-r),u=(e+t)*l,f=(n+i)*h;let g,_;if(a===jn)g=(o+r)*d,_=-2*d;else if(a===ro)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Qi=new I,Mn=new xe,tp=new I(0,0,0),ep=new I(1,1,1),si=new I,xr=new I,on=new I,Tl=new xe,El=new rr;class gn{constructor(t=0,e=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin($t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-$t(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin($t(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-$t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Tl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Tl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return El.setFromEuler(this),this.setFromQuaternion(El,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class fd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let np=0;const wl=new I,ts=new rr,zn=new xe,yr=new I,zs=new I,ip=new I,sp=new rr,Cl=new I(1,0,0),Al=new I(0,1,0),Rl=new I(0,0,1),Pl={type:"added"},rp={type:"removed"},es={type:"childadded",child:null},Ho={type:"childremoved",child:null};class Ie extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=sr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new I,e=new gn,n=new rr,i=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new xe},normalMatrix:{value:new Nt}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(Rl,t)}translateOnAxis(t,e){return wl.copy(t).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(Rl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(zs,yr,this.up):zn.lookAt(yr,zs,this.up),this.quaternion.setFromRotationMatrix(zn),i&&(zn.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(zn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rp),Ho.child=t,this.dispatchEvent(Ho),Ho.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,ip),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,sp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ie.DEFAULT_UP=new I(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new I,Hn=new I,Go=new I,Gn=new I,ns=new I,is=new I,Ll=new I,Vo=new I,Wo=new I,Xo=new I,$o=new ce,qo=new ce,Yo=new ce;class pn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Sn.subVectors(i,e),Hn.subVectors(n,e),Go.subVectors(t,e);const o=Sn.dot(Sn),a=Sn.dot(Hn),c=Sn.dot(Go),l=Hn.dot(Hn),h=Hn.dot(Go),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return $o.setScalar(0),qo.setScalar(0),Yo.setScalar(0),$o.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,n),Yo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector($o,r.x),o.addScaledVector(qo,r.y),o.addScaledVector(Yo,r.z),o}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),Hn.subVectors(t,e),Sn.cross(Hn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),Sn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ns.subVectors(i,n),is.subVectors(r,n),Vo.subVectors(t,n);const c=ns.dot(Vo),l=is.dot(Vo);if(c<=0&&l<=0)return e.copy(n);Wo.subVectors(t,i);const h=ns.dot(Wo),d=is.dot(Wo);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ns,o);Xo.subVectors(t,r);const f=ns.dot(Xo),g=is.dot(Xo);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(is,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Ll.subVectors(r,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(Ll,a);const p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const pd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function jo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ee.workingColorSpace){if(t=Gf(t,1),e=$t(e,0,1),n=$t(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=jo(o,r,t+1/3),this.g=jo(o,r,t),this.b=jo(o,r,t-1/3)}return ee.toWorkingColorSpace(this,i),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){const n=pd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return ee.fromWorkingColorSpace(He.copy(this),t),Math.round($t(He.r*255,0,255))*65536+Math.round($t(He.g*255,0,255))*256+Math.round($t(He.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(He.copy(this),e);const n=He.r,i=He.g,r=He.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Re){ee.fromWorkingColorSpace(He.copy(this),t);const e=He.r,n=He.g,i=He.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Mr);const n=Do(ri.h,Mr.h,e),i=Do(ri.s,Mr.s,e),r=Do(ri.l,Mr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Ht;Ht.NAMES=pd;let op=0;class Vi extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=sr(),this.name="",this.type="Material",this.blending=_s,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=ba,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_s&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ba&&(n.blendDst=this.blendDst),this.blendEquation!==Ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Jn extends Vi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new I,Sr=new Xt;class Un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vl,this.updateRanges=[],this.gpuType=Yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Qe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Qe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),i=Qe(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Qe(e,this.array),n=Qe(n,this.array),i=Qe(i,this.array),r=Qe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==vl&&(t.usage=this.usage),t}}class md extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class gd extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class de extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let ap=0;const fn=new xe,Ko=new Ie,ss=new I,an=new or,Hs=new or,De=new I;class $e extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=sr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ld(t)?gd:md)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Nt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new de(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new or);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Hs.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(an.min,Hs.min),an.expandByPoint(De),De.addVectors(an.max,Hs.max),an.expandByPoint(De)):(an.expandByPoint(Hs.min),an.expandByPoint(Hs.max))}an.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(t,l),De.add(ss)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let D=0;D<n.count;D++)a[D]=new I,c[D]=new I;const l=new I,h=new I,d=new I,u=new Xt,f=new Xt,g=new Xt,_=new I,m=new I;function p(D,M,y){l.fromBufferAttribute(n,D),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,y),u.fromBufferAttribute(r,D),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[D].add(_),a[M].add(_),a[y].add(_),c[D].add(m),c[M].add(m),c[y].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let D=0,M=T.length;D<M;++D){const y=T[D],R=y.start,G=y.count;for(let z=R,X=R+G;z<X;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const b=new I,S=new I,L=new I,A=new I;function C(D){L.fromBufferAttribute(i,D),A.copy(L);const M=a[D];b.copy(M),b.sub(L.multiplyScalar(L.dot(M))).normalize(),S.crossVectors(A,M);const R=S.dot(c[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,R)}for(let D=0,M=T.length;D<M;++D){const y=T[D],R=y.start,G=y.count;for(let z=R,X=R+G;z<X;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new I,r=new I,o=new I,a=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new Un(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dl=new xe,Ai=new ud,br=new So,Il=new I,Tr=new I,Er=new I,wr=new I,Zo=new I,Cr=new I,kl=new I,Ar=new I;class zt extends Ie{constructor(t=new $e,e=new Jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Cr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(Zo.fromBufferAttribute(d,t),o?Cr.addScaledVector(Zo,h):Cr.addScaledVector(Zo.sub(e),h))}e.add(Cr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(br.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(br,Il)===null||Ai.origin.distanceToSquared(Il)>(t.far-t.near)**2))&&(Dl.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=T,L=b;S<L;S+=3){const A=a.getX(S),C=a.getX(S+1),D=a.getX(S+2);i=Rr(this,p,t,n,l,h,d,A,C,D),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const T=a.getX(m),b=a.getX(m+1),S=a.getX(m+2);i=Rr(this,o,t,n,l,h,d,T,b,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],T=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=T,L=b;S<L;S+=3){const A=S,C=S+1,D=S+2;i=Rr(this,p,t,n,l,h,d,A,C,D),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const T=m,b=m+1,S=m+2;i=Rr(this,o,t,n,l,h,d,T,b,S),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function cp(s,t,e,n,i,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Mi,a),c===null)return null;Ar.copy(a),Ar.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ar);return l<e.near||l>e.far?null:{distance:l,point:Ar.clone(),object:s}}function Rr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Tr),s.getVertexPosition(c,Er),s.getVertexPosition(l,wr);const h=cp(s,t,e,n,Tr,Er,wr,kl);if(h){const d=new I;pn.getBarycoord(kl,Tr,Er,wr,d),i&&(h.uv=pn.getInterpolatedAttribute(i,a,c,l,d,new Xt)),r&&(h.uv1=pn.getInterpolatedAttribute(r,a,c,l,d,new Xt)),o&&(h.normal=pn.getInterpolatedAttribute(o,a,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new I,materialIndex:0};pn.getNormal(Tr,Er,wr,u.normal),h.face=u,h.barycoord=d}return h}class Ee extends $e{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(d,2));function g(_,m,p,T,b,S,L,A,C,D,M){const y=S/C,R=L/D,G=S/2,z=L/2,X=A/2,q=C+1,$=D+1;let J=0,V=0;const rt=new I;for(let pt=0;pt<$;pt++){const Et=pt*R-z;for(let Vt=0;Vt<q;Vt++){const le=Vt*y-G;rt[_]=le*T,rt[m]=Et*b,rt[p]=X,l.push(rt.x,rt.y,rt.z),rt[_]=0,rt[m]=0,rt[p]=A>0?1:-1,h.push(rt.x,rt.y,rt.z),d.push(Vt/C),d.push(1-pt/D),J+=1}}for(let pt=0;pt<D;pt++)for(let Et=0;Et<C;Et++){const Vt=u+Et+q*pt,le=u+Et+q*(pt+1),j=u+(Et+1)+q*(pt+1),st=u+(Et+1)+q*pt;c.push(Vt,le,st),c.push(le,j,st),V+=6}a.addGroup(f,V,M),f+=V,u+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function je(s){const t={};for(let e=0;e<s.length;e++){const n=As(s[e]);for(const i in n)t[i]=n[i]}return t}function lp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function _d(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const hp={clone:As,merge:je};var dp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,up=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends Vi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dp,this.fragmentShader=up,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=lp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class vd extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const oi=new I,Ul=new Xt,Nl=new Xt;class cn extends vd{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oc*2*Math.atan(Math.tan(jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Nl),e.subVectors(Nl,Ul)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(jr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rs=-90,os=1;class fp extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new cn(rs,os,t,e);i.layers=this.layers,this.add(i);const r=new cn(rs,os,t,e);r.layers=this.layers,this.add(r);const o=new cn(rs,os,t,e);o.layers=this.layers,this.add(o);const a=new cn(rs,os,t,e);a.layers=this.layers,this.add(a);const c=new cn(rs,os,t,e);c.layers=this.layers,this.add(c);const l=new cn(rs,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class xd extends We{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pp extends Gi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new xd(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ee(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:gi});r.uniforms.tEquirect.value=e;const o=new zt(i,r),a=e.minFilter;return e.minFilter===ui&&(e.minFilter=ln),new fp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class Dc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new Dc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class mp extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const Jo=new I,gp=new I,_p=new Nt;class ki{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Jo.subVectors(n,e).cross(gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Jo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_p.getNormalMatrix(t),i=this.coplanarPoint(Jo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new So,Pr=new I;class Ic{constructor(t=new ki,e=new ki,n=new ki,i=new ki,r=new ki,o=new ki){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],T=i[13],b=i[14],S=i[15];if(n[0].setComponents(c-r,u-l,m-f,S-p).normalize(),n[1].setComponents(c+r,u+l,m+f,S+p).normalize(),n[2].setComponents(c+o,u+h,m+g,S+T).normalize(),n[3].setComponents(c-o,u-h,m-g,S-T).normalize(),n[4].setComponents(c-a,u-d,m-_,S-b).normalize(),e===jn)n[5].setComponents(c+a,u+d,m+_,S+b).normalize();else if(e===ro)n[5].setComponents(a,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Pr.x=i.normal.x>0?t.max.x:t.min.x,Pr.y=i.normal.y>0?t.max.y:t.min.y,Pr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ao extends Vi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const co=new I,lo=new I,Fl=new xe,Gs=new ud,Lr=new So,Qo=new I,Ol=new I;class kc extends Ie{constructor(t=new $e,e=new ao){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)co.fromBufferAttribute(e,i-1),lo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=co.distanceTo(lo);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(i),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;Fl.copy(i).invert(),Gs.copy(t.ray).applyMatrix4(Fl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=h.getX(_),T=h.getX(_+1),b=Dr(this,t,Gs,c,p,T);b&&e.push(b)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Dr(this,t,Gs,c,_,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=Dr(this,t,Gs,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Dr(this,t,Gs,c,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Dr(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(co.fromBufferAttribute(o,i),lo.fromBufferAttribute(o,r),e.distanceSqToSegment(co,lo,Qo,Ol)>n)return;Qo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Qo);if(!(c<t.near||c>t.far))return{distance:c,point:Ol.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Bl=new I,zl=new I;class vp extends kc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Bl.fromBufferAttribute(e,i),zl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Bl.distanceTo(zl);t.setAttribute("lineDistance",new de(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Mt extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Is extends We{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yd extends We{constructor(t,e,n,i,r,o,a,c,l,h=vs){if(h!==vs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Hi),n===void 0&&h===ws&&(n=Es),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Oe,this.minFilter=c!==void 0?c:Oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ho extends $e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new I,h=new Xt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(a,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ho(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Uc extends $e{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;T(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new de(d,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(f,2));function T(){const S=new I,L=new I;let A=0;const C=(e-t)/n;for(let D=0;D<=r;D++){const M=[],y=D/r,R=y*(e-t)+t;for(let G=0;G<=i;G++){const z=G/i,X=z*c+a,q=Math.sin(X),$=Math.cos(X);L.x=R*q,L.y=-y*n+m,L.z=R*$,d.push(L.x,L.y,L.z),S.set(q,C,$).normalize(),u.push(S.x,S.y,S.z),f.push(z,1-y),M.push(g++)}_.push(M)}for(let D=0;D<i;D++)for(let M=0;M<r;M++){const y=_[M][D],R=_[M+1][D],G=_[M+1][D+1],z=_[M][D+1];(t>0||M!==0)&&(h.push(y,R,z),A+=3),(e>0||M!==r-1)&&(h.push(R,G,z),A+=3)}l.addGroup(p,A,0),p+=A}function b(S){const L=g,A=new Xt,C=new I;let D=0;const M=S===!0?t:e,y=S===!0?1:-1;for(let G=1;G<=i;G++)d.push(0,m*y,0),u.push(0,y,0),f.push(.5,.5),g++;const R=g;for(let G=0;G<=i;G++){const X=G/i*c+a,q=Math.cos(X),$=Math.sin(X);C.x=M*$,C.y=m*y,C.z=M*q,d.push(C.x,C.y,C.z),u.push(0,y,0),A.x=q*.5+.5,A.y=$*.5*y+.5,f.push(A.x,A.y),g++}for(let G=0;G<i;G++){const z=L+G,X=R+G;S===!0?h.push(X,X+1,z):h.push(X+1,X,z),D+=3}l.addGroup(p,D,S===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}const Ir=new I,kr=new I,ta=new I,Ur=new pn;class xp extends $e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(jr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:p}=Ur;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Ur.getNormal(ta),d[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let T=0;T<3;T++){const b=(T+1)%3,S=d[T],L=d[b],A=Ur[h[T]],C=Ur[h[b]],D=`${S}_${L}`,M=`${L}_${S}`;M in u&&u[M]?(ta.dot(u[M].normal)<=r&&(f.push(A.x,A.y,A.z),f.push(C.x,C.y,C.z)),u[M]=null):D in u||(u[D]={index0:l[T],index1:l[b],normal:ta.clone()})}}for(const g in u)if(u[g]){const{index0:_,index1:m}=u[g];Ir.fromBufferAttribute(a,_),kr.fromBufferAttribute(a,m),f.push(Ir.x,Ir.y,Ir.z),f.push(kr.x,kr.y,kr.z)}this.setAttribute("position",new de(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ar extends $e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const T=p*u-o;for(let b=0;b<l;b++){const S=b*d-r;g.push(S,-T,0),_.push(0,0,1),m.push(b/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let T=0;T<a;T++){const b=T+l*p,S=T+l*(p+1),L=T+1+l*(p+1),A=T+1+l*p;f.push(b,S,A),f.push(S,L,A)}this.setIndex(f),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ar(t.width,t.height,t.widthSegments,t.heightSegments)}}class mn extends $e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new I,u=new I,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const T=[],b=p/n;let S=0;p===0&&o===0?S=.5/e:p===n&&c===Math.PI&&(S=-.5/e);for(let L=0;L<=e;L++){const A=L/e;d.x=-t*Math.cos(i+A*r)*Math.sin(o+b*a),d.y=t*Math.cos(o+b*a),d.z=t*Math.sin(i+A*r)*Math.sin(o+b*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(A+S,1-b),T.push(l++)}h.push(T)}for(let p=0;p<n;p++)for(let T=0;T<e;T++){const b=h[p][T+1],S=h[p][T],L=h[p+1][T],A=h[p+1][T+1];(p!==0||o>0)&&f.push(b,S,A),(p!==n-1||c<Math.PI)&&f.push(S,L,A)}this.setIndex(f),this.setAttribute("position",new de(g,3)),this.setAttribute("normal",new de(_,3)),this.setAttribute("uv",new de(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Nc extends $e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new I,d=new I,u=new I;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,T=(i+1)*f+g;o.push(_,m,T),o.push(m,p,T)}this.setIndex(o),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class sn extends Vi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class as extends Vi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class yp extends Vi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mp extends Vi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Fc extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Sp extends Fc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ea=new xe,Hl=new I,Gl=new I;class Md{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new ce(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hl),Gl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gl),e.updateMatrixWorld(),ea.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ea),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ea)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vl=new xe,Vs=new I,na=new I;class bp extends Md{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new ce(2,1,1,1),new ce(0,1,1,1),new ce(3,1,1,1),new ce(1,1,1,1),new ce(3,0,1,1),new ce(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Vs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Vs),na.copy(n.position),na.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(na),n.updateMatrixWorld(),i.makeTranslation(-Vs.x,-Vs.y,-Vs.z),Vl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vl)}}class uo extends Fc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new bp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Sd extends vd{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Tp extends Md{constructor(){super(new Sd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ep extends Fc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new Tp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class wp extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Cp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Wl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Wl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Wl(){return performance.now()}function Xl(s,t,e,n){const i=Ap(n);switch(e){case ed:return s*t;case id:return s*t;case sd:return s*t*2;case rd:return s*t/i.components*i.byteLength;case Ac:return s*t/i.components*i.byteLength;case od:return s*t*2/i.components*i.byteLength;case Rc:return s*t*2/i.components*i.byteLength;case nd:return s*t*3/i.components*i.byteLength;case An:return s*t*4/i.components*i.byteLength;case Pc:return s*t*4/i.components*i.byteLength;case Wr:case Xr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $r:case qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ua:case Fa:return Math.max(s,16)*Math.max(t,8)/4;case ka:case Na:return Math.max(s,8)*Math.max(t,8)/2;case Oa:case Ba:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case $a:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ja:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Yr:case ec:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ad:case ic:return Math.ceil(s/4)*Math.ceil(t/4)*8;case sc:case rc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ap(s){switch(s){case ti:case Jh:return{byteLength:1,components:1};case er:case Qh:case ir:return{byteLength:2,components:1};case wc:case Cc:return{byteLength:2,components:4};case Hi:case Ec:case Yn:return{byteLength:4,components:1};case td:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bd(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Rp(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var Pp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ip=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Np=`#ifdef USE_AOMAP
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
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,Bp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Wp=`#ifdef USE_BUMPMAP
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Qp=`#define PI 3.141592653589793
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
} // validated`,t0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,e0=`vec3 transformedNormal = objectNormal;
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
#endif`,d0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,_0=`#ifdef USE_GRADIENTMAP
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
}`,v0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,x0=`LambertMaterial material;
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
#endif`,S0=`#ifdef USE_ENVMAP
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
#endif`,b0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,C0=`PhysicalMaterial material;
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
#endif`,A0=`struct PhysicalMaterial {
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
}`,R0=`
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
#endif`,L0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,U0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,N0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,F0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,O0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,B0=`#if defined( USE_POINTS_UV )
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
#endif`,z0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,H0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,V0=`#if defined( USE_MORPHCOLORS )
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
#endif`,$0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pm=`float getShadowMask() {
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
}`,mm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`#include <common>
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
}`,Nm=`#if DEPTH_PACKING == 3200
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
}`,Fm=`#define DISTANCE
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
}`,Om=`#define DISTANCE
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
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#define LAMBERT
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
}`,$m=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,jm=`#define NORMAL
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
}`,Km=`#define NORMAL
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
}`,Zm=`#define PHONG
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
}`,Jm=`#define PHONG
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
}`,Qm=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,ng=`#define TOON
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
}`,ig=`uniform float size;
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:Pp,alphahash_pars_fragment:Lp,alphamap_fragment:Dp,alphamap_pars_fragment:Ip,alphatest_fragment:kp,alphatest_pars_fragment:Up,aomap_fragment:Np,aomap_pars_fragment:Fp,batching_pars_vertex:Op,batching_vertex:Bp,begin_vertex:zp,beginnormal_vertex:Hp,bsdfs:Gp,iridescence_fragment:Vp,bumpmap_pars_fragment:Wp,clipping_planes_fragment:Xp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:qp,clipping_planes_vertex:Yp,color_fragment:jp,color_pars_fragment:Kp,color_pars_vertex:Zp,color_vertex:Jp,common:Qp,cube_uv_reflection_fragment:t0,defaultnormal_vertex:e0,displacementmap_pars_vertex:n0,displacementmap_vertex:i0,emissivemap_fragment:s0,emissivemap_pars_fragment:r0,colorspace_fragment:o0,colorspace_pars_fragment:a0,envmap_fragment:c0,envmap_common_pars_fragment:l0,envmap_pars_fragment:h0,envmap_pars_vertex:d0,envmap_physical_pars_fragment:S0,envmap_vertex:u0,fog_vertex:f0,fog_pars_vertex:p0,fog_fragment:m0,fog_pars_fragment:g0,gradientmap_pars_fragment:_0,lightmap_pars_fragment:v0,lights_lambert_fragment:x0,lights_lambert_pars_fragment:y0,lights_pars_begin:M0,lights_toon_fragment:b0,lights_toon_pars_fragment:T0,lights_phong_fragment:E0,lights_phong_pars_fragment:w0,lights_physical_fragment:C0,lights_physical_pars_fragment:A0,lights_fragment_begin:R0,lights_fragment_maps:P0,lights_fragment_end:L0,logdepthbuf_fragment:D0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:U0,map_fragment:N0,map_pars_fragment:F0,map_particle_fragment:O0,map_particle_pars_fragment:B0,metalnessmap_fragment:z0,metalnessmap_pars_fragment:H0,morphinstance_vertex:G0,morphcolor_vertex:V0,morphnormal_vertex:W0,morphtarget_pars_vertex:X0,morphtarget_vertex:$0,normal_fragment_begin:q0,normal_fragment_maps:Y0,normal_pars_fragment:j0,normal_pars_vertex:K0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:Q0,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:em,iridescence_pars_fragment:nm,opaque_fragment:im,packing:sm,premultiplied_alpha_fragment:rm,project_vertex:om,dithering_fragment:am,dithering_pars_fragment:cm,roughnessmap_fragment:lm,roughnessmap_pars_fragment:hm,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:um,shadowmap_vertex:fm,shadowmask_pars_fragment:pm,skinbase_vertex:mm,skinning_pars_vertex:gm,skinning_vertex:_m,skinnormal_vertex:vm,specularmap_fragment:xm,specularmap_pars_fragment:ym,tonemapping_fragment:Mm,tonemapping_pars_fragment:Sm,transmission_fragment:bm,transmission_pars_fragment:Tm,uv_pars_fragment:Em,uv_pars_vertex:wm,uv_vertex:Cm,worldpos_vertex:Am,background_vert:Rm,background_frag:Pm,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Im,cube_frag:km,depth_vert:Um,depth_frag:Nm,distanceRGBA_vert:Fm,distanceRGBA_frag:Om,equirect_vert:Bm,equirect_frag:zm,linedashed_vert:Hm,linedashed_frag:Gm,meshbasic_vert:Vm,meshbasic_frag:Wm,meshlambert_vert:Xm,meshlambert_frag:$m,meshmatcap_vert:qm,meshmatcap_frag:Ym,meshnormal_vert:jm,meshnormal_frag:Km,meshphong_vert:Zm,meshphong_frag:Jm,meshphysical_vert:Qm,meshphysical_frag:tg,meshtoon_vert:eg,meshtoon_frag:ng,points_vert:ig,points_frag:sg,shadow_vert:rg,shadow_frag:og,sprite_vert:ag,sprite_frag:cg},ot={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},In={basic:{uniforms:je([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:je([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:je([ot.common,ot.specularmap,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,ot.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:je([ot.common,ot.envmap,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.roughnessmap,ot.metalnessmap,ot.fog,ot.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:je([ot.common,ot.aomap,ot.lightmap,ot.emissivemap,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.gradientmap,ot.fog,ot.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:je([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,ot.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:je([ot.points,ot.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:je([ot.common,ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:je([ot.common,ot.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:je([ot.common,ot.bumpmap,ot.normalmap,ot.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:je([ot.sprite,ot.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distanceRGBA:{uniforms:je([ot.common,ot.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distanceRGBA_vert,fragmentShader:Bt.distanceRGBA_frag},shadow:{uniforms:je([ot.lights,ot.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};In.physical={uniforms:je([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};const Nr={r:0,b:0,g:0},Pi=new gn,lg=new xe;function hg(s,t,e,n,i,r,o){const a=new Ht(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(b){let S=b.isScene===!0?b.background:null;return S&&S.isTexture&&(S=(b.backgroundBlurriness>0?e:t).get(S)),S}function _(b){let S=!1;const L=g(b);L===null?p(a,c):L&&L.isColor&&(p(L,1),S=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,S){const L=g(S);L&&(L.isCubeTexture||L.mapping===Mo)?(h===void 0&&(h=new zt(new Ee(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:As(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,C,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Pi.copy(S.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=L,h.material.uniforms.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Pi)),h.material.toneMapped=ee.getTransfer(L.colorSpace)!==ae,(d!==L||u!==L.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=L,u=L.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):L&&L.isTexture&&(l===void 0&&(l=new zt(new ar(2,2),new Si({name:"BackgroundMaterial",uniforms:As(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=L,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ee.getTransfer(L.colorSpace)!==ae,L.matrixAutoUpdate===!0&&L.updateMatrix(),l.material.uniforms.uvTransform.value.copy(L.matrix),(d!==L||u!==L.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=L,u=L.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,S){b.getRGB(Nr,_d(s)),n.buffers.color.setClear(Nr.r,Nr.g,Nr.b,S,o)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),c=S,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:_,addToRenderList:m,dispose:T}}function dg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(y,R,G,z,X){let q=!1;const $=d(z,G,R);r!==$&&(r=$,l(r.object)),q=f(y,z,G,X),q&&g(y,z,G,X),X!==null&&t.update(X,s.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,S(y,R,G,z),X!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function d(y,R,G){const z=G.wireframe===!0;let X=n[y.id];X===void 0&&(X={},n[y.id]=X);let q=X[R.id];q===void 0&&(q={},X[R.id]=q);let $=q[z];return $===void 0&&($=u(c()),q[z]=$),$}function u(y){const R=[],G=[],z=[];for(let X=0;X<e;X++)R[X]=0,G[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:G,attributeDivisors:z,object:y,attributes:{},index:null}}function f(y,R,G,z){const X=r.attributes,q=R.attributes;let $=0;const J=G.getAttributes();for(const V in J)if(J[V].location>=0){const pt=X[V];let Et=q[V];if(Et===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(Et=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(Et=y.instanceColor)),pt===void 0||pt.attribute!==Et||Et&&pt.data!==Et.data)return!0;$++}return r.attributesNum!==$||r.index!==z}function g(y,R,G,z){const X={},q=R.attributes;let $=0;const J=G.getAttributes();for(const V in J)if(J[V].location>=0){let pt=q[V];pt===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(pt=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(pt=y.instanceColor));const Et={};Et.attribute=pt,pt&&pt.data&&(Et.data=pt.data),X[V]=Et,$++}r.attributes=X,r.attributesNum=$,r.index=z}function _(){const y=r.newAttributes;for(let R=0,G=y.length;R<G;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const G=r.newAttributes,z=r.enabledAttributes,X=r.attributeDivisors;G[y]=1,z[y]===0&&(s.enableVertexAttribArray(y),z[y]=1),X[y]!==R&&(s.vertexAttribDivisor(y,R),X[y]=R)}function T(){const y=r.newAttributes,R=r.enabledAttributes;for(let G=0,z=R.length;G<z;G++)R[G]!==y[G]&&(s.disableVertexAttribArray(G),R[G]=0)}function b(y,R,G,z,X,q,$){$===!0?s.vertexAttribIPointer(y,R,G,X,q):s.vertexAttribPointer(y,R,G,z,X,q)}function S(y,R,G,z){_();const X=z.attributes,q=G.getAttributes(),$=R.defaultAttributeValues;for(const J in q){const V=q[J];if(V.location>=0){let rt=X[J];if(rt===void 0&&(J==="instanceMatrix"&&y.instanceMatrix&&(rt=y.instanceMatrix),J==="instanceColor"&&y.instanceColor&&(rt=y.instanceColor)),rt!==void 0){const pt=rt.normalized,Et=rt.itemSize,Vt=t.get(rt);if(Vt===void 0)continue;const le=Vt.buffer,j=Vt.type,st=Vt.bytesPerElement,yt=j===s.INT||j===s.UNSIGNED_INT||rt.gpuType===Ec;if(rt.isInterleavedBufferAttribute){const lt=rt.data,Pt=lt.stride,It=rt.offset;if(lt.isInstancedInterleavedBuffer){for(let Wt=0;Wt<V.locationSize;Wt++)p(V.location+Wt,lt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Wt=0;Wt<V.locationSize;Wt++)m(V.location+Wt);s.bindBuffer(s.ARRAY_BUFFER,le);for(let Wt=0;Wt<V.locationSize;Wt++)b(V.location+Wt,Et/V.locationSize,j,pt,Pt*st,(It+Et/V.locationSize*Wt)*st,yt)}else{if(rt.isInstancedBufferAttribute){for(let lt=0;lt<V.locationSize;lt++)p(V.location+lt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let lt=0;lt<V.locationSize;lt++)m(V.location+lt);s.bindBuffer(s.ARRAY_BUFFER,le);for(let lt=0;lt<V.locationSize;lt++)b(V.location+lt,Et/V.locationSize,j,pt,Et*st,Et/V.locationSize*lt*st,yt)}}else if($!==void 0){const pt=$[J];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(V.location,pt);break;case 3:s.vertexAttrib3fv(V.location,pt);break;case 4:s.vertexAttrib4fv(V.location,pt);break;default:s.vertexAttrib1fv(V.location,pt)}}}}T()}function L(){D();for(const y in n){const R=n[y];for(const G in R){const z=R[G];for(const X in z)h(z[X].object),delete z[X];delete R[G]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const G in R){const z=R[G];for(const X in z)h(z[X].object),delete z[X];delete R[G]}delete n[y.id]}function C(y){for(const R in n){const G=n[R];if(G[y.id]===void 0)continue;const z=G[y.id];for(const X in z)h(z[X].object),delete z[X];delete G[y.id]}}function D(){M(),o=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:D,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:T}}function ug(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function fg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==An&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ti&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Yn&&!D)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),T=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:S,vertexTextures:L,maxSamples:A}}function pg(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ki,a=new Nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const T=r?0:n,b=T*4;let S=p.clippingState||null;c.value=S,S=h(g,u,b,f);for(let L=0;L!==b;++L)S[L]=e[L];p.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,T=u.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,S=f;b!==_;++b,S+=4)o.copy(d[b]).applyMatrix4(T,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function mg(s){let t=new WeakMap;function e(o,a){return a===La?o.mapping=bs:a===Da&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===La||a===Da)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new pp(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ps=4,$l=[.125,.215,.35,.446,.526,.582],Fi=20,ia=new Sd,ql=new Ht;let sa=null,ra=0,oa=0,aa=!1;const Ui=(1+Math.sqrt(5))/2,cs=1/Ui,Yl=[new I(-Ui,cs,0),new I(Ui,cs,0),new I(-cs,0,Ui),new I(cs,0,Ui),new I(0,Ui,-cs),new I(0,Ui,cs),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class jl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(sa,ra,oa),this._renderer.xr.enabled=aa,t.scissorTest=!1,Fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),sa=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),oa=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:ir,format:An,colorSpace:Cs,depthBuffer:!1},i=Kl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gg(r)),this._blurMaterial=_g(r,t,e)}return i}_compileMaterial(t){const e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,ia)}_sceneToCubeUV(t,e,n,i){const a=new cn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(ql),h.toneMapping=_i,h.autoClear=!1;const f=new Jn({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new zt(new Ee,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(ql),_=!0);for(let p=0;p<6;p++){const T=p%3;T===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):T===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const b=this._cubeSize;Fr(i,T*b,p>2?b:0,b,b),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===bs||t.mapping===Ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Fr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ia)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Yl[(i-r-1)%Yl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new zt(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Fi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Fi;m>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);const p=[];let T=0;for(let C=0;C<Fi;++C){const D=C/_,M=Math.exp(-D*D/2);p.push(M),C===0?T+=M:C<m&&(T+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/T;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;const S=this._sizeLods[i],L=3*S*(i>b-ps?i-b+ps:0),A=4*(this._cubeSize-S);Fr(e,L,A,3*S,2*S),c.setRenderTarget(e),c.render(d,ia)}}function gg(s){const t=[],e=[],n=[];let i=s;const r=s-ps+1+$l.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ps?c=$l[o-s+ps-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,T=new Float32Array(_*g*f),b=new Float32Array(m*g*f),S=new Float32Array(p*g*f);for(let A=0;A<f;A++){const C=A%3*2/3-1,D=A>2?0:-1,M=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];T.set(M,_*g*A),b.set(u,m*g*A);const y=[A,A,A,A,A,A];S.set(y,p*g*A)}const L=new $e;L.setAttribute("position",new Un(T,_)),L.setAttribute("uv",new Un(b,m)),L.setAttribute("faceIndex",new Un(S,p)),t.push(L),i>ps&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Kl(s,t,e){const n=new Gi(s,t,e);return n.texture.mapping=Mo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function _g(s,t,e){const n=new Float32Array(Fi),i=new I(0,1,0);return new Si({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Zl(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Oc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Jl(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Oc(){return`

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
	`}function vg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===La||c===Da,h=c===bs||c===Ts;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new jl(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new jl(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function xg(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&fs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function yg(s,t,e,n){const i={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],s.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const T=f.array;_=f.version;for(let b=0,S=T.length;b<S;b+=3){const L=T[b+0],A=T[b+1],C=T[b+2];u.push(L,A,A,C,C,L)}}else if(g!==void 0){const T=g.array;_=g.version;for(let b=0,S=T.length/3-1;b<S;b+=3){const L=b+0,A=b+1,C=b+2;u.push(L,A,A,C,C,L)}}else return;const m=new(ld(u)?gd:md)(u,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Mg(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let T=0;T<g;T++)p+=f[T]*_[T];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Sg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function bg(s,t,e){const n=new WeakMap,i=new ce;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let y=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var f=y;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let S=0;g===!0&&(S=1),_===!0&&(S=2),m===!0&&(S=3);let L=a.attributes.position.count*S,A=1;L>t.maxTextureSize&&(A=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const C=new Float32Array(L*A*4*d),D=new dd(C,L,A,d);D.type=Yn,D.needsUpdate=!0;const M=S*4;for(let R=0;R<d;R++){const G=p[R],z=T[R],X=b[R],q=L*A*4*R;for(let $=0;$<G.count;$++){const J=$*M;g===!0&&(i.fromBufferAttribute(G,$),C[q+J+0]=i.x,C[q+J+1]=i.y,C[q+J+2]=i.z,C[q+J+3]=0),_===!0&&(i.fromBufferAttribute(z,$),C[q+J+4]=i.x,C[q+J+5]=i.y,C[q+J+6]=i.z,C[q+J+7]=0),m===!0&&(i.fromBufferAttribute(X,$),C[q+J+8]=i.x,C[q+J+9]=i.y,C[q+J+10]=i.z,C[q+J+11]=X.itemSize===4?i.w:1)}}u={count:d,texture:D,size:new Xt(L,A)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function Tg(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Td=new We,Ql=new yd(1,1),Ed=new dd,wd=new Jf,Cd=new xd,th=[],eh=[],nh=new Float32Array(16),ih=new Float32Array(9),sh=new Float32Array(4);function ks(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=th[i];if(r===void 0&&(r=new Float32Array(i),th[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function bo(s,t){let e=eh[t];e===void 0&&(e=new Int32Array(t),eh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Eg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function wg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function Cg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function Ag(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function Rg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;sh.set(n),s.uniformMatrix2fv(this.addr,!1,sh),Le(e,n)}}function Pg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;ih.set(n),s.uniformMatrix3fv(this.addr,!1,ih),Le(e,n)}}function Lg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;nh.set(n),s.uniformMatrix4fv(this.addr,!1,nh),Le(e,n)}}function Dg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ig(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function kg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function Ug(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function Ng(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Fg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function Og(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function Bg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function zg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ql.compareFunction=cd,r=Ql):r=Td,e.setTexture2D(t||r,i)}function Hg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||wd,i)}function Gg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Cd,i)}function Vg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ed,i)}function Wg(s){switch(s){case 5126:return Eg;case 35664:return wg;case 35665:return Cg;case 35666:return Ag;case 35674:return Rg;case 35675:return Pg;case 35676:return Lg;case 5124:case 35670:return Dg;case 35667:case 35671:return Ig;case 35668:case 35672:return kg;case 35669:case 35673:return Ug;case 5125:return Ng;case 36294:return Fg;case 36295:return Og;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return zg;case 35679:case 36299:case 36307:return Hg;case 35680:case 36300:case 36308:case 36293:return Gg;case 36289:case 36303:case 36311:case 36292:return Vg}}function Xg(s,t){s.uniform1fv(this.addr,t)}function $g(s,t){const e=ks(t,this.size,2);s.uniform2fv(this.addr,e)}function qg(s,t){const e=ks(t,this.size,3);s.uniform3fv(this.addr,e)}function Yg(s,t){const e=ks(t,this.size,4);s.uniform4fv(this.addr,e)}function jg(s,t){const e=ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Kg(s,t){const e=ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Zg(s,t){const e=ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Jg(s,t){s.uniform1iv(this.addr,t)}function Qg(s,t){s.uniform2iv(this.addr,t)}function t_(s,t){s.uniform3iv(this.addr,t)}function e_(s,t){s.uniform4iv(this.addr,t)}function n_(s,t){s.uniform1uiv(this.addr,t)}function i_(s,t){s.uniform2uiv(this.addr,t)}function s_(s,t){s.uniform3uiv(this.addr,t)}function r_(s,t){s.uniform4uiv(this.addr,t)}function o_(s,t,e){const n=this.cache,i=t.length,r=bo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Td,r[o])}function a_(s,t,e){const n=this.cache,i=t.length,r=bo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||wd,r[o])}function c_(s,t,e){const n=this.cache,i=t.length,r=bo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Cd,r[o])}function l_(s,t,e){const n=this.cache,i=t.length,r=bo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ed,r[o])}function h_(s){switch(s){case 5126:return Xg;case 35664:return $g;case 35665:return qg;case 35666:return Yg;case 35674:return jg;case 35675:return Kg;case 35676:return Zg;case 5124:case 35670:return Jg;case 35667:case 35671:return Qg;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return l_}}class d_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wg(e.type)}}class u_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}}class f_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const ca=/(\w+)(\])?(\[|\.)?/g;function rh(s,t){s.seq.push(t),s.map[t.id]=t}function p_(s,t,e){const n=s.name,i=n.length;for(ca.lastIndex=0;;){const r=ca.exec(n),o=ca.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){rh(e,l===void 0?new d_(a,s,t):new u_(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new f_(a),rh(e,d)),e=d}}}class Kr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);p_(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function oh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const m_=37297;let g_=0;function __(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ah=new Nt;function v_(s){ee._getMatrix(ah,ee.workingColorSpace,s);const t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(s)){case so:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ch(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+__(s.getShaderSource(t),o)}else return i}function x_(s,t){const e=v_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function y_(s,t){let e;switch(t){case Ef:e="Linear";break;case wf:e="Reinhard";break;case Cf:e="Cineon";break;case Kh:e="ACESFilmic";break;case Rf:e="AgX";break;case Pf:e="Neutral";break;case Af:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Or=new I;function M_(){ee.getLuminanceCoefficients(Or);const s=Or.x.toFixed(4),t=Or.y.toFixed(4),e=Or.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ys).join(`
`)}function b_(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T_(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ys(s){return s!==""}function lh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(s){return s.replace(E_,C_)}const w_=new Map;function C_(s,t){let e=Bt[t];if(e===void 0){const n=w_.get(t);if(n!==void 0)e=Bt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}const A_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(s){return s.replace(A_,R_)}function R_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function uh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function P_(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function L_(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case bs:case Ts:t="ENVMAP_TYPE_CUBE";break;case Mo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function D_(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ts:t="ENVMAP_MODE_REFRACTION";break}return t}function I_(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Tc:t="ENVMAP_BLENDING_MULTIPLY";break;case bf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function k_(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function U_(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=P_(e),l=L_(e),h=D_(e),d=I_(e),u=k_(e),f=S_(e),g=b_(r),_=i.createProgram();let m,p,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ys).join(`
`),p.length>0&&(p+=`
`)):(m=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ys).join(`
`),p=[uh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?Bt.tonemapping_pars_fragment:"",e.toneMapping!==_i?y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,x_("linearToOutputTexel",e.outputColorSpace),M_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ys).join(`
`)),o=ac(o),o=lh(o,e),o=hh(o,e),a=ac(a),a=lh(a,e),a=hh(a,e),o=dh(o),a=dh(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=T+m+o,S=T+p+a,L=oh(i,i.VERTEX_SHADER,b),A=oh(i,i.FRAGMENT_SHADER,S);i.attachShader(_,L),i.attachShader(_,A),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(R){if(s.debug.checkShaderErrors){const G=i.getProgramInfoLog(_).trim(),z=i.getShaderInfoLog(L).trim(),X=i.getShaderInfoLog(A).trim();let q=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,L,A);else{const J=ch(i,L,"vertex"),V=ch(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+J+`
`+V)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(z===""||X==="")&&($=!1);$&&(R.diagnostics={runnable:q,programLog:G,vertexShader:{log:z,prefix:m},fragmentShader:{log:X,prefix:p}})}i.deleteShader(L),i.deleteShader(A),D=new Kr(i,_),M=T_(i,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(_,m_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=A,this}let N_=0;class F_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new O_(t),e.set(t,n)),n}}class O_{constructor(t){this.id=N_++,this.code=t,this.usedTimes=0}}function B_(s,t,e,n,i,r,o){const a=new fd,c=new F_,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,y,R,G,z){const X=G.fog,q=z.geometry,$=M.isMeshStandardMaterial?G.environment:null,J=(M.isMeshStandardMaterial?e:t).get(M.envMap||$),V=J&&J.mapping===Mo?J.image.height:null,rt=g[M.type];M.precision!==null&&(f=i.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Et=pt!==void 0?pt.length:0;let Vt=0;q.morphAttributes.position!==void 0&&(Vt=1),q.morphAttributes.normal!==void 0&&(Vt=2),q.morphAttributes.color!==void 0&&(Vt=3);let le,j,st,yt;if(rt){const re=In[rt];le=re.vertexShader,j=re.fragmentShader}else le=M.vertexShader,j=M.fragmentShader,c.update(M),st=c.getVertexShaderID(M),yt=c.getFragmentShaderID(M);const lt=s.getRenderTarget(),Pt=s.state.buffers.depth.getReversed(),It=z.isInstancedMesh===!0,Wt=z.isBatchedMesh===!0,ye=!!M.map,Zt=!!M.matcap,Te=!!J,P=!!M.aoMap,hn=!!M.lightMap,qt=!!M.bumpMap,Yt=!!M.normalMap,wt=!!M.displacementMap,fe=!!M.emissiveMap,bt=!!M.metalnessMap,E=!!M.roughnessMap,v=M.anisotropy>0,F=M.clearcoat>0,K=M.dispersion>0,Q=M.iridescence>0,Y=M.sheen>0,St=M.transmission>0,ht=v&&!!M.anisotropyMap,mt=F&&!!M.clearcoatMap,Jt=F&&!!M.clearcoatNormalMap,it=F&&!!M.clearcoatRoughnessMap,gt=Q&&!!M.iridescenceMap,Rt=Q&&!!M.iridescenceThicknessMap,Lt=Y&&!!M.sheenColorMap,_t=Y&&!!M.sheenRoughnessMap,jt=!!M.specularMap,Ot=!!M.specularColorMap,ue=!!M.specularIntensityMap,k=St&&!!M.transmissionMap,at=St&&!!M.thicknessMap,W=!!M.gradientMap,Z=!!M.alphaMap,ut=M.alphaTest>0,dt=!!M.alphaHash,Ut=!!M.extensions;let Se=_i;M.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Se=s.toneMapping);const Be={shaderID:rt,shaderType:M.type,shaderName:M.name,vertexShader:le,fragmentShader:j,defines:M.defines,customVertexShaderID:st,customFragmentShaderID:yt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Wt,batchingColor:Wt&&z._colorsTexture!==null,instancing:It,instancingColor:It&&z.instanceColor!==null,instancingMorph:It&&z.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Cs,alphaToCoverage:!!M.alphaToCoverage,map:ye,matcap:Zt,envMap:Te,envMapMode:Te&&J.mapping,envMapCubeUVHeight:V,aoMap:P,lightMap:hn,bumpMap:qt,normalMap:Yt,displacementMap:u&&wt,emissiveMap:fe,normalMapObjectSpace:Yt&&M.normalMapType===kf,normalMapTangentSpace:Yt&&M.normalMapType===Lc,metalnessMap:bt,roughnessMap:E,anisotropy:v,anisotropyMap:ht,clearcoat:F,clearcoatMap:mt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:it,dispersion:K,iridescence:Q,iridescenceMap:gt,iridescenceThicknessMap:Rt,sheen:Y,sheenColorMap:Lt,sheenRoughnessMap:_t,specularMap:jt,specularColorMap:Ot,specularIntensityMap:ue,transmission:St,transmissionMap:k,thicknessMap:at,gradientMap:W,opaque:M.transparent===!1&&M.blending===_s&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:ut,alphaHash:dt,combine:M.combine,mapUv:ye&&_(M.map.channel),aoMapUv:P&&_(M.aoMap.channel),lightMapUv:hn&&_(M.lightMap.channel),bumpMapUv:qt&&_(M.bumpMap.channel),normalMapUv:Yt&&_(M.normalMap.channel),displacementMapUv:wt&&_(M.displacementMap.channel),emissiveMapUv:fe&&_(M.emissiveMap.channel),metalnessMapUv:bt&&_(M.metalnessMap.channel),roughnessMapUv:E&&_(M.roughnessMap.channel),anisotropyMapUv:ht&&_(M.anisotropyMap.channel),clearcoatMapUv:mt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:gt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:_t&&_(M.sheenRoughnessMap.channel),specularMapUv:jt&&_(M.specularMap.channel),specularColorMapUv:Ot&&_(M.specularColorMap.channel),specularIntensityMapUv:ue&&_(M.specularIntensityMap.channel),transmissionMapUv:k&&_(M.transmissionMap.channel),thicknessMapUv:at&&_(M.thicknessMap.channel),alphaMapUv:Z&&_(M.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Yt||v),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!q.attributes.uv&&(ye||Z),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Pt,skinning:z.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Vt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:Se,decodeVideoTexture:ye&&M.map.isVideoTexture===!0&&ee.getTransfer(M.map.colorSpace)===ae,decodeVideoTextureEmissive:fe&&M.emissiveMap.isVideoTexture===!0&&ee.getTransfer(M.emissiveMap.colorSpace)===ae,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Cn,flipSided:M.side===Ke,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ut&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&M.extensions.multiDraw===!0||Wt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Be.vertexUv1s=l.has(1),Be.vertexUv2s=l.has(2),Be.vertexUv3s=l.has(3),l.clear(),Be}function p(M){const y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(const R in M.defines)y.push(R),y.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(T(y,M),b(y,M),y.push(s.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function T(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function b(M,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),M.push(a.mask)}function S(M){const y=g[M.type];let R;if(y){const G=In[y];R=hp.clone(G.uniforms)}else R=M.uniforms;return R}function L(M,y){let R;for(let G=0,z=h.length;G<z;G++){const X=h[G];if(X.cacheKey===y){R=X,++R.usedTimes;break}}return R===void 0&&(R=new U_(s,y,M,r),h.push(R)),R}function A(M){if(--M.usedTimes===0){const y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function C(M){c.remove(M)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:S,acquireProgram:L,releaseProgram:A,releaseShaderCache:C,programs:h,dispose:D}}function z_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function H_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function fh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ph(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,g,_,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||H_),n.length>1&&n.sort(u||fh),i.length>1&&i.sort(u||fh)}function h(){for(let d=t,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function G_(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new ph,s.set(n,[o])):i>=r.length?(o=new ph,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function V_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Ht};break;case"SpotLight":e={position:new I,direction:new I,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new I,halfWidth:new I,halfHeight:new I};break}return s[t.id]=e,e}}}function W_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let X_=0;function $_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function q_(s){const t=new V_,e=W_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const i=new I,r=new xe,o=new xe;function a(l){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,T=0,b=0,S=0,L=0,A=0,C=0;l.sort($_);for(let M=0,y=l.length;M<y;M++){const R=l[M],G=R.color,z=R.intensity,X=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=G.r*z,d+=G.g*z,u+=G.b*z;else if(R.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(R.sh.coefficients[$],z);C++}else if(R.isDirectionalLight){const $=t.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const J=R.shadow,V=e.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=R.shadow.matrix,T++}n.directional[f]=$,f++}else if(R.isSpotLight){const $=t.get(R);$.position.setFromMatrixPosition(R.matrixWorld),$.color.copy(G).multiplyScalar(z),$.distance=X,$.coneCos=Math.cos(R.angle),$.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),$.decay=R.decay,n.spot[_]=$;const J=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,J.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[_]=J.matrix,R.castShadow){const V=e.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=q,S++}_++}else if(R.isRectAreaLight){const $=t.get(R);$.color.copy(G).multiplyScalar(z),$.halfWidth.set(R.width*.5,0,0),$.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=$,m++}else if(R.isPointLight){const $=t.get(R);if($.color.copy(R.color).multiplyScalar(R.intensity),$.distance=R.distance,$.decay=R.decay,R.castShadow){const J=R.shadow,V=e.get(R);V.shadowIntensity=J.intensity,V.shadowBias=J.bias,V.shadowNormalBias=J.normalBias,V.shadowRadius=J.radius,V.shadowMapSize=J.mapSize,V.shadowCameraNear=J.camera.near,V.shadowCameraFar=J.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=$,g++}else if(R.isHemisphereLight){const $=t.get(R);$.skyColor.copy(R.color).multiplyScalar(z),$.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[p]=$,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ot.LTC_FLOAT_1,n.rectAreaLTC2=ot.LTC_FLOAT_2):(n.rectAreaLTC1=ot.LTC_HALF_1,n.rectAreaLTC2=ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const D=n.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==T||D.numPointShadows!==b||D.numSpotShadows!==S||D.numSpotMaps!==L||D.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=S+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=C,D.directionalLength=f,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=T,D.numPointShadows=b,D.numSpotShadows=S,D.numSpotMaps=L,D.numLightProbes=C,n.version=X_++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,T=l.length;p<T;p++){const b=l[p];if(b.isDirectionalLight){const S=n.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),d++}else if(b.isSpotLight){const S=n.spot[f];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const S=n.rectArea[g];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function mh(s){const t=new q_(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Y_(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new mh(s),t.set(i,[a])):r>=o.length?(a=new mh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const j_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`;function Z_(s,t,e){let n=new Ic;const i=new Xt,r=new Xt,o=new ce,a=new yp({depthPacking:If}),c=new Mp,l={},h=e.maxTextureSize,d={[Mi]:Ke,[Ke]:Mi,[Cn]:Cn},u=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:j_,fragmentShader:K_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new $e;g.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new zt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yh;let p=this.type;this.render=function(A,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),G=s.state;G.setBlending(gi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const z=p!==Wn&&this.type===Wn,X=p===Wn&&this.type!==Wn;for(let q=0,$=A.length;q<$;q++){const J=A[q],V=J.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const rt=V.getFrameExtents();if(i.multiply(rt),r.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/rt.x),i.x=r.x*rt.x,V.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/rt.y),i.y=r.y*rt.y,V.mapSize.y=r.y)),V.map===null||z===!0||X===!0){const Et=this.type!==Wn?{minFilter:Oe,magFilter:Oe}:{};V.map!==null&&V.map.dispose(),V.map=new Gi(i.x,i.y,Et),V.map.texture.name=J.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const pt=V.getViewportCount();for(let Et=0;Et<pt;Et++){const Vt=V.getViewport(Et);o.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),G.viewport(o),V.updateMatrices(J,Et),n=V.getFrustum(),S(C,D,V.camera,J,this.type)}V.isPointLightShadow!==!0&&this.type===Wn&&T(V,D),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(M,y,R)};function T(A,C){const D=t.update(_);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Gi(i.x,i.y)),u.uniforms.shadow_pass.value=A.map.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(C,null,D,u,_,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(C,null,D,f,_,null)}function b(A,C,D,M){let y=null;const R=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)y=R;else if(y=D.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const G=y.uuid,z=C.uuid;let X=l[G];X===void 0&&(X={},l[G]=X);let q=X[z];q===void 0&&(q=y.clone(),X[z]=q,C.addEventListener("dispose",L)),y=q}if(y.visible=C.visible,y.wireframe=C.wireframe,M===Wn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const G=s.properties.get(y);G.light=D}return y}function S(A,C,D,M,y){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===Wn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const z=t.update(A),X=A.material;if(Array.isArray(X)){const q=z.groups;for(let $=0,J=q.length;$<J;$++){const V=q[$],rt=X[V.materialIndex];if(rt&&rt.visible){const pt=b(A,rt,M,y);A.onBeforeShadow(s,A,C,D,z,pt,V),s.renderBufferDirect(D,null,z,pt,A,V),A.onAfterShadow(s,A,C,D,z,pt,V)}}}else if(X.visible){const q=b(A,X,M,y);A.onBeforeShadow(s,A,C,D,z,q,null),s.renderBufferDirect(D,null,z,q,A,null),A.onAfterShadow(s,A,C,D,z,q,null)}}const G=A.children;for(let z=0,X=G.length;z<X;z++)S(G[z],C,D,M,y)}function L(A){A.target.removeEventListener("dispose",L);for(const D in l){const M=l[D],y=A.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}const J_={[Ta]:Ea,[wa]:Ra,[Ca]:Pa,[Ss]:Aa,[Ea]:Ta,[Ra]:wa,[Pa]:Ca,[Aa]:Ss};function Q_(s,t){function e(){let k=!1;const at=new ce;let W=null;const Z=new ce(0,0,0,0);return{setMask:function(ut){W!==ut&&!k&&(s.colorMask(ut,ut,ut,ut),W=ut)},setLocked:function(ut){k=ut},setClear:function(ut,dt,Ut,Se,Be){Be===!0&&(ut*=Se,dt*=Se,Ut*=Se),at.set(ut,dt,Ut,Se),Z.equals(at)===!1&&(s.clearColor(ut,dt,Ut,Se),Z.copy(at))},reset:function(){k=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let k=!1,at=!1,W=null,Z=null,ut=null;return{setReversed:function(dt){if(at!==dt){const Ut=t.get("EXT_clip_control");at?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const Se=ut;ut=null,this.setClear(Se)}at=dt},getReversed:function(){return at},setTest:function(dt){dt?lt(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(dt){W!==dt&&!k&&(s.depthMask(dt),W=dt)},setFunc:function(dt){if(at&&(dt=J_[dt]),Z!==dt){switch(dt){case Ta:s.depthFunc(s.NEVER);break;case Ea:s.depthFunc(s.ALWAYS);break;case wa:s.depthFunc(s.LESS);break;case Ss:s.depthFunc(s.LEQUAL);break;case Ca:s.depthFunc(s.EQUAL);break;case Aa:s.depthFunc(s.GEQUAL);break;case Ra:s.depthFunc(s.GREATER);break;case Pa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=dt}},setLocked:function(dt){k=dt},setClear:function(dt){ut!==dt&&(at&&(dt=1-dt),s.clearDepth(dt),ut=dt)},reset:function(){k=!1,W=null,Z=null,ut=null,at=!1}}}function i(){let k=!1,at=null,W=null,Z=null,ut=null,dt=null,Ut=null,Se=null,Be=null;return{setTest:function(re){k||(re?lt(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(re){at!==re&&!k&&(s.stencilMask(re),at=re)},setFunc:function(re,vn,Fn){(W!==re||Z!==vn||ut!==Fn)&&(s.stencilFunc(re,vn,Fn),W=re,Z=vn,ut=Fn)},setOp:function(re,vn,Fn){(dt!==re||Ut!==vn||Se!==Fn)&&(s.stencilOp(re,vn,Fn),dt=re,Ut=vn,Se=Fn)},setLocked:function(re){k=re},setClear:function(re){Be!==re&&(s.clearStencil(re),Be=re)},reset:function(){k=!1,at=null,W=null,Z=null,ut=null,dt=null,Ut=null,Se=null,Be=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,T=null,b=null,S=null,L=null,A=null,C=new Ht(0,0,0),D=0,M=!1,y=null,R=null,G=null,z=null,X=null;const q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,J=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(V)[1]),$=J>=1):V.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),$=J>=2);let rt=null,pt={};const Et=s.getParameter(s.SCISSOR_BOX),Vt=s.getParameter(s.VIEWPORT),le=new ce().fromArray(Et),j=new ce().fromArray(Vt);function st(k,at,W,Z){const ut=new Uint8Array(4),dt=s.createTexture();s.bindTexture(k,dt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<W;Ut++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(at,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(at+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return dt}const yt={};yt[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),yt[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),yt[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),yt[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(Ss),qt(!1),Yt(fl),lt(s.CULL_FACE),P(gi);function lt(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Pt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function It(k,at){return d[k]!==at?(s.bindFramebuffer(k,at),d[k]=at,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=at),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=at),!0):!1}function Wt(k,at){let W=f,Z=!1;if(k){W=u.get(at),W===void 0&&(W=[],u.set(at,W));const ut=k.textures;if(W.length!==ut.length||W[0]!==s.COLOR_ATTACHMENT0){for(let dt=0,Ut=ut.length;dt<Ut;dt++)W[dt]=s.COLOR_ATTACHMENT0+dt;W.length=ut.length,Z=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,Z=!0);Z&&s.drawBuffers(W)}function ye(k){return g!==k?(s.useProgram(k),g=k,!0):!1}const Zt={[Ni]:s.FUNC_ADD,[of]:s.FUNC_SUBTRACT,[af]:s.FUNC_REVERSE_SUBTRACT};Zt[cf]=s.MIN,Zt[lf]=s.MAX;const Te={[hf]:s.ZERO,[df]:s.ONE,[uf]:s.SRC_COLOR,[Sa]:s.SRC_ALPHA,[vf]:s.SRC_ALPHA_SATURATE,[gf]:s.DST_COLOR,[pf]:s.DST_ALPHA,[ff]:s.ONE_MINUS_SRC_COLOR,[ba]:s.ONE_MINUS_SRC_ALPHA,[_f]:s.ONE_MINUS_DST_COLOR,[mf]:s.ONE_MINUS_DST_ALPHA,[xf]:s.CONSTANT_COLOR,[yf]:s.ONE_MINUS_CONSTANT_COLOR,[Mf]:s.CONSTANT_ALPHA,[Sf]:s.ONE_MINUS_CONSTANT_ALPHA};function P(k,at,W,Z,ut,dt,Ut,Se,Be,re){if(k===gi){_===!0&&(Pt(s.BLEND),_=!1);return}if(_===!1&&(lt(s.BLEND),_=!0),k!==rf){if(k!==m||re!==M){if((p!==Ni||S!==Ni)&&(s.blendEquation(s.FUNC_ADD),p=Ni,S=Ni),re)switch(k){case _s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pl:s.blendFunc(s.ONE,s.ONE);break;case ml:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case _s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case pl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ml:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}T=null,b=null,L=null,A=null,C.set(0,0,0),D=0,m=k,M=re}return}ut=ut||at,dt=dt||W,Ut=Ut||Z,(at!==p||ut!==S)&&(s.blendEquationSeparate(Zt[at],Zt[ut]),p=at,S=ut),(W!==T||Z!==b||dt!==L||Ut!==A)&&(s.blendFuncSeparate(Te[W],Te[Z],Te[dt],Te[Ut]),T=W,b=Z,L=dt,A=Ut),(Se.equals(C)===!1||Be!==D)&&(s.blendColor(Se.r,Se.g,Se.b,Be),C.copy(Se),D=Be),m=k,M=!1}function hn(k,at){k.side===Cn?Pt(s.CULL_FACE):lt(s.CULL_FACE);let W=k.side===Ke;at&&(W=!W),qt(W),k.blending===_s&&k.transparent===!1?P(gi):P(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const Z=k.stencilWrite;a.setTest(Z),Z&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),fe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function qt(k){y!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),y=k)}function Yt(k){k!==nf?(lt(s.CULL_FACE),k!==R&&(k===fl?s.cullFace(s.BACK):k===sf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),R=k}function wt(k){k!==G&&($&&s.lineWidth(k),G=k)}function fe(k,at,W){k?(lt(s.POLYGON_OFFSET_FILL),(z!==at||X!==W)&&(s.polygonOffset(at,W),z=at,X=W)):Pt(s.POLYGON_OFFSET_FILL)}function bt(k){k?lt(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function E(k){k===void 0&&(k=s.TEXTURE0+q-1),rt!==k&&(s.activeTexture(k),rt=k)}function v(k,at,W){W===void 0&&(rt===null?W=s.TEXTURE0+q-1:W=rt);let Z=pt[W];Z===void 0&&(Z={type:void 0,texture:void 0},pt[W]=Z),(Z.type!==k||Z.texture!==at)&&(rt!==W&&(s.activeTexture(W),rt=W),s.bindTexture(k,at||yt[k]),Z.type=k,Z.texture=at)}function F(){const k=pt[rt];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function K(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Rt(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(k){le.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),le.copy(k))}function _t(k){j.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function jt(k,at){let W=l.get(at);W===void 0&&(W=new WeakMap,l.set(at,W));let Z=W.get(k);Z===void 0&&(Z=s.getUniformBlockIndex(at,k.name),W.set(k,Z))}function Ot(k,at){const Z=l.get(at).get(k);c.get(at)!==Z&&(s.uniformBlockBinding(at,Z,k.__bindingPointIndex),c.set(at,Z))}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},rt=null,pt={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,T=null,b=null,S=null,L=null,A=null,C=new Ht(0,0,0),D=0,M=!1,y=null,R=null,G=null,z=null,X=null,le.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Pt,bindFramebuffer:It,drawBuffers:Wt,useProgram:ye,setBlending:P,setMaterial:hn,setFlipSided:qt,setCullFace:Yt,setLineWidth:wt,setPolygonOffset:fe,setScissorTest:bt,activeTexture:E,bindTexture:v,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:Q,texImage2D:gt,texImage3D:Rt,updateUBOMapping:jt,uniformBlockBinding:Ot,texStorage2D:Jt,texStorage3D:it,texSubImage2D:Y,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:mt,scissor:Lt,viewport:_t,reset:ue}}function tv(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Xt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return f?new OffscreenCanvas(E,v):oo("canvas")}function _(E,v,F){let K=1;const Q=bt(E);if((Q.width>F||Q.height>F)&&(K=F/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){const Y=Math.floor(K*Q.width),St=Math.floor(K*Q.height);d===void 0&&(d=g(Y,St));const ht=v?g(Y,St):d;return ht.width=Y,ht.height=St,ht.getContext("2d").drawImage(E,0,0,Y,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+St+")."),ht}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){s.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,v,F,K,Q=!1){if(E!==null){if(s[E]!==void 0)return s[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=v;if(v===s.RED&&(F===s.FLOAT&&(Y=s.R32F),F===s.HALF_FLOAT&&(Y=s.R16F),F===s.UNSIGNED_BYTE&&(Y=s.R8)),v===s.RED_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.R8UI),F===s.UNSIGNED_SHORT&&(Y=s.R16UI),F===s.UNSIGNED_INT&&(Y=s.R32UI),F===s.BYTE&&(Y=s.R8I),F===s.SHORT&&(Y=s.R16I),F===s.INT&&(Y=s.R32I)),v===s.RG&&(F===s.FLOAT&&(Y=s.RG32F),F===s.HALF_FLOAT&&(Y=s.RG16F),F===s.UNSIGNED_BYTE&&(Y=s.RG8)),v===s.RG_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RG8UI),F===s.UNSIGNED_SHORT&&(Y=s.RG16UI),F===s.UNSIGNED_INT&&(Y=s.RG32UI),F===s.BYTE&&(Y=s.RG8I),F===s.SHORT&&(Y=s.RG16I),F===s.INT&&(Y=s.RG32I)),v===s.RGB_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),F===s.UNSIGNED_INT&&(Y=s.RGB32UI),F===s.BYTE&&(Y=s.RGB8I),F===s.SHORT&&(Y=s.RGB16I),F===s.INT&&(Y=s.RGB32I)),v===s.RGBA_INTEGER&&(F===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),F===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),F===s.UNSIGNED_INT&&(Y=s.RGBA32UI),F===s.BYTE&&(Y=s.RGBA8I),F===s.SHORT&&(Y=s.RGBA16I),F===s.INT&&(Y=s.RGBA32I)),v===s.RGB&&F===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),v===s.RGBA){const St=Q?so:ee.getTransfer(K);F===s.FLOAT&&(Y=s.RGBA32F),F===s.HALF_FLOAT&&(Y=s.RGBA16F),F===s.UNSIGNED_BYTE&&(Y=St===ae?s.SRGB8_ALPHA8:s.RGBA8),F===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),F===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function S(E,v){let F;return E?v===null||v===Hi||v===Es?F=s.DEPTH24_STENCIL8:v===Yn?F=s.DEPTH32F_STENCIL8:v===er&&(F=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Hi||v===Es?F=s.DEPTH_COMPONENT24:v===Yn?F=s.DEPTH_COMPONENT32F:v===er&&(F=s.DEPTH_COMPONENT16),F}function L(E,v){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==Oe&&E.minFilter!==ln?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function A(E){const v=E.target;v.removeEventListener("dispose",A),D(v),v.isVideoTexture&&h.delete(v)}function C(E){const v=E.target;v.removeEventListener("dispose",C),y(v)}function D(E){const v=n.get(E);if(v.__webglInit===void 0)return;const F=E.source,K=u.get(F);if(K){const Q=K[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(E),Object.keys(K).length===0&&u.delete(F)}n.remove(E)}function M(E){const v=n.get(E);s.deleteTexture(v.__webglTexture);const F=E.source,K=u.get(F);delete K[v.__cacheKey],o.memory.textures--}function y(E){const v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let Q=0;Q<v.__webglFramebuffer[K].length;Q++)s.deleteFramebuffer(v.__webglFramebuffer[K][Q]);else s.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)s.deleteFramebuffer(v.__webglFramebuffer[K]);else s.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&s.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&s.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&s.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=E.textures;for(let K=0,Q=F.length;K<Q;K++){const Y=n.get(F[K]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(F[K])}n.remove(E)}let R=0;function G(){R=0}function z(){const E=R;return E>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+i.maxTextures),R+=1,E}function X(E){const v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function q(E,v){const F=n.get(E);if(E.isVideoTexture&&wt(E),E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){const K=E.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(F,E,v);return}}e.bindTexture(s.TEXTURE_2D,F.__webglTexture,s.TEXTURE0+v)}function $(E,v){const F=n.get(E);if(E.version>0&&F.__version!==E.version){j(F,E,v);return}e.bindTexture(s.TEXTURE_2D_ARRAY,F.__webglTexture,s.TEXTURE0+v)}function J(E,v){const F=n.get(E);if(E.version>0&&F.__version!==E.version){j(F,E,v);return}e.bindTexture(s.TEXTURE_3D,F.__webglTexture,s.TEXTURE0+v)}function V(E,v){const F=n.get(E);if(E.version>0&&F.__version!==E.version){st(F,E,v);return}e.bindTexture(s.TEXTURE_CUBE_MAP,F.__webglTexture,s.TEXTURE0+v)}const rt={[Qn]:s.REPEAT,[qn]:s.CLAMP_TO_EDGE,[Ia]:s.MIRRORED_REPEAT},pt={[Oe]:s.NEAREST,[Lf]:s.NEAREST_MIPMAP_NEAREST,[fr]:s.NEAREST_MIPMAP_LINEAR,[ln]:s.LINEAR,[Lo]:s.LINEAR_MIPMAP_NEAREST,[ui]:s.LINEAR_MIPMAP_LINEAR},Et={[Uf]:s.NEVER,[Hf]:s.ALWAYS,[Nf]:s.LESS,[cd]:s.LEQUAL,[Ff]:s.EQUAL,[zf]:s.GEQUAL,[Of]:s.GREATER,[Bf]:s.NOTEQUAL};function Vt(E,v){if(v.type===Yn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===ln||v.magFilter===Lo||v.magFilter===fr||v.magFilter===ui||v.minFilter===ln||v.minFilter===Lo||v.minFilter===fr||v.minFilter===ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,rt[v.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,rt[v.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,rt[v.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,pt[v.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,pt[v.minFilter]),v.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Et[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Oe||v.minFilter!==fr&&v.minFilter!==ui||v.type===Yn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function le(E,v){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",A));const K=v.source;let Q=u.get(K);Q===void 0&&(Q={},u.set(K,Q));const Y=X(v);if(Y!==E.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,F=!0),Q[Y].usedTimes++;const St=Q[E.__cacheKey];St!==void 0&&(Q[E.__cacheKey].usedTimes--,St.usedTimes===0&&M(v)),E.__cacheKey=Y,E.__webglTexture=Q[Y].texture}return F}function j(E,v,F){let K=s.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=s.TEXTURE_3D);const Q=le(E,v),Y=v.source;e.bindTexture(K,E.__webglTexture,s.TEXTURE0+F);const St=n.get(Y);if(Y.version!==St.__version||Q===!0){e.activeTexture(s.TEXTURE0+F);const ht=ee.getPrimaries(ee.workingColorSpace),mt=v.colorSpace===kn?null:ee.getPrimaries(v.colorSpace),Jt=v.colorSpace===kn||ht===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let it=_(v.image,!1,i.maxTextureSize);it=fe(v,it);const gt=r.convert(v.format,v.colorSpace),Rt=r.convert(v.type);let Lt=b(v.internalFormat,gt,Rt,v.colorSpace,v.isVideoTexture);Vt(K,v);let _t;const jt=v.mipmaps,Ot=v.isVideoTexture!==!0,ue=St.__version===void 0||Q===!0,k=Y.dataReady,at=L(v,it);if(v.isDepthTexture)Lt=S(v.format===ws,v.type),ue&&(Ot?e.texStorage2D(s.TEXTURE_2D,1,Lt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Lt,it.width,it.height,0,gt,Rt,null));else if(v.isDataTexture)if(jt.length>0){Ot&&ue&&e.texStorage2D(s.TEXTURE_2D,at,Lt,jt[0].width,jt[0].height);for(let W=0,Z=jt.length;W<Z;W++)_t=jt[W],Ot?k&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,_t.width,_t.height,gt,Rt,_t.data):e.texImage2D(s.TEXTURE_2D,W,Lt,_t.width,_t.height,0,gt,Rt,_t.data);v.generateMipmaps=!1}else Ot?(ue&&e.texStorage2D(s.TEXTURE_2D,at,Lt,it.width,it.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,gt,Rt,it.data)):e.texImage2D(s.TEXTURE_2D,0,Lt,it.width,it.height,0,gt,Rt,it.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ot&&ue&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Lt,jt[0].width,jt[0].height,it.depth);for(let W=0,Z=jt.length;W<Z;W++)if(_t=jt[W],v.format!==An)if(gt!==null)if(Ot){if(k)if(v.layerUpdates.size>0){const ut=Xl(_t.width,_t.height,v.format,v.type);for(const dt of v.layerUpdates){const Ut=_t.data.subarray(dt*ut/_t.data.BYTES_PER_ELEMENT,(dt+1)*ut/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,dt,_t.width,_t.height,1,gt,Ut)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,_t.width,_t.height,it.depth,gt,_t.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Lt,_t.width,_t.height,it.depth,0,_t.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,_t.width,_t.height,it.depth,gt,Rt,_t.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Lt,_t.width,_t.height,it.depth,0,gt,Rt,_t.data)}else{Ot&&ue&&e.texStorage2D(s.TEXTURE_2D,at,Lt,jt[0].width,jt[0].height);for(let W=0,Z=jt.length;W<Z;W++)_t=jt[W],v.format!==An?gt!==null?Ot?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,_t.width,_t.height,gt,_t.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Lt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?k&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,_t.width,_t.height,gt,Rt,_t.data):e.texImage2D(s.TEXTURE_2D,W,Lt,_t.width,_t.height,0,gt,Rt,_t.data)}else if(v.isDataArrayTexture)if(Ot){if(ue&&e.texStorage3D(s.TEXTURE_2D_ARRAY,at,Lt,it.width,it.height,it.depth),k)if(v.layerUpdates.size>0){const W=Xl(it.width,it.height,v.format,v.type);for(const Z of v.layerUpdates){const ut=it.data.subarray(Z*W/it.data.BYTES_PER_ELEMENT,(Z+1)*W/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,it.width,it.height,1,gt,Rt,ut)}v.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,gt,Rt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Lt,it.width,it.height,it.depth,0,gt,Rt,it.data);else if(v.isData3DTexture)Ot?(ue&&e.texStorage3D(s.TEXTURE_3D,at,Lt,it.width,it.height,it.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,gt,Rt,it.data)):e.texImage3D(s.TEXTURE_3D,0,Lt,it.width,it.height,it.depth,0,gt,Rt,it.data);else if(v.isFramebufferTexture){if(ue)if(Ot)e.texStorage2D(s.TEXTURE_2D,at,Lt,it.width,it.height);else{let W=it.width,Z=it.height;for(let ut=0;ut<at;ut++)e.texImage2D(s.TEXTURE_2D,ut,Lt,W,Z,0,gt,Rt,null),W>>=1,Z>>=1}}else if(jt.length>0){if(Ot&&ue){const W=bt(jt[0]);e.texStorage2D(s.TEXTURE_2D,at,Lt,W.width,W.height)}for(let W=0,Z=jt.length;W<Z;W++)_t=jt[W],Ot?k&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,gt,Rt,_t):e.texImage2D(s.TEXTURE_2D,W,Lt,gt,Rt,_t);v.generateMipmaps=!1}else if(Ot){if(ue){const W=bt(it);e.texStorage2D(s.TEXTURE_2D,at,Lt,W.width,W.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,gt,Rt,it)}else e.texImage2D(s.TEXTURE_2D,0,Lt,gt,Rt,it);m(v)&&p(K),St.__version=Y.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function st(E,v,F){if(v.image.length!==6)return;const K=le(E,v),Q=v.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+F);const Y=n.get(Q);if(Q.version!==Y.__version||K===!0){e.activeTexture(s.TEXTURE0+F);const St=ee.getPrimaries(ee.workingColorSpace),ht=v.colorSpace===kn?null:ee.getPrimaries(v.colorSpace),mt=v.colorSpace===kn||St===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,v.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,v.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Jt=v.isCompressedTexture||v.image[0].isCompressedTexture,it=v.image[0]&&v.image[0].isDataTexture,gt=[];for(let Z=0;Z<6;Z++)!Jt&&!it?gt[Z]=_(v.image[Z],!0,i.maxCubemapSize):gt[Z]=it?v.image[Z].image:v.image[Z],gt[Z]=fe(v,gt[Z]);const Rt=gt[0],Lt=r.convert(v.format,v.colorSpace),_t=r.convert(v.type),jt=b(v.internalFormat,Lt,_t,v.colorSpace),Ot=v.isVideoTexture!==!0,ue=Y.__version===void 0||K===!0,k=Q.dataReady;let at=L(v,Rt);Vt(s.TEXTURE_CUBE_MAP,v);let W;if(Jt){Ot&&ue&&e.texStorage2D(s.TEXTURE_CUBE_MAP,at,jt,Rt.width,Rt.height);for(let Z=0;Z<6;Z++){W=gt[Z].mipmaps;for(let ut=0;ut<W.length;ut++){const dt=W[ut];v.format!==An?Lt!==null?Ot?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,0,0,dt.width,dt.height,Lt,dt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,jt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,0,0,dt.width,dt.height,Lt,_t,dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,jt,dt.width,dt.height,0,Lt,_t,dt.data)}}}else{if(W=v.mipmaps,Ot&&ue){W.length>0&&at++;const Z=bt(gt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,at,jt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(it){Ot?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,gt[Z].width,gt[Z].height,Lt,_t,gt[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,jt,gt[Z].width,gt[Z].height,0,Lt,_t,gt[Z].data);for(let ut=0;ut<W.length;ut++){const Ut=W[ut].image[Z].image;Ot?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,0,0,Ut.width,Ut.height,Lt,_t,Ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,jt,Ut.width,Ut.height,0,Lt,_t,Ut.data)}}else{Ot?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Lt,_t,gt[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,jt,Lt,_t,gt[Z]);for(let ut=0;ut<W.length;ut++){const dt=W[ut];Ot?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,0,0,Lt,_t,dt.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,jt,Lt,_t,dt.image[Z])}}}m(v)&&p(s.TEXTURE_CUBE_MAP),Y.__version=Q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function yt(E,v,F,K,Q,Y){const St=r.convert(F.format,F.colorSpace),ht=r.convert(F.type),mt=b(F.internalFormat,St,ht,F.colorSpace),Jt=n.get(v),it=n.get(F);if(it.__renderTarget=v,!Jt.__hasExternalTextures){const gt=Math.max(1,v.width>>Y),Rt=Math.max(1,v.height>>Y);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,mt,gt,Rt,v.depth,0,St,ht,null):e.texImage2D(Q,Y,mt,gt,Rt,0,St,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),Yt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,Q,it.__webglTexture,0,qt(v)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,Q,it.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(E,v,F){if(s.bindRenderbuffer(s.RENDERBUFFER,E),v.depthBuffer){const K=v.depthTexture,Q=K&&K.isDepthTexture?K.type:null,Y=S(v.stencilBuffer,Q),St=v.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=qt(v);Yt(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,Y,v.width,v.height):F?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,Y,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,Y,v.width,v.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,E)}else{const K=v.textures;for(let Q=0;Q<K.length;Q++){const Y=K[Q],St=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),mt=b(Y.internalFormat,St,ht,Y.colorSpace),Jt=qt(v);F&&Yt(v)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,mt,v.width,v.height):Yt(v)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Jt,mt,v.width,v.height):s.renderbufferStorage(s.RENDERBUFFER,mt,v.width,v.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(v.depthTexture);K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),q(v.depthTexture,0);const Q=K.__webglTexture,Y=qt(v);if(v.depthTexture.format===vs)Yt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(v.depthTexture.format===ws)Yt(v)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function It(E){const v=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){const K=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){const Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=K}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Pt(v.__webglFramebuffer,E)}else if(F){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=s.createRenderbuffer(),lt(v.__webglDepthbuffer[K],E,!1);else{const Q=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=v.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=s.createRenderbuffer(),lt(v.__webglDepthbuffer,E,!1);else{const K=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=v.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Wt(E,v,F){const K=n.get(E);v!==void 0&&yt(K.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),F!==void 0&&It(E)}function ye(E){const v=E.texture,F=n.get(E),K=n.get(v);E.addEventListener("dispose",C);const Q=E.textures,Y=E.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=v.version,o.memory.textures++),Y){F.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[ht]=[];for(let mt=0;mt<v.mipmaps.length;mt++)F.__webglFramebuffer[ht][mt]=s.createFramebuffer()}else F.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let ht=0;ht<v.mipmaps.length;ht++)F.__webglFramebuffer[ht]=s.createFramebuffer()}else F.__webglFramebuffer=s.createFramebuffer();if(St)for(let ht=0,mt=Q.length;ht<mt;ht++){const Jt=n.get(Q[ht]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=s.createTexture(),o.memory.textures++)}if(E.samples>0&&Yt(E)===!1){F.__webglMultisampledFramebuffer=s.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){const mt=Q[ht];F.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,F.__webglColorRenderbuffer[ht]);const Jt=r.convert(mt.format,mt.colorSpace),it=r.convert(mt.type),gt=b(mt.internalFormat,Jt,it,mt.colorSpace,E.isXRRenderTarget===!0),Rt=qt(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,gt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,F.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Vt(s.TEXTURE_CUBE_MAP,v);for(let ht=0;ht<6;ht++)if(v.mipmaps&&v.mipmaps.length>0)for(let mt=0;mt<v.mipmaps.length;mt++)yt(F.__webglFramebuffer[ht][mt],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,mt);else yt(F.__webglFramebuffer[ht],E,v,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(v)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ht=0,mt=Q.length;ht<mt;ht++){const Jt=Q[ht],it=n.get(Jt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),Vt(s.TEXTURE_2D,Jt),yt(F.__webglFramebuffer,E,Jt,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),m(Jt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ht=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,K.__webglTexture),Vt(ht,v),v.mipmaps&&v.mipmaps.length>0)for(let mt=0;mt<v.mipmaps.length;mt++)yt(F.__webglFramebuffer[mt],E,v,s.COLOR_ATTACHMENT0,ht,mt);else yt(F.__webglFramebuffer,E,v,s.COLOR_ATTACHMENT0,ht,0);m(v)&&p(ht),e.unbindTexture()}E.depthBuffer&&It(E)}function Zt(E){const v=E.textures;for(let F=0,K=v.length;F<K;F++){const Q=v[F];if(m(Q)){const Y=T(E),St=n.get(Q).__webglTexture;e.bindTexture(Y,St),p(Y),e.unbindTexture()}}}const Te=[],P=[];function hn(E){if(E.samples>0){if(Yt(E)===!1){const v=E.textures,F=E.width,K=E.height;let Q=s.COLOR_BUFFER_BIT;const Y=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(E),ht=v.length>1;if(ht)for(let mt=0;mt<v.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let mt=0;mt<v.length;mt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);const Jt=n.get(v[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Jt,0)}s.blitFramebuffer(0,0,F,K,0,0,F,K,Q,s.NEAREST),c===!0&&(Te.length=0,P.length=0,Te.push(s.COLOR_ATTACHMENT0+mt),E.depthBuffer&&E.resolveDepthBuffer===!1&&(Te.push(Y),P.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Te))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let mt=0;mt<v.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,St.__webglColorRenderbuffer[mt]);const Jt=n.get(v[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&c){const v=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[v])}}}function qt(E){return Math.min(i.maxSamples,E.samples)}function Yt(E){const v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function wt(E){const v=o.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function fe(E,v){const F=E.colorSpace,K=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==Cs&&F!==kn&&(ee.getTransfer(F)===ae?(K!==An||Q!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function bt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=G,this.setTexture2D=q,this.setTexture2DArray=$,this.setTexture3D=J,this.setTextureCube=V,this.rebindTextures=Wt,this.setupRenderTarget=ye,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Yt}function ev(s,t){function e(n,i=kn){let r;const o=ee.getTransfer(i);if(n===ti)return s.UNSIGNED_BYTE;if(n===wc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===td)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Jh)return s.BYTE;if(n===Qh)return s.SHORT;if(n===er)return s.UNSIGNED_SHORT;if(n===Ec)return s.INT;if(n===Hi)return s.UNSIGNED_INT;if(n===Yn)return s.FLOAT;if(n===ir)return s.HALF_FLOAT;if(n===ed)return s.ALPHA;if(n===nd)return s.RGB;if(n===An)return s.RGBA;if(n===id)return s.LUMINANCE;if(n===sd)return s.LUMINANCE_ALPHA;if(n===vs)return s.DEPTH_COMPONENT;if(n===ws)return s.DEPTH_STENCIL;if(n===rd)return s.RED;if(n===Ac)return s.RED_INTEGER;if(n===od)return s.RG;if(n===Rc)return s.RG_INTEGER;if(n===Pc)return s.RGBA_INTEGER;if(n===Wr||n===Xr||n===$r||n===qr)if(o===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ka||n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ua)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===Ba||n===za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oa||n===Ba)return o===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ha||n===Ga||n===Va||n===Wa||n===Xa||n===$a||n===qa||n===Ya||n===ja||n===Ka||n===Za||n===Ja||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ha)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ga)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Xa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$a)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ja)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Qa)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return o===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===ec||n===nc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yr)return o===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ad||n===ic||n===sc||n===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const nv={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(nv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const iv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sv=`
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

}`;class rv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new We,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Si({vertexShader:iv,fragmentShader:sv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new ar(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ov extends Ds{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=new rv,m=e.getContextAttributes();let p=null,T=null;const b=[],S=[],L=new Xt;let A=null;const C=new cn;C.viewport=new ce;const D=new cn;D.viewport=new ce;const M=[C,D],y=new wp;let R=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=b[j];return st===void 0&&(st=new la,b[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=b[j];return st===void 0&&(st=new la,b[j]=st),st.getGripSpace()},this.getHand=function(j){let st=b[j];return st===void 0&&(st=new la,b[j]=st),st.getHandSpace()};function z(j){const st=S.indexOf(j.inputSource);if(st===-1)return;const yt=b[st];yt!==void 0&&(yt.update(j.inputSource,j.frame,l||o),yt.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",X),i.removeEventListener("inputsourceschange",q);for(let j=0;j<b.length;j++){const st=S[j];st!==null&&(S[j]=null,b[j].disconnect(st))}R=null,G=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,T=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",X),i.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let yt=null,lt=null,Pt=null;m.depth&&(Pt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=m.stencil?ws:vs,lt=m.stencil?Es:Hi);const It={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(It),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),T=new Gi(u.textureWidth,u.textureHeight,{format:An,type:ti,depthTexture:new yd(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const yt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,yt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Gi(f.framebufferWidth,f.framebufferHeight,{format:An,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function q(j){for(let st=0;st<j.removed.length;st++){const yt=j.removed[st],lt=S.indexOf(yt);lt>=0&&(S[lt]=null,b[lt].disconnect(yt))}for(let st=0;st<j.added.length;st++){const yt=j.added[st];let lt=S.indexOf(yt);if(lt===-1){for(let It=0;It<b.length;It++)if(It>=S.length){S.push(yt),lt=It;break}else if(S[It]===null){S[It]=yt,lt=It;break}if(lt===-1)break}const Pt=b[lt];Pt&&Pt.connect(yt)}}const $=new I,J=new I;function V(j,st,yt){$.setFromMatrixPosition(st.matrixWorld),J.setFromMatrixPosition(yt.matrixWorld);const lt=$.distanceTo(J),Pt=st.projectionMatrix.elements,It=yt.projectionMatrix.elements,Wt=Pt[14]/(Pt[10]-1),ye=Pt[14]/(Pt[10]+1),Zt=(Pt[9]+1)/Pt[5],Te=(Pt[9]-1)/Pt[5],P=(Pt[8]-1)/Pt[0],hn=(It[8]+1)/It[0],qt=Wt*P,Yt=Wt*hn,wt=lt/(-P+hn),fe=wt*-P;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(fe),j.translateZ(wt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Pt[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const bt=Wt+wt,E=ye+wt,v=qt-fe,F=Yt+(lt-fe),K=Zt*ye/E*bt,Q=Te*ye/E*bt;j.projectionMatrix.makePerspective(v,F,K,Q,bt,E),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function rt(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let st=j.near,yt=j.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(yt=_.depthFar)),y.near=D.near=C.near=st,y.far=D.far=C.far=yt,(R!==y.near||G!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,G=y.far),C.layers.mask=j.layers.mask|2,D.layers.mask=j.layers.mask|4,y.layers.mask=C.layers.mask|D.layers.mask;const lt=j.parent,Pt=y.cameras;rt(y,lt);for(let It=0;It<Pt.length;It++)rt(Pt[It],lt);Pt.length===2?V(y,C,D):y.projectionMatrix.copy(C.projectionMatrix),pt(j,y,lt)};function pt(j,st,yt){yt===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(yt.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=oc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Et=null;function Vt(j,st){if(h=st.getViewerPose(l||o),g=st,h!==null){const yt=h.views;f!==null&&(t.setRenderTargetFramebuffer(T,f.framebuffer),t.setRenderTarget(T));let lt=!1;yt.length!==y.cameras.length&&(y.cameras.length=0,lt=!0);for(let It=0;It<yt.length;It++){const Wt=yt[It];let ye=null;if(f!==null)ye=f.getViewport(Wt);else{const Te=d.getViewSubImage(u,Wt);ye=Te.viewport,It===0&&(t.setRenderTargetTextures(T,Te.colorTexture,u.ignoreDepthValues?void 0:Te.depthStencilTexture),t.setRenderTarget(T))}let Zt=M[It];Zt===void 0&&(Zt=new cn,Zt.layers.enable(It),Zt.viewport=new ce,M[It]=Zt),Zt.matrix.fromArray(Wt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Wt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ye.x,ye.y,ye.width,ye.height),It===0&&(y.matrix.copy(Zt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),lt===!0&&y.cameras.push(Zt)}const Pt=i.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")){const It=d.getDepthInformation(yt[0]);It&&It.isValid&&It.texture&&_.init(t,It,i.renderState)}}for(let yt=0;yt<b.length;yt++){const lt=S[yt],Pt=b[yt];lt!==null&&Pt!==void 0&&Pt.update(lt,st,l||o)}Et&&Et(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const le=new bd;le.setAnimationLoop(Vt),this.setAnimationLoop=function(j){Et=j},this.dispose=function(){}}}const Li=new gn,av=new xe;function cv(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_d(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,T,b,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,T,b):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const T=t.get(p),b=T.envMap,S=T.envMapRotation;b&&(m.envMap.value=b,Li.copy(S),Li.x*=-1,Li.y*=-1,Li.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(av.makeRotationFromEuler(Li)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,T,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*T,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,T){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const T=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function lv(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,b){const S=b.program;n.uniformBlockBinding(T,S)}function l(T,b){let S=i[T.id];S===void 0&&(g(T),S=h(T),i[T.id]=S,T.addEventListener("dispose",m));const L=b.program;n.updateUBOMapping(T,L);const A=t.render.frame;r[T.id]!==A&&(u(T),r[T.id]=A)}function h(T){const b=d();T.__bindingPointIndex=b;const S=s.createBuffer(),L=T.__size,A=T.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,L,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,S),S}function d(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){const b=i[T.id],S=T.uniforms,L=T.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let A=0,C=S.length;A<C;A++){const D=Array.isArray(S[A])?S[A]:[S[A]];for(let M=0,y=D.length;M<y;M++){const R=D[M];if(f(R,A,M,L)===!0){const G=R.__offset,z=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let q=0;q<z.length;q++){const $=z[q],J=_($);typeof $=="number"||typeof $=="boolean"?(R.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,G+X,R.__data)):$.isMatrix3?(R.__data[0]=$.elements[0],R.__data[1]=$.elements[1],R.__data[2]=$.elements[2],R.__data[3]=0,R.__data[4]=$.elements[3],R.__data[5]=$.elements[4],R.__data[6]=$.elements[5],R.__data[7]=0,R.__data[8]=$.elements[6],R.__data[9]=$.elements[7],R.__data[10]=$.elements[8],R.__data[11]=0):($.toArray(R.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(T,b,S,L){const A=T.value,C=b+"_"+S;if(L[C]===void 0)return typeof A=="number"||typeof A=="boolean"?L[C]=A:L[C]=A.clone(),!0;{const D=L[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return L[C]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(T){const b=T.uniforms;let S=0;const L=16;for(let C=0,D=b.length;C<D;C++){const M=Array.isArray(b[C])?b[C]:[b[C]];for(let y=0,R=M.length;y<R;y++){const G=M[y],z=Array.isArray(G.value)?G.value:[G.value];for(let X=0,q=z.length;X<q;X++){const $=z[X],J=_($),V=S%L,rt=V%J.boundary,pt=V+rt;S+=rt,pt!==0&&L-pt<J.storage&&(S+=L-pt),G.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=S,S+=J.storage}}}const A=S%L;return A>0&&(S+=L-A),T.__size=S,T.__cache={},this}function _(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){const b=T.target;b.removeEventListener("dispose",m);const S=o.indexOf(b.__bindingPointIndex);o.splice(S,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete r[b.id]}function p(){for(const T in i)s.deleteBuffer(i[T]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class hv{constructor(t={}){const{canvas:e=Vf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=_i,this.toneMappingExposure=1;const S=this;let L=!1,A=0,C=0,D=null,M=-1,y=null;const R=new ce,G=new ce;let z=null;const X=new Ht(0);let q=0,$=e.width,J=e.height,V=1,rt=null,pt=null;const Et=new ce(0,0,$,J),Vt=new ce(0,0,$,J);let le=!1;const j=new Ic;let st=!1,yt=!1;this.transmissionResolutionScale=1;const lt=new xe,Pt=new xe,It=new I,Wt=new ce,ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function Te(){return D===null?V:1}let P=n;function hn(x,U){return e.getContext(x,U)}try{const x={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bc}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",dt,!1),P===null){const U="webgl2";if(P=hn(U,x),P===null)throw hn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let qt,Yt,wt,fe,bt,E,v,F,K,Q,Y,St,ht,mt,Jt,it,gt,Rt,Lt,_t,jt,Ot,ue,k;function at(){qt=new xg(P),qt.init(),Ot=new ev(P,qt),Yt=new fg(P,qt,t,Ot),wt=new Q_(P,qt),Yt.reverseDepthBuffer&&u&&wt.buffers.depth.setReversed(!0),fe=new Sg(P),bt=new z_,E=new tv(P,qt,wt,bt,Yt,Ot,fe),v=new mg(S),F=new vg(S),K=new Rp(P),ue=new dg(P,K),Q=new yg(P,K,fe,ue),Y=new Tg(P,Q,K,fe),Lt=new bg(P,Yt,E),it=new pg(bt),St=new B_(S,v,F,qt,Yt,ue,it),ht=new cv(S,bt),mt=new G_,Jt=new Y_(qt),Rt=new hg(S,v,F,wt,Y,f,c),gt=new Z_(S,Y,Yt),k=new lv(P,fe,Yt,wt),_t=new ug(P,qt,fe),jt=new Mg(P,qt,fe),fe.programs=St.programs,S.capabilities=Yt,S.extensions=qt,S.properties=bt,S.renderLists=mt,S.shadowMap=gt,S.state=wt,S.info=fe}at();const W=new ov(S,P);this.xr=W,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const x=qt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=qt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(x){x!==void 0&&(V=x,this.setSize($,J,!1))},this.getSize=function(x){return x.set($,J)},this.setSize=function(x,U,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=x,J=U,e.width=Math.floor(x*V),e.height=Math.floor(U*V),B===!0&&(e.style.width=x+"px",e.style.height=U+"px"),this.setViewport(0,0,x,U)},this.getDrawingBufferSize=function(x){return x.set($*V,J*V).floor()},this.setDrawingBufferSize=function(x,U,B){$=x,J=U,V=B,e.width=Math.floor(x*B),e.height=Math.floor(U*B),this.setViewport(0,0,x,U)},this.getCurrentViewport=function(x){return x.copy(R)},this.getViewport=function(x){return x.copy(Et)},this.setViewport=function(x,U,B,H){x.isVector4?Et.set(x.x,x.y,x.z,x.w):Et.set(x,U,B,H),wt.viewport(R.copy(Et).multiplyScalar(V).round())},this.getScissor=function(x){return x.copy(Vt)},this.setScissor=function(x,U,B,H){x.isVector4?Vt.set(x.x,x.y,x.z,x.w):Vt.set(x,U,B,H),wt.scissor(G.copy(Vt).multiplyScalar(V).round())},this.getScissorTest=function(){return le},this.setScissorTest=function(x){wt.setScissorTest(le=x)},this.setOpaqueSort=function(x){rt=x},this.setTransparentSort=function(x){pt=x},this.getClearColor=function(x){return x.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(x=!0,U=!0,B=!0){let H=0;if(x){let N=!1;if(D!==null){const et=D.texture.format;N=et===Pc||et===Rc||et===Ac}if(N){const et=D.texture.type,ct=et===ti||et===Hi||et===er||et===Es||et===wc||et===Cc,ft=Rt.getClearColor(),vt=Rt.getClearAlpha(),Dt=ft.r,kt=ft.g,Ct=ft.b;ct?(g[0]=Dt,g[1]=kt,g[2]=Ct,g[3]=vt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Dt,_[1]=kt,_[2]=Ct,_[3]=vt,P.clearBufferiv(P.COLOR,0,_))}else H|=P.COLOR_BUFFER_BIT}U&&(H|=P.DEPTH_BUFFER_BIT),B&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),Rt.dispose(),mt.dispose(),Jt.dispose(),bt.dispose(),v.dispose(),F.dispose(),Y.dispose(),ue.dispose(),k.dispose(),St.dispose(),W.dispose(),W.removeEventListener("sessionstart",nl),W.removeEventListener("sessionend",il),Ti.stop()};function Z(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const x=fe.autoReset,U=gt.enabled,B=gt.autoUpdate,H=gt.needsUpdate,N=gt.type;at(),fe.autoReset=x,gt.enabled=U,gt.autoUpdate=B,gt.needsUpdate=H,gt.type=N}function dt(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Ut(x){const U=x.target;U.removeEventListener("dispose",Ut),Se(U)}function Se(x){Be(x),bt.remove(x)}function Be(x){const U=bt.get(x).programs;U!==void 0&&(U.forEach(function(B){St.releaseProgram(B)}),x.isShaderMaterial&&St.releaseShaderCache(x))}this.renderBufferDirect=function(x,U,B,H,N,et){U===null&&(U=ye);const ct=N.isMesh&&N.matrixWorld.determinant()<0,ft=Nu(x,U,B,H,N);wt.setMaterial(H,ct);let vt=B.index,Dt=1;if(H.wireframe===!0){if(vt=Q.getWireframeAttribute(B),vt===void 0)return;Dt=2}const kt=B.drawRange,Ct=B.attributes.position;let Qt=kt.start*Dt,ie=(kt.start+kt.count)*Dt;et!==null&&(Qt=Math.max(Qt,et.start*Dt),ie=Math.min(ie,(et.start+et.count)*Dt)),vt!==null?(Qt=Math.max(Qt,0),ie=Math.min(ie,vt.count)):Ct!=null&&(Qt=Math.max(Qt,0),ie=Math.min(ie,Ct.count));const we=ie-Qt;if(we<0||we===1/0)return;ue.setup(N,H,ft,B,vt);let be,te=_t;if(vt!==null&&(be=K.get(vt),te=jt,te.setIndex(be)),N.isMesh)H.wireframe===!0?(wt.setLineWidth(H.wireframeLinewidth*Te()),te.setMode(P.LINES)):te.setMode(P.TRIANGLES);else if(N.isLine){let At=H.linewidth;At===void 0&&(At=1),wt.setLineWidth(At*Te()),N.isLineSegments?te.setMode(P.LINES):N.isLineLoop?te.setMode(P.LINE_LOOP):te.setMode(P.LINE_STRIP)}else N.isPoints?te.setMode(P.POINTS):N.isSprite&&te.setMode(P.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)te.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(qt.get("WEBGL_multi_draw"))te.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const At=N._multiDrawStarts,Ue=N._multiDrawCounts,se=N._multiDrawCount,xn=vt?K.get(vt).bytesPerElement:1,qi=bt.get(H).currentProgram.getUniforms();for(let rn=0;rn<se;rn++)qi.setValue(P,"_gl_DrawID",rn),te.render(At[rn]/xn,Ue[rn])}else if(N.isInstancedMesh)te.renderInstances(Qt,we,N.count);else if(B.isInstancedBufferGeometry){const At=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ue=Math.min(B.instanceCount,At);te.renderInstances(Qt,we,Ue)}else te.render(Qt,we)};function re(x,U,B){x.transparent===!0&&x.side===Cn&&x.forceSinglePass===!1?(x.side=Ke,x.needsUpdate=!0,dr(x,U,B),x.side=Mi,x.needsUpdate=!0,dr(x,U,B),x.side=Cn):dr(x,U,B)}this.compile=function(x,U,B=null){B===null&&(B=x),p=Jt.get(B),p.init(U),b.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),x!==B&&x.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const H=new Set;return x.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const et=N.material;if(et)if(Array.isArray(et))for(let ct=0;ct<et.length;ct++){const ft=et[ct];re(ft,B,N),H.add(ft)}else re(et,B,N),H.add(et)}),b.pop(),p=null,H},this.compileAsync=function(x,U,B=null){const H=this.compile(x,U,B);return new Promise(N=>{function et(){if(H.forEach(function(ct){bt.get(ct).currentProgram.isReady()&&H.delete(ct)}),H.size===0){N(x);return}setTimeout(et,10)}qt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let vn=null;function Fn(x){vn&&vn(x)}function nl(){Ti.stop()}function il(){Ti.start()}const Ti=new bd;Ti.setAnimationLoop(Fn),typeof self<"u"&&Ti.setContext(self),this.setAnimationLoop=function(x){vn=x,W.setAnimationLoop(x),x===null?Ti.stop():Ti.start()},W.addEventListener("sessionstart",nl),W.addEventListener("sessionend",il),this.render=function(x,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),x.isScene===!0&&x.onBeforeRender(S,x,U,D),p=Jt.get(x,b.length),p.init(U),b.push(p),Pt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(Pt),yt=this.localClippingEnabled,st=it.init(this.clippingPlanes,yt),m=mt.get(x,T.length),m.init(),T.push(m),W.enabled===!0&&W.isPresenting===!0){const et=S.xr.getDepthSensingMesh();et!==null&&Co(et,U,-1/0,S.sortObjects)}Co(x,U,0,S.sortObjects),m.finish(),S.sortObjects===!0&&m.sort(rt,pt),Zt=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Zt&&Rt.addToRenderList(m,x),this.info.render.frame++,st===!0&&it.beginShadows();const B=p.state.shadowsArray;gt.render(B,x,U),st===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const et=U.cameras;if(N.length>0)for(let ct=0,ft=et.length;ct<ft;ct++){const vt=et[ct];rl(H,N,x,vt)}Zt&&Rt.render(x);for(let ct=0,ft=et.length;ct<ft;ct++){const vt=et[ct];sl(m,x,vt,vt.viewport)}}else N.length>0&&rl(H,N,x,U),Zt&&Rt.render(x),sl(m,x,U);D!==null&&C===0&&(E.updateMultisampleRenderTarget(D),E.updateRenderTargetMipmap(D)),x.isScene===!0&&x.onAfterRender(S,x,U),ue.resetDefaultState(),M=-1,y=null,b.pop(),b.length>0?(p=b[b.length-1],st===!0&&it.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function Co(x,U,B,H){if(x.visible===!1)return;if(x.layers.test(U.layers)){if(x.isGroup)B=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(U);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||j.intersectsSprite(x)){H&&Wt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Pt);const ct=Y.update(x),ft=x.material;ft.visible&&m.push(x,ct,ft,B,Wt.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||j.intersectsObject(x))){const ct=Y.update(x),ft=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Wt.copy(x.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Wt.copy(ct.boundingSphere.center)),Wt.applyMatrix4(x.matrixWorld).applyMatrix4(Pt)),Array.isArray(ft)){const vt=ct.groups;for(let Dt=0,kt=vt.length;Dt<kt;Dt++){const Ct=vt[Dt],Qt=ft[Ct.materialIndex];Qt&&Qt.visible&&m.push(x,ct,Qt,B,Wt.z,Ct)}}else ft.visible&&m.push(x,ct,ft,B,Wt.z,null)}}const et=x.children;for(let ct=0,ft=et.length;ct<ft;ct++)Co(et[ct],U,B,H)}function sl(x,U,B,H){const N=x.opaque,et=x.transmissive,ct=x.transparent;p.setupLightsView(B),st===!0&&it.setGlobalState(S.clippingPlanes,B),H&&wt.viewport(R.copy(H)),N.length>0&&hr(N,U,B),et.length>0&&hr(et,U,B),ct.length>0&&hr(ct,U,B),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function rl(x,U,B,H){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Gi(1,1,{generateMipmaps:!0,type:qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float")?ir:ti,minFilter:ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const et=p.state.transmissionRenderTarget[H.id],ct=H.viewport||R;et.setSize(ct.z*S.transmissionResolutionScale,ct.w*S.transmissionResolutionScale);const ft=S.getRenderTarget();S.setRenderTarget(et),S.getClearColor(X),q=S.getClearAlpha(),q<1&&S.setClearColor(16777215,.5),S.clear(),Zt&&Rt.render(B);const vt=S.toneMapping;S.toneMapping=_i;const Dt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),st===!0&&it.setGlobalState(S.clippingPlanes,H),hr(x,B,H),E.updateMultisampleRenderTarget(et),E.updateRenderTargetMipmap(et),qt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Ct=0,Qt=U.length;Ct<Qt;Ct++){const ie=U[Ct],we=ie.object,be=ie.geometry,te=ie.material,At=ie.group;if(te.side===Cn&&we.layers.test(H.layers)){const Ue=te.side;te.side=Ke,te.needsUpdate=!0,ol(we,B,H,be,te,At),te.side=Ue,te.needsUpdate=!0,kt=!0}}kt===!0&&(E.updateMultisampleRenderTarget(et),E.updateRenderTargetMipmap(et))}S.setRenderTarget(ft),S.setClearColor(X,q),Dt!==void 0&&(H.viewport=Dt),S.toneMapping=vt}function hr(x,U,B){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,et=x.length;N<et;N++){const ct=x[N],ft=ct.object,vt=ct.geometry,Dt=H===null?ct.material:H,kt=ct.group;ft.layers.test(B.layers)&&ol(ft,U,B,vt,Dt,kt)}}function ol(x,U,B,H,N,et){x.onBeforeRender(S,U,B,H,N,et),x.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),N.onBeforeRender(S,U,B,H,x,et),N.transparent===!0&&N.side===Cn&&N.forceSinglePass===!1?(N.side=Ke,N.needsUpdate=!0,S.renderBufferDirect(B,U,H,N,x,et),N.side=Mi,N.needsUpdate=!0,S.renderBufferDirect(B,U,H,N,x,et),N.side=Cn):S.renderBufferDirect(B,U,H,N,x,et),x.onAfterRender(S,U,B,H,N,et)}function dr(x,U,B){U.isScene!==!0&&(U=ye);const H=bt.get(x),N=p.state.lights,et=p.state.shadowsArray,ct=N.state.version,ft=St.getParameters(x,N.state,et,U,B),vt=St.getProgramCacheKey(ft);let Dt=H.programs;H.environment=x.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(x.isMeshStandardMaterial?F:v).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?U.environmentRotation:x.envMapRotation,Dt===void 0&&(x.addEventListener("dispose",Ut),Dt=new Map,H.programs=Dt);let kt=Dt.get(vt);if(kt!==void 0){if(H.currentProgram===kt&&H.lightsStateVersion===ct)return cl(x,ft),kt}else ft.uniforms=St.getUniforms(x),x.onBeforeCompile(ft,S),kt=St.acquireProgram(ft,vt),Dt.set(vt,kt),H.uniforms=ft.uniforms;const Ct=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Ct.clippingPlanes=it.uniform),cl(x,ft),H.needsLights=Ou(x),H.lightsStateVersion=ct,H.needsLights&&(Ct.ambientLightColor.value=N.state.ambient,Ct.lightProbe.value=N.state.probe,Ct.directionalLights.value=N.state.directional,Ct.directionalLightShadows.value=N.state.directionalShadow,Ct.spotLights.value=N.state.spot,Ct.spotLightShadows.value=N.state.spotShadow,Ct.rectAreaLights.value=N.state.rectArea,Ct.ltc_1.value=N.state.rectAreaLTC1,Ct.ltc_2.value=N.state.rectAreaLTC2,Ct.pointLights.value=N.state.point,Ct.pointLightShadows.value=N.state.pointShadow,Ct.hemisphereLights.value=N.state.hemi,Ct.directionalShadowMap.value=N.state.directionalShadowMap,Ct.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ct.spotShadowMap.value=N.state.spotShadowMap,Ct.spotLightMatrix.value=N.state.spotLightMatrix,Ct.spotLightMap.value=N.state.spotLightMap,Ct.pointShadowMap.value=N.state.pointShadowMap,Ct.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=kt,H.uniformsList=null,kt}function al(x){if(x.uniformsList===null){const U=x.currentProgram.getUniforms();x.uniformsList=Kr.seqWithValue(U.seq,x.uniforms)}return x.uniformsList}function cl(x,U){const B=bt.get(x);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function Nu(x,U,B,H,N){U.isScene!==!0&&(U=ye),E.resetTextureUnits();const et=U.fog,ct=H.isMeshStandardMaterial?U.environment:null,ft=D===null?S.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Cs,vt=(H.isMeshStandardMaterial?F:v).get(H.envMap||ct),Dt=H.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,kt=!!B.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!B.morphAttributes.position,Qt=!!B.morphAttributes.normal,ie=!!B.morphAttributes.color;let we=_i;H.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(we=S.toneMapping);const be=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,te=be!==void 0?be.length:0,At=bt.get(H),Ue=p.state.lights;if(st===!0&&(yt===!0||x!==y)){const qe=x===y&&H.id===M;it.setState(H,x,qe)}let se=!1;H.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Ue.state.version||At.outputColorSpace!==ft||N.isBatchedMesh&&At.batching===!1||!N.isBatchedMesh&&At.batching===!0||N.isBatchedMesh&&At.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&At.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&At.instancing===!1||!N.isInstancedMesh&&At.instancing===!0||N.isSkinnedMesh&&At.skinning===!1||!N.isSkinnedMesh&&At.skinning===!0||N.isInstancedMesh&&At.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&At.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&At.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&At.instancingMorph===!1&&N.morphTexture!==null||At.envMap!==vt||H.fog===!0&&At.fog!==et||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==it.numPlanes||At.numIntersection!==it.numIntersection)||At.vertexAlphas!==Dt||At.vertexTangents!==kt||At.morphTargets!==Ct||At.morphNormals!==Qt||At.morphColors!==ie||At.toneMapping!==we||At.morphTargetsCount!==te)&&(se=!0):(se=!0,At.__version=H.version);let xn=At.currentProgram;se===!0&&(xn=dr(H,U,N));let qi=!1,rn=!1,Us=!1;const me=xn.getUniforms(),dn=At.uniforms;if(wt.useProgram(xn.program)&&(qi=!0,rn=!0,Us=!0),H.id!==M&&(M=H.id,rn=!0),qi||y!==x){wt.buffers.depth.getReversed()?(lt.copy(x.projectionMatrix),Xf(lt),$f(lt),me.setValue(P,"projectionMatrix",lt)):me.setValue(P,"projectionMatrix",x.projectionMatrix),me.setValue(P,"viewMatrix",x.matrixWorldInverse);const Je=me.map.cameraPosition;Je!==void 0&&Je.setValue(P,It.setFromMatrixPosition(x.matrixWorld)),Yt.logarithmicDepthBuffer&&me.setValue(P,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&me.setValue(P,"isOrthographic",x.isOrthographicCamera===!0),y!==x&&(y=x,rn=!0,Us=!0)}if(N.isSkinnedMesh){me.setOptional(P,N,"bindMatrix"),me.setOptional(P,N,"bindMatrixInverse");const qe=N.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),me.setValue(P,"boneTexture",qe.boneTexture,E))}N.isBatchedMesh&&(me.setOptional(P,N,"batchingTexture"),me.setValue(P,"batchingTexture",N._matricesTexture,E),me.setOptional(P,N,"batchingIdTexture"),me.setValue(P,"batchingIdTexture",N._indirectTexture,E),me.setOptional(P,N,"batchingColorTexture"),N._colorsTexture!==null&&me.setValue(P,"batchingColorTexture",N._colorsTexture,E));const un=B.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Lt.update(N,B,xn),(rn||At.receiveShadow!==N.receiveShadow)&&(At.receiveShadow=N.receiveShadow,me.setValue(P,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(dn.envMap.value=vt,dn.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(dn.envMapIntensity.value=U.environmentIntensity),rn&&(me.setValue(P,"toneMappingExposure",S.toneMappingExposure),At.needsLights&&Fu(dn,Us),et&&H.fog===!0&&ht.refreshFogUniforms(dn,et),ht.refreshMaterialUniforms(dn,H,V,J,p.state.transmissionRenderTarget[x.id]),Kr.upload(P,al(At),dn,E)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Kr.upload(P,al(At),dn,E),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&me.setValue(P,"center",N.center),me.setValue(P,"modelViewMatrix",N.modelViewMatrix),me.setValue(P,"normalMatrix",N.normalMatrix),me.setValue(P,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const qe=H.uniformsGroups;for(let Je=0,Ao=qe.length;Je<Ao;Je++){const Ei=qe[Je];k.update(Ei,xn),k.bind(Ei,xn)}}return xn}function Fu(x,U){x.ambientLightColor.needsUpdate=U,x.lightProbe.needsUpdate=U,x.directionalLights.needsUpdate=U,x.directionalLightShadows.needsUpdate=U,x.pointLights.needsUpdate=U,x.pointLightShadows.needsUpdate=U,x.spotLights.needsUpdate=U,x.spotLightShadows.needsUpdate=U,x.rectAreaLights.needsUpdate=U,x.hemisphereLights.needsUpdate=U}function Ou(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,U,B){bt.get(x.texture).__webglTexture=U,bt.get(x.depthTexture).__webglTexture=B;const H=bt.get(x);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=B===void 0,H.__autoAllocateDepthBuffer||qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,U){const B=bt.get(x);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};const Bu=P.createFramebuffer();this.setRenderTarget=function(x,U=0,B=0){D=x,A=U,C=B;let H=!0,N=null,et=!1,ct=!1;if(x){const vt=bt.get(x);if(vt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(vt.__webglFramebuffer===void 0)E.setupRenderTarget(x);else if(vt.__hasExternalTextures)E.rebindTextures(x,bt.get(x.texture).__webglTexture,bt.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const Ct=x.depthTexture;if(vt.__boundDepthTexture!==Ct){if(Ct!==null&&bt.has(Ct)&&(x.width!==Ct.image.width||x.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(x)}}const Dt=x.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ct=!0);const kt=bt.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(kt[U])?N=kt[U][B]:N=kt[U],et=!0):x.samples>0&&E.useMultisampledRTT(x)===!1?N=bt.get(x).__webglMultisampledFramebuffer:Array.isArray(kt)?N=kt[B]:N=kt,R.copy(x.viewport),G.copy(x.scissor),z=x.scissorTest}else R.copy(Et).multiplyScalar(V).floor(),G.copy(Vt).multiplyScalar(V).floor(),z=le;if(B!==0&&(N=Bu),wt.bindFramebuffer(P.FRAMEBUFFER,N)&&H&&wt.drawBuffers(x,N),wt.viewport(R),wt.scissor(G),wt.setScissorTest(z),et){const vt=bt.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,B)}else if(ct){const vt=bt.get(x.texture),Dt=U;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.__webglTexture,B,Dt)}else if(x!==null&&B!==0){const vt=bt.get(x.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,vt.__webglTexture,B)}M=-1},this.readRenderTargetPixels=function(x,U,B,H,N,et,ct){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=bt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft){wt.bindFramebuffer(P.FRAMEBUFFER,ft);try{const vt=x.texture,Dt=vt.format,kt=vt.type;if(!Yt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Yt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=x.width-H&&B>=0&&B<=x.height-N&&P.readPixels(U,B,H,N,Ot.convert(Dt),Ot.convert(kt),et)}finally{const vt=D!==null?bt.get(D).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(x,U,B,H,N,et,ct){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=bt.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ct!==void 0&&(ft=ft[ct]),ft){const vt=x.texture,Dt=vt.format,kt=vt.type;if(!Yt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Yt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=x.width-H&&B>=0&&B<=x.height-N){wt.bindFramebuffer(P.FRAMEBUFFER,ft);const Ct=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ct),P.bufferData(P.PIXEL_PACK_BUFFER,et.byteLength,P.STREAM_READ),P.readPixels(U,B,H,N,Ot.convert(Dt),Ot.convert(kt),0);const Qt=D!==null?bt.get(D).__webglFramebuffer:null;wt.bindFramebuffer(P.FRAMEBUFFER,Qt);const ie=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Wf(P,ie,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ct),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,et),P.deleteBuffer(Ct),P.deleteSync(ie),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,U=null,B=0){x.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,x=arguments[1]);const H=Math.pow(2,-B),N=Math.floor(x.image.width*H),et=Math.floor(x.image.height*H),ct=U!==null?U.x:0,ft=U!==null?U.y:0;E.setTexture2D(x,0),P.copyTexSubImage2D(P.TEXTURE_2D,B,0,0,ct,ft,N,et),wt.unbindTexture()};const zu=P.createFramebuffer(),Hu=P.createFramebuffer();this.copyTextureToTexture=function(x,U,B=null,H=null,N=0,et=null){x.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,x=arguments[1],U=arguments[2],et=arguments[3]||0,B=null),et===null&&(N!==0?(fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=N,N=0):et=0);let ct,ft,vt,Dt,kt,Ct,Qt,ie,we;const be=x.isCompressedTexture?x.mipmaps[et]:x.image;if(B!==null)ct=B.max.x-B.min.x,ft=B.max.y-B.min.y,vt=B.isBox3?B.max.z-B.min.z:1,Dt=B.min.x,kt=B.min.y,Ct=B.isBox3?B.min.z:0;else{const un=Math.pow(2,-N);ct=Math.floor(be.width*un),ft=Math.floor(be.height*un),x.isDataArrayTexture?vt=be.depth:x.isData3DTexture?vt=Math.floor(be.depth*un):vt=1,Dt=0,kt=0,Ct=0}H!==null?(Qt=H.x,ie=H.y,we=H.z):(Qt=0,ie=0,we=0);const te=Ot.convert(U.format),At=Ot.convert(U.type);let Ue;U.isData3DTexture?(E.setTexture3D(U,0),Ue=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(E.setTexture2DArray(U,0),Ue=P.TEXTURE_2D_ARRAY):(E.setTexture2D(U,0),Ue=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);const se=P.getParameter(P.UNPACK_ROW_LENGTH),xn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),qi=P.getParameter(P.UNPACK_SKIP_PIXELS),rn=P.getParameter(P.UNPACK_SKIP_ROWS),Us=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),P.pixelStorei(P.UNPACK_SKIP_ROWS,kt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ct);const me=x.isDataArrayTexture||x.isData3DTexture,dn=U.isDataArrayTexture||U.isData3DTexture;if(x.isDepthTexture){const un=bt.get(x),qe=bt.get(U),Je=bt.get(un.__renderTarget),Ao=bt.get(qe.__renderTarget);wt.bindFramebuffer(P.READ_FRAMEBUFFER,Je.__webglFramebuffer),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ao.__webglFramebuffer);for(let Ei=0;Ei<vt;Ei++)me&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(x).__webglTexture,N,Ct+Ei),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,bt.get(U).__webglTexture,et,we+Ei)),P.blitFramebuffer(Dt,kt,ct,ft,Qt,ie,ct,ft,P.DEPTH_BUFFER_BIT,P.NEAREST);wt.bindFramebuffer(P.READ_FRAMEBUFFER,null),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(N!==0||x.isRenderTargetTexture||bt.has(x)){const un=bt.get(x),qe=bt.get(U);wt.bindFramebuffer(P.READ_FRAMEBUFFER,zu),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hu);for(let Je=0;Je<vt;Je++)me?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,un.__webglTexture,N,Ct+Je):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,un.__webglTexture,N),dn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qe.__webglTexture,et,we+Je):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qe.__webglTexture,et),N!==0?P.blitFramebuffer(Dt,kt,ct,ft,Qt,ie,ct,ft,P.COLOR_BUFFER_BIT,P.NEAREST):dn?P.copyTexSubImage3D(Ue,et,Qt,ie,we+Je,Dt,kt,ct,ft):P.copyTexSubImage2D(Ue,et,Qt,ie,Dt,kt,ct,ft);wt.bindFramebuffer(P.READ_FRAMEBUFFER,null),wt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else dn?x.isDataTexture||x.isData3DTexture?P.texSubImage3D(Ue,et,Qt,ie,we,ct,ft,vt,te,At,be.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(Ue,et,Qt,ie,we,ct,ft,vt,te,be.data):P.texSubImage3D(Ue,et,Qt,ie,we,ct,ft,vt,te,At,be):x.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,et,Qt,ie,ct,ft,te,At,be.data):x.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,et,Qt,ie,be.width,be.height,te,be.data):P.texSubImage2D(P.TEXTURE_2D,et,Qt,ie,ct,ft,te,At,be);P.pixelStorei(P.UNPACK_ROW_LENGTH,se),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,qi),P.pixelStorei(P.UNPACK_SKIP_ROWS,rn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Us),et===0&&U.generateMipmaps&&P.generateMipmap(Ue),wt.unbindTexture()},this.copyTextureToTexture3D=function(x,U,B=null,H=null,N=0){return x.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,H=arguments[1]||null,x=arguments[2],U=arguments[3],N=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,U,B,H,N)},this.initRenderTarget=function(x){bt.get(x).__webglFramebuffer===void 0&&E.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?E.setTextureCube(x,0):x.isData3DTexture?E.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?E.setTexture2DArray(x,0):E.setTexture2D(x,0),wt.unbindTexture()},this.resetState=function(){A=0,C=0,D=null,wt.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}const dv=["ar_shot","shotgun_shot","sniper_shot","grenade_explode","block_break","block_place","hitmarker","reload","zombie_groan","zombie_death","spider_hiss","spider_skitter","nature_ambience","nature_forest","nature_desert","animal_deer","animal_boar","animal_wolf","animal_bear","animal_eagle","animal_rattlesnake","animal_coyote","animal_lizard","animal_hawk","animal_owl"],uv=2.2,fv=26,pv=1.8,gh=.34,_h=.16;class mv{constructor(){w(this,"ctx",null);w(this,"buffers",new Map);w(this,"master",.55);w(this,"listener",{x:0,y:0,z:0,yaw:0});w(this,"ambienceGain",null);w(this,"forestGain",null);w(this,"desertGain",null);w(this,"ambienceSources",[]);w(this,"forestMix",1);w(this,"birdTimer",0);w(this,"unlocked",!1)}async unlock(){this.ctx||(this.ctx=new AudioContext),this.ctx.state==="suspended"&&await Promise.race([this.ctx.resume(),new Promise(t=>window.setTimeout(t,1500))]),this.unlocked=!0,await this.preload()}setListener(t){if(this.listener=t,!this.ctx)return;const e=this.ctx.listener,n=this.ctx.currentTime;e.positionX?(e.positionX.setTargetAtTime(t.x,n,.02),e.positionY.setTargetAtTime(t.y,n,.02),e.positionZ.setTargetAtTime(t.z,n,.02),e.forwardX.setTargetAtTime(-Math.sin(t.yaw),n,.02),e.forwardY.setTargetAtTime(0,n,.02),e.forwardZ.setTargetAtTime(-Math.cos(t.yaw),n,.02),e.upX.setTargetAtTime(0,n,.02),e.upY.setTargetAtTime(1,n,.02),e.upZ.setTargetAtTime(0,n,.02)):(e.setPosition(t.x,t.y,t.z),e.setOrientation(-Math.sin(t.yaw),0,-Math.cos(t.yaw),0,1,0))}async preload(){this.ctx&&await Promise.all(dv.map(async t=>{try{const e=await fetch(`./sfx/${t}.mp3`);if(!e.ok)return;const n=await e.arrayBuffer(),i=await Promise.race([this.ctx.decodeAudioData(n.slice(0)),new Promise((r,o)=>{window.setTimeout(()=>o(new Error("decode timeout")),6e3)})]);this.buffers.set(t,i)}catch{}}))}startAmbience(){if(!this.ctx||!this.unlocked||this.ambienceGain)return;const t=this.ctx.createGain();t.gain.value=this.master,t.connect(this.ctx.destination),this.ambienceGain=t;const e=this.ctx.createGain(),n=this.ctx.createGain();e.gain.value=gh*this.forestMix,n.gain.value=_h*(1-this.forestMix),e.connect(t),n.connect(t),this.forestGain=e,this.desertGain=n,this.loopAmbience("nature_forest",e,380),this.loopAmbience("nature_desert",n,620)}stopAmbience(){var t,e,n;for(const i of this.ambienceSources)try{i.stop()}catch{}this.ambienceSources=[],(t=this.forestGain)==null||t.disconnect(),(e=this.desertGain)==null||e.disconnect(),(n=this.ambienceGain)==null||n.disconnect(),this.forestGain=null,this.desertGain=null,this.ambienceGain=null,this.birdTimer=0}setBiomeMix(t){if(this.forestMix=Math.max(0,Math.min(1,t)),!this.ctx||!this.forestGain||!this.desertGain)return;const e=this.ctx.currentTime;this.forestGain.gain.setTargetAtTime(gh*this.forestMix,e,.18),this.desertGain.gain.setTargetAtTime(_h*(1-this.forestMix),e,.18)}duckAmbience(t=.38,e=.85){if(!this.ctx||!this.ambienceGain)return;const n=this.ctx.currentTime,i=this.master,r=this.ambienceGain.gain;r.cancelScheduledValues(n),r.setValueAtTime(Math.max(1e-4,r.value),n),r.linearRampToValueAtTime(i*t,n+.04),r.linearRampToValueAtTime(i,n+e)}tickAmbience(t){if(!this.forestGain||this.buffers.has("nature_forest")||this.forestMix<.35||(this.birdTimer-=t,this.birdTimer>0||!this.ctx))return;this.birdTimer=1.6+Math.random()*3.4;const e=this.forestGain,n=1400+Math.random()*1600;this.tone(n,.08,.08,e,"sine",n*1.4),this.tone(n*1.25,.06,.04,e,"sine")}loopAmbience(t,e,n){const i=this.buffers.get(t)??this.buffers.get("nature_ambience");if(i&&this.ctx){const r=this.ctx.createBufferSource();r.buffer=i,r.loop=!0,r.connect(e),r.start(),this.ambienceSources.push(r);return}this.startWind(e,n)}startWind(t,e){const n=this.ctx,r=Math.floor(n.sampleRate*2),o=n.createBuffer(1,r,n.sampleRate),a=o.getChannelData(0);let c=0;for(let u=0;u<r;u++){const f=Math.random()*2-1;c=c*.98+f*.02,a[u]=c*3.2}const l=n.createBufferSource();l.buffer=o,l.loop=!0;const h=n.createBiquadFilter();h.type="lowpass",h.frequency.value=e;const d=n.createBiquadFilter();d.type="highpass",d.frequency.value=80,l.connect(d).connect(h).connect(t),l.start(),this.ambienceSources.push(l)}play(t,e=1){this.emit(t,e,null,1)}playAt(t,e,n,i,r=1,o=fv,a=1,c=uv){const l=e-this.listener.x,h=n-this.listener.y,d=i-this.listener.z,u=Math.hypot(l,h,d);u>o||this.emit(t,r,{x:e,y:n,z:i,dist:u,maxDist:o,refDist:c},a)}distanceGain(t,e,n){if(t>=n)return 0;const i=Math.min(t,n);let r=i<=e?1:e/(e+pv*(i-e));const o=Math.max(e,n-4);return t>o&&(r*=Math.max(0,1-(t-o)/(n-o))),r}bufferFor(t){return t==="zombie_death"?this.buffers.get("zombie_death")??this.buffers.get("zombie_groan"):this.buffers.get(t)}emit(t,e,n,i){if(!this.ctx||!this.unlocked)return;const r=n?this.spatialOut(n):this.ctx.destination,o=this.bufferFor(t);if(o){const a=this.ctx.createBufferSource(),c=this.ctx.createGain();a.buffer=o,a.playbackRate.value=i,c.gain.value=this.master*e,a.connect(c).connect(r),a.start();return}this.synth(t,e,r)}spatialOut(t){const e=this.ctx,n=e.createGain();n.gain.value=this.distanceGain(t.dist,t.refDist,t.maxDist);const i=e.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=t.refDist,i.maxDistance=t.maxDist,i.rolloffFactor=0,i.coneInnerAngle=360,i.positionX?(i.positionX.value=t.x,i.positionY.value=t.y,i.positionZ.value=t.z):i.setPosition(t.x,t.y,t.z),n.connect(i).connect(e.destination),n}envGain(t,e,n){const i=this.ctx,r=i.createGain(),o=i.currentTime;return r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,this.master*e),o+.008),r.gain.exponentialRampToValueAtTime(1e-4,o+t),r.connect(n),r}noise(t,e,n,i=400,r=4e3){const o=this.ctx,a=Math.floor(o.sampleRate*t),c=o.createBuffer(1,a,o.sampleRate),l=c.getChannelData(0);for(let f=0;f<a;f++)l[f]=Math.random()*2-1;const h=o.createBufferSource();h.buffer=c;const d=o.createBiquadFilter();d.type="highpass",d.frequency.value=i;const u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h.connect(d).connect(u).connect(this.envGain(t,e,n)),h.start()}tone(t,e,n,i,r="square",o){const a=this.ctx,c=a.createOscillator();c.type=r,c.frequency.setValueAtTime(t,a.currentTime),o!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,o),a.currentTime+e),c.connect(this.envGain(e,n,i)),c.start(),c.stop(a.currentTime+e+.02)}synth(t,e,n){switch(t){case"ar_shot":this.noise(.07,.7*e,n,800,5e3),this.tone(180,.05,.25*e,n,"sawtooth");break;case"shotgun_shot":this.noise(.16,.95*e,n,200,2800),this.tone(90,.12,.4*e,n,"sawtooth");break;case"sniper_shot":this.noise(.2,1*e,n,300,3500),this.tone(70,.18,.5*e,n,"triangle"),this.tone(420,.04,.2*e,n,"square");break;case"grenade_explode":this.noise(.45,1*e,n,60,1400),this.tone(48,.4,.7*e,n,"sine");break;case"block_break":this.noise(.09,.55*e,n,500,2400),this.tone(140,.06,.15*e,n,"square");break;case"block_place":this.tone(220,.06,.25*e,n,"triangle"),this.noise(.05,.3*e,n,200,1200);break;case"hitmarker":this.tone(880,.05,.28*e,n,"square"),this.tone(1320,.04,.18*e,n,"square");break;case"reload":this.tone(320,.05,.2*e,n,"square"),setTimeout(()=>this.tone(240,.06,.18*e,n,"square"),90),setTimeout(()=>this.tone(400,.05,.16*e,n,"square"),180);break;case"jump":this.tone(180,.08,.12*e,n,"triangle");break;case"pickup":this.tone(520,.07,.2*e,n,"square"),this.tone(780,.08,.16*e,n,"square");break;case"hurt":this.tone(110,.12,.3*e,n,"sawtooth");break;case"hiss":this.noise(.35,.45*e,n,1200,5e3),this.tone(180,.3,.12*e,n,"sawtooth");break;case"arrow":this.noise(.08,.25*e,n,1500,6e3),this.tone(640,.05,.1*e,n,"triangle");break;case"zombie_groan":this.synthZombieGroan(e,n,.85);break;case"zombie_death":this.synthZombieGroan(e,n,1.45),this.noise(.5,.22*e,n,200,900);break;case"spider_hiss":this.synthSpiderHiss(e,n);break;case"spider_skitter":this.synthSpiderSkitter(e,n);break;case"nature_ambience":case"nature_forest":case"nature_desert":this.noise(1.2,.2*e,n,80,500);break;case"animal_deer":this.tone(420,.28,.16*e,n,"triangle",280),this.tone(640,.18,.08*e,n,"sine",500);break;case"animal_boar":this.noise(.22,.22*e,n,180,900),this.tone(140,.2,.14*e,n,"sawtooth",90);break;case"animal_wolf":this.tone(280,.7,.14*e,n,"sine",420),this.tone(360,.5,.08*e,n,"triangle",240);break;case"animal_bear":this.tone(90,.55,.2*e,n,"sawtooth",60),this.noise(.4,.16*e,n,80,500);break;case"animal_eagle":this.tone(1400,.35,.12*e,n,"sawtooth",900),this.tone(1800,.22,.08*e,n,"square",1200);break;case"animal_rattlesnake":this.noise(.45,.28*e,n,2500,8e3);break;case"animal_coyote":this.tone(520,.55,.12*e,n,"sine",780),this.tone(760,.4,.08*e,n,"triangle",420);break;case"animal_lizard":this.noise(.32,.2*e,n,1800,6500),this.tone(220,.18,.06*e,n,"sawtooth",140);break;case"animal_hawk":this.tone(1100,.4,.12*e,n,"sawtooth",760),this.tone(1500,.2,.07*e,n,"triangle",980);break;case"animal_owl":this.tone(340,.28,.12*e,n,"sine",300),this.tone(320,.32,.1*e,n,"sine",280);break}}synthZombieGroan(t,e,n){const i=this.ctx,r=i.currentTime,o=i.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(118,r),o.frequency.exponentialRampToValueAtTime(72,r+n);const a=i.createBiquadFilter();a.type="bandpass",a.frequency.value=420,a.Q.value=4.5;const c=i.createOscillator();c.frequency.value=5.2;const l=i.createGain();l.gain.value=7,c.connect(l).connect(o.frequency),o.connect(a).connect(this.envGain(n,.34*t,e)),o.start(),c.start(),o.stop(r+n+.05),c.stop(r+n+.05),this.tone(210,n*.9,.08*t,e,"sine",140),this.noise(n,.12*t,e,300,1400)}synthSpiderHiss(t,e){const n=this.ctx,i=.42;this.noise(i,.38*t,e,1800,7e3),this.tone(2400,i,.06*t,e,"sawtooth",1600);const r=n.currentTime;for(let o=0;o<5;o++){const a=r+.04*o,c=n.createOscillator();c.type="square",c.frequency.value=1800+o*90;const l=n.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(this.master*.08*t,a+.004),l.gain.exponentialRampToValueAtTime(1e-4,a+.03),c.connect(l).connect(e),c.start(a),c.stop(a+.04)}}synthSpiderSkitter(t,e){const n=this.ctx,i=n.currentTime;for(let r=0;r<8;r++){const o=i+r*.028,a=n.createOscillator();a.type="triangle",a.frequency.value=900+r%3*220;const c=n.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(this.master*.07*t,o+.003),c.gain.exponentialRampToValueAtTime(1e-4,o+.022),a.connect(c).connect(e),a.start(o),a.stop(o+.03)}this.noise(.22,.1*t,e,2500,8e3)}}const Kt=0,vi=1,bi=2,Rs=3,fo=4,cr=5,To=6,Ad=7,Ps=8,Nn=9,fi=10,Kn=11,wn=12,po=13,Js=14,li=15,$n=16,mo=17,Bc=18,zc=19,ms=20,tt={grassTop:0,grassSide:1,dirt:2,planks:3,logSide:4,logTop:5,leaves:6,cobble:7,brick:8,glass:9,bedrock:10,tntSide:11,tntTop:12,tntBottom:13,sand:14,sandstoneSide:15,sandstoneTop:16,redSandSide:17,redSandTop:18,cactusSide:19,cactusTop:20,mossy:21,water:22,iron:23,sulfur:24,concrete:25,ruin:26,ruinTop:27},vh=[{id:Kt,name:"Air",solid:!1,opaque:!1,breakable:!1,hardness:0,tiles:{top:0,side:0,bottom:0}},{id:vi,name:"Grass",solid:!0,opaque:!0,breakable:!0,hardness:.35,tiles:{top:tt.grassTop,side:tt.grassSide,bottom:tt.dirt}},{id:bi,name:"Dirt",solid:!0,opaque:!0,breakable:!0,hardness:.3,tiles:{top:tt.dirt,side:tt.dirt,bottom:tt.dirt}},{id:Rs,name:"Oak Planks",solid:!0,opaque:!0,breakable:!0,hardness:.45,tiles:{top:tt.planks,side:tt.planks,bottom:tt.planks}},{id:fo,name:"Oak Log",solid:!0,opaque:!0,breakable:!0,hardness:.55,tiles:{top:tt.logTop,side:tt.logSide,bottom:tt.logTop}},{id:cr,name:"Leaves",solid:!0,opaque:!1,breakable:!0,hardness:.15,tiles:{top:tt.leaves,side:tt.leaves,bottom:tt.leaves}},{id:To,name:"Cobblestone",solid:!0,opaque:!0,breakable:!0,hardness:.7,tiles:{top:tt.cobble,side:tt.cobble,bottom:tt.cobble}},{id:Ad,name:"Red Brick",solid:!0,opaque:!0,breakable:!0,hardness:.75,tiles:{top:tt.brick,side:tt.brick,bottom:tt.brick}},{id:Ps,name:"Glass",solid:!0,opaque:!1,breakable:!0,hardness:.2,tiles:{top:tt.glass,side:tt.glass,bottom:tt.glass}},{id:Nn,name:"Bedrock",solid:!0,opaque:!0,breakable:!1,hardness:999,tiles:{top:tt.bedrock,side:tt.bedrock,bottom:tt.bedrock}},{id:fi,name:"TNT",solid:!0,opaque:!0,breakable:!0,hardness:.2,tiles:{top:tt.tntTop,side:tt.tntSide,bottom:tt.tntBottom}},{id:Kn,name:"Sand",solid:!0,opaque:!0,breakable:!0,hardness:.28,tiles:{top:tt.sand,side:tt.sand,bottom:tt.sand}},{id:wn,name:"Sandstone",solid:!0,opaque:!0,breakable:!0,hardness:.65,tiles:{top:tt.sandstoneTop,side:tt.sandstoneSide,bottom:tt.sandstoneTop}},{id:po,name:"Red Sandstone",solid:!0,opaque:!0,breakable:!0,hardness:.68,tiles:{top:tt.redSandTop,side:tt.redSandSide,bottom:tt.redSandTop}},{id:Js,name:"Cactus",solid:!0,opaque:!0,breakable:!0,hardness:.25,tiles:{top:tt.cactusTop,side:tt.cactusSide,bottom:tt.cactusTop}},{id:li,name:"Mossy Stone",solid:!0,opaque:!0,breakable:!0,hardness:.72,tiles:{top:tt.mossy,side:tt.mossy,bottom:tt.mossy}},{id:$n,name:"Water",solid:!1,opaque:!1,breakable:!1,hardness:999,tiles:{top:tt.water,side:tt.water,bottom:tt.water}},{id:mo,name:"Iron Ore",solid:!0,opaque:!0,breakable:!0,hardness:.95,tiles:{top:tt.iron,side:tt.iron,bottom:tt.iron}},{id:Bc,name:"Sulfur",solid:!0,opaque:!0,breakable:!0,hardness:.7,tiles:{top:tt.sulfur,side:tt.sulfur,bottom:tt.sulfur}},{id:zc,name:"Bunker Concrete",solid:!0,opaque:!0,breakable:!0,hardness:.88,tiles:{top:tt.concrete,side:tt.concrete,bottom:tt.concrete}},{id:ms,name:"Boss Ruin",solid:!0,opaque:!0,breakable:!0,hardness:.8,tiles:{top:tt.ruinTop,side:tt.ruin,bottom:tt.ruinTop}}],cc=[Rs,To,wn,bi];function nn(s){return vh[s]??vh[Kt]}function Zr(s){return nn(s).solid}function ai(s){return nn(s).opaque}function gv(s){return s===cr||s===Ps||s===$n}const Eo=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],go=120;function xi(s,t,e){return`${s},${t},${e}`}function ys(s){return s!==Kt&&s!==$n}function _v(s,t,e,n,i){if(!ys(s.get(t,e,n)))return!1;const r=new Set,o=[[t,e,n]];r.add(xi(t,e,n));let a=0;for(;o.length>0&&a<go;){const[c,l,h]=o.shift();a+=1;const d=s.get(c,l,h);if(l<=1||d===Nn)return!0;for(const[u,f,g]of Eo){const _=c+u,m=l+f,p=h+g,T=xi(_,m,p);if(r.has(T)||i.has(T)||!s.inBounds(_,m,p)&&m>=0)continue;const b=s.get(_,m,p);ys(b)&&(r.add(T),o.push([_,m,p]))}}return a>=go}function vv(s,t,e,n,i){const r=s.get(t,e,n);if(!ys(r)||r===Nn)return[];const o=[],a=[[t,e,n]],c=new Set([xi(t,e,n)]);for(;a.length>0&&o.length<go;){const[l,h,d]=a.shift(),u=s.get(l,h,d);if(!(!ys(u)||u===Nn)){o.push({x:l,y:h,z:d,id:u}),i.add(xi(l,h,d));for(const[f,g,_]of Eo){const m=l+f,p=h+g,T=d+_,b=xi(m,p,T);if(c.has(b)||i.has(b)||!s.inBounds(m,p,T))continue;const S=s.get(m,p,T);!ys(S)||S===Nn||(c.add(b),a.push([m,p,T]))}}}return o.length>=go?[]:o}function xv(s,t){const e=new Set(t.map(n=>xi(n.x,n.y,n.z)));for(const n of t){if(n.y<=1||n.id===Nn)return!0;for(const[i,r,o]of Eo){const a=n.x+i,c=n.y+r,l=n.z+o;if(!e.has(xi(a,c,l))&&ys(s.get(a,c,l))&&_v(s,a,c,l,e))return!0}}return!1}function yv(s,t){const e=new Set,n=[];for(const i of t)for(const[r,o,a]of Eo){const c=i.x+r,l=i.y+o,h=i.z+a,d=xi(c,l,h);if(e.has(d)||!s.inBounds(c,l,h))continue;const u=vv(s,c,l,h,e);u.length!==0&&(xv(s,u)||n.push(u))}return n}function Mv(s,t){const e=[];for(const n of t)for(const i of n)!nn(i.id).breakable&&i.id!==Nn||s.get(i.x,i.y,i.z)===i.id&&(s.set(i.x,i.y,i.z,Kt,!0),e.push(i));return e}function ve(s){const t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)}function ha(s,t,e){const n=Math.floor(s),i=Math.floor(t),r=s-n,o=t-i,a=ve(n*19+i*47+e),c=ve((n+1)*19+i*47+e),l=ve(n*19+(i+1)*47+e),h=ve((n+1)*19+(i+1)*47+e),d=r*r*(3-2*r),u=o*o*(3-2*o);return a*(1-d)*(1-u)+c*d*(1-u)+l*(1-d)*u+h*d*u}function Sv(s,t,e){return ha(s*.06,t*.06,e)*.55+ha(s*.13,t*.13,e+9)*.3+ha(s*.28,t*.28,e+21)*.15}function Rd(s){const t=Ft/2;return Math.max(0,Math.min(1,(s-(t-7))/14))}function bv(s,t,e){let n=11+Sv(s,t,e)*7;const i=Math.abs(t-he/2);i<10&&(n-=(10-i)*.45),Math.abs(s-Ft/2)<6&&i<14&&(n-=1.4);const o=Rd(s);if(o>.45){const a=Math.abs(t-he/2);a>16&&(n+=o*3.2),a<8&&(n-=o*1.1)}return Math.max(6,Math.min(ci-10,Math.floor(n)))}function ne(s,t,e,n,i){s.inBounds(t,e,n)&&e>0&&s.set(t,e,n,i,!0)}function Ne(s,t,e,n,i,r,o,a){for(let c=e;c<=r;c++)for(let l=n;l<=o;l++)for(let h=t;h<=i;h++)ne(s,h,c,l,a)}function xh(s,t,e,n,i,r,o,a){for(let c=e;c<=r;c++)for(let l=n;l<=o;l++)for(let h=t;h<=i;h++)ne(s,h,c,l,h===t||h===i||l===n||l===o||c===e||c===r?a:Kt)}function Tv(s,t,e,n){const i=2+Math.floor(ve(t*9+e*5)*3);for(let r=1;r<=i;r++)ne(s,t,n+r,e,Js);if(i>=3&&ve(t+e)>.45){const r=ve(t*3+e)>.5?1:-1;ne(s,t+r,n+2,e,Js),ne(s,t+r,n+3,e,Js)}}function Ev(s,t,e,n){const i=4+Math.floor(ve(t*13+e*7)*2);for(let o=1;o<=i;o++)ne(s,t,n+o,e,fo);const r=n+i;for(let o=-2;o<=2;o++)for(let a=-2;a<=2;a++)for(let c=-2;c<=2;c++){if(Math.abs(c)===2&&Math.abs(a)===2&&o<1||c===0&&a===0&&o<=0||Math.abs(c)+Math.abs(a)+Math.abs(o)>4)continue;const l=r+o;s.get(t+c,l,e+a)===Kt&&ne(s,t+c,l,e+a,cr)}}function yh(s,t,e,n){const r=zc,o=n?Kn:bi,a=n?wn:vi;Ne(s,t-6,1,e-6,t+6,11,e+6,o),Ne(s,t-6,12,e-6,t+6,12,e+6,r),Ne(s,t-6,12,e-6,t+6,12,e+6,a),Ne(s,t-5,12,e-5,t+5,12,e+5,r),xh(s,t-5,13,e-5,t+5,16,e+5,r),Ne(s,t-4,13,e-4,t+4,15,e+4,Kt);const c=t<Ft/2?t+5:t-5;ne(s,c,13,e,Kt),ne(s,c,14,e,Kt),ne(s,c,13,e-1,Kt),ne(s,c,14,e-1,Kt),ne(s,t,14,e-5,Ps),ne(s,t,14,e+5,Ps),Ne(s,t-1,13,e-1,t+1,20,e+1,Rs),Ne(s,t,13,e,t,19,e,Kt),Ne(s,t-2,20,e-2,t+2,20,e+2,Rs),xh(s,t-2,21,e-2,t+2,23,e+2,r),ne(s,t,21,e+(t<Ft/2?2:-2),Kt);const l=t<Ft/2?-1:1;return Ne(s,t+l*8,13,e-4,t+l*8,14,e+4,r),{y:13}}function wv(s,t){s.fill(Kt);for(let c=0;c<he;c++)for(let l=0;l<Ft;l++){s.set(l,0,c,Nn,!0);const h=bv(l,c,t),d=Rd(l),u=ve(l*13+c*7+t),f=d>.55||d>.28&&u<d;for(let g=1;g<h;g++)f?s.set(l,g,c,g<h-2?h>15?po:wn:Kn,!0):s.set(l,g,c,g<h-3&&h>14?li:bi,!0);if(s.set(l,h,c,f?Kn:vi,!0),l===0||c===0||l===Ft-1||c===he-1)for(let g=1;g<ci;g++)s.set(l,g,c,Nn,!0)}const e=Math.floor(Ft/2),n=Math.floor(he/2);for(let c=e-8;c<=e+8;c++){for(let l=n-2;l<=n+2;l++)ne(s,c,10,l,Rs),ne(s,c,11,l,Kt),ne(s,c,12,l,Kt);ne(s,c,11,n-2,c<e?li:wn),ne(s,c,11,n+2,c<e?li:wn)}Ne(s,e-1,11,n-6,e,14,n-5,li),Ne(s,e,11,n-6,e+1,14,n-5,wn),Ne(s,e-1,11,n+5,e,14,n+6,li),Ne(s,e,11,n+5,e+1,14,n+6,wn);const i=yh(s,14,n,!1),r=yh(s,Ft-15,n,!0);for(let c=0;c<26;c++){const l=6+Math.floor(ve(t+c*3.1)*(e-12)),h=6+Math.floor(ve(t+c*7.7)*(he-12));if(Math.abs(h-n)<8&&Math.abs(l-e)<12||Math.abs(l-14)<10&&Math.abs(h-n)<10)continue;const d=s.surfaceY(l,h)-1;s.get(l,d,h)===vi&&Ev(s,l,h,d)}for(let c=0;c<22;c++){const l=e+6+Math.floor(ve(t+c*5.3)*(e-14)),h=6+Math.floor(ve(t+c*9.1)*(he-12));if(Math.abs(l-(Ft-15))<10&&Math.abs(h-n)<10||Math.abs(h-n)<7&&Math.abs(l-e)<12)continue;const d=s.surfaceY(l,h)-1;s.get(l,d,h)===Kn&&Tv(s,l,h,d)}for(let c=0;c<8;c++){const l=e+10+Math.floor(ve(t+c*2.2)*18),h=8+Math.floor(ve(t+c*4.4)*(he-16)),d=s.surfaceY(l,h);Ne(s,l,d,h,l+1,d+2+c%3,h+1,c%2?po:wn)}for(let c=0;c<16;c++){const l=5+Math.floor(ve(t+c*4.7)*(Ft-12)),h=5+Math.floor(ve(t+c*8.3)*(he-12));if(Math.abs(l-14)<9&&Math.abs(h-n)<9||Math.abs(l-(Ft-15))<9&&Math.abs(h-n)<9)continue;const d=s.surfaceY(l,h),u=1+c%3;Ne(s,l,d,h,l+1,d+u,h+1,c%2?To:li)}for(let c=0;c<18;c++){const h=c>=8?e+4+Math.floor(ve(t+c*6.1)*(e-10)):6+Math.floor(ve(t+c*6.1)*(e-12)),d=6+Math.floor(ve(t+c*3.9)*(he-14)),u=Math.max(3,s.surfaceY(h,d)-1-c%2);Ne(s,h,u,d,h+1,u+1,d,mo),s.get(h,u+2,d)===Kt&&ne(s,h,u+2,d,mo)}for(let c=0;c<16;c++){const l=e+2+Math.floor(ve(t+c*7.4)*(e-8)),h=6+Math.floor(ve(t+c*2.8)*(he-14)),d=s.surfaceY(l,h);Ne(s,l,d,h,l+c%2,d+1,h+c%2,Bc)}for(let c=0;c<10;c++){const l=8+Math.floor(ve(t+c*1.7)*(e-16)),h=n+10+Math.floor(ve(t+c*5.5)*16)*(c%2?1:-1),d=s.surfaceY(l,h)-1;(s.get(l,d,h)===vi||s.get(l,d,h)===bi)&&(ne(s,l,d,h,$n),ne(s,l+1,d,h,$n))}{const c=e+14,l=n+12,h=s.surfaceY(c,l)-1;s.get(c,h,l)===Kn&&(ne(s,c,h,l,$n),ne(s,c+1,h,l,$n),ne(s,c,h,l+1,$n))}const o=[{x:18,z:18},{x:Ft-20,z:he-22}];for(const c of o){const l=s.surfaceY(c.x,c.z)-1;for(let h=0;h<10;h++){const d=h/10*Math.PI*2,u=c.x+Math.round(Math.cos(d)*4),f=c.z+Math.round(Math.sin(d)*4),g=1+h%3;for(let _=1;_<=g;_++)ne(s,u,l+_,f,ms)}ne(s,c.x,l+1,c.z,ms),ne(s,c.x+1,l+1,c.z,ms),ne(s,c.x,l+2,c.z,ms)}ne(s,e-10,12,n+8,fi),ne(s,e+10,12,n-8,fi),s.markAllDirty(),s.rebuildDirty();const a=[{x:17.5,y:i.y,z:n+3.5,kind:"health"},{x:Ft-17.5,y:r.y,z:n+3.5,kind:"health"},{x:e+.5,y:11,z:n+.5,kind:"health"}];return{blueSpawn:{x:17.5,y:i.y,z:n-.5,yaw:-Math.PI/2},redSpawn:{x:Ft-17.5,y:r.y,z:n-.5,yaw:Math.PI/2},botSpawns:[{x:e+.5,y:12,z:10.5,yaw:0},{x:e+.5,y:12,z:he-10.5,yaw:Math.PI},{x:10.5,y:s.surfaceY(10,12),z:12.5,yaw:0},{x:Ft-10.5,y:s.surfaceY(Ft-11,he-12),z:he-12.5,yaw:Math.PI}],pickups:a}}const nt=256,hi=4,Br=8;function lc(s){const t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)}function pi(s,t,e){return lc(s*19.19+t*47.77+e*13.13)}function Mh(s){return s*s*(3-2*s)}function Rn(s,t,e){const n=Math.floor(s),i=Math.floor(t),r=Mh(s-n),o=Mh(t-i),a=pi(n,i,e),c=pi(n+1,i,e),l=pi(n,i+1,e),h=pi(n+1,i+1,e);return a*(1-r)*(1-o)+c*r*(1-o)+l*(1-r)*o+h*r*o}function Gt(s,t,e){return Rn(s,t,e)*.52+Rn(s*2.07,t*2.07,e+3)*.28+Rn(s*4.13,t*4.13,e+9)*.14+Rn(s*8.21,t*8.21,e+17)*.06}function Fe(s){return Math.max(0,Math.min(255,Math.round(s)))}function Pd(s){return{ox:s%hi*nt,oy:Math.floor(s/hi)*nt}}function Cv(){return{color:new Uint8ClampedArray(nt*nt*4),height:new Float32Array(nt*nt),rough:new Float32Array(nt*nt)}}function pe(s,t,e,n,i,r,o,a,c){const l=(e*nt+t)*4;s.color[l]=Fe(n),s.color[l+1]=Fe(i),s.color[l+2]=Fe(r),s.color[l+3]=Fe(o);const h=e*nt+t;s.height[h]=a,s.rough[h]=c}function Av(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Gt(e*.035,t*.035,1),i=Math.sin(e*.55+Gt(e*.08,t*.02,4)*6)*.5+.5,r=Gt(e*.09,t*.09,8),o=Gt(e*.02,t*.02,12);let a=46+n*38+i*18,c=92+n*70+r*28,l=28+n*18;o>.72&&(a+=28,c+=8,l-=4),r<.28&&(a=78+n*20,c=62+n*16,l=32);const h=.35+i*.4+n*.2;pe(s,e,t,a,c,l,255,h,.86-i*.08)}}function hc(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Gt(e*.045,t*.045,2),i=Rn(e*.22,t*.22,21),r=pi(e,t,22);let o=98+n*46,a=68+n*30,c=40+n*18;i>.78?(o=128+r*30,a=118+r*22,c=104+r*16):i<.18&&(o*=.72,a*=.7,c*=.68);const l=.28+n*.35+(i>.78?.28:0)-(i<.18?.12:0);pe(s,e,t,o,a,c,255,l,.94)}}function Rv(s){hc(s);for(let t=0;t<nt;t++){const e=46+Math.floor(Gt(t*.04,.2,11)*38);for(let n=0;n<e;n++){const i=Gt(t*.06,n*.08,12),r=1-n/e,o=42+i*30,a=96+i*70*r+20,c=28+i*16;pe(s,t,n,o,a,c,255,.55+r*.3+i*.1,.84)}for(let n=e;n<e+10&&n<nt;n++){const i=(n-e)/10,r=(n*nt+t)*4;s.color[r]=Fe(s.color[r]*(.7+i*.3)+36*(1-i)),s.color[r+1]=Fe(s.color[r+1]*(.75+i*.25)+70*(1-i))}}}function Pv(s){for(let e=0;e<nt;e++){const n=Math.floor(e/32),i=e%32,r=i<2||i>29;for(let o=0;o<nt;o++){const a=Math.sin(o*.11+n*1.7+Gt(o*.03,e*.08,4)*4),c=Gt(o*.04,e*.05,5+n),l=Math.hypot(o-(40+n*37)%220,e-(18+n*29)%240);let h=148+c*28+a*10,d=102+c*18+a*6,u=52+c*10;l<11&&(h*=.62,d*=.58,u*=.5),r&&(h*=.45,d*=.42,u*=.38);const f=(o%64===10||o%64===52)&&(i===8||i===22);f&&(h=70,d=70,u=72);const g=r?.12:.48+a*.08+c*.12-(l<11?.16:0);pe(s,o,e,h,d,u,255,g,f?.35:.72)}}}function Lv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Math.sin(e*.19+Gt(e*.02,t*.01,5)*3.4),i=Math.abs(Math.sin(e*.07+t*.01))>.96,r=Gt(e*.03,t*.05,6);let o=92+r*28+n*16,a=62+r*18+n*8,c=32+r*10;i&&(o*=.45,a*=.42,c*=.38),n<-.55&&(o*=.7,a*=.68,c*=.62);const l=.4+n*.28+r*.12-(i?.3:0);pe(s,e,t,o,a,c,255,l,.88)}}function Dv(s){const t=nt/2,e=nt/2;for(let n=0;n<nt;n++)for(let i=0;i<nt;i++){const r=i-t,o=n-e,a=Math.hypot(r,o),c=Math.sin(a*.42+Gt(i*.04,n*.04,7)*1.4),l=Gt(i*.05,n*.05,8),h=a>112;let d=h?78+l*20:168+c*18+l*16,u=h?52+l*12:122+c*12+l*10,f=h?28+l*8:68+l*8;a<8&&(d=92,u=64,f=36);const g=h?.35+l*.2:.55+c*.12;pe(s,i,n,d,u,f,255,g,h?.9:.7)}}function Iv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Gt(e*.05,t*.05,9),i=Rn(e*.18,t*.18,19);if(n<.28||i<.22&&n<.45){pe(s,e,t,0,0,0,0,.1,1);continue}const o=Math.abs(Math.sin(e*.2+t*.07))>.92,a=.55+i*.45,c=(28+n*24)*a,l=(78+n*70+i*30)*a,h=(22+n*16)*a;pe(s,e,t,o?c*.7:c,o?l*1.05:l,h,255,.35+i*.4,.8)}}function Ld(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Math.floor(e/42),i=Math.floor(t/36),r=(lc(n*13+i*7)-.5)*10,o=(lc(n*3+i*17)-.5)*8,a=e-n*42-r,c=t-i*36-o,l=a<4||c<4||a>36||c>30,h=Gt(e*.05,t*.05,10+n),d=Gt(e*.02,t*.02,18);let u=l?78:118+h*36,f=l?76:116+h*32,g=l?72:108+h*28;!l&&d>.7&&(u*=.82,f*=.9,g*=.78),!l&&h>.78&&(u+=18,f+=16,g+=12);const _=l?.12:.55+h*.25;pe(s,e,t,u,f,g,255,_,l?.96:.82)}}function kv(s){for(let n=0;n<nt;n++){const i=Math.floor(n/28),r=n%28,o=i%2?64/2:0;for(let a=0;a<nt;a++){const l=(a+o)%64<4||r<4,h=Gt(a*.06,n*.06,15+i),d=h>.84;let u=l?168:148+h*28,f=l?156:58+h*16,g=l?146:46+h*12;!l&&d&&(u+=24,f+=18,g+=12);const _=l?.18:.62+h*.1-(d?.12:0);pe(s,a,n,u,f,g,255,_,l?.95:.78)}}}function Uv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=e<6||t<6||e>nt-7||t>nt-7,i=Math.abs(e-t*.35-40)<2||Math.abs(e+t*.2-180)<1.5,r=Gt(e*.04,t*.04,16),o=n?210:150+r*20,a=n?230:196+r*16,c=n?240:214+r*12;pe(s,e,t,o,a,c,n?230:i?150:70,n?.7:.45+r*.05,n?.25:.08)}}function Nv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Gt(e*.06,t*.06,20),i=Rn(e*.16,t*.16,23);let r=38+n*40;i>.75&&(r*=.45),pe(s,e,t,r,r,r+4,255,.3+n*.4-(i>.75?.2:0),.92)}}function Fv(s){for(let n=0;n<nt;n++)for(let i=0;i<nt;i++){const r=Gt(i*.05,n*.05,24),o=n>88&&n<150;let a=o?220:176+r*24,c=o?196:48+r*12,l=o?120:40+r*8;(n<8||n>nt-9)&&(a*=.55,c*=.4,l*=.35),pe(s,i,n,a,c,l,255,o?.58:.5+r*.08,.7)}const t=(n,i)=>{n<0||i<0||n>=nt||i>=nt||pe(s,n,i,24,18,16,255,.62,.55)},e=n=>{for(let i=104;i<136;i++){for(let r=0;r<8;r++)t(n+18+r,i);for(let r=8;r<28;r++)t(n+r,104),t(n+r,105)}};e(28);for(let n=104;n<136;n++){for(let r=0;r<7;r++)t(92+r,n),t(118+r,n);const i=(n-104)/32;for(let r=0;r<7;r++)t(92+Math.floor(i*26)+r,n)}e(148)}function Ov(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Gt(e*.05,t*.05,25),i=Math.hypot(e-128,t-128)<16;pe(s,e,t,i?40:188+n*18,i?36:52+n*10,i?32:42,255,i?.7:.48,.68)}}function Bv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Gt(e*.05,t*.05,26);pe(s,e,t,132+n*16,40+n*8,32,255,.42+n*.08,.74)}}function zv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Math.sin(e*.07+Gt(e*.02,t*.03,31)*5+t*.015),i=Gt(e*.08,t*.08,32),r=pi(e,t,33),o=206+i*22+n*8+r*8,a=176+i*18+n*6,c=112+i*14;pe(s,e,t,o,a,c,255,.4+n*.12+i*.1,.9)}}function zr(s,t,e){for(let n=0;n<nt;n++)for(let i=0;i<nt;i++){const r=Gt(i*.04,n*.04,t?41:40),o=e?0:Math.sin(n*.09+r*2)*.5+.5,a=!e&&Math.abs(Math.sin(i*.03+n*.05+r*4))>.97;let c=t?168+r*28:198+r*22,l=t?86+r*16:164+r*16,h=t?54+r*10:104+r*12;if(c-=o*16,l-=o*12,h-=o*8,a&&(c*=.62,l*=.58,h*=.52),e){const u=Math.max(Math.abs(i-128),Math.abs(n-128));u>96&&u<104&&(c*=.8,l*=.78)}const d=.42+r*.18-o*.08-(a?.22:0);pe(s,i,n,c,l,h,255,d,.86)}}function Hv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Math.sin(e*.2)*.5+.5,i=Gt(e*.05,t*.04,51),r=(e%28===8||e%28===20)&&t%22<3;let o=36+i*16+n*10,a=108+i*36+n*18,c=42+i*12;r&&(o=214,a=206,c=150),pe(s,e,t,o,a,c,255,.4+n*.3+(r?.2:0),r?.45:.7)}}function Gv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Math.hypot(e-128,t-128),i=Gt(e*.05,t*.05,52),r=Math.sin(n*.18)*.5+.5;pe(s,e,t,48+i*14,124+i*28+r*10,50+i*10,255,.45+r*.15,.68)}}function Vv(s){Ld(s);for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Gt(e*.045,t*.045,62);if(n<.52)continue;const i=Gt(e*.1,t*.1,63),r=(t*nt+e)*4,o=Math.min(1,(n-.52)/.3);s.color[r]=Fe(s.color[r]*(1-o)+(36+i*20)*o),s.color[r+1]=Fe(s.color[r+1]*(1-o)+(92+i*40)*o),s.color[r+2]=Fe(s.color[r+2]*(1-o)+(34+i*12)*o),s.height[t*nt+e]+=o*.12,s.rough[t*nt+e]=.9}}function Wv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Gt(e*.05,t*.05,81),i=Rn(e*.28,t*.28,82);let r=92+n*28,o=94+n*26,a=98+n*24,c=.78,l=.42+n*.16;i>.72?(r=168+i*50,o=172+i*40,a=178+i*36,c=.28,l+=.22):i>.62&&(r=120,o=128,a=138,c=.4),pe(s,e,t,r,o,a,255,l,c)}}function Xv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Gt(e*.05,t*.05,91),i=Rn(e*.24,t*.24,92);let r=118+n*24,o=96+n*18,a=62+n*12,c=.4+n*.14;i>.68&&(r=214+i*30,o=186+i*28,a=48+i*16,c+=.18),pe(s,e,t,r,o,a,255,c,i>.68?.55:.88)}}function $v(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Gt(e*.035,t*.035,101),i=pi(e,t,102),r=Rn(e*.31,t*.31,103),o=Math.abs(Math.sin(e*.021+t*.017+Gt(e*.02,t*.02,104)*5))>.985,a=t%64<2||e%86<2;let c=118+n*28+i*10;r>.78&&(c-=22),o&&(c*=.55),a&&(c*=.82);const l=Gt(e*.015,t*.02,105),h=c-4+l*8,d=c-2,u=c+4,f=.46+n*.16-(r>.78?.18:0)-(o?.28:0)-(a?.08:0);pe(s,e,t,h,d,u,255,f,o?.96:.78+i*.08)}}function Sh(s,t){for(let e=0;e<nt;e++)for(let n=0;n<nt;n++){const i=Gt(n*.04,e*.04,t?111:110),r=t?0:Math.sin(e*.07+i*2.2)*.5+.5,o=Math.abs(Math.sin(n*.028+e*.033+i*6))>.972,a=Gt(n*.05,e*.05,112);let c=92+i*26-r*14,l=86+i*22-r*10,h=74+i*16-r*8;o&&(c*=.5,l*=.48,h*=.44),a>.68&&(c=c*.55+34,l=l*.45+78,h=h*.55+28),Rn(n*.2,e*.2,113)>.84&&(c+=18,l+=16,h+=12);const u=.4+i*.2-r*.08-(o?.26:0)+(a>.68?.08:0);pe(s,n,e,c,l,h,255,u,a>.68?.92:.84)}}function qv(s,t){for(let e=0;e<nt;e++)for(let n=0;n<nt;n++){const i=(e*nt+n)*4;if(s.color[i+3]<8)continue;const r=pi(n,e,t)-.5,o=Gt(n*.22,e*.22,t+3),a=.86+s.height[e*nt+n]*.18;s.color[i]=Fe(s.color[i]*a+r*10+(o-.5)*8),s.color[i+1]=Fe(s.color[i+1]*a+r*9+(o-.5)*7),s.color[i+2]=Fe(s.color[i+2]*a+r*8+(o-.5)*6),s.height[e*nt+n]=Math.max(0,Math.min(1,s.height[e*nt+n]+r*.045+(o-.5)*.05)),s.rough[e*nt+n]=Math.max(.04,Math.min(1,s.rough[e*nt+n]+r*.03))}}function Yv(s){for(let t=0;t<nt;t++)for(let e=0;e<nt;e++){const n=Math.sin(e*.08+t*.05)*.5+Math.sin(e*.03-t*.09)*.5,i=Gt(e*.04,t*.04,70),r=Math.pow(Math.max(0,Math.sin(e*.11+i*4)*Math.sin(t*.13-i*3)),3),o=28+i*18+r*50,a=92+i*30+n*12+r*60,c=128+i*28+n*10+r*40;pe(s,e,t,o,a,c,168,.45+n*.2+r*.2,.08+i*.06)}}function jv(s){const t=Cv();switch(s){case tt.grassTop:Av(t);break;case tt.grassSide:Rv(t);break;case tt.dirt:hc(t);break;case tt.planks:Pv(t);break;case tt.logSide:Lv(t);break;case tt.logTop:Dv(t);break;case tt.leaves:Iv(t);break;case tt.cobble:Ld(t);break;case tt.brick:kv(t);break;case tt.glass:Uv(t);break;case tt.bedrock:Nv(t);break;case tt.tntSide:Fv(t);break;case tt.tntTop:Ov(t);break;case tt.tntBottom:Bv(t);break;case tt.sand:zv(t);break;case tt.sandstoneSide:zr(t,!1,!1);break;case tt.sandstoneTop:zr(t,!1,!0);break;case tt.redSandSide:zr(t,!0,!1);break;case tt.redSandTop:zr(t,!0,!0);break;case tt.cactusSide:Hv(t);break;case tt.cactusTop:Gv(t);break;case tt.mossy:Vv(t);break;case tt.water:Yv(t);break;case tt.iron:Wv(t);break;case tt.sulfur:Xv(t);break;case tt.concrete:$v(t);break;case tt.ruin:Sh(t,!1);break;case tt.ruinTop:Sh(t,!0);break;default:hc(t);break}return qv(t,s*17+5),t}function Kv(s,t,e,n,i,r,o){const{ox:a,oy:c}=Pd(r),l=(h,d)=>{const u=Math.max(0,Math.min(nt-1,h)),f=Math.max(0,Math.min(nt-1,d));return o.height[f*nt+u]};for(let h=0;h<nt;h++)for(let d=0;d<nt;d++){const u=(h*nt+d)*4,f=((c+h)*i+(a+d))*4;s.data[f]=o.color[u],s.data[f+1]=o.color[u+1],s.data[f+2]=o.color[u+2],s.data[f+3]=o.color[u+3];const g=o.height[h*nt+d],_=Fe(g*255);t.data[f]=t.data[f+1]=t.data[f+2]=_,t.data[f+3]=255;const m=(l(d+1,h)-l(d-1,h))*3.1,p=(l(d,h+1)-l(d,h-1))*3.1,T=1/Math.hypot(m,p,1);e.data[f]=Fe((-m*T*.5+.5)*255),e.data[f+1]=Fe((-p*T*.5+.5)*255),e.data[f+2]=Fe((T*.5+.5)*255),e.data[f+3]=255;const b=Fe(o.rough[h*nt+d]*255);n.data[f]=n.data[f+1]=n.data[f+2]=b,n.data[f+3]=255}}function Hr(s,t){const e=new Is(s);return e.magFilter=ln,e.minFilter=ui,e.generateMipmaps=!0,e.anisotropy=8,e.colorSpace=t?Re:kn,e.needsUpdate=!0,e.wrapS=qn,e.wrapT=qn,e}function Zv(){const s=hi*nt,t=Br*nt,e=document.createElement("canvas");e.width=s,e.height=t;const n=document.createElement("canvas");n.width=s,n.height=t;const i=document.createElement("canvas");i.width=s,i.height=t;const r=document.createElement("canvas");r.width=s,r.height=t;const o=e.getContext("2d"),a=n.getContext("2d"),c=i.getContext("2d"),l=r.getContext("2d"),h=o.createImageData(s,t),d=a.createImageData(s,t),u=c.createImageData(s,t),f=l.createImageData(s,t);for(let m=0;m<hi*Br;m++)Kv(h,d,u,f,s,m,jv(m));o.putImageData(h,0,0),a.putImageData(d,0,0),c.putImageData(u,0,0),l.putImageData(f,0,0);const g=m=>{const p=m%hi,T=Math.floor(m/hi),b=p/hi,S=1-T/Br,L=(p+1)/hi,A=1-(T+1)/Br,C=1.5/s;return{u0:b+C,v0:A+C,u1:L-C,v1:S-C}},_=m=>{const p=document.createElement("canvas");p.width=64,p.height=64;const T=p.getContext("2d"),{ox:b,oy:S}=Pd(m);return T.drawImage(e,b,S,nt,nt,0,0,64,64),p.toDataURL()};return{texture:Hr(e,!0),bump:Hr(n,!1),normal:Hr(i,!1),roughness:Hr(r,!1),canvas:e,tileUV:g,iconURL:_}}function Jv(){const s=t=>{const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d");return n.clearRect(0,0,64,64),t(n),e.toDataURL()};return{ar:s(t=>{t.fillStyle="#2a2e32",t.fillRect(8,28,46,8),t.fillRect(16,36,7,14),t.fillStyle="#6d7378",t.fillRect(46,26,12,5),t.fillStyle="#1a1c1e",t.fillRect(10,22,18,5),t.fillStyle="#c43c2c",t.fillRect(22,20,3,3),t.fillStyle="#3a2a1c",t.fillRect(6,30,8,6)}),shotgun:s(t=>{t.fillStyle="#3a2a1c",t.fillRect(6,32,16,8),t.fillStyle="#2c3136",t.fillRect(20,28,36,6),t.fillRect(22,35,28,4),t.fillStyle="#5a3a22",t.fillRect(24,34,14,6),t.fillStyle="#1a1a1a",t.fillRect(16,40,6,10)}),lmg:s(t=>{t.fillStyle="#2c3338",t.fillRect(4,28,52,7),t.fillRect(18,35,14,10),t.fillStyle="#6d7378",t.fillRect(48,26,12,4),t.fillStyle="#1a1c1e",t.fillRect(10,36,6,12)}),sniper:s(t=>{t.fillStyle="#2c3328",t.fillRect(4,32,52,6),t.fillStyle="#1a1c1a",t.fillRect(22,22,18,8),t.fillStyle="#7eb0d0",t.fillRect(26,24,10,4),t.fillStyle="#4a4034",t.fillRect(8,38,6,12)}),grenade:s(t=>{t.fillStyle="#3f5a32",t.beginPath(),t.arc(32,36,14,0,Math.PI*2),t.fill(),t.fillStyle="#8a8f86",t.fillRect(28,16,8,8),t.strokeStyle="#c9b15a",t.lineWidth=2,t.beginPath(),t.arc(42,18,5,0,Math.PI*2),t.stroke()})}}const Qv=[{dir:[1,0,0],corners:[[1,0,1],[1,0,0],[1,1,0],[1,1,1]],shade:.8,tile:"side"},{dir:[-1,0,0],corners:[[0,0,0],[0,0,1],[0,1,1],[0,1,0]],shade:.8,tile:"side"},{dir:[0,1,0],corners:[[0,1,1],[1,1,1],[1,1,0],[0,1,0]],shade:1,tile:"top"},{dir:[0,-1,0],corners:[[0,0,0],[1,0,0],[1,0,1],[0,0,1]],shade:.55,tile:"bottom"},{dir:[0,0,1],corners:[[0,0,1],[1,0,1],[1,1,1],[0,1,1]],shade:.7,tile:"side"},{dir:[0,0,-1],corners:[[1,0,0],[0,0,0],[0,1,0],[1,1,0]],shade:.7,tile:"side"}];class tx{constructor(t){w(this,"data");w(this,"group",new Mt);w(this,"chunks",new Map);w(this,"dirty",new Set);w(this,"atlas");w(this,"opaqueMat");w(this,"transMat");w(this,"waterMat");w(this,"onChange",null);this.atlas=t,this.data=new Uint8Array(Ft*ci*he),this.opaqueMat=new sn({map:t.texture,bumpMap:t.bump,bumpScale:.28,normalMap:t.normal,normalScale:new Xt(1.15,1.15),roughnessMap:t.roughness,roughness:.94,metalness:.04,vertexColors:!0,envMapIntensity:.35}),this.transMat=new sn({map:t.texture,bumpMap:t.bump,bumpScale:.14,normalMap:t.normal,normalScale:new Xt(.7,.7),roughnessMap:t.roughness,roughness:.42,metalness:.04,vertexColors:!0,transparent:!0,alphaTest:.18,side:Cn,depthWrite:!0,envMapIntensity:.4}),this.waterMat=new sn({map:t.texture,bumpMap:t.bump,bumpScale:.12,normalMap:t.normal,normalScale:new Xt(.7,.7),roughnessMap:t.roughness,color:9357528,roughness:.08,metalness:.62,vertexColors:!0,transparent:!0,opacity:.78,side:Cn,depthWrite:!1,envMapIntensity:1.15})}index(t,e,n){return t+Ft*(n+he*e)}inBounds(t,e,n){return t>=0&&e>=0&&n>=0&&t<Ft&&e<ci&&n<he}get(t,e,n){return this.inBounds(t,e,n)?this.data[this.index(t,e,n)]:e<0?9:Kt}set(t,e,n,i,r=!1){var c;if(!this.inBounds(t,e,n)||e===0&&i!==9)return!1;const o=this.index(t,e,n);return this.data[o]===i||this.data[o]===9&&i!==9?!1:(this.data[o]=i,this.markDirty(t,e,n),r||(c=this.onChange)==null||c.call(this,t,e,n,i),!0)}fill(t){this.data.fill(t)}chunkKey(t,e,n){return`${t},${e},${n}`}markDirty(t,e,n){const i=Math.floor(t/ge),r=Math.floor(e/ge),o=Math.floor(n/ge);this.dirty.add(this.chunkKey(i,r,o)),t%ge===0&&this.dirty.add(this.chunkKey(i-1,r,o)),t%ge===ge-1&&this.dirty.add(this.chunkKey(i+1,r,o)),e%ge===0&&this.dirty.add(this.chunkKey(i,r-1,o)),e%ge===ge-1&&this.dirty.add(this.chunkKey(i,r+1,o)),n%ge===0&&this.dirty.add(this.chunkKey(i,r,o-1)),n%ge===ge-1&&this.dirty.add(this.chunkKey(i,r,o+1))}markAllDirty(){const t=Math.ceil(Ft/ge),e=Math.ceil(ci/ge),n=Math.ceil(he/ge);for(let i=0;i<e;i++)for(let r=0;r<n;r++)for(let o=0;o<t;o++)this.dirty.add(this.chunkKey(o,i,r))}rebuildDirty(){for(const t of this.dirty){const[e,n,i]=t.split(",").map(Number);this.rebuildChunk(e,n,i)}this.dirty.clear()}rebuildChunk(t,e,n){if(t<0||e<0||n<0||t>=Math.ceil(Ft/ge)||e>=Math.ceil(ci/ge)||n>=Math.ceil(he/ge))return;const i=this.chunkKey(t,e,n),r=this.chunks.get(i);r&&(r.opaque&&(this.group.remove(r.opaque),r.opaque.geometry.dispose()),r.transparent&&(this.group.remove(r.transparent),r.transparent.geometry.dispose()),r.water&&(this.group.remove(r.water),r.water.geometry.dispose()));const o=this.buildGeometry(t,e,n,"opaque"),a=this.buildGeometry(t,e,n,"cutout"),c=this.buildGeometry(t,e,n,"water"),l={opaque:null,transparent:null,water:null};o&&(l.opaque=new zt(o,this.opaqueMat),l.opaque.frustumCulled=!0,l.opaque.castShadow=!0,l.opaque.receiveShadow=!0,this.group.add(l.opaque)),a&&(l.transparent=new zt(a,this.transMat),l.transparent.frustumCulled=!0,l.transparent.renderOrder=1,l.transparent.receiveShadow=!0,this.group.add(l.transparent)),c&&(l.water=new zt(c,this.waterMat),l.water.frustumCulled=!0,l.water.renderOrder=2,l.water.receiveShadow=!0,this.group.add(l.water)),this.chunks.set(i,l)}vertexAO(t,e,n,i,r){const o=t+i[0],a=e+i[1],c=n+i[2];let l=0,h=0,d=0;i[0]!==0?(h=r[1]===1?1:-1,d=r[2]===1?1:-1):i[1]!==0?(l=r[0]===1?1:-1,d=r[2]===1?1:-1):(l=r[0]===1?1:-1,h=r[1]===1?1:-1);const u=i[0]!==0?ai(this.get(o,a+h,c)):ai(this.get(o+l,a,c)),f=i[2]!==0?ai(this.get(o,a+h,c)):ai(this.get(o,a,c+d)),g=i[0]!==0?ai(this.get(o,a+h,c+d)):i[1]!==0?ai(this.get(o+l,a,c+d)):ai(this.get(o+l,a+h,c));return u&&f?.52:1-((u?1:0)+(f?1:0)+(g?1:0))*.14}buildGeometry(t,e,n,i){const r=[],o=[],a=[],c=[],l=[],h=t*ge,d=e*ge,u=n*ge,f=Math.min(Ft,h+ge),g=Math.min(ci,d+ge),_=Math.min(he,u+ge);for(let p=d;p<g;p++)for(let T=u;T<_;T++)for(let b=h;b<f;b++){const S=this.get(b,p,T);if(S===Kt)continue;const L=S===$n,A=gv(S)&&!L;if(i==="opaque"&&(A||L)||i==="cutout"&&!A||i==="water"&&!L)continue;const C=nn(S);for(const D of Qv){const M=b+D.dir[0],y=p+D.dir[1],R=T+D.dir[2],G=this.get(M,y,R);if(ai(G)||G===S&&(A||L))continue;const z=C.tiles[D.tile],X=this.atlas.tileUV(z),q=r.length/3,$=D.shade;for(const J of D.corners){const V=i==="opaque"?this.vertexAO(b,p,T,D.dir,J):1,rt=$*V;r.push(b+J[0],p+J[1],T+J[2]),o.push(D.dir[0],D.dir[1],D.dir[2]),c.push(rt,rt,rt)}a.push(X.u0,X.v0,X.u1,X.v0,X.u1,X.v1,X.u0,X.v1),l.push(q,q+1,q+2,q,q+2,q+3)}}if(r.length===0)return null;const m=new $e;return m.setAttribute("position",new de(r,3)),m.setAttribute("normal",new de(o,3)),m.setAttribute("uv",new de(a,2)),m.setAttribute("color",new de(c,3)),m.setIndex(l),m.computeTangents(),m.computeBoundingSphere(),m}raycast(t,e,n,i,r,o,a){const c=Math.hypot(i,r,o)||1;i/=c,r/=c,o/=c;let l=Math.floor(t),h=Math.floor(e),d=Math.floor(n);const u=i>0?1:i<0?-1:0,f=r>0?1:r<0?-1:0,g=o>0?1:o<0?-1:0,_=u!==0?Math.abs(1/i):1/0,m=f!==0?Math.abs(1/r):1/0,p=g!==0?Math.abs(1/o):1/0,T=(y,R)=>R>0?1-(y-Math.floor(y)):y-Math.floor(y);let b=u!==0?_*T(t,u):1/0,S=f!==0?m*T(e,f):1/0,L=g!==0?p*T(n,g):1/0,A=0,C=0,D=0,M=0;for(let y=0;y<128;y++){const R=this.get(l,h,d);if(Zr(R)&&M>.001)return{x:l,y:h,z:d,nx:A,ny:C,nz:D,dist:M,id:R};if(b<S)if(b<L){if(M=b,M>a)return null;l+=u,b+=_,A=-u,C=0,D=0}else{if(M=L,M>a)return null;d+=g,L+=p,A=0,C=0,D=-g}else if(S<L){if(M=S,M>a)return null;h+=f,S+=m,A=0,C=-f,D=0}else{if(M=L,M>a)return null;d+=g,L+=p,A=0,C=0,D=-g}}return null}collideAABB(t,e,n,i,r,o,a,c,l){let h=t,d=e,u=n,f=!1;const g=(_,m)=>{_==="x"&&(h+=m),_==="y"&&(d+=m),_==="z"&&(u+=m);const p=Math.floor(h-i),T=Math.floor(h+i),b=Math.floor(d),S=Math.floor(d+r-.001),L=Math.floor(u-i),A=Math.floor(u+i);for(let C=b;C<=S;C++)for(let D=L;D<=A;D++)for(let M=p;M<=T;M++)Zr(this.get(M,C,D))&&(_==="x"?(m>0?h=M-i-1e-4:m<0&&(h=M+1+i+1e-4),o=0):_==="z"?(m>0?u=D-i-1e-4:m<0&&(u=D+1+i+1e-4),c=0):m>0?(d=C-r-1e-4,a=0):m<0&&(d=C+1,a=0,f=!0))};return g("x",o*l),g("z",c*l),g("y",a*l),h=Math.max(i+.01,Math.min(Ft-i-.01,h)),u=Math.max(i+.01,Math.min(he-i-.01,u)),d<1&&(d=1,a=0,f=!0),{x:h,y:d,z:u,vx:o,vy:a,vz:c,onGround:f}}explode(t,e,n,i){const r=[],o=Math.ceil(i),a=i*i;for(let c=Math.floor(e)-o;c<=Math.floor(e)+o;c++)for(let l=Math.floor(n)-o;l<=Math.floor(n)+o;l++)for(let h=Math.floor(t)-o;h<=Math.floor(t)+o;h++){const d=h+.5-t,u=c+.5-e,f=l+.5-n;if(d*d+u*u+f*f>a)continue;const g=this.get(h,c,l);nn(g).breakable&&(this.set(h,c,l,Kt,!0),r.push({x:h,y:c,z:l,id:g}))}return r}surfaceY(t,e){const n=Math.floor(t),i=Math.floor(e);for(let r=ci-1;r>=0;r--)if(Zr(this.get(n,r,i)))return r+1;return 1}}const Dd=["helmet","chest","arms","legs"],bh={helmet:"Helmet",chest:"Chestplate",arms:"Arm Guards",legs:"Leg Greaves"};function Th(){return{helmet:null,chest:null,arms:null,legs:null}}function ex(s){return s==="head"?"helmet":s==="torso"?"chest":s==="leftArm"||s==="rightArm"?"arms":"legs"}function nx(s){const t=s==="iron"?90:48;return{tier:s,durability:t,maxDurability:t}}function ix(s){return s==="iron"?.65:.35}function Eh(s){let t=0;for(const e of Dd){const n=s[e];if(!n||n.durability<=0)continue;const i=n.tier==="iron"?8:4;t+=i*(n.durability/n.maxDurability)}return Math.round(t)}function sx(s,t,e){const n=ex(t),i=s[n];if(!i||i.durability<=0)return{damage:e,blocked:0,broke:!1};const r=e*ix(i.tier);i.durability=Math.max(0,i.durability-Math.max(1,e*.55));const o=i.durability<=0;return o&&(s[n]=null),{damage:Math.max(0,e-r),blocked:r,broke:o}}function rx(s){return Dd.map(t=>{const e=s[t];return e?`${bh[t]}: ${e.tier==="iron"?"Iron":"Fur"} ${Math.ceil(e.durability)}`:`${bh[t]}: none`}).join(" · ")}const En=270,gs=28,_o=150,Id=28,Gr=En+gs+_o+Id;function Di(s){const t=(s%Gr+Gr)%Gr;let e="day",n=1;t<En*.22?(e="morning",n=.72+t/(En*.22)*.28):t<En?(e="day",n=1):t<En+gs?(e="sunset",n=1-(t-En)/gs*.82):t<En+gs+_o?(e="night",n=.16):(e="sunrise",n=.16+(t-En-gs-_o)/Id*.56);const i=1-n,r=t/Gr*Math.PI*2-Math.PI*.15;return{time:t,phase:e,daylight:n,night:i,sunAngle:r,hostileTime:e==="sunset"||e==="night"}}function ox(s){return s==="morning"?"Morning":s==="day"?"Day":s==="sunset"?"Sunset":s==="night"?"Night":"Sunrise"}const Hc={wood:"Wood",stone:"Stone",iron:"Iron",gunpowder:"Gunpowder",sand:"Sand",dirt:"Dirt",sandstone:"Sandstone",fur:"Fur",foliage:"Foliage",meat:"Meat",cookedMeat:"Cooked Meat"},Ls=["wood","stone","iron","gunpowder","sand","dirt","sandstone","fur","foliage","meat","cookedMeat"];function wh(){return{wood:0,stone:0,iron:0,gunpowder:0,sand:0,dirt:0,sandstone:0,fur:0,foliage:0,meat:0,cookedMeat:0}}function Ch(s){switch(s){case fo:case Rs:return{wood:s===fo?2:1};case cr:return{foliage:1};case To:case li:case Ad:case zc:case ms:return{stone:1};case mo:return{iron:2,stone:1};case Bc:return{gunpowder:2};case Kn:return{sand:1};case wn:case po:return{sandstone:1};case bi:case vi:return{dirt:1};case Ps:return{sand:1};case fi:return{gunpowder:2};case Js:return{foliage:1};default:return null}}const js=[{id:"shotgun",name:"Shotgun",detail:"Pump 12-gauge",section:"weapons",cost:{iron:3,wood:2,gunpowder:2}},{id:"rifle",name:"Assault Rifle",detail:"Automatic rifle",section:"weapons",cost:{iron:4,wood:2,gunpowder:3}},{id:"grenades",name:"Grenades x3",detail:"Frag grenades",section:"weapons",cost:{iron:2,gunpowder:3}},{id:"ammo",name:"Ammo Pack",detail:"Refills crafted guns",section:"weapons",cost:{iron:1,gunpowder:2}},{id:"bed",name:"Bedroll",detail:"Sleep through the night with B",section:"weapons",cost:{fur:3,wood:3}},{id:"cooked",name:"Cooked Meat",detail:"Campfire meal · restores 55 hunger",section:"food",cost:{meat:1,wood:1}},{id:"ghillie",name:"Ghillie Suit",detail:"Forest or desert camo · stealth vs hostiles and bosses",section:"armor",cost:{fur:4}},{id:"furHelmet",name:"Fur Helmet",detail:"Light armor · 35% less head damage",section:"armor",cost:{fur:2}},{id:"furChest",name:"Fur Chestplate",detail:"Light armor · 35% less torso damage",section:"armor",cost:{fur:4}},{id:"furArms",name:"Fur Arm Guards",detail:"Light armor · 35% less arm damage",section:"armor",cost:{fur:3}},{id:"furLegs",name:"Fur Leg Greaves",detail:"Light armor · 35% less leg damage",section:"armor",cost:{fur:3}},{id:"ironHelmet",name:"Iron Helmet",detail:"Heavy armor · 65% less head damage",section:"armor",cost:{iron:2,fur:1}},{id:"ironChest",name:"Iron Chestplate",detail:"Heavy armor · 65% less torso damage",section:"armor",cost:{iron:4,fur:2}},{id:"ironArms",name:"Iron Arm Guards",detail:"Heavy armor · 65% less arm damage",section:"armor",cost:{iron:3,fur:1}},{id:"ironLegs",name:"Iron Leg Greaves",detail:"Heavy armor · 65% less leg damage",section:"armor",cost:{iron:3,fur:1}},{id:"lmg",name:"Heavy LMG",detail:"BOSS DROP ONLY",section:"boss",cost:{},locked:"Held by the Forest Warden in Oak Forest Valley"},{id:"sniper",name:"Sniper Rifle",detail:"BOSS DROP ONLY",section:"boss",cost:{},locked:"Held by the Canyon Juggernaut in Desert Canyon"}];function ax(s){return s.wood+s.foliage}function kd(s,t,e,n){return e?!1:n==="ghillie"?s.fur>=4&&ax(s)>=6:Ls.every(i=>(s[i]??0)>=(t[i]??0))}function cx(s,t,e){if(e==="ghillie"){s.fur-=4;let n=6;const i=Math.min(s.foliage,n);s.foliage-=i,n-=i,s.wood-=n;return}for(const n of Ls)s[n]-=t[n]??0}function Ah(s,t){const e=[];for(const n of Ls){const i=t[n]??0;i<=0||(s[n]+=i,e.push(`+${i} ${Hc[n]}`))}return e.join("  ")}function lx(s,t){return t==="ghillie"?"4 Fur · 6 Wood/Foliage":Ls.filter(e=>(s[e]??0)>0).map(e=>`${s[e]} ${Hc[e]}`).join(" · ")}const Gc=["head","torso","leftArm","rightArm","leftLeg","rightLeg"];function Ks(){return{head:100,torso:100,leftArm:100,rightArm:100,leftLeg:100,rightLeg:100}}function hx(s){return{...s}}function Vn(s){return s<=0}function dx(s){let t=0;for(const e of Gc)t=Math.max(t,1-s[e]/100);return t}function ux(s,t){const e=Math.max(0,Tn-s)/Tn;return 10*Math.max(e,dx(t))}function da(s,t,e){s[t]=Math.max(0,s[t]-e*1.55),t!=="torso"&&(s.torso=Math.max(0,s.torso-e*.35)),t==="head"&&(s.torso=Math.max(0,s.torso-e*.2))}function fx(s,t){const e=Ks();for(const n of Gc)e[n]=s[n]+(100-s[n])*t;return e}function Rh(s,t,e,n){return e||s>t+1.45?"head":s>t+1.05?Math.abs(n)>.22?n<0?"leftArm":"rightArm":"torso":s>t+.55?n<0?"leftArm":"rightArm":n<0?"leftLeg":"rightLeg"}const Ud=[{id:"specops",name:"Spec Ops"},{id:"woodland",name:"Woodland Ranger"},{id:"desert",name:"Desert Recon"},{id:"urban",name:"Urban Tactical"}],ls={head:{u:0,v:0,w:8,h:8,d:8},torso:{u:16,v:16,w:8,h:12,d:4},rightArm:{u:40,v:16,w:4,h:12,d:4},leftArm:{u:32,v:48,w:4,h:12,d:4},rightLeg:{u:0,v:16,w:4,h:12,d:4},leftLeg:{u:16,v:48,w:4,h:12,d:4}},Nd="adhdcraft-player-skin";function di(s){const t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)}function tn(s,t,e,n,i,r){s.fillStyle=r,s.fillRect(t,e,n,i)}function Dn(s,t,e,n,i,r,o){tn(s,t,e,n,i,r);for(let a=0;a<n*i*.4;a++){const c=t+Math.floor(di(o+a*3.1)*n),l=e+Math.floor(di(o+a*7.7)*i);s.fillStyle=`rgba(255,255,255,${.04+di(o+a)*.1})`,s.fillRect(c,l,1,1)}}function _e(s,t,e,n,i,r,o){tn(s,t,e,n,i,r[0]);for(let a=0;a<18;a++)s.fillStyle=r[1+a%(r.length-1)],s.beginPath(),s.ellipse(t+di(o+a*2.2)*n,e+di(o+a*4.4)*i,1.4+di(o+a)*2.4,1+di(o+a*1.7)*1.8,di(o+a*.6)*Math.PI,0,Math.PI*2),s.fill()}function Fd(s){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i={specops:{skin:"#c4926a",shirt:["#1c2228","#2a333c","#12161a"],pants:["#15191d","#22282e","#0d1013"],accent:"#3d4a38",hair:"#1a1410",boot:"#0c0e10"},woodland:{skin:"#c9966e",shirt:["#3d4f2e","#5a6a38","#24301c"],pants:["#2c3824","#3f4c2c","#1c2418"],accent:"#6b5a32",hair:"#2a2018",boot:"#1a1610"},desert:{skin:"#d2a57a",shirt:["#c2a36b","#d8bc84","#8a6a3a"],pants:["#8a6a3a","#a8844a","#6a4e28"],accent:"#e0c48a",hair:"#3a2a1c",boot:"#3a2a18"},urban:{skin:"#c08a68",shirt:["#3a4450","#5a6674","#242a32"],pants:["#242a32","#343c46","#161a20"],accent:"#6a7684",hair:"#12161a",boot:"#101418"}}[s];return e.clearRect(0,0,64,64),Dn(e,8,8,8,8,i.skin,1),Dn(e,0,8,8,8,i.skin,2),Dn(e,16,8,8,8,i.skin,3),Dn(e,24,8,8,8,i.hair,4),Dn(e,8,0,8,8,i.hair,5),Dn(e,16,0,8,8,i.skin,6),tn(e,8,8,8,2,i.hair),tn(e,10,11,2,2,"#f4f0e8"),tn(e,14,11,2,2,"#f4f0e8"),tn(e,10,12,1,1,"#2a4a6a"),tn(e,15,12,1,1,"#2a4a6a"),tn(e,12,14,2,1,"#8a5040"),s==="specops"&&(tn(e,8,10,8,1,"#1a1e22"),tn(e,9,11,6,2,"#2a3330")),_e(e,20,20,8,12,[...i.shirt],7),_e(e,16,20,4,12,[...i.shirt],8),_e(e,28,20,4,12,[...i.shirt],9),_e(e,32,20,8,12,[...i.shirt],10),_e(e,20,16,8,4,[...i.shirt],11),_e(e,28,16,8,4,[...i.pants],12),tn(e,22,23,4,6,i.accent),tn(e,21,22,6,1,i.accent),_e(e,44,20,4,12,[...i.shirt],13),Dn(e,40,20,4,12,i.skin,14),_e(e,48,20,4,12,[...i.shirt],15),_e(e,52,20,4,12,[...i.shirt],16),_e(e,44,16,4,4,[...i.shirt],17),Dn(e,48,16,4,4,i.skin,18),_e(e,36,52,4,12,[...i.shirt],19),Dn(e,32,52,4,12,i.skin,20),_e(e,40,52,4,12,[...i.shirt],21),_e(e,44,52,4,12,[...i.shirt],22),_e(e,36,48,4,4,[...i.shirt],23),Dn(e,40,48,4,4,i.skin,24),_e(e,4,20,4,12,[...i.pants],25),_e(e,0,20,4,12,[...i.pants],26),_e(e,8,20,4,12,[...i.pants],27),_e(e,12,20,4,12,[...i.pants],28),_e(e,4,16,4,4,[...i.pants],29),tn(e,8,16,4,4,i.boot),_e(e,20,52,4,12,[...i.pants],31),_e(e,16,52,4,12,[...i.pants],32),_e(e,24,52,4,12,[...i.pants],33),_e(e,28,52,4,12,[...i.pants],34),_e(e,20,48,4,4,[...i.pants],35),tn(e,24,48,4,4,i.boot),t}function Vc(s,t,e){return{preset:t,dataUrl:s.toDataURL("image/png"),minecraft:e}}function ua(){return Vc(Fd("specops"),"specops",!0)}function Wc(){try{const s=localStorage.getItem(Nd);if(!s)return ua();const t=JSON.parse(s);return t!=null&&t.dataUrl?t:ua()}catch{return ua()}}function px(s){localStorage.setItem(Nd,JSON.stringify(s))}function Od(s){return Vc(Fd(s),s,!0)}async function Bd(s){const t=URL.createObjectURL(s);try{const e=await mx(t),n=document.createElement("canvas"),i=e.width===64&&(e.height===64||e.height===32);n.width=i?64:Math.min(128,Math.max(16,e.width)),n.height=i?64:Math.min(128,Math.max(16,e.height));const r=n.getContext("2d");return r.imageSmoothingEnabled=!i,i&&e.height===32?(r.drawImage(e,0,0),r.drawImage(n,0,16,16,16,16,48,16,16),r.drawImage(n,40,16,16,16,32,48,16,16)):r.drawImage(e,0,0,n.width,n.height),Vc(n,"custom",i)}finally{URL.revokeObjectURL(t)}}function mx(s){return new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("Could not read skin image")),n.src=s})}function Xc(s){const t=new Image,e=new We(t);return e.magFilter=s.minecraft?Oe:ln,e.minFilter=s.minecraft?Oe:ln,e.colorSpace=Re,t.onload=()=>{e.needsUpdate=!0},t.src=s.dataUrl,e}function hs(s,t,e,n,i,r){const o=s.getAttribute("uv"),a=t*4;o.setXY(a,e,r),o.setXY(a+1,i,r),o.setXY(a+2,e,n),o.setXY(a+3,i,n),o.needsUpdate=!0}function gx(s,t,e,n,i,r){const o=c=>c/64,a=c=>1-c/64;hs(s,0,o(t+r+n),a(e+r+i),o(t+r+n+r),a(e+r)),hs(s,1,o(t),a(e+r+i),o(t+r),a(e+r)),hs(s,2,o(t+r),a(e+r),o(t+r+n),a(e)),hs(s,3,o(t+r+n),a(e+r),o(t+r+n+n),a(e)),hs(s,4,o(t+r),a(e+r+i),o(t+r+n),a(e+r)),hs(s,5,o(t+r+n+r),a(e+r+i),o(t+r+n+r+n),a(e+r))}function _x(s,t,e){const n=s.material;n.map&&n.map.dispose(),n.map=Xc(t),n.color.set(16777215),n.roughness=.72,n.metalness=.04,n.needsUpdate=!0,t.minecraft&&e&&gx(s.geometry,e.u,e.v,e.w,e.h,e.d)}function Ws(s,t){const e={head:ls.head,torso:ls.torso,rightArm:ls.rightArm,leftArm:ls.leftArm,rightLeg:ls.rightLeg,leftLeg:ls.leftLeg};s.traverse(n=>{const i=n;i.isMesh&&_x(i,t,e[i.name])})}function zd(s,t){const e=s.getContext("2d"),n=new Image;n.onload=()=>{if(e.imageSmoothingEnabled=!1,e.clearRect(0,0,s.width,s.height),e.fillStyle="#10161c",e.fillRect(0,0,s.width,s.height),t.minecraft){const i=s.width/16;e.drawImage(n,8,8,8,8,4*i,0,8*i,8*i),e.drawImage(n,20,20,8,12,4*i,8*i,8*i,12*i),e.drawImage(n,44,20,4,12,0,8*i,4*i,12*i),e.drawImage(n,36,52,4,12,12*i,8*i,4*i,12*i),e.drawImage(n,4,20,4,12,4*i,20*i,4*i,12*i),e.drawImage(n,20,52,4,12,8*i,20*i,4*i,12*i)}else e.drawImage(n,0,0,s.width,s.height)},n.src=t.dataUrl}function vx(s){if(!s.minecraft)return Xc(s);const t=document.createElement("canvas");t.width=16,t.height=16;const e=t.getContext("2d"),n=new Image,i=new Is(t);return i.magFilter=Oe,i.minFilter=Oe,i.colorSpace=Re,n.onload=()=>{e.imageSmoothingEnabled=!1,e.drawImage(n,44,20,4,12,0,0,16,16),i.needsUpdate=!0},n.src=s.dataUrl,i}function xx(s){if(!s.minecraft)return Xc(s);const t=document.createElement("canvas");t.width=16,t.height=16;const e=t.getContext("2d"),n=new Image,i=new Is(t);return i.magFilter=Oe,i.minFilter=Oe,i.colorSpace=Re,n.onload=()=>{e.imageSmoothingEnabled=!1,e.drawImage(n,48,16,4,4,0,0,16,16),i.needsUpdate=!0},n.src=s.dataUrl,i}const Ph=[{id:"standard",name:"Standard Matte",primary:"#2a2e28",accent:"#3a4046"},{id:"woodland",name:"Woodland Camo",primary:"#3d4a2c",accent:"#6b5a32"},{id:"desert",name:"Desert Camo",primary:"#c2a36b",accent:"#8a6a3a"},{id:"arctic",name:"Arctic",primary:"#d9e2ea",accent:"#8aa0b4"},{id:"carbon",name:"Carbon Fiber",primary:"#1a1d20",accent:"#4a5258"},{id:"gold",name:"Gold Tactical",primary:"#c9a227",accent:"#f0d878"},{id:"crimson",name:"Crimson",primary:"#7a1c22",accent:"#c43c2c"}],fa={preset:"standard",primary:"#2a2e28",accent:"#3a4046"},Hd="adhdcraft-weapon-skin";function Gd(){try{const s=localStorage.getItem(Hd);if(!s)return{...fa};const t=JSON.parse(s);return!(t!=null&&t.primary)||!(t!=null&&t.accent)?{...fa}:{preset:t.preset??"custom",primary:t.primary,accent:t.accent}}catch{return{...fa}}}function yx(s){localStorage.setItem(Hd,JSON.stringify(s))}function Lh(s){const t=s.replace("#",""),e=Number.parseInt(t.length===3?t.split("").map(n=>n+n).join(""):t,16);return[e>>16&255,e>>8&255,e&255]}function pa(s,t,e){return[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e]}function Mx(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=Lh(s.primary),i=Lh(s.accent);if(e.fillStyle=s.primary,e.fillRect(0,0,256,256),s.preset==="carbon"||s.preset==="custom"&&s.primary<"#444444")for(let o=0;o<256;o+=4)for(let a=0;a<256;a+=4){const l=(a+o)/4%2===0?pa(n,i,.35):pa(n,[0,0,0],.25);e.fillStyle=`rgb(${l[0]|0},${l[1]|0},${l[2]|0})`,e.fillRect(a,o,4,4)}else if(s.preset==="gold"){const o=e.createLinearGradient(0,0,256,256);o.addColorStop(0,s.accent),o.addColorStop(.45,s.primary),o.addColorStop(1,"#7a6414"),e.fillStyle=o,e.fillRect(0,0,256,256),e.strokeStyle="rgba(255,240,180,0.18)";for(let a=0;a<18;a++)e.beginPath(),e.moveTo(a*16,0),e.lineTo(a*16-40,256),e.stroke()}else if(s.preset==="standard"){e.fillStyle=s.accent,e.globalAlpha=.18;for(let o=0;o<40;o++)e.fillRect(o*37%256,o*53%256,18,8);e.globalAlpha=1}else for(let o=0;o<70;o++){const a=o%5/5,c=pa(n,i,.25+a*.7);e.fillStyle=`rgba(${c[0]|0},${c[1]|0},${c[2]|0},0.78)`;const l=o*47%256,h=o*29%256;e.beginPath(),e.ellipse(l,h,18+o%11,10+o%7,o%6*.4,0,Math.PI*2),e.fill()}const r=new Is(t);return r.colorSpace=Re,r.wrapS=Qn,r.wrapT=Qn,r.repeat.set(2,2),r.needsUpdate=!0,r}function Sx(s){return s.preset==="gold"?{metalness:.92,roughness:.22}:s.preset==="carbon"?{metalness:.55,roughness:.28}:s.preset==="standard"?{metalness:.42,roughness:.52}:{metalness:.18,roughness:.62}}const Pn=[{id:0,name:"Assault Rifle",magSize:30,reserve:90,fireRate:10,damage:13,headMult:1.6,pellets:1,spread:.012,range:80,recoil:.018,auto:!0,reloadTime:1.6,scoped:!1},{id:1,name:"Pump Shotgun",magSize:6,reserve:24,fireRate:1.15,damage:9,headMult:1.25,pellets:8,spread:.09,range:28,recoil:.07,auto:!1,reloadTime:2.2,scoped:!1},{id:2,name:"Sniper Rifle",magSize:5,reserve:20,fireRate:.85,damage:78,headMult:1.9,pellets:1,spread:.001,range:120,recoil:.09,auto:!1,reloadTime:2.4,scoped:!0},{id:3,name:"Frag Grenade",magSize:1,reserve:3,fireRate:1.2,damage:90,headMult:1,pellets:1,spread:0,range:40,recoil:.02,auto:!1,reloadTime:.4,scoped:!1},{id:4,name:"Heavy LMG",magSize:80,reserve:160,fireRate:12,damage:11,headMult:1.45,pellets:1,spread:.028,range:70,recoil:.022,auto:!0,reloadTime:3.1,scoped:!1}];function Dh(){return{mag:Pn.map(()=>0),reserve:Pn.map(()=>0),cooldown:0,reloading:0,grenades:0}}function Vr(s,t){t<0||t>4||t===3||(s.mag[t]=Pn[t].magSize,s.reserve[t]=Pn[t].reserve)}function Ih(s){for(let t=0;t<Pn.length;t++)s.mag[t]=Pn[t].magSize,s.reserve[t]=Pn[t].reserve;s.grenades=3}function bx(s){return s<=0?"down":s<45?"hurt":"ok"}class Tx{constructor(t,e,n){w(this,"root");w(this,"crosshair");w(this,"hitmarker");w(this,"healthFill");w(this,"healthText");w(this,"hungerFill");w(this,"hungerText");w(this,"hotbar");w(this,"feed");w(this,"board");w(this,"objective");w(this,"biome");w(this,"death");w(this,"scope");w(this,"breakBar");w(this,"blood");w(this,"body");w(this,"heal");w(this,"healFill");w(this,"healText");w(this,"resources");w(this,"daynight");w(this,"armorBar");w(this,"armorFill");w(this,"armorText");w(this,"craft");w(this,"craftList");w(this,"toastEl");w(this,"sleepEl");w(this,"bossBar");w(this,"bossFill");w(this,"bossText");w(this,"bossHint");w(this,"stealthEl");w(this,"slots",[]);w(this,"craftTab","craft");w(this,"craftSig","");w(this,"onCraft",null);w(this,"onSkin",null);w(this,"onPlayerSkin",null);this.root=document.createElement("div"),this.root.id="hud",this.root.innerHTML=`
      <div class="blood"></div>
      <div class="hud-brand">${Bi}</div>
      <div class="objective"></div>
      <div class="biome"></div>
      <div class="bossbar hidden"><div class="boss-fill"></div><span></span></div>
      <div class="boss-hint"></div>
      <div class="daynight"><span class="dn-icon">☀</span><span class="dn-label">Morning</span></div>
      <div class="resources"></div>
      <div class="craft-hint">[E] Craft · [B] Sleep · [F] Eat</div>
      <div class="stealth hidden">STEALTH</div>
      <div class="killfeed"></div>
      <div class="scope hidden"><div class="scope-circle"></div><div class="scope-cross"></div></div>
      <div class="crosshair"><span></span></div>
      <div class="hitmarker"></div>
      <div class="breakbar"><i></i></div>
      <div class="body-sil">
        <svg viewBox="0 0 40 78" aria-label="Body status">
          <circle data-part="head" cx="20" cy="8" r="6"></circle>
          <rect data-part="torso" x="13" y="16" width="14" height="22" rx="2"></rect>
          <rect data-part="leftArm" x="4" y="17" width="7" height="22" rx="2"></rect>
          <rect data-part="rightArm" x="29" y="17" width="7" height="22" rx="2"></rect>
          <rect data-part="leftLeg" x="13" y="40" width="6" height="28" rx="2"></rect>
          <rect data-part="rightLeg" x="21" y="40" width="6" height="28" rx="2"></rect>
        </svg>
      </div>
      <div class="armor-readout"><div class="armor-fill"></div><span></span></div>
      <div class="heal hidden"><div class="heal-fill"></div><span></span></div>
      <div class="hunger"><div class="hunger-fill"></div><span></span></div>
      <div class="health"><div class="health-fill"></div><span></span></div>
      <div class="hotbar"></div>
      <div class="scoreboard hidden"></div>
      <div class="death hidden"></div>
      <div class="toast hidden"></div>
      <div class="craft-menu hidden"></div>
      <div class="sleep-fade"></div>
    `,t.appendChild(this.root),this.crosshair=this.root.querySelector(".crosshair"),this.hitmarker=this.root.querySelector(".hitmarker"),this.healthFill=this.root.querySelector(".health-fill"),this.healthText=this.root.querySelector(".health span"),this.hungerFill=this.root.querySelector(".hunger-fill"),this.hungerText=this.root.querySelector(".hunger span"),this.hotbar=this.root.querySelector(".hotbar"),this.feed=this.root.querySelector(".killfeed"),this.board=this.root.querySelector(".scoreboard"),this.objective=this.root.querySelector(".objective"),this.biome=this.root.querySelector(".biome"),this.death=this.root.querySelector(".death"),this.scope=this.root.querySelector(".scope"),this.breakBar=this.root.querySelector(".breakbar i"),this.blood=this.root.querySelector(".blood"),this.body=this.root.querySelector(".body-sil"),this.heal=this.root.querySelector(".heal"),this.healFill=this.root.querySelector(".heal-fill"),this.healText=this.root.querySelector(".heal span"),this.resources=this.root.querySelector(".resources"),this.daynight=this.root.querySelector(".daynight"),this.armorBar=this.root.querySelector(".armor-readout"),this.armorFill=this.root.querySelector(".armor-fill"),this.armorText=this.root.querySelector(".armor-readout span"),this.craft=this.root.querySelector(".craft-menu"),this.toastEl=this.root.querySelector(".toast"),this.sleepEl=this.root.querySelector(".sleep-fade"),this.bossBar=this.root.querySelector(".bossbar"),this.bossFill=this.root.querySelector(".boss-fill"),this.bossText=this.root.querySelector(".bossbar span"),this.bossHint=this.root.querySelector(".boss-hint"),this.stealthEl=this.root.querySelector(".stealth");const r=["data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="10" y="8" width="12" height="16" rx="3" fill="#c68642"/></svg>'),n.shotgun,n.ar,n.lmg??n.ar,n.sniper,n.grenade,e.iconURL(tt.planks),e.iconURL(tt.cobble),e.iconURL(tt.sandstoneSide),e.iconURL(tt.dirt)];for(let o=0;o<Zu;o++){const a=document.createElement("div");a.className="slot",a.innerHTML=`<b>${o===9?0:o+1}</b><img alt="" src="${r[o]}" /><em></em>`,this.hotbar.appendChild(a),this.slots.push(a)}this.craftList=document.createElement("div"),this.craft.innerHTML=`
      <div class="craft-tabs">
        <button type="button" class="mc-btn" data-tab="craft">Craft</button>
        <button type="button" class="mc-btn" data-tab="skins">Skins</button>
      </div>
      <p class="craft-help">Gather materials, then click a recipe. Player skins and weapon finishes apply immediately.</p>
    `,this.craft.appendChild(this.craftList),this.craft.addEventListener("click",o=>{var d,u,f;const a=o.target.closest("button[data-tab]");if(a){this.craftTab=a.dataset.tab==="skins"?"skins":"craft",this.craftSig="";return}const c=o.target.closest("button[data-player-skin]");if(c){const g=c.dataset.playerSkin;(g==="specops"||g==="woodland"||g==="desert"||g==="urban")&&((d=this.onPlayerSkin)==null||d.call(this,Od(g))),this.craftSig="";return}const l=o.target.closest("button[data-skin]");if(l){const g=Ph.find(_=>_.id===l.dataset.skin);g&&((u=this.onSkin)==null||u.call(this,{preset:g.id,primary:g.primary,accent:g.accent})),this.craftSig="";return}const h=o.target.closest("button[data-recipe]");!h||h.disabled||(f=this.onCraft)==null||f.call(this,h.dataset.recipe)}),this.craft.addEventListener("input",o=>{var h,d,u;const a=o.target;if(a.dataset.color!=="primary"&&a.dataset.color!=="accent")return;const c=((h=this.craft.querySelector("[data-color='primary']"))==null?void 0:h.value)??"#2a2e28",l=((d=this.craft.querySelector("[data-color='accent']"))==null?void 0:d.value)??"#3a4046";(u=this.onSkin)==null||u.call(this,{preset:"custom",primary:c,accent:l})}),this.craft.addEventListener("change",o=>{var c;const a=o.target;a.dataset.upload!=="player-skin"||!((c=a.files)!=null&&c[0])||Bd(a.files[0]).then(l=>{var h;(h=this.onPlayerSkin)==null||h.call(this,l),this.craftSig=""})})}setVisible(t){this.root.classList.toggle("hidden",!t)}update(t){this.healthFill.style.width=`${Math.max(0,t.health)}%`,this.healthText.textContent=`${Math.ceil(t.health)}`,this.hungerFill.style.width=`${Math.max(0,t.hunger)}%`,this.hungerText.textContent=`Hunger ${Math.ceil(t.hunger)}`,this.objective.textContent=t.objective,this.biome.textContent=t.biome,this.scope.classList.toggle("hidden",!t.scoped),this.crosshair.classList.toggle("hidden",t.scoped),this.hitmarker.className=`hitmarker ${t.hitmarker}`,this.breakBar.style.width=`${Math.round(t.breaking*100)}%`,this.death.classList.toggle("hidden",t.alive),this.death.textContent=t.alive?"":`Respawning in ${t.respawnIn.toFixed(1)}s`,this.blood.style.opacity=`${Math.max(0,Math.min(1,t.blood))}`,this.heal.classList.toggle("hidden",!t.healing),this.healFill.style.width=`${Math.round(t.healProgress*100)}%`,this.healText.textContent=t.healing?`Healing ${t.healRemaining.toFixed(1)}s`:"",this.stealthEl.classList.toggle("hidden",!t.stealth),this.stealthEl.textContent=t.crouched?"STEALTH · CROUCHED":"STEALTH",this.armorBar.classList.toggle("empty",Eh(t.armor)<=0);const e=t.phase==="night"||t.phase==="sunset";this.daynight.querySelector(".dn-icon").textContent=e?"☾":"☀",this.daynight.querySelector(".dn-label").textContent=ox(t.phase),this.resources.textContent=Ls.map(i=>`${Hc[i]} ${t.inventory[i]}`).join("  ");const n=Eh(t.armor);this.armorFill.style.width=`${Math.min(100,n/32*100)}%`,this.armorText.textContent=`Armor ${n} · ${rx(t.armor)}`;for(const i of Gc){const r=this.body.querySelector(`[data-part="${i}"]`);r&&r.setAttribute("class",bx(t.limbs[i]))}for(let i=0;i<this.slots.length;i++){this.slots[i].classList.toggle("active",t.slot===i),this.slots[i].classList.toggle("locked",i>=1&&i<=5&&!t.owned[i]);const r=this.slots[i].querySelector("em");i===0?r.textContent="":i===1?r.textContent=t.owned[1]?`${t.weapons.mag[1]}`:"":i===2?r.textContent=t.owned[2]?`${t.weapons.mag[0]}`:"":i===3?r.textContent=t.owned[3]?`${t.weapons.mag[4]}`:"":i===4?r.textContent=t.owned[4]?`${t.weapons.mag[2]}`:"":i===5?r.textContent=t.owned[5]?`${t.weapons.grenades}`:"":r.textContent=`${t.blocks[i-6]??0}`}this.feed.innerHTML=t.feed.map(i=>`<div>${i}</div>`).join(""),this.board.classList.toggle("hidden",!t.showBoard),t.showBoard&&(this.board.innerHTML=`<h3>${Bi} Scoreboard</h3>`+t.scoreboard.map(i=>`<div class="row"><span>${i.name}</span><span>${i.team}</span><span>${i.kills}</span><span>${i.deaths}</span></div>`).join("")),this.bossBar.classList.toggle("hidden",!t.bossName),this.bossFill.style.width=`${t.bossMax>0?Math.max(0,t.bossHp/t.bossMax*100):0}%`,this.bossText.textContent=t.bossName?`${t.bossName}  ${Math.ceil(t.bossHp)} / ${t.bossMax}`:"",this.bossHint.textContent=t.bossHint,this.toastEl.classList.toggle("hidden",!t.toast),this.toastEl.textContent=t.toast,this.sleepEl.style.opacity=`${Math.max(0,Math.min(1,t.sleepFade))}`,this.craft.classList.toggle("hidden",!t.craftOpen),t.craftOpen&&this.renderCraft(t)}renderCraft(t){const e=document.activeElement;if(this.craft.contains(e)&&!!(e!=null&&e.matches("input[type='color'], input[type='file']")))return;const i=`${this.craftTab}|${Ls.map(o=>t.inventory[o]).join(",")}|${t.skin.preset}|${t.skin.primary}|${t.skin.accent}|${t.playerSkin.preset}|${t.playerSkin.dataUrl.length}`;if(i===this.craftSig)return;if(this.craftSig=i,this.craft.querySelectorAll("button[data-tab]").forEach(o=>{o.classList.toggle("active",o.dataset.tab===this.craftTab)}),this.craftTab==="skins"){this.craftList.innerHTML=`
        <h4>Player skins</h4>
        <div class="player-skin-row">
          <canvas class="skin-preview" width="64" height="128"></canvas>
          <div>
            <div class="skin-grid">
              ${Ud.map(a=>`<button class="mc-btn ${t.playerSkin.preset===a.id?"active":""}" data-player-skin="${a.id}"><b>${a.name}</b></button>`).join("")}
            </div>
            <label class="skin-upload">Upload Custom Skin <input type="file" accept="image/*" data-upload="player-skin" /></label>
            <p>Minecraft 64×64 / 64×32 skins and any PNG or JPG wrap onto your arms and character.</p>
          </div>
        </div>
        <h4>Weapon finishes</h4>
        <div class="skin-grid">
          ${Ph.map(a=>`<button class="mc-btn ${t.skin.preset===a.id?"active":""}" data-skin="${a.id}"><b>${a.name}</b></button>`).join("")}
        </div>
        <h4>Custom colors</h4>
        <div class="skin-colors">
          <label>Primary <input type="color" data-color="primary" value="${t.skin.primary}" /></label>
          <label>Accent <input type="color" data-color="accent" value="${t.skin.accent}" /></label>
        </div>
        <p>Custom pickers generate a procedural camo finish and apply it to every gun immediately.</p>
      `;const o=this.craftList.querySelector(".skin-preview");o&&zd(o,t.playerSkin);return}const r=(o,a)=>`<h4>${o}</h4>`+a.map(c=>{const l=kd(t.inventory,c.cost,c.locked,c.id),h=c.locked?c.locked:lx(c.cost,c.id);return`<button class="mc-btn" data-recipe="${c.id}" ${l?"":"disabled"}><b>${c.name}</b><span>${c.detail}</span><em>${h}</em></button>`}).join("");this.craftList.innerHTML=r("Weapons & Camp",js.filter(o=>o.section==="weapons"))+r("Food",js.filter(o=>o.section==="food"))+r("Armor",js.filter(o=>o.section==="armor"))+r("Boss Drops",js.filter(o=>o.section==="boss"))}}class Ex{constructor(t){w(this,"keys",new Set);w(this,"mouseDX",0);w(this,"mouseDY",0);w(this,"wheel",0);w(this,"left",!1);w(this,"right",!1);w(this,"leftPressed",!1);w(this,"rightPressed",!1);w(this,"locked",!1);w(this,"canvas");this.canvas=t,window.addEventListener("keydown",e=>{this.keys.add(e.code),["Tab","Space"].includes(e.code)&&e.preventDefault()}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("mousemove",e=>{this.locked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),window.addEventListener("mousedown",e=>{e.button===0&&(this.left=!0,this.leftPressed=!0),e.button===2&&(this.right=!0,this.rightPressed=!0)}),window.addEventListener("mouseup",e=>{e.button===0&&(this.left=!1),e.button===2&&(this.right=!1)}),window.addEventListener("wheel",e=>{this.wheel+=Math.sign(e.deltaY)},{passive:!0}),window.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas})}requestLock(){this.canvas.requestPointerLock()}consumeMouse(){const t=this.mouseDX,e=this.mouseDY;return this.mouseDX=0,this.mouseDY=0,{dx:t,dy:e}}consumeWheel(){const t=this.wheel;return this.wheel=0,t}endFrame(){this.leftPressed=!1,this.rightPressed=!1}down(t){return this.keys.has(t)}}const kh=new Map;function ma(s){const t=Math.sin(s*91.7+17.3)*43758.5453;return t-Math.floor(t)}function ga(s){const t=document.createElement("canvas");return t.width=128,t.height=128,s(t.getContext("2d"),128),t}function _a(s,t){const e=new Is(s);return e.wrapS=Qn,e.wrapT=Qn,e.colorSpace=t?Re:kn,e.needsUpdate=!0,e}function wx(s,t){const e=`${s}:${t}`,n=kh.get(e);if(n)return n;const i=ga((c,l)=>{c.fillStyle=t,c.fillRect(0,0,l,l);for(let h=0;h<l;h++)for(let d=0;d<l;d++){const u=ma(d*13+h*7+s.length*19);s==="fur"||s==="wool"?(c.fillStyle=`rgba(255,255,255,${.04+u*.1})`,c.fillRect(d,h,1,2+Math.floor(u*3))):s==="scale"||s==="chitin"?(d+h)%6<2&&(c.fillStyle=`rgba(0,0,0,${.12+u*.1})`,c.fillRect(d,h,2,2)):s==="feather"?(c.fillStyle=`rgba(255,255,255,${.05+u*.08})`,c.fillRect(d,h,3,1)):s==="decay"?u>.82&&(c.fillStyle=`rgba(40,20,16,${.25+u*.2})`,c.fillRect(d,h,2,2)):u>.7&&(c.fillStyle=`rgba(0,0,0,${.08+u*.08})`,c.fillRect(d,h,1,1))}}),r=ga((c,l)=>{for(let h=0;h<l;h++)for(let d=0;d<l;d++){const u=ma(d*9+h*5+3),f=Math.floor(90+u*120);c.fillStyle=`rgb(${f},${f},${f})`,c.fillRect(d,h,1,1)}}),o=ga((c,l)=>{const h=s==="chitin"||s==="scale"?90:180;for(let d=0;d<l;d++)for(let u=0;u<l;u++){const f=ma(u*4+d*11),g=Math.floor(h+f*50);c.fillStyle=`rgb(${g},${g},${g})`,c.fillRect(u,d,1,1)}}),a={map:_a(i,!0),bump:_a(r,!1),rough:_a(o,!1)};return kh.set(e,a),a}function Vd(s,t,e){const n=wx(s,t);return new sn({map:n.map,bumpMap:n.bump,bumpScale:s==="chitin"||s==="scale"?.18:.12,roughnessMap:n.rough,roughness:.82,metalness:s==="chitin"?.18:.04,...e})}function Cx(s,t,e,n,i,r=0,o=0,a=0){const c=new zt(new Ee(s,t,e),Vd(n,i));return c.position.set(r,o,a),c.castShadow=!0,c.receiveShadow=!0,c}function Ye(s,t,e,n,i,r,o=!1){for(const a of[-1,1]){const c=new zt(new mn(.035,8,8),new sn({color:16052454,roughness:.25}));c.position.set(t+a*i,e,n);const l=new zt(new mn(.02,8,8),new sn({color:r,roughness:.2,emissive:o?r:0,emissiveIntensity:o?.6:0}));l.position.set(t+a*i,e,n+.02);const h=new zt(new mn(.01,6,6),new Jn({color:592137}));h.position.set(t+a*i,e,n+.032),s.add(c,l,h)}}function Wd(s){return`#${s.toString(16).padStart(6,"0")}`}function Uh(s,t,e="hide"){return Vd(e,Wd(s),t)}function O(s,t,e,n,i=0,r=0,o=0,a="hide"){return Cx(s,t,e,a,Wd(n),i,r,o)}function oe(s,t){const e=new Ht(s);return e.offsetHSL(0,0,t),e.getHex()}function Xs(s){return s==="chicken"||s==="eagle"||s==="hawk"||s==="owl"}class ds{constructor(t,e){w(this,"id");w(this,"kind");w(this,"hostile");w(this,"x",0);w(this,"y",0);w(this,"z",0);w(this,"vx",0);w(this,"vy",0);w(this,"vz",0);w(this,"yaw",0);w(this,"hp");w(this,"maxHp");w(this,"mood","idle");w(this,"anim",0);w(this,"fuse",0);w(this,"stagger",0);w(this,"height");w(this,"radius");w(this,"headY");w(this,"root",new Mt);w(this,"limbs",[]);w(this,"head",null);w(this,"glow",null);w(this,"spiderLegs",[]);w(this,"wings",[]);w(this,"snakeSegs",[]);w(this,"tail",null);w(this,"wanderT",0);w(this,"thinkT",0);w(this,"attackCd",0);w(this,"homeX",0);w(this,"homeZ",0);w(this,"herd",0);w(this,"alert",0);w(this,"onGround",!1);w(this,"graze",0);w(this,"_threatX",0);w(this,"_threatZ",0);this.id=t,this.kind=e,this.hostile=e==="zombie"||e==="spider"||e==="raider"||e==="bomber"||e==="warden"||e==="colossus";const n=Ax[e];this.hp=n.hp,this.maxHp=n.hp,this.height=n.height,this.radius=n.radius,this.headY=n.headY,this.build()}spawn(t,e,n,i=0){this.x=t,this.y=e,this.z=n,this.homeX=t,this.homeZ=n,this.herd=i,this.hp=this.maxHp,this.mood=this.hostile?"patrol":"graze",this.fuse=0,this.stagger=0,this.root.visible=!0,this.syncMesh(0)}applyNet(t){this.x=t.x,this.y=t.y,this.z=t.z,this.yaw=t.yaw,this.hp=t.hp,this.mood=t.mood,this.anim=t.anim,this.fuse=t.fuse,this.root.visible=t.mood!=="dead"&&t.hp>0,this.syncMesh(.016)}serialize(){return{id:this.id,kind:this.kind,x:this.x,y:this.y,z:this.z,yaw:this.yaw,hp:this.hp,mood:this.mood,anim:this.anim,fuse:this.fuse}}hit(t,e,n,i){if(this.mood==="dead")return!1;const r=i?t*1.7:t;this.hp-=r,this.stagger=.28;const o=this.x-e,a=this.z-n,c=Math.hypot(o,a)||1;return this.vx+=o/c*(i?7:4.5),this.vz+=a/c*(i?7:4.5),this.vy+=2.2,this.hostile?this.alert=6:this.mood="flee",this.hp<=0?(this.hp=0,this.mood="dead",this.root.visible=!1,!0):!1}hear(t,e,n){Math.hypot(this.x-t,this.z-e)>n||(this.hostile?this.alert=Math.max(this.alert,5):this.mood="flee",this.wanderT=0,this._threatX=t,this._threatZ=e)}update(t,e,n,i,r){if(this.mood==="dead")return;this.anim+=t*(this.mood==="flee"||this.mood==="chase"?12:7),this.stagger=Math.max(0,this.stagger-t),this.attackCd=Math.max(0,this.attackCd-t),this.alert=Math.max(0,this.alert-t),this.thinkT-=t,this.wanderT-=t;const o=n.filter(l=>l.alive);this.stagger<=0&&(this.hostile?this.thinkHostile(t,e,o,i):this.thinkPassive(t,o,r)),this.vy-=Ma*t;const a=Math.hypot(this.vx,this.vz),c=e.collideAABB(this.x,this.y,this.z,this.radius,this.height,this.vx,this.vy,this.vz,t);this.x=c.x,this.y=c.y,this.z=c.z,this.vx=c.vx*.86,this.vy=c.vy,this.vz=c.vz*.86,this.onGround=c.onGround,this.onGround&&a>.4&&this.isBlockedAhead(e)&&(this.vy=7.2),this.x=Math.max(2,Math.min(Ft-2,this.x)),this.z=Math.max(2,Math.min(he-2,this.z)),this.syncMesh(t)}thinkHostile(t,e,n,i){const r=Nh(this.x,this.z,n);if(!r){this.patrol(t);return}const o=Math.hypot(r.x-this.x,r.z-this.z),a=Rx(e,this.x,this.y+this.headY*.7,this.z,r.x,r.y+1.4,r.z),c=this.sightRange()*(r.detectScale??1);if((a&&o<=c||this.alert>0)&&(this.alert=Math.max(this.alert,3)),this.kind==="warden"||this.kind==="colossus"){this.thinkBoss(t,r,o,a,c,i);return}if(this.kind==="zombie"){if(this.alert<=0&&o>c){this.patrol(t);return}if(this.face(r.x,r.z),o>3.2){this.mood=o>10?"flank":"chase";const l=this.id%2===0?1:-1,h=this.mood==="flank"?r.x+Math.cos(this.yaw)*l*6:r.x,d=this.mood==="flank"?r.z+Math.sin(this.yaw)*l*6:r.z;this.steer(h,d,4.4)}else this.mood="chase",this.steer(r.x,r.z,6.2),this.attackCd<=0&&o<2.1&&(i.hurtPlayer(r.id,14,"Zombie"),i.vocal("zombie_groan",this.x,this.y+1.4,this.z),this.attackCd=.9,this.vx+=Math.sin(this.yaw)*3.4,this.vz+=Math.cos(this.yaw)*3.4);return}if(this.kind==="spider"){if(this.alert<=0&&o>c){this.patrol(t);return}this.face(r.x,r.z),this.mood="chase";const l=o<4.5;this.steer(r.x,r.z,l?8.6:6.4),this.attackCd<=0&&o<1.9&&(i.hurtPlayer(r.id,12,"Spider"),i.vocal("spider_hiss",this.x,this.y+.4,this.z),this.attackCd=.7,this.vx+=Math.sin(this.yaw)*6.5,this.vz+=Math.cos(this.yaw)*6.5,this.vy=3.4);return}if(this.kind==="raider"){if(this.alert<=0&&o>c){this.patrol(t);return}if(this.face(r.x,r.z),!a){this.mood="cover",this.steer(r.x,r.z,3.8);return}if(o<8){this.mood="strafe";const l=this.id%2===0?1:-1;this.steer(this.x+Math.cos(this.yaw)*l*4,this.z-Math.sin(this.yaw)*l*4,4.2)}else o>16?(this.mood="chase",this.steer(r.x,r.z,3.6)):(this.mood="strafe",this.vx*=.4,this.vz*=.4);if(this.attackCd<=0&&a&&o<28){const l=r.x-this.x,h=r.y+1.2-(this.y+this.headY),d=r.z-this.z;i.arrow(this.x,this.y+this.headY,this.z,l,h,d,this.id),this.attackCd=1.35}return}if(this.alert<=0&&o>c){this.patrol(t);return}if(this.face(r.x,r.z),this.mood==="fuse"){this.fuse+=t,this.vx*=.2,this.vz*=.2,this.fuse>1.15&&(i.explode(this.x,this.y+.6,this.z,3.4,70),this.hp=0,this.mood="dead",this.root.visible=!1,i.drop(this.x,this.y,this.z,"ammo"));return}if(o<3.4&&a){this.mood="fuse",this.fuse=0,i.hiss(this.x,this.y+.8,this.z);return}this.mood="chase",this.steer(r.x,r.z,o<8?3.1:2.4)}sightRange(){return this.kind==="spider"?20:this.kind==="raider"?22:this.kind==="bomber"?16:this.kind==="warden"?26:this.kind==="colossus"?28:18}thinkBoss(t,e,n,i,r,o){if(this.alert<=0&&n>r){this.patrol(t);return}this.face(e.x,e.z),this.mood=n>8?"chase":"strafe",this.steer(e.x,e.z,this.kind==="colossus"?3.4:3.8),this.attackCd<=0&&n<3.1?(o.hurtPlayer(e.id,this.kind==="colossus"?22:20,this.kind==="colossus"?"Canyon Juggernaut":"Forest Warden"),this.attackCd=1.15,this.vx+=Math.sin(this.yaw)*4.2,this.vz+=Math.cos(this.yaw)*4.2):this.kind==="colossus"&&this.attackCd<=0&&i&&n<18&&(o.explode(e.x,e.y+.4,e.z,2.4,28),this.attackCd=2.4)}thinkPassive(t,e,n){const i=Nh(this.x,this.z,e),r=i?Math.hypot(i.x-this.x,i.z-this.z):999;if(this.mood==="flee"||i&&r<7){this.mood="flee";const a=i?this.x-(i.x-this.x):this._threatX,c=i?this.z-(i.z-this.z):this._threatZ,l=this.x+(this.x<Ft/2?-8:8);this.steer(a*.4+l*.6,c,Xs(this.kind)||this.kind==="rattlesnake"?5.4:6.2),r>18&&this.wanderT<=0&&(this.mood="graze");return}const o=n.find(a=>a!==this&&a.kind===this.kind&&a.herd===this.herd&&a.mood!=="dead");if(this.wanderT<=0)if(this.wanderT=2+Math.random()*3,Math.random()<.45)this.mood="graze",this.graze=1.4+Math.random();else{this.mood="wander";const a=o?o.x:this.homeX,c=o?o.z:this.homeZ;this._threatX=a+(Math.random()-.5)*10,this._threatZ=c+(Math.random()-.5)*10}if(this.mood==="graze"){this.graze-=t,this.vx*=.5,this.vz*=.5,this.graze<=0&&(this.mood="idle");return}this.mood==="wander"?this.steer(this._threatX,this._threatZ,Xs(this.kind)?1.8:this.kind==="rattlesnake"?1.2:1.5):(this.vx*=.6,this.vz*=.6)}patrol(t){this.mood="patrol",this.wanderT<=0&&(this.wanderT=2.5+Math.random()*2,this._threatX=this.homeX+(Math.random()-.5)*16,this._threatZ=this.homeZ+(Math.random()-.5)*16),this.steer(this._threatX,this._threatZ,2.2)}steer(t,e,n){const i=t-this.x,r=e-this.z,o=Math.hypot(i,r);o<.3||(this.yaw=Math.atan2(i,r),this.vx+=(i/o*n-this.vx)*.18,this.vz+=(r/o*n-this.vz)*.18)}face(t,e){this.yaw=Math.atan2(t-this.x,e-this.z)}isBlockedAhead(t){const e=this.x+Math.sin(this.yaw)*(this.radius+.4),n=this.z+Math.cos(this.yaw)*(this.radius+.4);return Zr(t.get(Math.floor(e),Math.floor(this.y+.4),Math.floor(n)))}syncMesh(t){this.root.position.set(this.x,this.y,this.z),this.root.rotation.y=this.yaw;const e=Math.hypot(this.vx,this.vz)>.4,n=e?Math.sin(this.anim):Math.sin(this.anim*.35)*.15;if(this.kind==="spider"){const o=e?this.anim*1.8:this.anim*.4;for(let a=0;a<this.spiderLegs.length;a++){const c=this.spiderLegs[a],l=a<4?1:-1,h=Math.sin(o+a*.9)*(e?.55:.08);c.rotation.z=l*(.55+h*.35),c.rotation.x=h;const d=c.children[1];d&&(d.rotation.z=l*(.7+Math.cos(o+a*.9)*.25))}}else if(this.kind==="rattlesnake"){const o=e?this.anim*1.4:this.anim*.35;for(let a=0;a<this.snakeSegs.length;a++){const c=this.snakeSegs[a];c.position.x=Math.sin(o+a*.7)*(e?.08:.02),c.rotation.y=Math.sin(o+a*.7)*.35}}else for(const o of this.limbs){const a=n*o.amp*(o.phase<0?-1:1);o.axis==="x"?o.mesh.rotation.x=a:o.mesh.rotation.z=a}const i=e||Xs(this.kind)?Math.sin(this.anim*(Xs(this.kind)?1.6:1))*(e?.55:.12):0;if(this.wings[0]&&(this.wings[0].rotation.z=.15+i),this.wings[1]&&(this.wings[1].rotation.z=-.15-i),this.tail&&(this.tail.rotation.y=Math.sin(this.anim*.7)*(e?.35:.12)),this.head&&(this.mood==="graze"?this.head.rotation.x=.55:this.head.rotation.x=Math.sin(this.anim*.4)*.08,this.kind==="owl"&&(this.head.rotation.y=Math.sin(this.anim*.25)*.35)),this.glow){const o=this.mood==="fuse"?.4+Math.sin(this.fuse*18)*.4:.05;this.glow.emissive.setRGB(o,o*1.2,.05)}const r=Xs(this.kind)?.06:.04;this.root.position.y=this.y+(e?Math.abs(Math.sin(this.anim))*r:0)}addLimb(t,e,n,i="x"){this.limbs.push({mesh:t,axis:i,phase:e,amp:n}),this.root.add(t)}build(){switch(this.kind){case"deer":this.buildDeer();break;case"boar":this.buildBoar();break;case"sheep":this.buildSheep();break;case"chicken":this.buildChicken();break;case"wolf":this.buildWolf(!1);break;case"coyote":this.buildWolf(!0);break;case"bear":this.buildBear();break;case"rattlesnake":this.buildSnake();break;case"lizard":this.buildLizard();break;case"eagle":this.buildRaptor("eagle");break;case"hawk":this.buildRaptor("hawk");break;case"owl":this.buildRaptor("owl");break;case"zombie":this.buildZombie();break;case"spider":this.buildSpider();break;case"raider":this.buildRaider();break;case"bomber":this.buildBomber();break;case"warden":this.buildWarden();break;case"colossus":this.buildColossus();break}}addTail(t,e,n,i,r="fur"){const o=new Mt;o.position.set(0,e,n),o.add(O(.06,.06,i,t,0,0,-i/2,r)),this.tail=o,this.root.add(o)}buildWarden(){this.root.add(O(.78,.42,.42,4016680,0,1.52,0,"bark")),this.root.add(O(.7,.5,.38,3103282,0,1.12,.02,"hide")),this.root.add(O(.92,.16,.5,7172720,0,1.78,0,"rock")),this.root.add(O(.22,.18,.18,4016680,-.42,1.62,0,"bark")),this.root.add(O(.22,.18,.18,4016680,.42,1.62,0,"bark")),this.root.add(O(.18,.28,.12,3103282,0,1.28,.22,"hide"));const i=new Mt;i.position.set(0,2.08,.04),i.add(O(.38,.36,.36,4864552,0,0,0,"bark")),i.add(O(.28,.12,.22,oe(4016680,-.08),0,-.08,.16,"bark")),i.add(O(.46,.1,.4,7172720,0,.16,0,"rock")),i.add(O(.07,.32,.07,2761752,-.2,.3,-.02,"bark")),i.add(O(.07,.32,.07,2761752,.2,.3,-.02,"bark")),Ye(i,0,.04,.18,.1,11984986,!0),this.head=i,this.root.add(i);const r=new Mt;r.position.set(-.56,1.72,0),r.add(O(.2,.42,.2,4016680,0,-.18,0,"bark")),r.add(O(.18,.4,.18,oe(4016680,-.06),0,-.56,.02,"bark")),r.add(O(.26,.14,.26,7172720,0,-.08,0,"rock")),r.add(O(.16,.12,.18,3103282,0,-.78,.04,"hide")),this.addLimb(r,1,.42);const o=new Mt;o.position.set(.56,1.72,0),o.add(O(.2,.42,.2,4016680,0,-.18,0,"bark")),o.add(O(.18,.4,.18,oe(4016680,-.06),0,-.56,.02,"bark")),o.add(O(.26,.14,.26,7172720,0,-.08,0,"rock")),o.add(O(.16,.12,.18,3103282,0,-.78,.04,"hide")),this.addLimb(o,-1,.42),this.bipedLegs(.22,.72,2761752,.22,"bark")}buildColossus(){this.root.add(O(.86,.48,.48,9062962,0,1.58,0,"rock")),this.root.add(O(.74,.52,.42,4859932,0,1.14,.02,"rock")),this.root.add(O(1.02,.16,.56,11569722,0,1.88,0,"rock")),this.root.add(O(.28,.22,.16,11569722,0,1.42,.26,"rock")),this.root.add(O(.2,.18,.18,9062962,-.48,1.68,0,"rock")),this.root.add(O(.2,.18,.18,9062962,.48,1.68,0,"rock"));const i=new Mt;i.position.set(0,2.18,.04),i.add(O(.42,.38,.4,9062962,0,0,0,"rock")),i.add(O(.3,.12,.2,4859932,0,-.1,.16,"rock")),i.add(O(.5,.12,.22,11569722,0,.08,.14,"rock")),Ye(i,0,.02,.2,.11,16738874,!0),this.head=i,this.root.add(i);const r=new Mt;r.position.set(-.62,1.78,0),r.add(O(.24,.46,.24,9062962,0,-.2,0,"rock")),r.add(O(.22,.44,.22,4859932,0,-.62,.02,"rock")),r.add(O(.3,.16,.3,11569722,0,-.08,0,"rock")),r.add(O(.2,.14,.22,9062962,0,-.86,.04,"rock")),this.addLimb(r,1,.38);const o=new Mt;o.position.set(.62,1.78,0),o.add(O(.24,.46,.24,9062962,0,-.2,0,"rock")),o.add(O(.22,.44,.22,4859932,0,-.62,.02,"rock")),o.add(O(.3,.16,.3,11569722,0,-.08,0,"rock")),o.add(O(.2,.14,.22,9062962,0,-.86,.04,"rock")),this.addLimb(o,-1,.38),this.bipedLegs(.26,.74,4859932,.24,"rock")}buildDeer(){this.root.add(O(.34,.28,.72,9067058,0,.86,-.04,"fur")),this.root.add(O(.3,.22,.42,9067058,0,.8,.28,"fur")),this.root.add(O(.28,.14,.62,12886136,0,.66,.02,"hide"));const n=O(.14,.34,.14,9067058,0,1.12,.42,"fur");n.rotation.x=-.55,this.root.add(n);const i=new Mt;i.position.set(0,1.32,.58),i.add(O(.16,.14,.22,9067058,0,.02,.04,"fur")),i.add(O(.1,.08,.16,oe(9067058,-.08),0,-.04,.22,"hide")),i.add(O(.04,.03,.04,2759698,0,-.05,.3,"hide")),i.add(O(.03,.22,.03,3811864,-.07,.2,-.02,"bark")),i.add(O(.03,.22,.03,3811864,.07,.2,-.02,"bark")),i.add(O(.12,.03,.03,3811864,-.12,.28,-.02,"bark")),i.add(O(.12,.03,.03,3811864,.12,.28,-.02,"bark")),i.add(O(.04,.12,.08,9067058,-.12,.08,-.02,"fur")),i.add(O(.04,.12,.08,9067058,.12,.08,-.02,"fur")),Ye(i,0,.04,.12,.07,3810324),this.head=i,this.root.add(i),this.addTail(9067058,.9,-.46,.2,"fur"),this.quadLegs(.07,.68,9067058,.13,.3,"fur")}buildBoar(){this.root.add(O(.46,.32,.62,4863016,0,.56,-.04,"hide")),this.root.add(O(.4,.24,.36,oe(4863016,.04),0,.52,.28,"hide")),this.root.add(O(.36,.12,.5,oe(4863016,.1),0,.4,0,"hide")),this.root.add(O(.08,.16,.42,oe(4863016,-.08),0,.74,-.02,"fur"));const e=new Mt;e.position.set(0,.58,.52),e.add(O(.28,.22,.24,4863016,0,.02,0,"hide")),e.add(O(.16,.12,.18,6965818,0,-.06,.18,"hide")),e.add(O(.05,.04,.05,2759700,0,-.06,.28,"hide")),e.add(O(.035,.035,.14,15260864,-.08,-.08,.22,"hide")),e.add(O(.035,.035,.14,15260864,.08,-.08,.22,"hide")),e.add(O(.07,.1,.04,4863016,-.16,.12,-.02,"hide")),e.add(O(.07,.1,.04,4863016,.16,.12,-.02,"hide")),Ye(e,0,.05,.1,.09,2759184),this.head=e,this.root.add(e),this.addTail(4863016,.58,-.42,.16,"hide"),this.quadLegs(.09,.38,oe(4863016,-.05),.15,.26,"hide")}buildSheep(){this.root.add(O(.5,.4,.7,15261908,0,.64,0,"wool")),this.root.add(O(.42,.16,.58,oe(15261908,-.05),0,.44,0,"wool"));const n=new Mt;n.position.set(0,.72,.44),n.add(O(.2,.18,.2,14206128,0,0,0,"hide")),n.add(O(.1,.08,.12,oe(14206128,-.08),0,-.04,.14,"hide")),n.add(O(.05,.1,.04,14206128,-.13,.04,0,"hide")),n.add(O(.05,.1,.04,14206128,.13,.04,0,"hide")),Ye(n,0,.03,.1,.07,3811864),this.head=n,this.root.add(n),this.addTail(15261908,.62,-.4,.12,"wool"),this.quadLegs(.07,.42,3811874,.15,.24,"hide")}buildChicken(){this.root.add(O(.2,.16,.26,15921386,0,.3,0,"feather")),this.root.add(O(.16,.1,.12,15262940,0,.24,-.1,"feather"));const t=new Mt;t.position.set(0,.44,.14),t.add(O(.11,.11,.11,15921386,0,0,0,"feather")),t.add(O(.04,.03,.1,14721056,0,-.02,.1,"hide")),t.add(O(.03,.08,.05,12855336,0,.1,0,"hide")),Ye(t,0,.02,.05,.04,2759184),this.head=t,this.root.add(t);const e=new Mt;e.position.set(-.12,.3,0),e.add(O(.04,.1,.2,14999768,-.02,0,0,"feather"));const n=new Mt;n.position.set(.12,.3,0),n.add(O(.04,.1,.2,14999768,.02,0,0,"feather")),this.wings=[e,n],this.root.add(e,n),this.bipedLegs(.035,.18,14721056,.06,"hide")}buildWolf(t){const e=t?11569496:6975090,n=t?13808778:10133668,i=t?6965800:3817026,r=t?.86:1;this.root.add(O(.28*r,.24*r,.62*r,e,0,.58*r,-.04,"fur")),this.root.add(O(.24*r,.18*r,.32*r,e,0,.54*r,.28*r,"fur")),this.root.add(O(.22*r,.1*r,.5*r,n,0,.46*r,0,"fur"));const o=O(.14*r,.16*r,.16*r,e,0,.7*r,.38*r,"fur");this.root.add(o);const a=new Mt;a.position.set(0,.74*r,.5*r),a.add(O(.16*r,.14*r,.18*r,e,0,.02,0,"fur")),a.add(O(.1*r,.08*r,.16*r,i,0,-.03,.16*r,"fur")),a.add(O(.04,.03,.04,1709072,0,-.03,.25*r,"hide")),a.add(O(.04,.12,.06,e,-.08*r,.12,-.02,"fur")),a.add(O(.04,.12,.06,e,.08*r,.12,-.02,"fur")),Ye(a,0,.04,.08,.055*r,t?12886090:14205040),this.head=a,this.root.add(a),this.addTail(e,.58*r,-.4*r,t?.28:.32,"fur"),this.quadLegs(.06*r,.42*r,i,.11*r,.22*r,"fur")}buildBear(){this.root.add(O(.58,.42,.78,4863012,0,.78,-.04,"fur")),this.root.add(O(.5,.28,.4,4863012,0,.7,.32,"fur")),this.root.add(O(.46,.16,.6,oe(4863012,.08),0,.56,0,"fur"));const n=new Mt;n.position.set(0,.92,.58),n.add(O(.32,.26,.26,4863012,0,.02,0,"fur")),n.add(O(.18,.12,.16,6965810,0,-.06,.18,"hide")),n.add(O(.06,.04,.05,1708556,0,-.06,.28,"hide")),n.add(O(.08,.08,.05,4863012,-.14,.16,-.02,"fur")),n.add(O(.08,.08,.05,4863012,.14,.16,-.02,"fur")),Ye(n,0,.05,.12,.09,2759184),this.head=n,this.root.add(n),this.addTail(4863012,.78,-.46,.12,"fur"),this.quadLegs(.14,.48,oe(4863012,-.06),.2,.28,"fur")}buildSnake(){const n=new Mt;n.position.set(0,.12,.42),n.add(O(.12,.08,.16,11569722,0,0,0,"scale")),n.add(O(.08,.05,.08,6965794,0,-.02,.1,"scale")),Ye(n,0,.03,.06,.04,12886048),this.head=n,this.root.add(n);for(let r=0;r<8;r++){const o=new Mt,a=.11-r*.006;o.position.set(0,.08,.28-r*.12),o.add(O(a,.07,.12,r%2?6965794:11569722,0,0,0,"scale")),this.snakeSegs.push(o),this.root.add(o)}const i=O(.05,.05,.1,14206090,0,.08,-.72,"scale");this.tail=i,this.root.add(i)}buildLizard(){this.root.add(O(.22,.1,.42,6978104,0,.16,0,"scale")),this.root.add(O(.18,.05,.34,12891242,0,.11,0,"scale"));const n=new Mt;n.position.set(0,.18,.28),n.add(O(.14,.08,.16,6978104,0,0,0,"scale")),n.add(O(.08,.05,.1,oe(6978104,-.06),0,-.02,.12,"scale")),Ye(n,0,.03,.06,.05,13942858),this.head=n,this.root.add(n),this.addTail(6978104,.14,-.28,.36,"scale"),this.quadLegs(.04,.12,oe(6978104,-.08),.12,.14,"scale")}buildRaptor(t){const e=t==="owl"?9071170:t==="hawk"?9067058:5913122,n=t==="owl"?6966830:t==="hawk"?6963748:3811352,i=t==="owl"?12886122:e,r=t==="eagle"?1.15:t==="owl"?.95:.82;this.root.add(O(.18*r,.16*r,.28*r,e,0,.34*r,0,"feather")),this.root.add(O(.14*r,.08*r,.16*r,oe(e,.08),0,.28*r,-.12*r,"feather"));const o=new Mt;o.position.set(0,.48*r,.12*r),o.add(O(.14*r,.13*r,.13*r,i,0,0,0,"feather")),t==="owl"?(o.add(O(.16*r,.04,.04,oe(i,-.08),0,.08,0,"feather")),Ye(o,0,.02,.07,.045,14725152)):(o.add(O(.04,.03,.1,13934624,0,-.02,.1,"hide")),Ye(o,0,.02,.06,.04,12886048)),this.head=o,this.root.add(o);const a=new Mt;a.position.set(-.12*r,.36*r,0),a.add(O(.28*r,.04,.18*r,n,-.14*r,0,0,"feather"));const c=new Mt;c.position.set(.12*r,.36*r,0),c.add(O(.28*r,.04,.18*r,n,.14*r,0,0,"feather")),this.wings=[a,c],this.root.add(a,c),this.addTail(n,.3*r,-.2*r,.16*r,"feather"),this.bipedLegs(.03,.16*r,13934624,.05,"hide")}buildZombie(){this.root.add(O(.36,.28,.2,3820130,0,1.22,.02,"cloth")),this.root.add(O(.32,.24,.18,oe(3820130,-.06),0,.98,0,"cloth")),this.root.add(O(.28,.14,.16,7178834,0,.8,0,"decay")),this.root.add(O(.16,.12,.1,5071420,.08,1.16,.1,"decay")),this.root.add(O(.1,.1,.1,7178834,0,1.38,.02,"decay"));const r=new Mt;r.position.set(0,1.54,.04),r.add(O(.26,.26,.24,7178834,0,.02,0,"decay")),r.add(O(.22,.08,.16,5071420,0,-.12,.08,"decay")),r.add(O(.18,.04,.08,3811874,0,-.08,.12,"decay")),Ye(r,0,.04,.12,.07,12891274),this.head=r,this.root.add(r);const o=new Mt;o.position.set(-.26,1.3,.08),o.rotation.x=-1.15,o.add(O(.11,.28,.11,3820130,0,-.1,0,"cloth")),o.add(O(.1,.24,.1,7178834,0,-.34,0,"decay")),o.add(O(.09,.08,.1,5071420,0,-.5,.02,"decay"));const a=new Mt;a.position.set(.26,1.3,.08),a.rotation.x=-1.15,a.add(O(.11,.28,.11,3820130,0,-.1,0,"cloth")),a.add(O(.1,.24,.1,7178834,0,-.34,0,"decay")),a.add(O(.09,.08,.1,5071420,0,-.5,.02,"decay")),this.addLimb(o,1,.16),this.addLimb(a,-1,.16),this.bipedLegs(.13,.72,2896704,.12,"cloth")}buildSpider(){this.root.add(O(.4,.22,.46,2761244,0,.34,-.28,"chitin")),this.root.add(O(.28,.1,.34,oe(2761244,.06),0,.24,-.28,"chitin")),this.root.add(O(.3,.18,.28,3813416,0,.32,.12,"chitin"));const n=new Mt;n.position.set(0,.34,.34),n.add(O(.22,.14,.16,2761244,0,0,0,"chitin"));const i=Uh(16718362,{emissive:11145232,emissiveIntensity:.7},"chitin"),r=[[-.07,.04,.09],[.07,.04,.09],[-.1,.08,.07],[.1,.08,.07],[-.04,.09,.08],[.04,.09,.08],[-.11,.02,.06],[.11,.02,.06]];for(const[a,c,l]of r){const h=new zt(new mn(.022,8,8),i);h.position.set(a,c,l),n.add(h)}n.add(O(.035,.1,.035,1709072,-.05,-.08,.1,"chitin")),n.add(O(.035,.1,.035,1709072,.05,-.08,.1,"chitin")),this.head=n,this.root.add(n);const o=[.22,.08,-.08,-.24];for(let a=-1;a<=1;a+=2)for(let c=0;c<4;c++){const l=new Mt;l.position.set(a*.16,.3,o[c]);const h=O(.28,.045,.045,2761244,a*.16,.02,0,"chitin"),d=new Mt;d.position.set(a*.3,0,0),d.add(O(.26,.035,.035,oe(2761244,-.05),a*.12,-.08,0,"chitin")),d.add(O(.03,.1,.03,1709072,a*.24,-.14,0,"chitin")),l.add(h),l.add(d),this.spiderLegs.push(l),this.root.add(l)}}buildRaider(){this.root.add(O(.32,.28,.18,3820088,0,1.16,0,"cloth")),this.root.add(O(.28,.2,.16,oe(3820088,-.05),0,.94,0,"cloth")),this.root.add(O(.22,.12,.14,14209216,0,.78,0,"hide"));const n=new Mt;n.position.set(0,1.48,0),n.add(O(.24,.24,.22,14209216,0,0,0,"hide")),n.add(O(.18,.06,.1,oe(14209216,-.08),0,-.1,.08,"hide")),Ye(n,0,.03,.11,.06,1708556),this.head=n,this.root.add(n);const i=new Mt;i.position.set(-.24,1.26,0),i.add(O(.08,.26,.08,14209216,0,-.12,0,"hide")),i.add(O(.07,.22,.07,oe(14209216,-.05),0,-.34,0,"hide"));const r=new Mt;r.position.set(.24,1.26,.08),r.add(O(.08,.24,.08,14209216,0,-.1,0,"hide")),r.add(O(.07,.2,.07,oe(14209216,-.05),0,-.3,.04,"hide")),r.add(O(.04,.5,.04,7031336,.08,-.1,.18,"bark")),this.addLimb(i,1,.45),this.addLimb(r,-1,.25),this.bipedLegs(.1,.72,14209216,.1,"hide")}buildBomber(){this.glow=Uh(4164154,{emissive:1127185},"hide");const e=new zt(new Ee(.4,.36,.28),this.glow);e.position.set(0,1.02,0),e.castShadow=!0,this.root.add(e);const n=new zt(new Ee(.34,.28,.24),this.glow);n.position.set(0,.72,.02),this.root.add(n);const i=new Mt;i.position.set(0,1.34,.02);const r=new zt(new Ee(.3,.26,.26),this.glow);i.add(r),Ye(i,0,.03,.13,.07,1708556),i.add(O(.14,.05,.04,1710618,0,-.08,.13,"hide")),this.head=i,this.root.add(i),this.quadLegs(.1,.5,oe(4164154,-.1),.14,.12,"hide")}quadLegs(t,e,n,i,r,o="hide"){const a=(c,l,h)=>{const d=new Mt;d.position.set(c,e,l),d.add(O(t,e*.55,t,n,0,-e*.28,0,o)),d.add(O(t*.85,e*.5,t*.85,oe(n,-.05),0,-e*.72,.01,o)),d.add(O(t*1.05,e*.12,t*1.2,oe(n,-.12),0,-e+.02,.03,o)),this.addLimb(d,h,.55)};a(-i,r,1),a(i,r,-1),a(-i,-r,-1),a(i,-r,1)}bipedLegs(t,e,n,i,r="hide"){const o=(a,c)=>{const l=new Mt;l.position.set(a,e,0),l.add(O(t,e*.52,t,n,0,-e*.26,0,r)),l.add(O(t*.9,e*.46,t*.9,oe(n,-.04),0,-e*.72,.01,r)),l.add(O(t*1.05,e*.1,t*1.25,oe(n,-.1),0,-e+.02,.04,r)),this.addLimb(l,c,.6)};o(-i,1),o(i,-1)}}const Ax={zombie:{hp:55,height:1.75,radius:.32,headY:1.5},spider:{hp:32,height:.7,radius:.42,headY:.42},raider:{hp:40,height:1.75,radius:.3,headY:1.5},bomber:{hp:35,height:1.55,radius:.32,headY:1.35},deer:{hp:24,height:1.4,radius:.32,headY:1.25},boar:{hp:28,height:.95,radius:.34,headY:.7},sheep:{hp:20,height:1.05,radius:.32,headY:.8},chicken:{hp:8,height:.55,radius:.18,headY:.45},wolf:{hp:26,height:.95,radius:.3,headY:.74},bear:{hp:48,height:1.25,radius:.42,headY:.95},coyote:{hp:18,height:.82,radius:.26,headY:.64},rattlesnake:{hp:12,height:.28,radius:.22,headY:.16},lizard:{hp:14,height:.32,radius:.22,headY:.2},eagle:{hp:16,height:.7,radius:.24,headY:.52},hawk:{hp:12,height:.58,radius:.2,headY:.44},owl:{hp:12,height:.58,radius:.2,headY:.46},warden:{hp:420,height:2.35,radius:.55,headY:2.05},colossus:{hp:460,height:2.45,radius:.58,headY:2.15}};function Nh(s,t,e){let n=null,i=1/0;for(const r of e){const o=Math.hypot(r.x-s,r.z-t);o<i&&(i=o,n=r)}return n}function Rx(s,t,e,n,i,r,o){const a=i-t,c=r-e,l=o-n,h=Math.hypot(a,c,l),d=s.raycast(t,e,n,a,c,l,h);return!d||d.dist>h-.4}function Px(s,t,e,n,i,r,o,a){if(s.mood==="dead")return null;const c=s.x-s.radius,l=s.x+s.radius,h=s.y,d=s.y+s.height,u=s.z-s.radius,f=s.z+s.radius;let g=0,_=a;const m=[[t,i,c,l],[e,r,h,d],[n,o,u,f]];for(const[T,b,S,L]of m)if(Math.abs(b)<1e-8){if(T<S||T>L)return null}else{let A=(S-T)/b,C=(L-T)/b;if(A>C&&([A,C]=[C,A]),g=Math.max(g,A),_=Math.min(_,C),g>_)return null}const p=e+r*g;return{dist:g,headshot:p>=s.y+s.headY*.82}}class Lx{constructor(){w(this,"mobs",[]);w(this,"group",new Mt);w(this,"nextId",1);w(this,"enabled",!0)}clear(){for(const t of this.mobs)this.group.remove(t.root);this.mobs=[]}spawnWorld(t,e){if(this.clear(),!this.enabled)return;const n=(h,d,u,f=8,g=Ft-9)=>{for(let _=0;_<d;_++){const m=Math.max(1,g-f),p=$s(t,f+(_*17+u*9)%m,8+(_*13+u*5)%60),T=new ds(this.nextId++,h);T.spawn(p.x,p.y,p.z,u),this.mobs.push(T),this.group.add(T.root)}},i=Math.floor(Ft/2)-3,r=Math.floor(Ft/2)+3;n("deer",4,1,8,i),n("boar",3,2,8,i),n("sheep",3,3,8,i),n("chicken",4,4,8,i),n("wolf",3,5,8,i),n("bear",2,6,8,i),n("eagle",2,7,8,i),n("coyote",3,8,r,Ft-9),n("rattlesnake",3,9,r,Ft-9),n("lizard",3,10,r,Ft-9),n("hawk",2,11,r,Ft-9),n("owl",2,12,r,Ft-9);const o=$s(t,18,18),a=new ds(this.nextId++,"warden");a.spawn(o.x,o.y,o.z,30),this.mobs.push(a),this.group.add(a.root);const c=$s(t,Ft-20,he-22),l=new ds(this.nextId++,"colossus");l.spawn(c.x,c.y,c.z,31),this.mobs.push(l),this.group.add(l.root)}boss(t){return this.mobs.find(e=>e.kind===t&&e.mood!=="dead")}spawnNightHostiles(t,e,n){if(!this.enabled)return;const i=n?[["zombie",3],["spider",3],["raider",2],["bomber",1]]:[["zombie",2+e],["spider",1+Math.floor(e/2)],["raider",1+Math.floor(e/2)],["bomber",e>=2?1:0]];for(const[r,o]of i)for(let a=0;a<o;a++){const c=$s(t,10+(e*11+a*7+r.length)%58,6+a*19%66),l=new ds(this.nextId++,r);l.spawn(c.x,c.y,c.z,20+e),l.mood=n?"patrol":"chase",this.mobs.push(l),this.group.add(l.root)}}burnHostiles(){let t=0;for(const e of this.mobs)!e.hostile||e.mood==="dead"||e.kind==="warden"||e.kind==="colossus"||(e.hp=0,e.mood="dead",e.root.visible=!1,t+=1);return t}spawnWave(t,e){const n=[["zombie",2+e],["spider",1+Math.floor(e/2)],["raider",1+Math.floor(e/2)],["bomber",e>=2?1+Math.floor(e/3):0]];for(const[i,r]of n)for(let o=0;o<r;o++){const a=$s(t,10+(e*11+o*7)%58,6+o*19%66),c=new ds(this.nextId++,i);c.spawn(a.x,a.y,a.z,20+e),c.mood="chase",this.mobs.push(c),this.group.add(c.root)}}hear(t,e,n){for(const i of this.mobs)i.hear(t,e,n)}update(t,e,n,i){for(const r of this.mobs)r.update(t,e,n,i,this.mobs)}livingHostiles(){return this.mobs.filter(t=>t.hostile&&t.mood!=="dead"&&t.kind!=="warden"&&t.kind!=="colossus").length}snapshot(){return this.mobs.map(t=>t.serialize())}applySnapshot(t){const e=new Map(this.mobs.map(n=>[n.id,n]));for(const n of t){let i=e.get(n.id);i||(i=new ds(n.id,n.kind),this.mobs.push(i),this.group.add(i.root)),i.applyNet(n)}}}function $s(s,t,e){for(let n=0;n<12;n++){const i=Math.max(4,Math.min(Ft-5,t+n)),r=Math.max(4,Math.min(he-5,e+n*3%7)),o=s.surfaceY(i,r);if(o>2&&o<20)return{x:i+.5,y:o,z:r+.5}}return{x:t+.5,y:s.surfaceY(t,e),z:e+.5}}class Dx{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){const t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){const t=[];for(const e of this._parts)t.push(e);return Ix(t).buffer}}function Ix(s){let t=0;for(const i of s)t+=i.byteLength;const e=new Uint8Array(t);let n=0;for(const i of s){const r=new Uint8Array(i.buffer,i.byteOffset,i.byteLength);e.set(r,n),n+=i.byteLength}return e}function Xd(s){return new kx(s).unpack()}function $d(s){const t=new Ux,e=t.pack(s);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}class kx{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){const t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){const t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){const t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){const t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){const t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){const t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){const t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){const t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);const e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){const e=this.read(t);let n=0,i="",r,o;for(;n<t;)r=e[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(o=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),i+=String.fromCodePoint(o);return this.index+=t,i}unpack_array(t){const e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){const e={};for(let n=0;n<t;n++){const i=this.unpack();e[i]=this.unpack()}return e}unpack_float(){const t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,i=t&8388607|8388608;return(e===0?1:-1)*i*2**(n-23)}unpack_double(){const t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,i=(t>>20&2047)-1023,o=(t&1048575|1048576)*2**(i-20)+e*2**(i-52);return(n===0?1:-1)*o}read(t){const e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}}class Ux{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{const e=t.constructor;if(t instanceof Array){const n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){const n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){const n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){const e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){const e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){const e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");const n=i=>{if(i<e){const r=this.pack(t[i]);return r instanceof Promise?r.then(()=>n(i+1)):n(i+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);const n=Math.floor(Math.log(t)/Math.LN2),i=t/2**n-1,r=Math.floor(i*2**52),o=2**32,a=e<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(t){const e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const i=r=>{if(r<e.length){const o=e[r];if(t.hasOwnProperty(o)){this.pack(o);const a=this.pack(t[o]);if(a instanceof Promise)return a.then(()=>i(r+1))}return i(r+1)}};return i(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){const e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){const e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){const e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Dx,this._textEncoder=new TextEncoder}}let qd=!0,Yd=!0;function Zs(s,t,e){const n=s.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Wi(s,t,e){if(!s.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){$c("Unable to polyfill events");return}const i=s.RTCPeerConnection.prototype,r=i.addEventListener;i.addEventListener=function(a,c){if(a!==t)return r.apply(this,arguments);const l=h=>{const d=e(h);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[a,l])};const o=i.removeEventListener;i.removeEventListener=function(a,c){if(a!==t||!this._eventMap||!this._eventMap[t])return o.apply(this,arguments);if(!this._eventMap[t].has(c))return o.apply(this,arguments);const l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(i,"on"+t,{get(){return this["_on"+t]},set(a){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),a&&this.addEventListener(t,this["_on"+t]=a)},enumerable:!0,configurable:!0})}function Nx(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(qd=s,s?"adapter.js logging disabled":"adapter.js logging enabled")}function Fx(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(Yd=!s,"adapter.js deprecation warnings "+(s?"disabled":"enabled"))}function $c(){if(typeof window=="object"){if(qd)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function qc(s,t){Yd&&console.warn(s+" is deprecated, please use "+t+" instead.")}function Ox(s){const t={browser:null,version:null};if(typeof s>"u"||!s.navigator||!s.navigator.userAgent)return t.browser="Not a browser.",t;const{navigator:e}=s;if(e.userAgentData&&e.userAgentData.brands){const n=e.userAgentData.brands.find(i=>i.brand==="Chromium");if(n){const i=parseInt(n.version,10);if(i>=90)return{browser:"chrome",version:i}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(Zs(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||s.isSecureContext===!1&&s.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(Zs(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(s.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(Zs(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=s.RTCRtpTransceiver&&"currentDirection"in s.RTCRtpTransceiver.prototype,t._safariVersion=Zs(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Fh(s){return Object.prototype.toString.call(s)==="[object Object]"}function jd(s){return Fh(s)?Object.keys(s).reduce(function(t,e){const n=Fh(s[e]),i=n?jd(s[e]):s[e],r=n&&!Object.keys(i).length;return i===void 0||r?t:Object.assign(t,{[e]:i})},{}):s}function dc(s,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?dc(s,s.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(i=>{dc(s,s.get(i),e)})}))}function Oh(s,t,e){const n=e?"outbound-rtp":"inbound-rtp",i=new Map;if(t===null)return i;const r=[];return s.forEach(o=>{o.type==="track"&&o.trackIdentifier===t.id&&r.push(o)}),r.forEach(o=>{s.forEach(a=>{a.type===n&&a.trackId===o.id&&dc(s,a,i)})}),i}const Bh=$c;function Kd(s,t){if(t.version>=64)return;const e=s&&s.navigator;if(!e.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const d=function(u,f){return u?u+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let u={};typeof h.ideal=="number"?(u[d("min",l)]=h.ideal,c.optional.push(u),u={},u[d("max",l)]=h.ideal,c.optional.push(u)):(u[d("",l)]=h.ideal,c.optional.push(u))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=h.exact):["min","max"].forEach(u=>{h[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(u,l)]=h[u])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},i=function(a,c){if(t.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(h,d,u){d in h&&!(u in h)&&(h[u]=h[d],delete h[d])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return e.mediaDevices.enumerateDevices().then(u=>{u=u.filter(g=>g.kind==="videoinput");let f=u.find(g=>d.some(_=>g.label.toLowerCase().includes(_)));return!f&&u.length&&d.includes("back")&&(f=u[u.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),Bh("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Bh("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return t.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){i(a,h=>{e.webkitGetUserMedia(h,c,d=>{l&&l(r(d))})})};if(e.getUserMedia=o.bind(e),e.mediaDevices.getUserMedia){const a=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return i(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Zd(s){s.MediaStream=s.MediaStream||s.webkitMediaStream}function Jd(s,t){if(!(t.version>102))if(typeof s=="object"&&s.RTCPeerConnection&&!("ontrack"in s.RTCPeerConnection.prototype)){Object.defineProperty(s.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const e=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=i=>{i.stream.addEventListener("addtrack",r=>{let o;s.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[i.stream],this.dispatchEvent(a)}),i.stream.getTracks().forEach(r=>{let o;s.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[i.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Wi(s,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function Qd(s){if(typeof s=="object"&&s.RTCPeerConnection&&!("getSenders"in s.RTCPeerConnection.prototype)&&"createDTMFSender"in s.RTCPeerConnection.prototype){const t=function(i,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=i.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:i}};if(!s.RTCPeerConnection.prototype.getSenders){s.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const i=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(a,c){let l=i.apply(this,arguments);return l||(l=t(this,a),this._senders.push(l)),l};const r=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const e=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(t(this,o))})};const n=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof s=="object"&&s.RTCPeerConnection&&"getSenders"in s.RTCPeerConnection.prototype&&"createDTMFSender"in s.RTCPeerConnection.prototype&&s.RTCRtpSender&&!("dtmf"in s.RTCRtpSender.prototype)){const t=s.RTCPeerConnection.prototype.getSenders;s.RTCPeerConnection.prototype.getSenders=function(){const n=t.apply(this,[]);return n.forEach(i=>i._pc=this),n},Object.defineProperty(s.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function tu(s,t){if(t.version>=67||!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender&&s.RTCRtpReceiver))return;if(!("getStats"in s.RTCRtpSender.prototype)){const n=s.RTCPeerConnection.prototype.getSenders;n&&(s.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const i=s.RTCPeerConnection.prototype.addTrack;i&&(s.RTCPeerConnection.prototype.addTrack=function(){const o=i.apply(this,arguments);return o._pc=this,o}),s.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Oh(a,o.track,!0))}}if(!("getStats"in s.RTCRtpReceiver.prototype)){const n=s.RTCPeerConnection.prototype.getReceivers;n&&(s.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Wi(s,"track",i=>(i.receiver._pc=i.srcElement,i)),s.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>Oh(o,r.track,!1))}}if(!("getStats"in s.RTCRtpSender.prototype&&"getStats"in s.RTCRtpReceiver.prototype))return;const e=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof s.MediaStreamTrack){const i=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===i&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===i&&(o?a=!0:o=c),c.track===i)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function eu(s){s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const t=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=t.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const e=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();e.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const i=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),i.apply(this,arguments)}}function nu(s,t){if(!s.RTCPeerConnection)return;if(s.RTCPeerConnection.prototype.addTrack&&t.version>=65)return eu(s);const e=s.RTCPeerConnection.prototype.getLocalStreams;s.RTCPeerConnection.prototype.getLocalStreams=function(){const h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(d=>this._reverseStreams[d.id])};const n=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(d=>{if(this.getSenders().find(f=>f.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const d=new s.MediaStream(h.getTracks());this._streams[h.id]=d,this._reverseStreams[d.id]=h,h=d}n.apply(this,[h])};const i=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},i.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},s.RTCPeerConnection.prototype.addTrack=function(h,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const g=this._streams[d.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new s.MediaStream([h]);this._streams[d.id]=_,this._reverseStreams[_.id]=d,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],g=l._streams[f.id];d=d.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:d})}function o(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],g=l._streams[f.id];d=d.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){const h=s.RTCPeerConnection.prototype[l],d={[l](){const u=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{const _=r(this,g);u[0].apply(null,[_])},g=>{u[1]&&u[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};s.RTCPeerConnection.prototype[l]=d[l]});const a=s.RTCPeerConnection.prototype.setLocalDescription;s.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(s.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(s.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),s.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(_=>h.track===_)&&(u=this._streams[f])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function uc(s,t){!s.RTCPeerConnection&&s.webkitRTCPeerConnection&&(s.RTCPeerConnection=s.webkitRTCPeerConnection),s.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=s.RTCPeerConnection.prototype[e],i={[e](){return arguments[0]=new(e==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};s.RTCPeerConnection.prototype[e]=i[e]})}function iu(s,t){t.version>102||Wi(s,"negotiationneeded",e=>{const n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}const zh=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:iu,shimAddTrackRemoveTrack:nu,shimAddTrackRemoveTrackWithNative:eu,shimGetSendersWithDtmf:Qd,shimGetUserMedia:Kd,shimMediaStream:Zd,shimOnTrack:Jd,shimPeerConnection:uc,shimSenderReceiverGetStats:tu},Symbol.toStringTag,{value:"Module"}));function su(s,t){const e=s&&s.navigator;if(!e.mediaDevices)return;const n=s&&s.MediaStreamTrack;if(e.getUserMedia=function(i,r,o){qc("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(i).then(r,o)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){const i=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),i(o.audio,"autoGainControl","mozAutoGainControl"),i(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return i(a,"mozAutoGainControl","autoGainControl"),i(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),i(a,"autoGainControl","mozAutoGainControl"),i(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Bx(s,t){s.navigator.mediaDevices&&(s.navigator.mediaDevices&&"getDisplayMedia"in s.navigator.mediaDevices||(s.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const i=new DOMException("getDisplayMedia without video constraints is undefined");return i.name="NotFoundError",i.code=8,Promise.reject(i)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,s.navigator.mediaDevices.getUserMedia(n)}))}function ru(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function fc(s,t){typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||(!s.RTCPeerConnection&&s.mozRTCPeerConnection&&(s.RTCPeerConnection=s.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=s.RTCPeerConnection.prototype[e],i={[e](){return arguments[0]=new(e==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};s.RTCPeerConnection.prototype[e]=i[e]}))}function ou(s,t){if(typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||t.version>=151)return;const e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!o)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,d)=>{c.set(d,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(o,a)}}function au(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpSender.prototype)return;const t=s.RTCPeerConnection.prototype.getSenders;t&&(s.RTCPeerConnection.prototype.getSenders=function(){const i=t.apply(this,[]);return i.forEach(r=>r._pc=this),i});const e=s.RTCPeerConnection.prototype.addTrack;e&&(s.RTCPeerConnection.prototype.addTrack=function(){const i=e.apply(this,arguments);return i._pc=this,i}),s.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function cu(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpReceiver.prototype)return;const t=s.RTCPeerConnection.prototype.getReceivers;t&&(s.RTCPeerConnection.prototype.getReceivers=function(){const n=t.apply(this,[]);return n.forEach(i=>i._pc=this),n}),Wi(s,"track",e=>(e.receiver._pc=e.srcElement,e)),s.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function lu(s){!s.RTCPeerConnection||"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(e){qc("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function hu(s){s.DataChannel&&!s.RTCDataChannel&&(s.RTCDataChannel=s.DataChannel)}function du(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;const e=s.RTCPeerConnection.prototype.addTransceiver;e&&(s.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let i=arguments[1]&&arguments[1].sendEncodings;i===void 0&&(i=[]),i=[...i];const r=i.length>0;r&&i.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=e.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=i,a.sendEncodings=i,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function uu(s,t){if(!(typeof s=="object"&&s.RTCRtpSender)||t.version>=110)return;const e=s.RTCRtpSender.prototype.getParameters;e&&(s.RTCRtpSender.prototype.getParameters=function(){const i=e.apply(this,arguments);return"encodings"in i||(i.encodings=[].concat(this.sendEncodings||[{}])),i})}function fu(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;const e=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function pu(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;const e=s.RTCPeerConnection.prototype.createAnswer;s.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}const Hh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:du,shimCreateAnswer:pu,shimCreateOffer:fu,shimGetDisplayMedia:Bx,shimGetParameters:uu,shimGetStats:ou,shimGetUserMedia:su,shimOnTrack:ru,shimPeerConnection:fc,shimRTCDataChannel:hu,shimReceiverGetStats:cu,shimRemoveStream:lu,shimSenderGetStats:au},Symbol.toStringTag,{value:"Module"}));function mu(s){if(!(typeof s!="object"||!s.RTCPeerConnection)){if("getLocalStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in s.RTCPeerConnection.prototype)){const t=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(i=>t.call(this,i,n)),n.getVideoTracks().forEach(i=>t.call(this,i,n))},s.RTCPeerConnection.prototype.addTrack=function(n,...i){return i&&i.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);const i=e.getTracks();this.getSenders().forEach(r=>{i.includes(r.track)&&this.removeTrack(r)})})}}function gu(s){if(!(typeof s!="object"||!s.RTCPeerConnection)&&("getRemoteStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in s.RTCPeerConnection.prototype))){Object.defineProperty(s.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(i=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(i))return;this._remoteStreams.push(i);const r=new Event("addstream");r.stream=i,this.dispatchEvent(r)})})}});const t=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(i){i.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),t.apply(n,arguments)}}}function _u(s){if(typeof s!="object"||!s.RTCPeerConnection)return;const t=s.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,i=t.setLocalDescription,r=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=e.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u},t.createAnswer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=n.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u};let a=function(c,l,h){const d=i.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d};t.setLocalDescription=a,a=function(c,l,h){const d=r.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},t.setRemoteDescription=a,a=function(c,l,h){const d=o.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},t.addIceCandidate=a}function vu(s){const t=s&&s.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){const e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=i=>n(xu(i))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=(function(n,i,r){t.mediaDevices.getUserMedia(n).then(i,r)}).bind(t))}function xu(s){return s&&s.video!==void 0?Object.assign({},s,{video:jd(s.video)}):s}function yu(s){if(!s.RTCPeerConnection)return;const t=s.RTCPeerConnection;s.RTCPeerConnection=function(n,i){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(qc("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new t(n,i)},s.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(s.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function Mu(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Su(s){const t=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const i=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&i?i.direction==="sendrecv"?i.setDirection?i.setDirection("sendonly"):i.direction="sendonly":i.direction==="recvonly"&&(i.setDirection?i.setDirection("inactive"):i.direction="inactive"):n.offerToReceiveAudio===!0&&!i&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function bu(s){typeof s!="object"||s.AudioContext||(s.AudioContext=s.webkitAudioContext)}const Gh=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:bu,shimCallbacksAPI:_u,shimConstraints:xu,shimCreateOfferLegacy:Su,shimGetUserMedia:vu,shimLocalStreamsAPI:mu,shimRTCIceServerUrls:yu,shimRemoteStreamsAPI:gu,shimTrackEventTransceiver:Mu},Symbol.toStringTag,{value:"Module"}));function zx(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var va={exports:{}},Vh;function Hx(){return Vh||(Vh=1,(function(s){const t={};t.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},t.localCName=t.generateIdentifier(),t.splitLines=function(e){return e.trim().split(`
`).map(n=>n.trim())},t.splitSections=function(e){return e.split(`
m=`).map((i,r)=>(r>0?"m="+i:i).trim()+`\r
`)},t.getDescription=function(e){const n=t.splitSections(e);return n&&n[0]},t.getMediaSections=function(e){const n=t.splitSections(e);return n.shift(),n},t.matchPrefix=function(e,n){return t.splitLines(e).filter(i=>i.indexOf(n)===0)},t.parseCandidate=function(e){let n;e.indexOf("a=candidate:")===0?n=e.substring(12).split(" "):n=e.substring(10).split(" ");const i={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":i.relatedAddress=n[r+1];break;case"rport":i.relatedPort=parseInt(n[r+1],10);break;case"tcptype":i.tcpType=n[r+1];break;case"ufrag":i.ufrag=n[r+1],i.usernameFragment=n[r+1];break;default:i[n[r]]===void 0&&(i[n[r]]=n[r+1]);break}return i},t.writeCandidate=function(e){const n=[];n.push(e.foundation);const i=e.component;i==="rtp"?n.push(1):i==="rtcp"?n.push(2):n.push(i),n.push(e.protocol.toUpperCase()),n.push(e.priority),n.push(e.address||e.ip),n.push(e.port);const r=e.type;return n.push("typ"),n.push(r),r!=="host"&&e.relatedAddress&&e.relatedPort!==void 0&&(n.push("raddr"),n.push(e.relatedAddress),n.push("rport"),n.push(e.relatedPort)),e.tcpType&&e.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(n.push("ufrag"),n.push(e.usernameFragment||e.ufrag)),"candidate:"+n.join(" ")},t.parseIceOptions=function(e){return e.substring(14).split(" ")},t.parseRtpMap=function(e){let n=e.substring(9).split(" ");const i={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),i.name=n[0],i.clockRate=parseInt(n[1],10),i.channels=n.length===3?parseInt(n[2],10):1,i.numChannels=i.channels,i},t.writeRtpMap=function(e){let n=e.payloadType;e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType);const i=e.channels||e.numChannels||1;return"a=rtpmap:"+n+" "+e.name+"/"+e.clockRate+(i!==1?"/"+i:"")+`\r
`},t.parseExtmap=function(e){const n=e.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},t.writeExtmap=function(e){return"a=extmap:"+(e.id||e.preferredId)+(e.direction&&e.direction!=="sendrecv"?"/"+e.direction:"")+" "+e.uri+(e.attributes?" "+e.attributes:"")+`\r
`},t.parseFmtp=function(e){const n={},i=e.substring(e.indexOf(" ")+1).split(";");for(let r=0;r<i.length;r++){const[o,...a]=i[r].trim().split("=");n[o.trim()]=a.length?a.join("="):void 0}return n},t.writeFmtp=function(e){let n="",i=e.payloadType;if(e.preferredPayloadType!==void 0&&(i=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){const r=[];Object.keys(e.parameters).forEach(o=>{e.parameters[o]!==void 0?r.push(o+"="+e.parameters[o]):r.push(o)}),n+="a=fmtp:"+i+" "+r.join(";")+`\r
`}return n},t.parseRtcpFb=function(e){const n=e.substring(e.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},t.writeRtcpFb=function(e){let n="",i=e.payloadType;return e.preferredPayloadType!==void 0&&(i=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+i+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},t.parseSsrcMedia=function(e){const n=e.indexOf(" "),i={ssrc:parseInt(e.substring(7,n),10)},r=e.indexOf(":",n);return r>-1?(i.attribute=e.substring(n+1,r),i.value=e.substring(r+1)):i.attribute=e.substring(n+1),i},t.parseSsrcGroup=function(e){const n=e.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(i=>parseInt(i,10))}},t.getMid=function(e){const n=t.matchPrefix(e,"a=mid:")[0];if(n)return n.substring(6)},t.parseFingerprint=function(e){const n=e.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},t.getDtlsParameters=function(e,n){return{role:"auto",fingerprints:t.matchPrefix(e+n,"a=fingerprint:").map(t.parseFingerprint)}},t.writeDtlsParameters=function(e,n){let i="a=setup:"+n+`\r
`;return e.fingerprints.forEach(r=>{i+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),i},t.parseCryptoLine=function(e){const n=e.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},t.writeCryptoLine=function(e){return"a=crypto:"+e.tag+" "+e.cryptoSuite+" "+(typeof e.keyParams=="object"?t.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?" "+e.sessionParams.join(" "):"")+`\r
`},t.parseCryptoKeyParams=function(e){if(e.indexOf("inline:")!==0)return null;const n=e.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},t.writeCryptoKeyParams=function(e){return e.keyMethod+":"+e.keySalt+(e.lifeTime?"|"+e.lifeTime:"")+(e.mkiValue&&e.mkiLength?"|"+e.mkiValue+":"+e.mkiLength:"")},t.getCryptoParameters=function(e,n){return t.matchPrefix(e+n,"a=crypto:").map(t.parseCryptoLine)},t.getIceParameters=function(e,n){const i=t.matchPrefix(e+n,"a=ice-ufrag:")[0],r=t.matchPrefix(e+n,"a=ice-pwd:")[0];return i&&r?{usernameFragment:i.substring(12),password:r.substring(10)}:null},t.writeIceParameters=function(e){let n="a=ice-ufrag:"+e.usernameFragment+`\r
a=ice-pwd:`+e.password+`\r
`;return e.iceLite&&(n+=`a=ice-lite\r
`),n},t.parseRtpParameters=function(e){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=t.splitLines(e)[0].split(" ");n.profile=r[2];for(let a=3;a<r.length;a++){const c=r[a],l=t.matchPrefix(e,"a=rtpmap:"+c+" ")[0];if(l){const h=t.parseRtpMap(l),d=t.matchPrefix(e,"a=fmtp:"+c+" ");switch(h.parameters=d.length?t.parseFmtp(d[0]):{},h.rtcpFeedback=t.matchPrefix(e,"a=rtcp-fb:"+c+" ").map(t.parseRtcpFb),n.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(h.name.toUpperCase());break}}}t.matchPrefix(e,"a=extmap:").forEach(a=>{n.headerExtensions.push(t.parseExtmap(a))});const o=t.matchPrefix(e,"a=rtcp-fb:* ").map(t.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(h=>h.type===c.type&&h.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),n},t.writeRtpDescription=function(e,n){let i="";i+="m="+e+" ",i+=n.codecs.length>0?"9":"0",i+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",i+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,i+=`c=IN IP4 0.0.0.0\r
`,i+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{i+=t.writeRtpMap(o),i+=t.writeFmtp(o),i+=t.writeRtcpFb(o)});let r=0;return n.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(i+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{i+=t.writeExtmap(o)}),i},t.parseRtpEncodingParameters=function(e){const n=[],i=t.parseRtpParameters(e),r=i.fecMechanisms.indexOf("RED")!==-1,o=i.fecMechanisms.indexOf("ULPFEC")!==-1,a=t.matchPrefix(e,"a=ssrc:").map(u=>t.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const h=t.matchPrefix(e,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(g=>parseInt(g,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),i.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let f={ssrc:c,codecPayloadType:parseInt(u.parameters.apt,10)};c&&l&&(f.rtx={ssrc:l}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&c&&n.push({ssrc:c});let d=t.matchPrefix(e,"b=");return d.length&&(d[0].indexOf("b=TIAS:")===0?d=parseInt(d[0].substring(7),10):d[0].indexOf("b=AS:")===0?d=parseInt(d[0].substring(5),10)*1e3*.95-2e3*8:d=void 0,n.forEach(u=>{u.maxBitrate=d})),n},t.parseRtcpParameters=function(e){const n={},i=t.matchPrefix(e,"a=ssrc:").map(a=>t.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];i&&(n.cname=i.value,n.ssrc=i.ssrc);const r=t.matchPrefix(e,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const o=t.matchPrefix(e,"a=rtcp-mux");return n.mux=o.length>0,n},t.writeRtcpParameters=function(e){let n="";return e.reducedSize&&(n+=`a=rtcp-rsize\r
`),e.mux&&(n+=`a=rtcp-mux\r
`),e.ssrc!==void 0&&e.cname&&(n+="a=ssrc:"+e.ssrc+" cname:"+e.cname+`\r
`),n},t.parseMsid=function(e){let n;const i=t.matchPrefix(e,"a=msid:");if(i.length===1)return n=i[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=t.matchPrefix(e,"a=ssrc:").map(o=>t.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},t.parseSctpDescription=function(e){const n=t.parseMLine(e),i=t.matchPrefix(e,"a=max-message-size:");let r;i.length>0&&(r=parseInt(i[0].substring(19),10)),isNaN(r)&&(r=65536);const o=t.matchPrefix(e,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const a=t.matchPrefix(e,"a=sctpmap:");if(a.length>0){const c=a[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},t.writeSctpDescription=function(e,n){let i=[];return e.protocol!=="DTLS/SCTP"?i=["m="+e.kind+" 9 "+e.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:i=["m="+e.kind+" 9 "+e.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&i.push("a=max-message-size:"+n.maxMessageSize+`\r
`),i.join("")},t.generateSessionId=function(){return Math.random().toString().substr(2,22)},t.writeSessionBoilerplate=function(e,n,i){let r;const o=n!==void 0?n:2;return e?r=e:r=t.generateSessionId(),`v=0\r
o=`+(i||"thisisadapterortc")+" "+r+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},t.getDirection=function(e,n){const i=t.splitLines(e);for(let r=0;r<i.length;r++)switch(i[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return i[r].substring(2)}return n?t.getDirection(n):"sendrecv"},t.getKind=function(e){return t.splitLines(e)[0].split(" ")[0].substring(2)},t.isRejected=function(e){return e.split(" ",2)[1]==="0"},t.parseMLine=function(e){const i=t.splitLines(e)[0].substring(2).split(" ");return{kind:i[0],port:parseInt(i[1],10),protocol:i[2],fmt:i.slice(3).join(" ")}},t.parseOLine=function(e){const i=t.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:i[0],sessionId:i[1],sessionVersion:parseInt(i[2],10),netType:i[3],addressType:i[4],address:i[5]}},t.isValidSDP=function(e){if(typeof e!="string"||e.length===0)return!1;const n=t.splitLines(e);for(let i=0;i<n.length;i++)if(n[i].length<2||n[i].charAt(1)!=="=")return!1;return!0},s.exports=t})(va)),va.exports}var Tu=Hx();const Ms=zx(Tu),Gx=Xu({__proto__:null,default:Ms},[Tu]);function Jr(s){if(!s.RTCIceCandidate||s.RTCIceCandidate&&"foundation"in s.RTCIceCandidate.prototype)return;const t=s.RTCIceCandidate;s.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const i=new t(n),r=Ms.parseCandidate(n.candidate);for(const o in r)o in i||Object.defineProperty(i,o,{value:r[o]});return i.toJSON=function(){return{candidate:i.candidate,sdpMid:i.sdpMid,sdpMLineIndex:i.sdpMLineIndex,usernameFragment:i.usernameFragment}},i}return new t(n)},s.RTCIceCandidate.prototype=t.prototype,Wi(s,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new s.RTCIceCandidate(e.candidate),writable:"false"}),e))}function pc(s){!s.RTCIceCandidate||s.RTCIceCandidate&&"relayProtocol"in s.RTCIceCandidate.prototype||Wi(s,"icecandidate",t=>{if(t.candidate){const e=Ms.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Qr(s,t){if(!s.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in s.RTCPeerConnection.prototype||Object.defineProperty(s.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const e=function(a){if(!a||!a.sdp)return!1;const c=Ms.splitSections(a.sdp);return c.shift(),c.some(l=>{const h=Ms.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},i=function(a){let c=65536;return t.browser==="firefox"&&(t.version<57?a===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);const h=Ms.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){const c=n(arguments[0]),l=i(c),h=r(arguments[0],c);let d;l===0&&h===0?d=Number.POSITIVE_INFINITY:l===0||h===0?d=Math.max(l,h):d=Math.min(l,h);const u={};Object.defineProperty(u,"maxMessageSize",{get(){return d}}),this._sctp=u}return o.apply(this,arguments)}}function to(s,t){if(!(s.RTCPeerConnection&&"createDataChannel"in s.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(i,r){const o=i.send;i.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(i.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(i,arguments)}}const n=s.RTCPeerConnection.prototype.createDataChannel;s.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return e(r,this),r},Wi(s,"datachannel",i=>(e(i.channel,i.target),i))}function mc(s){if(!s.RTCPeerConnection||"connectionState"in s.RTCPeerConnection.prototype)return;const t=s.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{const n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=i=>{const r=i.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",i);r.dispatchEvent(o)}return i},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function gc(s,t){if(!s.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;const e=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(i){if(i&&i.sdp&&i.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=i.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);s.RTCSessionDescription&&i instanceof s.RTCSessionDescription?arguments[0]=new s.RTCSessionDescription({type:i.type,sdp:r}):i.sdp=r}return e.apply(this,arguments)}}function eo(s,t){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;const e=s.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(s.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function no(s,t){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;const e=s.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(s.RTCPeerConnection.prototype.setLocalDescription=function(){let i=arguments[0]||{};if(typeof i!="object"||i.type&&i.sdp)return e.apply(this,arguments);if(i={type:i.type,sdp:i.sdp},!i.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":i.type="offer";break;default:i.type="answer";break}return i.sdp||i.type!=="offer"&&i.type!=="answer"?e.apply(this,[i]):(i.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>e.apply(this,[o]))})}const Vx=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:gc,shimAddIceCandidateNullOrEmpty:eo,shimConnectionState:mc,shimMaxMessageSize:Qr,shimParameterlessSetLocalDescription:no,shimRTCIceCandidate:Jr,shimRTCIceCandidateRelayProtocol:pc,shimSendThrowTypeError:to},Symbol.toStringTag,{value:"Module"}));function Wx({window:s}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const e=$c,n=Ox(s),i={browserDetails:n,commonShim:Vx,extractVersion:Zs,disableLog:Nx,disableWarnings:Fx,sdp:Gx};switch(n.browser){case"chrome":if(!zh||!uc||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),i;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),i;e("adapter.js shimming chrome."),i.browserShim=zh,eo(s,n),no(s),Kd(s,n),Zd(s),uc(s,n),Jd(s,n),nu(s,n),Qd(s),tu(s,n),iu(s,n),Jr(s),pc(s),mc(s),Qr(s,n),to(s,n),gc(s,n);break;case"firefox":if(!Hh||!fc||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),i;e("adapter.js shimming firefox."),i.browserShim=Hh,eo(s,n),no(s),su(s,n),fc(s,n),ou(s,n),ru(s),lu(s),au(s),cu(s),hu(s),du(s,n),uu(s,n),fu(s,n),pu(s,n),Jr(s),mc(s),Qr(s,n),to(s,n);break;case"safari":if(!Gh||!t.shimSafari)return e("Safari shim is not included in this adapter release."),i;e("adapter.js shimming safari."),i.browserShim=Gh,eo(s,n),no(s),yu(s),Su(s),_u(s),mu(s),gu(s),Mu(s),vu(s),bu(s),Jr(s),pc(s),Qr(s,n),to(s,n),gc(s,n);break;default:e("Unsupported browser!");break}return i}const Wh=Wx({window:typeof window>"u"?void 0:window});function Xi(s,t,e,n){Object.defineProperty(s,t,{get:e,set:n,enumerable:!0,configurable:!0})}class Eu{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{const e=[],n=t.byteLength,i=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=t.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:i};e.push(l),o=a,r++}return this._dataCount++,e}}}function Xx(s){let t=0;for(const i of s)t+=i.byteLength;const e=new Uint8Array(t);let n=0;for(const i of s)e.set(i,n),n+=i.byteLength;return e}const xa=Wh.default||Wh,qs=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const s=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(s)?s==="chrome"?t>=this.minChromeVersion:s==="firefox"?t>=this.minFirefoxVersion:s==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return xa.browserDetails.browser}getVersion(){return xa.browserDetails.version||0}isUnifiedPlanSupported(){const s=this.getBrowser(),t=xa.browserDetails.version||0;if(s==="chrome"&&t<this.minChromeVersion)return!1;if(s==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},$x=s=>!s||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(s),wu=()=>Math.random().toString(36).slice(2),Xh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class qx extends Eu{noop(){}blobToArrayBuffer(t,e){const n=new FileReader;return n.onload=function(i){i.target&&e(i.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Xh,this.browser=qs.getBrowser(),this.browserVersion=qs.getVersion(),this.pack=$d,this.unpack=Xd,this.supports=(function(){const e={browser:qs.isBrowserSupported(),webRTC:qs.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(Xh),e.audioVideo=!0;let i;try{i=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!i.ordered;try{i.binaryType="blob",e.binaryBlob=!qs.isIOS}catch{}}catch{}finally{i&&i.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=$x,this.randomToken=wu}}const en=new qx,Yx="PeerJS: ";class jx{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){const n=[Yx,...e];for(const i in n)n[i]instanceof Error&&(n[i]="("+n[i].name+") "+n[i].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var xt=new jx,Yc={},Kx=Object.prototype.hasOwnProperty,Ze="~";function nr(){}Object.create&&(nr.prototype=Object.create(null),new nr().__proto__||(Ze=!1));function Zx(s,t,e){this.fn=s,this.context=t,this.once=e||!1}function Cu(s,t,e,n,i){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new Zx(e,n||s,i),o=Ze?Ze+t:t;return s._events[o]?s._events[o].fn?s._events[o]=[s._events[o],r]:s._events[o].push(r):(s._events[o]=r,s._eventsCount++),s}function io(s,t){--s._eventsCount===0?s._events=new nr:delete s._events[t]}function Xe(){this._events=new nr,this._eventsCount=0}Xe.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)Kx.call(e,n)&&t.push(Ze?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};Xe.prototype.listeners=function(t){var e=Ze?Ze+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var i=0,r=n.length,o=new Array(r);i<r;i++)o[i]=n[i].fn;return o};Xe.prototype.listenerCount=function(t){var e=Ze?Ze+t:t,n=this._events[e];return n?n.fn?1:n.length:0};Xe.prototype.emit=function(t,e,n,i,r,o){var a=Ze?Ze+t:t;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,d;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,i),!0;case 5:return c.fn.call(c.context,e,n,i,r),!0;case 6:return c.fn.call(c.context,e,n,i,r,o),!0}for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c.fn.apply(c.context,h)}else{var u=c.length,f;for(d=0;d<u;d++)switch(c[d].once&&this.removeListener(t,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,e);break;case 3:c[d].fn.call(c[d].context,e,n);break;case 4:c[d].fn.call(c[d].context,e,n,i);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[d].fn.apply(c[d].context,h)}}return!0};Xe.prototype.on=function(t,e,n){return Cu(this,t,e,n,!1)};Xe.prototype.once=function(t,e,n){return Cu(this,t,e,n,!0)};Xe.prototype.removeListener=function(t,e,n,i){var r=Ze?Ze+t:t;if(!this._events[r])return this;if(!e)return io(this,r),this;var o=this._events[r];if(o.fn)o.fn===e&&(!i||o.once)&&(!n||o.context===n)&&io(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==e||i&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:io(this,r)}return this};Xe.prototype.removeAllListeners=function(t){var e;return t?(e=Ze?Ze+t:t,this._events[e]&&io(this,e)):(this._events=new nr,this._eventsCount=0),this};Xe.prototype.off=Xe.prototype.removeListener;Xe.prototype.addListener=Xe.prototype.on;Xe.prefixed=Ze;Xe.EventEmitter=Xe;Yc=Xe;var $i={};Xi($i,"ConnectionType",()=>yi);Xi($i,"PeerErrorType",()=>Ae);Xi($i,"BaseConnectionErrorType",()=>_c);Xi($i,"DataConnectionErrorType",()=>jc);Xi($i,"SerializationType",()=>wo);Xi($i,"SocketEventType",()=>mi);Xi($i,"ServerMessageType",()=>Ve);var yi=(function(s){return s.Data="data",s.Media="media",s})({}),Ae=(function(s){return s.BrowserIncompatible="browser-incompatible",s.Disconnected="disconnected",s.InvalidID="invalid-id",s.InvalidKey="invalid-key",s.Network="network",s.PeerUnavailable="peer-unavailable",s.SslUnavailable="ssl-unavailable",s.ServerError="server-error",s.SocketError="socket-error",s.SocketClosed="socket-closed",s.UnavailableID="unavailable-id",s.WebRTC="webrtc",s})({}),_c=(function(s){return s.NegotiationFailed="negotiation-failed",s.ConnectionClosed="connection-closed",s})({}),jc=(function(s){return s.NotOpenYet="not-open-yet",s.MessageToBig="message-too-big",s})({}),wo=(function(s){return s.Binary="binary",s.BinaryUTF8="binary-utf8",s.JSON="json",s.None="raw",s})({}),mi=(function(s){return s.Message="message",s.Disconnected="disconnected",s.Error="error",s.Close="close",s})({}),Ve=(function(s){return s.Heartbeat="HEARTBEAT",s.Candidate="CANDIDATE",s.Offer="OFFER",s.Answer="ANSWER",s.Open="OPEN",s.Error="ERROR",s.IdTaken="ID-TAKEN",s.InvalidKey="INVALID-KEY",s.Leave="LEAVE",s.Expire="EXPIRE",s})({});const Au="1.5.5";class Jx extends Yc.EventEmitter{constructor(t,e,n,i,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=t?"wss://":"ws://";this._baseUrl=a+e+":"+n+i+"peerjs?key="+r}start(t,e){this._id=t;const n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Au),this._disconnected=!1,this._socket.onmessage=i=>{let r;try{r=JSON.parse(i.data),xt.log("Server message received:",r)}catch{xt.log("Invalid server message",i.data);return}this.emit(mi.Message,r)},this._socket.onclose=i=>{this._disconnected||(xt.log("Socket closed.",i),this._cleanup(),this._disconnected=!0,this.emit(mi.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),xt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){xt.log("Cannot send heartbeat, because socket closed");return}const t=JSON.stringify({type:Ve.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const t=[...this._messagesQueue];this._messagesQueue=[];for(const e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(mi.Error,"Invalid message");return}if(!this._wsOpen())return;const e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class Ru{constructor(t){this.connection=t}startConnection(t){const e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===yi.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){const n=this.connection,i={ordered:!!t.reliable},r=e.createDataChannel(n.label,i);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){xt.log("Creating RTCPeerConnection.");const t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){const e=this.connection.peer,n=this.connection.connectionId,i=this.connection.type,r=this.connection.provider;xt.log("Listening for ICE candidates."),t.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(xt.log(`Received ICE candidates for ${e}:`,o.candidate),r.socket.send({type:Ve.Candidate,payload:{candidate:o.candidate,type:i,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":xt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(_c.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":xt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(_c.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":xt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},xt.log("Listening for data channel"),t.ondatachannel=o=>{xt.log("Received data channel");const a=o.channel;r.getConnection(e,n)._initializeDataChannel(a)},xt.log("Listening for remote stream"),t.ontrack=o=>{xt.log("Received remote stream");const a=o.streams[0],c=r.getConnection(e,n);if(c.type===yi.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){xt.log("Cleaning up PeerConnection to "+this.connection.peer);const t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};const e=t.signalingState!=="closed";let n=!1;const i=this.connection.dataChannel;i&&(n=!!i.readyState&&i.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createOffer(this.connection.options.constraints);xt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),xt.log("Set localDescription:",n,`for:${this.connection.peer}`);let i={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===yi.Data){const r=this.connection;i={...i,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:Ve.Offer,payload:i,dst:this.connection.peer})}catch(i){i!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Ae.WebRTC,i),xt.log("Failed to setLocalDescription, ",i))}}catch(n){e.emitError(Ae.WebRTC,n),xt.log("Failed to createOffer, ",n)}}async _makeAnswer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createAnswer();xt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),xt.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:Ve.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(i){e.emitError(Ae.WebRTC,i),xt.log("Failed to setLocalDescription, ",i)}}catch(n){e.emitError(Ae.WebRTC,n),xt.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);const n=this.connection.peerConnection,i=this.connection.provider;xt.log("Setting remote description",e);const r=this;try{await n.setRemoteDescription(e),xt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(o){i.emitError(Ae.WebRTC,o),xt.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(t){xt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),xt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Ae.WebRTC,e),xt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(xt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return xt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){xt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}}class Pu extends Yc.EventEmitter{emitError(t,e){xt.error("Error:",e),this.emit("error",new Qx(`${t}`,e))}}class Qx extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}}class Lu extends Pu{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}}var xc;const Qs=class Qs extends Lu{get type(){return yi.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Qs.ID_PREFIX+en.randomToken(),this._negotiator=new Ru(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{xt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{xt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){xt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){const e=t.type,n=t.payload;switch(t.type){case Ve.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case Ve.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:xt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){xt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});const n=this.provider._getMessages(this.connectionId);for(const i of n)this.handleMessage(i);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};xc=new WeakMap,Ns(Qs,xc,Qs.ID_PREFIX="mc_");let vo=Qs;class ty{constructor(t){this._options=t}_buildRequest(t){const e=this._options.secure?"https":"http",{host:n,port:i,path:r,key:o}=this._options,a=new URL(`${e}://${n}:${i}${r}${o}/${t}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Au),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){xt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==en.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{const t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===en.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw xt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}}var yc,Mc;const Oi=class Oi extends Lu{get type(){return yi.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||Oi.ID_PREFIX+wu(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Ru(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{xt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{xt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{xt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(jc.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){const e=t.payload;switch(t.type){case Ve.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case Ve.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:xt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};yc=new WeakMap,Mc=new WeakMap,Ns(Oi,yc,Oi.ID_PREFIX="dc_"),Ns(Oi,Mc,Oi.MAX_BUFFERED_AMOUNT=8388608);let xo=Oi;class Kc extends xo{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>xo.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return xt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class ya extends Kc{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new Eu,this.serialization=wo.Binary,this._chunkedData={}}_handleDataMessage({data:t}){const e=Xd(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){const e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];const i=Xx(n.data);this._handleDataMessage({data:i})}}_send(t,e){const n=$d(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){const e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){const e=this.chunker.chunk(t);xt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(const n of e)this.send(n,!0)}}class ey extends Kc{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=wo.None}}class ny extends Kc{_handleDataMessage({data:t}){const e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){const n=this.encoder.encode(this.stringify(t));if(n.byteLength>=en.chunkedMTU){this.emitError(jc.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=wo.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var Sc;const tr=class tr extends Pu{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const t=Object.create(null);for(const[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:ey,json:ny,binary:ya,"binary-utf8":ya,default:ya},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:en.CLOUD_HOST,port:en.CLOUD_PORT,path:"/",key:tr.DEFAULT_KEY,token:en.randomToken(),config:en.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==en.CLOUD_HOST?this._options.secure=en.isSecure():this._options.host==en.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&xt.setLogFunction(this._options.logFunction),xt.logLevel=this._options.debug||0,this._api=new ty(e),this._socket=this._createServerConnection(),!en.supports.audioVideo&&!en.supports.data){this._delayedAbort(Ae.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!en.validateId(n)){this._delayedAbort(Ae.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(i=>this._initialize(i)).catch(i=>this._abort(Ae.ServerError,i))}_createServerConnection(){const t=new Jx(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(mi.Message,e=>{this._handleMessage(e)}),t.on(mi.Error,e=>{this._abort(Ae.SocketError,e)}),t.on(mi.Disconnected,()=>{this.disconnected||(this.emitError(Ae.Network,"Lost connection to server."),this.disconnect())}),t.on(mi.Close,()=>{this.disconnected||this._abort(Ae.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){const e=t.type,n=t.payload,i=t.src;switch(e){case Ve.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Ve.Error:this._abort(Ae.ServerError,n.msg);break;case Ve.IdTaken:this._abort(Ae.UnavailableID,`ID "${this.id}" is taken`);break;case Ve.InvalidKey:this._abort(Ae.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Ve.Leave:xt.log(`Received leave message from ${i}`),this._cleanupPeer(i),this._connections.delete(i);break;case Ve.Expire:this.emitError(Ae.PeerUnavailable,`Could not connect to peer ${i}`);break;case Ve.Offer:{const r=n.connectionId;let o=this.getConnection(i,r);if(o&&(o.close(),xt.warn(`Offer received for existing Connection ID:${r}`)),n.type===yi.Media){const c=new vo(i,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(i,o),this.emit("call",c)}else if(n.type===yi.Data){const c=new this._serializers[n.serialization](i,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(i,o),this.emit("connection",c)}else{xt.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!n){xt.warn(`You received a malformed message from ${i} of type ${e}`);return}const r=n.connectionId,o=this.getConnection(i,r);o&&o.peerConnection?o.handleMessage(t):r?this._storeMessage(r,t):xt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){const e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){xt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ae.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){xt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ae.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){xt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const i=new vo(t,this,{...n,_stream:e});return this._addConnection(t,i),i}_addConnection(t,e){xt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){const e=this._connections.get(t.peer);if(e){const n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){const n=this._connections.get(t);if(!n)return null;for(const i of n)if(i.connectionId===e)return i;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){xt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(xt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){const e=this._connections.get(t);if(e)for(const n of e)n.close()}disconnect(){if(this.disconnected)return;const t=this.id;xt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)xt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)xt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Ae.ServerError,e))}};Sc=new WeakMap,Ns(tr,Sc,tr.DEFAULT_KEY="peerjs");let vc=tr;var $h=vc;class iy{constructor(){w(this,"role","offline");w(this,"code","");w(this,"connected",!1);w(this,"onMessage",null);w(this,"onStatus",null);w(this,"peer",null);w(this,"conn",null);w(this,"ws",null)}async host(t,e){if(this.role="host",this.code=t,e){await this.connectRelay(e,t,"host");return}await this.openPeer(ul+t.toLowerCase()),this.peer.on("connection",n=>this.bindConn(n)),this.status(`Hosting room ${t}. Waiting for player 2…`)}async join(t,e){if(this.role="guest",this.code=t,e){await this.connectRelay(e,t,"guest");return}await this.openPeer();const n=this.peer.connect(ul+t.toLowerCase(),{reliable:!0});this.bindConn(n),this.status(`Joining room ${t}…`)}send(t){var e;(e=this.conn)!=null&&e.open&&this.conn.send(t),this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify({type:"msg",data:t}))}close(){var t,e,n;(t=this.conn)==null||t.close(),(e=this.peer)==null||e.destroy(),(n=this.ws)==null||n.close(),this.conn=null,this.peer=null,this.ws=null,this.connected=!1,this.role="offline"}status(t){var e;(e=this.onStatus)==null||e.call(this,t)}openPeer(t){return new Promise((e,n)=>{const i=t?new $h(t):new $h;this.peer=i;const r=window.setTimeout(()=>n(new Error("PeerJS timed out")),12e3);i.on("open",()=>{window.clearTimeout(r),e()}),i.on("error",o=>{window.clearTimeout(r),this.status(`Network error: ${o.message}`),n(o)})})}bindConn(t){this.conn=t,t.on("open",()=>{var e;this.connected=!0,this.status("Player connected."),(e=this.onMessage)==null||e.call(this,{t:"peer-open"})}),t.on("data",e=>{var n;(n=this.onMessage)==null||n.call(this,e)}),t.on("close",()=>{var e;this.connected=!1,this.status("Peer disconnected."),(e=this.onMessage)==null||e.call(this,{t:"peer-close"})})}connectRelay(t,e,n){return new Promise((i,r)=>{const o=new WebSocket(t);this.ws=o,o.onopen=()=>{o.send(JSON.stringify({type:"join",room:e,role:n})),this.status(`Relay ${n} in ${e}`),i()},o.onerror=()=>r(new Error("Relay connection failed")),o.onmessage=a=>{var c,l;try{const h=JSON.parse(String(a.data));h.type==="ready"?(this.connected=!0,(c=this.onMessage)==null||c.call(this,{t:"peer-open"})):h.type==="msg"&&h.data?(l=this.onMessage)==null||l.call(this,h.data):h.type==="status"&&h.text&&this.status(h.text)}catch{}},o.onclose=()=>{var a;this.connected=!1,(a=this.onMessage)==null||a.call(this,{t:"peer-close"})}})}}function sy(){const s="ABCDEFGHJKLMNPQRSTUVWXYZ";let t="";for(let e=0;e<4;e++)t+=s[Math.floor(Math.random()*s.length)];return t}function Me(s,t,e){return new sn({color:s,metalness:t,roughness:e,envMapIntensity:.9})}function yo(s,t,e,n,i){const r=new zt(s,t);return r.position.set(e,n,i),r.castShadow=!1,r}function Tt(s,t,e,n,i,r,o){return yo(new Ee(s,t,e),n,i,r,o)}function bn(s,t,e,n,i,r){const o=yo(new Uc(s,s,t,10),e,n,i,r);return o.rotation.x=Math.PI/2,o}class ry{constructor(t,e){w(this,"root",new Mt);w(this,"weapons",[]);w(this,"fists");w(this,"blockMesh");w(this,"flash");w(this,"flashLight");w(this,"pump",null);w(this,"bob",0);w(this,"kick",0);w(this,"reloadT",0);w(this,"pumpT",0);w(this,"atlas");w(this,"armDown",!1);w(this,"held",0);w(this,"sleeveMats",[]);w(this,"gloveMats",[]);w(this,"skinMap",null);w(this,"skin",Gd());w(this,"playerSkin",Wc());w(this,"ghillie","none");this.atlas=e,t.add(this.root),this.root.position.set(.28,-.28,-.45),this.fists=this.makeFists(),this.root.add(this.fists),this.weapons=[this.makeShotgun(),this.makeAR(),this.makeLMG(),this.makeSniper(),this.makeGrenade()];for(const i of this.weapons)this.addWeaponArms(i),this.root.add(i);const n=new Ee(.18,.18,.18);this.blockMesh=new zt(n,new sn({map:e.texture,roughness:.8})),this.blockMesh.visible=!1,this.root.add(this.blockMesh),this.flash=new zt(new ar(.16,.16),new Jn({color:16773552,transparent:!0,opacity:0,depthWrite:!1})),this.flash.position.set(.02,.03,-.72),this.root.add(this.flash),this.flashLight=new uo(16765065,0,4),this.flashLight.position.set(.02,.03,-.7),this.root.add(this.flashLight),this.applySkin(this.skin),this.applyPlayerSkin(this.playerSkin),this.setSlot(0)}makeFists(){const t=new Mt,e=Me(13010498,.02,.62),n=Me(4016696,.04,.78);return this.gloveMats.push(e),this.sleeveMats.push(n),t.add(Tt(.09,.08,.16,e,.08,-.06,-.08)),t.add(Tt(.08,.07,.1,e,.08,-.05,-.2)),t.add(Tt(.1,.09,.12,n,.08,-.07,.04)),t.add(Tt(.08,.07,.14,e,-.06,-.1,-.02)),t.add(Tt(.07,.16,.07,n,.1,-.16,.1)),t.add(Tt(.07,.16,.07,n,-.08,-.18,.08)),t}addWeaponArms(t){const e=Me(13010498,.02,.62),n=Me(4016696,.04,.78);this.gloveMats.push(e),this.sleeveMats.push(n),t.add(Tt(.07,.07,.12,e,.07,-.08,.02)),t.add(Tt(.08,.18,.08,n,.1,-.18,.12)),t.add(Tt(.06,.06,.1,e,-.05,-.1,-.04)),t.add(Tt(.07,.16,.07,n,-.08,-.18,.08))}applyPlayerSkin(t){if(this.playerSkin=t,this.ghillie!=="none")return;const e=vx(t),n=xx(t),i=new Set;for(const r of this.sleeveMats)r.map&&i.add(r.map),r.map=e,r.color.set(16777215),r.roughness=.78,r.needsUpdate=!0;for(const r of this.gloveMats)r.map&&i.add(r.map),r.map=n,r.color.set(16777215),r.roughness=.62,r.needsUpdate=!0;for(const r of i)r!==e&&r!==n&&r.dispose()}applySkin(t){this.skin=t,this.skinMap&&this.skinMap.dispose(),this.skinMap=Mx(t);const e=Sx(t);for(const n of this.weapons)n.traverse(i=>{const o=i.material;!o||!o.isMeshStandardMaterial||this.sleeveMats.includes(o)||this.gloveMats.includes(o)||o.transparent&&o.opacity<.9||(o.map=this.skinMap,o.color.set(t.primary),o.metalness=e.metalness,o.roughness=e.roughness,o.needsUpdate=!0)})}setGhillie(t){if(this.ghillie===t)return;if(this.ghillie=t,t==="none"){this.applyPlayerSkin(this.playerSkin);return}const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=t==="forest"?"#3d4a28":"#b08958",r=t==="forest"?"#6a7a38":"#d2b07a",o=t==="forest"?"#24301c":"#7a5a32";n.fillStyle=i,n.fillRect(0,0,128,128);for(let c=0;c<46;c++)n.fillStyle=c%2?r:o,n.beginPath(),n.ellipse(c*19%128,c*31%128,10+c%6,5+c%4,c*.3,0,Math.PI*2),n.fill();const a=new Is(e);a.colorSpace=Re,a.wrapS=Qn,a.wrapT=Qn,a.repeat.set(2,2);for(const c of[...this.gloveMats,...this.sleeveMats])c.map=a,c.color.set(t==="forest"?9083480:13808778),c.roughness=.9,c.metalness=.02,c.needsUpdate=!0}makeAR(){const t=new Mt,e=Me(3817542,.82,.32),n=Me(1842978,.7,.4),i=Me(2764328,.08,.62),r=Me(5913378,.04,.7);t.add(Tt(.055,.07,.28,e,0,.01,-.08)),t.add(Tt(.05,.055,.16,n,0,-.02,.02)),t.add(Tt(.048,.012,.26,n,0,.055,-.1));for(let l=0;l<6;l++)t.add(Tt(.05,.01,.012,e,0,.064,-.2+l*.035));t.add(Tt(.046,.046,.2,i,0,0,-.32));for(let l=0;l<4;l++)t.add(Tt(.05,.008,.03,n,0,.02,-.38+l*.04));t.add(bn(.012,.22,e,0,.012,-.52)),t.add(bn(.018,.05,n,0,.012,-.66)),t.add(Tt(.028,.09,.05,i,0,-.08,0));const o=Tt(.03,.12,.055,n,0,-.09,-.1);o.rotation.x=.25,t.add(o),t.add(Tt(.04,.045,.14,r,0,-.01,.18)),t.add(Tt(.05,.07,.03,i,0,-.01,.27)),t.add(Tt(.012,.02,.04,e,.03,.03,-.02)),t.add(Tt(.034,.034,.05,n,0,.09,-.08));const a=new zt(new ho(.014,12),new sn({color:8964328,metalness:.2,roughness:.08,transparent:!0,opacity:.55}));a.position.set(0,.09,-.106),t.add(a);const c=new zt(new mn(.004,8,8),new Jn({color:16724016}));return c.position.set(0,.09,-.1),t.add(c),t.add(Tt(.01,.012,.03,e,.028,.02,.04)),t}makeShotgun(){const t=new Mt,e=Me(2765112,.88,.28),n=Me(2369580,.45,.5),i=Me(6964004,.05,.66);t.add(Tt(.05,.06,.22,n,0,0,-.02)),t.add(bn(.014,.42,e,0,.018,-.34)),t.add(bn(.011,.36,e,0,-.012,-.3)),this.pump=new Mt;const r=Tt(.046,.04,.14,i,0,-.012,-.28);this.pump.add(r);for(let o=0;o<5;o++)this.pump.add(Tt(.05,.006,.01,Me(3811352,.04,.7),0,-.012,-.33+o*.022));t.add(this.pump),t.add(Tt(.008,.016,.01,e,0,.04,-.52)),t.add(Tt(.03,.012,.02,e,0,.038,-.08)),t.add(Tt(.028,.08,.045,i,0,-.07,.04)),t.add(Tt(.042,.05,.16,i,0,-.01,.18));for(let o=0;o<4;o++)t.add(bn(.008,.03,Me(11745834,.2,.45),.032,-.01,-.02+o*.028));return t}makeLMG(){const t=new Mt,e=Me(3817800,.84,.3),n=Me(1777186,.55,.42),i=Me(2896680,.1,.6);t.add(Tt(.06,.07,.32,e,0,.01,-.08)),t.add(Tt(.05,.05,.22,n,0,0,-.34)),t.add(bn(.013,.28,e,0,.014,-.56)),t.add(bn(.02,.05,n,0,.014,-.72)),t.add(Tt(.07,.08,.12,n,0,-.07,-.06)),t.add(Tt(.055,.1,.08,i,0,-.1,-.02)),t.add(Tt(.03,.08,.045,i,0,-.08,.06)),t.add(Tt(.045,.05,.16,i,0,-.005,.2)),t.add(Tt(.012,.03,.08,e,0,.055,-.12)),t.add(Tt(.05,.01,.16,e,0,-.02,-.42));const r=Tt(.008,.09,.008,e,-.025,-.06,-.5),o=Tt(.008,.09,.008,e,.025,-.06,-.5);return r.rotation.x=.5,o.rotation.x=.5,t.add(r),t.add(o),t}makeSniper(){const t=new Mt,e=Me(4870488,.86,.3),n=Me(2896936,.25,.55),i=Me(4863008,.04,.68);t.add(Tt(.046,.055,.34,n,0,0,-.08)),t.add(bn(.011,.46,e,0,.01,-.48));for(let c=0;c<5;c++)t.add(Tt(.004,.004,.4,Me(2764852,.8,.35),Math.cos(c)*.01,.01+Math.sin(c)*.01,-.48));t.add(bn(.02,.06,e,0,.01,-.74)),t.add(Tt(.03,.012,.05,e,0,.01,-.74)),t.add(bn(.022,.16,Me(1711130,.6,.35),0,.07,-.12)),t.add(Tt(.05,.012,.02,e,0,.045,-.06)),t.add(Tt(.05,.012,.02,e,0,.045,-.18));const r=new zt(new ho(.018,14),new sn({color:10474734,metalness:.35,roughness:.05,transparent:!0,opacity:.7}));r.position.set(0,.07,-.202),t.add(r);const o=r.clone();o.position.z=-.038,t.add(o),t.add(Tt(.012,.012,.05,e,.03,.02,-.02)),t.add(Tt(.008,.03,.008,e,.04,0,-.02)),t.add(Tt(.05,.06,.2,i,0,-.015,.2)),t.add(Tt(.046,.025,.1,i,0,.03,.16)),t.add(Tt(.026,.08,.04,n,0,-.07,.04));const a=new Mt;return a.add(Tt(.008,.08,.008,e,-.02,-.05,-.4)),a.add(Tt(.008,.08,.008,e,.02,-.05,-.4)),a.rotation.x=.4,t.add(a),t}makeGrenade(){const t=new Mt,e=Me(4150064,.15,.72),n=Me(9277832,.75,.34),i=yo(new mn(.055,14,12),e,0,-.02,-.08);t.add(i),t.add(bn(.016,.03,n,0,.04,-.08)),t.add(Tt(.012,.05,.01,n,.02,.03,-.08));const r=yo(new Nc(.016,.003,6,12),n,.03,.055,-.08);return t.add(r),t.add(Tt(.008,.06,.018,n,-.01,.02,-.05)),t}setSlot(t,e=!0){this.held=t;const n=t>=1&&t<=5?t-1:-1;this.fists.visible=t===0||n>=0&&!e;for(let r=0;r<this.weapons.length;r++)this.weapons[r].visible=n===r&&e;const i=t>=6;if(this.blockMesh.visible=i,i){const r=cc[t-6];r!==void 0&&this.applyBlockUV(nn(r).tiles.side)}this.flash.visible=t>=1&&t<=3&&e}applyBlockUV(t){const e=this.atlas.tileUV(t===tt.tntSide?tt.tntSide:t),i=this.blockMesh.geometry.getAttribute("uv");for(let r=0;r<6;r++){const o=r*4;i.setXY(o,e.u0,e.v1),i.setXY(o+1,e.u1,e.v1),i.setXY(o+2,e.u0,e.v0),i.setXY(o+3,e.u1,e.v0)}i.needsUpdate=!0}punch(){this.kick=1,this.held===1&&(this.pumpT=1),this.flash.material.opacity=this.held>=1&&this.held<=4?1:0,this.flashLight.intensity=this.held>=1&&this.held<=4?2.4:0}startReload(){this.reloadT=1}setArm(t){this.armDown=t}update(t,e,n,i,r=0,o=0){this.bob+=t*(e?n?14:9:2.2),this.kick=Math.max(0,this.kick-t*8),this.reloadT=Math.max(0,this.reloadT-t*(o>0?.7:1.4)),this.pumpT=Math.max(0,this.pumpT-t*3.2);const a=this.flash.material;a.opacity=Math.max(0,a.opacity-t*14),this.flashLight.intensity=Math.max(0,this.flashLight.intensity-t*16),this.pump&&(this.pump.position.z=Math.sin(this.pumpT*Math.PI)*.08);const c=Math.sin(this.bob*.55)*.004,l=Math.sin(this.bob)*(e?.018:.005)+r+c,h=Math.cos(this.bob*.5)*(e?.012:.003)+Math.sin(this.bob*1.7)*o;this.root.position.set(.28+h,-.28+l-this.kick*.045-this.reloadT*.12,-.45+this.kick*.09),this.root.rotation.set(-this.kick*.28-this.reloadT*.6,this.reloadT*.4+o,this.kick*.08),this.root.visible=!i,this.armDown&&(this.root.position.y-=.22,this.root.rotation.z+=.55)}}function Ii(s,t=.62,e=.28){return new sn({color:s,roughness:t,metalness:e,envMapIntensity:.55})}function Ge(s,t,e,n,i,r,o){const a=new zt(new Ee(s,t,e),n);return a.position.set(i,r,o),a.castShadow=!0,a.receiveShadow=!0,a}class oy{constructor(t,e){w(this,"group",new Mt);w(this,"world");w(this,"scene");w(this,"smokes",[]);w(this,"embers",[]);w(this,"tracers",[]);w(this,"flashes",[]);w(this,"flashCd",.4);w(this,"emberCd",0);w(this,"smokeCd",0);w(this,"pan",0);w(this,"smokeSources",[]);w(this,"flashPosts",[]);this.world=t,this.scene=e,this.carveCraters(),this.buildBarricades(),this.buildSilhouettes(),this.buildFlashes(),e.add(this.group)}update(t,e){this.pan+=t*.045;const n=this.pan,i=34+Math.sin(n)*11,r=24+Math.cos(n*.72)*7.5,o=15.4+Math.sin(n*.55)*.85;if(e.position.set(i,o,r),e.lookAt(42+Math.sin(n*.35)*3,11.2,41+Math.cos(n*.28)*2.4),e.fov=58,e.updateProjectionMatrix(),this.smokeCd-=t,this.smokeCd<=0){this.smokeCd=.18;for(const a of this.smokeSources)this.spawnSmoke(a.x,a.y,a.z)}if(this.emberCd-=t,this.emberCd<=0){this.emberCd=.08;const a=this.smokeSources[Math.floor(Math.random()*this.smokeSources.length)];this.spawnEmber(a.x,a.y+.4,a.z)}for(let a=this.smokes.length-1;a>=0;a--){const c=this.smokes[a];c.life-=t,c.y+=c.vy*t,c.x+=Math.sin(c.life*1.4+c.drift)*t*.35,c.z+=Math.cos(c.life*1.1+c.drift)*t*.22;const l=1-c.life/c.maxLife;c.mesh.position.set(c.x,c.y,c.z),c.mesh.scale.setScalar(.7+l*2.4),c.mesh.material.opacity=Math.max(0,.34*(1-l)),c.life<=0&&(this.group.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),this.smokes.splice(a,1))}for(let a=this.embers.length-1;a>=0;a--){const c=this.embers[a];c.life-=t,c.vy+=.35*t,c.x+=c.vx*t,c.y+=c.vy*t,c.z+=c.vz*t,c.mesh.position.set(c.x,c.y,c.z),c.mesh.material.opacity=Math.max(0,c.life*1.6),c.life<=0&&(this.group.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh.material.dispose(),this.embers.splice(a,1))}this.flashCd-=t,this.flashCd<=0&&(this.flashCd=.28+Math.random()*.85,this.fireBurst());for(const a of this.flashes)a.light.intensity=Math.max(0,a.light.intensity-t*18),a.mesh.material.opacity=Math.max(0,a.mesh.material.opacity-t*10);for(let a=this.tracers.length-1;a>=0;a--){this.tracers[a].life-=t;const c=this.tracers[a].line.material;c.opacity=Math.max(0,this.tracers[a].life*8),this.tracers[a].life<=0&&(this.group.remove(this.tracers[a].line),this.tracers[a].line.geometry.dispose(),c.dispose(),this.tracers.splice(a,1))}}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{const e=t;e.geometry&&e.geometry.dispose();const n=e.material;Array.isArray(n)?n.forEach(i=>i.dispose()):n&&n.dispose()}),this.smokes=[],this.embers=[],this.tracers=[],this.flashes=[]}carveCraters(){const t=[[36,38],[44,34],[48,46],[31,47],[52,39]];for(const[e,n]of t){const i=this.world.surfaceY(e,n)-1;for(let o=-2;o<=2;o++)for(let a=-2;a<=2;a++){const c=Math.hypot(a,o);if(c>2.2)continue;const l=e+a,h=n+o;this.world.inBounds(l,i,h)&&(this.world.set(l,i+1,h,Kt,!0),c<1.2?this.world.set(l,i,h,Kt,!0):(this.world.get(l,i,h)===vi||this.world.get(l,i,h)===Kn)&&this.world.set(l,i,h,bi,!0))}const r=this.world.surfaceY(e,n);this.smokeSources.push({x:e+.5,y:r+.3,z:n+.5})}this.world.markAllDirty(),this.world.rebuildDirty()}buildBarricades(){const t=Ii(9073480,.88,.04),e=Ii(6965802,.78,.06),n=Ii(3817800,.42,.62),i=(o,a,c,l)=>{const h=new Mt,d=this.world.surfaceY(Math.floor(o),Math.floor(a));for(let u=0;u<l;u++)for(let f=0;f<4;f++)h.add(Ge(.72,.28,.38,t,(f-1.5)*.7,.16+u*.28,u%2*.06));h.position.set(o,d,a),h.rotation.y=c,this.group.add(h)};i(33.5,36.2,.2,3),i(46.8,37.4,-.35,3),i(39.2,48.5,1.2,2),i(50.4,44.1,.8,2);const r=(o,a,c)=>{const l=new Mt,h=this.world.surfaceY(Math.floor(o),Math.floor(a));l.add(Ge(2.6,1.15,.16,e,0,.58,0)),l.add(Ge(.12,1.35,.12,n,-1.15,.68,0)),l.add(Ge(.12,1.35,.12,n,1.15,.68,0)),l.position.set(o,h,a),l.rotation.y=c,this.group.add(l)};r(37.4,33.2,.15),r(45.6,49.2,-.4)}buildSilhouettes(){const t=Ii(1778216,.38,.72),e=Ii(2761756,.8,.08),n=new sn({color:1120284,roughness:.18,metalness:.85,emissive:3809800,emissiveIntensity:.35}),i=(o,a,c,l=1)=>{const h=new Mt,d=this.world.surfaceY(Math.floor(o),Math.floor(a));h.add(Ge(.46*l,.7*l,.28*l,t,0,1.08*l,0)),h.add(Ge(.34*l,.32*l,.34*l,t,0,1.58*l,0)),h.add(Ge(.28*l,.08*l,.08*l,n,0,1.58*l,-.16*l)),h.add(Ge(.16*l,.7*l,.16*l,e,-.14*l,.36*l,0)),h.add(Ge(.16*l,.7*l,.16*l,e,.14*l,.36*l,0)),h.add(Ge(.14*l,.55*l,.14*l,t,-.34*l,1.08*l,0)),h.add(Ge(.14*l,.55*l,.14*l,t,.34*l,1.08*l,-.08*l)),h.add(Ge(.08*l,.08*l,.7*l,Ii(2896696,.3,.8),.28*l,1.12*l,-.42*l)),h.position.set(o,d,a),h.rotation.y=c,this.group.add(h)};i(35.2,35.4,.6),i(34.1,37.1,.35),i(47.6,36.6,-2.4),i(49.1,38.2,-2.1),i(40.4,49.4,3,1.05),i(51.2,43.2,-1.6);const r=(o,a,c,l,h)=>{const d=new Mt,u=this.world.surfaceY(Math.floor(o),Math.floor(a)),f=Ii(1316892,.5,.45);d.add(Ge(h,l*.55,h*.55,f,0,l*.42,0)),d.add(Ge(h*.55,l*.28,h*.5,f,0,l*.82,0)),d.add(Ge(h*.22,l*.42,h*.22,f,-h*.42,l*.28,0)),d.add(Ge(h*.22,l*.42,h*.22,f,h*.42,l*.28,0)),d.position.set(o,u,a),d.rotation.y=c,this.group.add(d)};r(28.5,42.5,.9,3.4,1.5),r(56.2,40.8,-1.1,3.8,1.7)}buildFlashes(){const t=[[35.4,35.6],[47.8,36.8],[40.6,49.2],[51,43.4]];for(const[e,n]of t){const i=this.world.surfaceY(Math.floor(e),Math.floor(n))+1.25,r=new uo(16765065,0,10);r.position.set(e,i,n);const o=new zt(new mn(.12,8,8),new Jn({color:16773552,transparent:!0,opacity:0,depthWrite:!1}));o.position.set(e,i,n),this.group.add(r),this.group.add(o),this.flashes.push({light:r,mesh:o,x:e,y:i,z:n}),this.flashPosts.push({x:e,y:i,z:n})}}spawnSmoke(t,e,n){if(this.smokes.length>48)return;const i=new zt(new mn(.55,8,8),new Jn({color:6971992,transparent:!0,opacity:.32,depthWrite:!1}));i.position.set(t,e,n),this.group.add(i),this.smokes.push({mesh:i,x:t+(Math.random()-.5)*.6,y:e,z:n+(Math.random()-.5)*.6,vy:.55+Math.random()*.45,life:2.8+Math.random()*1.6,maxLife:4.2,drift:Math.random()*6})}spawnEmber(t,e,n){if(this.embers.length>40)return;const i=new zt(new mn(.045,6,6),new Jn({color:16757082,transparent:!0,opacity:.9,depthWrite:!1}));this.group.add(i),this.embers.push({mesh:i,x:t+(Math.random()-.5)*.8,y:e,z:n+(Math.random()-.5)*.8,vx:(Math.random()-.5)*.7,vy:.6+Math.random()*.8,vz:(Math.random()-.5)*.7,life:.7+Math.random()*.8})}fireBurst(){if(this.flashes.length===0)return;const t=Math.floor(Math.random()*this.flashes.length),e=this.flashes[t];e.light.intensity=4.5+Math.random()*2,e.mesh.material.opacity=1;const n=this.flashPosts[(t+1+Math.floor(Math.random()*(this.flashPosts.length-1)))%this.flashPosts.length],i=new I(e.x,e.y,e.z),r=new I(n.x+(Math.random()-.5)*1.4,n.y+(Math.random()-.4)*.6,n.z+(Math.random()-.5)*1.4),o=new $e().setFromPoints([i,r]),a=new kc(o,new ao({color:16769162,transparent:!0,opacity:.9}));this.group.add(a),this.tracers.push({line:a,life:.09+Math.random()*.05})}}function ay(s,t,e,n,i,r,o,a,c,l,h,d,u){let f=0,g=u;const _=[[s,n,o,l],[t,i,a,h],[e,r,c,d]];for(const[m,p,T,b]of _)if(Math.abs(p)<1e-8){if(m<T||m>b)return null}else{let S=(T-m)/p,L=(b-m)/p;if(S>L&&([S,L]=[L,S]),f=Math.max(f,S),g=Math.min(g,L),f>g)return null}return f}class cy{constructor(t,e){w(this,"renderer");w(this,"scene",new mp);w(this,"camera");w(this,"world");w(this,"atlas");w(this,"input");w(this,"audio");w(this,"hud");w(this,"net",null);w(this,"canvas");w(this,"view");w(this,"highlight");w(this,"remoteMesh");w(this,"mobs",new Lx);w(this,"arena",null);w(this,"local");w(this,"remote",null);w(this,"weapons",Dh());w(this,"blocks",[0,0,0,0]);w(this,"inventory",wh());w(this,"armor",Th());w(this,"owned",[!0,!1,!1,!1,!1,!1]);w(this,"hasBed",!1);w(this,"craftOpen",!1);w(this,"craftLatch",!1);w(this,"sleepLatch",!1);w(this,"toast","");w(this,"toastT",0);w(this,"sleepFade",0);w(this,"sleeping",0);w(this,"dayTime",18);w(this,"nightSpawned",!1);w(this,"bedSpawn",null);w(this,"punchCd",0);w(this,"hunger",100);w(this,"eatLatch",!1);w(this,"starveAcc",0);w(this,"jumped",!1);w(this,"crouched",!1);w(this,"sprinting",!1);w(this,"hasGhillie",!1);w(this,"skin",Gd());w(this,"playerSkin",Wc());w(this,"remoteSkin",null);w(this,"titleBattle",null);w(this,"sun",new Ep(16773576,1.35));w(this,"hemi",new Sp(14150911,7178821,.72));w(this,"grenades",[]);w(this,"tracers",[]);w(this,"pickups",[]);w(this,"arrows",[]);w(this,"particles",[]);w(this,"primedTnt",[]);w(this,"falling",[]);w(this,"blockDamage",new Map);w(this,"feed",[]);w(this,"hitmarker","none");w(this,"hitT",0);w(this,"breaking",0);w(this,"breakTarget","");w(this,"scoped",!1);w(this,"playing",!1);w(this,"preview",!0);w(this,"mode","solo");w(this,"mobsOn",!0);w(this,"seed",1);w(this,"wave",0);w(this,"waveDelay",0);w(this,"matchOver",!1);w(this,"sendAcc",0);w(this,"mobAcc",0);w(this,"clock",new Cp);w(this,"previewT",0);w(this,"onEnd",null);w(this,"mobAudio",new Map);w(this,"wildlifeCd",{woodsDeer:2.5,wolf:6,bear:9,eagle:4,snake:11,lizard:14,coyote:17,hawk:13,owl:16});w(this,"clouds",new Mt);w(this,"muzzleLight",new uo(16769162,0,10));w(this,"blastLight",new uo(16755285,0,18));w(this,"blood",0);w(this,"hWas",!1);w(this,"healing",!1);w(this,"healElapsed",0);w(this,"healTotal",0);w(this,"healStartHealth",Tn);w(this,"healStartLimbs",Ks());w(this,"remoteParts",{});w(this,"limpT",0);w(this,"shakeAmp",0);w(this,"shakeTime",0);w(this,"shakeDur",.01);w(this,"lastDt",.016);w(this,"healLatched",!1);w(this,"blocky",[]);this.audio=e,this.canvas=document.createElement("canvas"),t.appendChild(this.canvas),this.renderer=new hv({canvas:this.canvas,antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=Re,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jh,this.renderer.toneMapping=Kh,this.renderer.toneMappingExposure=1.05,this.camera=new cn(75,window.innerWidth/window.innerHeight,.05,240),this.scene.background=new Ht(9357552),this.scene.fog=new Dc(12048366,62,175),this.scene.add(this.hemi),this.sun.position.set(28,64,18),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=4,this.sun.shadow.camera.far=140,this.sun.shadow.camera.left=-55,this.sun.shadow.camera.right=55,this.sun.shadow.camera.top=55,this.sun.shadow.camera.bottom=-55,this.sun.shadow.bias=-8e-4,this.sun.target.position.set(40,8,40),this.scene.add(this.sun),this.scene.add(this.sun.target),this.buildSky(),this.buildClouds(),this.scene.add(this.clouds),this.muzzleLight.castShadow=!1,this.camera.add(this.muzzleLight),this.muzzleLight.position.set(.2,-.1,-.6),this.scene.add(this.blastLight),this.atlas=Zv(),this.world=new tx(this.atlas),this.scene.add(this.world.group),this.scene.add(this.mobs.group),this.view=new ry(this.camera,this.atlas),this.scene.add(this.camera);const n=new xp(new Ee(1.01,1.01,1.01));this.highlight=new vp(n,new ao({color:1118481})),this.highlight.visible=!1,this.scene.add(this.highlight),this.remoteMesh=this.makeSoldier(12860460),this.remoteMesh.visible=!1,this.scene.add(this.remoteMesh),this.input=new Ex(this.canvas),this.hud=new Tx(t,this.atlas,Jv()),this.hud.onCraft=i=>this.craftRecipe(i),this.hud.onSkin=i=>this.applyWeaponSkin(i),this.hud.onPlayerSkin=i=>this.setPlayerSkin(i),this.view.applySkin(this.skin),this.view.applyPlayerSkin(this.playerSkin),Ws(this.remoteMesh,this.playerSkin),this.hud.setVisible(!1),this.local=this.makeActor("local","You",Xn),this.rebuildWorld(1),this.camera.position.set(40,28,8),window.addEventListener("resize",()=>this.resize()),this.canvas.addEventListener("click",()=>{this.playing&&this.local.alive&&this.input.requestLock()})}setEndHandler(t){this.onEnd=t}startPreview(){this.preview=!0,this.playing=!1,this.hud.setVisible(!1),this.clearTitleBattle(),this.rebuildWorld(7),this.dayTime=En+10,this.titleBattle=new oy(this.world,this.scene)}startMatch(t){this.mode=t.mode,this.mobsOn=t.mobs,this.seed=t.seed,this.preview=!1,this.playing=!0,this.matchOver=!1,this.wave=0,this.waveDelay=1.5,this.weapons=Dh(),this.inventory=wh(),this.armor=Th(),this.owned=[!0,!1,!1,!1,!1,!1],this.hasBed=!1,this.hasGhillie=!1,this.bedSpawn=null,this.craftOpen=!1,this.dayTime=18,this.nightSpawned=!1,this.sleeping=0,this.sleepFade=0,this.hunger=100,this.starveAcc=0,this.crouched=!1,this.view.setGhillie("none"),this.view.applySkin(this.skin),this.view.applyPlayerSkin(this.playerSkin),this.sendPlayerSkin(),this.clearTitleBattle(),this.syncBlocks(),this.feed=[],this.clearDynamic(),this.rebuildWorld(t.seed),this.local=this.makeActor("local","You",t.localTeam),this.spawnActor(this.local),t.mode!=="solo"?(this.remote=this.makeActor("remote","Rival",t.localTeam===Xn?dl:Xn),t.mode==="coop"&&(this.remote.team=Xn),this.spawnActor(this.remote),this.remoteMesh.visible=!0,Ws(this.remoteMesh,this.remoteSkin??this.playerSkin)):(this.remote=null,this.remoteMesh.visible=!1),this.mobs.enabled=t.mobs,t.mobs?this.mobs.spawnWorld(this.world,t.mode==="pvp"):this.mobs.clear(),this.spawnPads(),this.hud.setVisible(!0),this.view.setSlot(0,!0),this.showToast("Gather wood, stone, iron, sulfur, fur, and meat. Press E to craft."),this.input.requestLock(),this.audio.play("pickup",.4),this.audio.startAmbience(),this.blood=0,this.healing=!1,this.shakeAmp=0,this.shakeTime=0,this.wildlifeCd={woodsDeer:2.5,wolf:6,bear:9,eagle:4,snake:11,lizard:14,coyote:17,hawk:13,owl:16}}attachNet(t){this.net=t,t.onMessage=e=>this.onNet(e)}rematch(){var t;(!this.net||this.net.role!=="guest")&&(this.startMatch({mode:this.mode,seed:(this.seed+17)%1e4,mobs:this.mobsOn,localTeam:this.local.team}),(t=this.net)==null||t.send({t:"start",seed:this.seed,mode:this.mode,mobs:this.mobsOn}))}tick(){const t=Math.min(.05,this.clock.getDelta());this.preview?this.updatePreview(t):this.playing&&this.updatePlay(t),this.updateClouds(t),this.audio.tickAmbience(t),this.audio.setBiomeMix(us(this.playing?this.local.x:this.camera.position.x)),this.updateAtmosphere(t),this.muzzleLight.intensity=Math.max(0,this.muzzleLight.intensity-t*18),this.blastLight.intensity=Math.max(0,this.blastLight.intensity-t*10),this.world.rebuildDirty(),this.renderer.render(this.scene,this.camera),this.input.endFrame()}resize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}rebuildWorld(t){this.arena=wv(this.world,t)}makeActor(t,e,n){return{id:t,name:e,team:n,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,health:Tn,alive:!0,onGround:!1,slot:0,kills:0,deaths:0,respawn:0,limbs:Ks()}}spawnActor(t){const e=t.id==="local"&&this.bedSpawn?{...this.bedSpawn,yaw:Math.random()*Math.PI*2}:this.findSafeSpawn();t.x=e.x,t.y=e.y,t.z=e.z,t.yaw=e.yaw,t.pitch=0,t.vx=t.vy=t.vz=0,t.health=Tn,t.alive=!0,t.respawn=0,t.limbs=Ks(),t.slot=0,t.id==="local"&&(this.hunger=Math.max(this.hunger,70),this.starveAcc=0)}makeSoldier(t){const e=new Mt,n=(i,r,o,a,c,l,h,d)=>{const u=new zt(new Ee(r,o,a),new sn({color:c,roughness:.8}));u.position.set(l,h,d),u.castShadow=!0,u.receiveShadow=!0,u.name=i,e.add(u),this.remoteParts[i]=u};return n("torso",.5,.7,.28,t,0,1.05,0),n("head",.38,.38,.38,13010498,0,1.55,0),n("leftLeg",.18,.7,.18,2830390,-.16,.35,0),n("rightLeg",.18,.7,.18,2830390,.16,.35,0),n("leftArm",.16,.55,.16,t,-.36,1.05,0),n("rightArm",.16,.55,.16,t,.36,1.05,0),e}buildSky(){const t=new mn(190,24,16),e=[],n=t.getAttribute("position");for(let r=0;r<n.count;r++){const o=n.getY(r)/190,a=Math.max(0,Math.min(1,o*.5+.5)),c=new Ht().setRGB(.55+a*.25,.72+a*.16,.88+a*.1);o<.05&&c.setRGB(.72,.82,.7),e.push(c.r,c.g,c.b)}t.setAttribute("color",new de(e,3));const i=new zt(t,new Jn({vertexColors:!0,side:Ke,fog:!1}));this.scene.add(i)}buildClouds(){const t=new as({color:16054267});for(let e=0;e<14;e++){const n=new Mt,i=3+e%3;for(let r=0;r<i;r++){const o=new zt(new Ee(4+r%2,1.4,3+(r+e)%2),t);o.position.set(r*2.4,r%2*.4,r%3*1.2),n.add(o)}n.position.set(e*17%90-5,30+e%4,e*23%90-5),this.clouds.add(n)}}updateClouds(t){for(const e of this.clouds.children)e.position.x+=t*1.4,e.position.x>95&&(e.position.x=-12)}updatePreview(t){this.previewT+=t*.12,this.view.root.visible=!1,this.titleBattle?this.titleBattle.update(t,this.camera):(this.camera.position.set(40+Math.cos(this.previewT)*34,24,40+Math.sin(this.previewT)*34),this.camera.lookAt(40,12,40))}updatePlay(t){var e;this.view.root.visible=!0,this.hitT=Math.max(0,this.hitT-t),this.hitT<=0&&(this.hitmarker="none"),this.blood=Math.max(this.injuryBlood(),this.blood-t*.35),this.updateHeal(t),this.weapons.cooldown=Math.max(0,this.weapons.cooldown-t),this.weapons.reloading>0&&(this.weapons.reloading-=t,this.weapons.reloading<=0&&this.finishReload()),this.local.alive?(this.updateSurvival(t),!this.craftOpen&&this.sleeping<=0&&(this.updateLook(),this.updateMove(t),this.updateHotbar(),this.updateCombat(t))):(this.local.respawn-=t,this.local.respawn<=0&&(this.spawnActor(this.local),this.hunger=70,(e=this.net)==null||e.send({t:"respawn"}))),this.lastDt=t,this.updateCamera(),this.updateRemote(t),this.updateGrenades(t),this.updateArrows(t),this.updateTracers(t),this.updateParticles(t),this.updateFalling(t),this.updatePickups(t),this.updateTnt(t),this.updateMobs(t),this.updateMobAudio(t),this.updateWildlifeAudio(t),this.updateWaves(t),this.updateHighlight(),this.netTick(t),this.hud.update({health:this.local.health,hunger:this.hunger,slot:this.local.slot,weapons:this.weapons,blocks:this.blocks,owned:this.owned,scoped:this.scoped,hitmarker:this.hitmarker,breaking:this.breaking,kills:this.local.kills,deaths:this.local.deaths,feed:this.feed,scoreboard:this.scoreRows(),showBoard:this.input.down("Tab"),alive:this.local.alive,respawnIn:this.local.respawn,objective:this.objectiveText(),biome:ef(this.local.x),ammoLabel:"",limbs:this.local.limbs,blood:this.blood,healing:this.healing,healProgress:this.healTotal>0?this.healElapsed/this.healTotal:0,healRemaining:Math.max(0,this.healTotal-this.healElapsed),inventory:this.inventory,armor:this.armor,phase:Di(this.dayTime).phase,craftOpen:this.craftOpen,toast:this.toastT>0?this.toast:"",sleepFade:this.sleepFade,hasBed:this.hasBed,stealth:this.hasGhillie,crouched:this.crouched,skin:this.skin,playerSkin:this.playerSkin,...this.bossHud()}),this.checkEnd()}injuryBlood(){return Math.max(0,(Tn-this.local.health)/Tn)*.62}beginHeal(){const t=ux(this.local.health,this.local.limbs);t<=.02||(this.healing=!0,this.healElapsed=0,this.healTotal=t,this.healStartHealth=this.local.health,this.healStartLimbs=hx(this.local.limbs))}updateHeal(t){const e=this.input.down("KeyH");if(e&&!this.hWas&&this.local.alive&&(this.healLatched?(this.healLatched=!1,this.healing=!1):this.beginHeal()),!e&&this.hWas&&(this.healing&&this.healElapsed<.25?this.healLatched=!0:this.healLatched||(this.healing=!1)),this.hWas=e,!(this.local.alive&&this.healing&&(e||this.healLatched)))return;this.healElapsed+=t;const i=Math.min(1,this.healElapsed/Math.max(.001,this.healTotal));this.local.health=this.healStartHealth+(Tn-this.healStartHealth)*i,this.local.limbs=fx(this.healStartLimbs,i),this.blood=Math.max(0,this.injuryBlood()*(1-i)),i>=1&&(this.local.health=Tn,this.local.limbs=Ks(),this.healing=!1,this.healLatched=!1,this.blood=0)}updateLook(){if(!this.input.locked)return;const{dx:t,dy:e}=this.input.consumeMouse(),n=this.scoped?7e-4:.0022,i=Vn(this.local.limbs.rightArm)?.004:this.local.limbs.rightArm<40?.0015:0;this.local.yaw-=t*n+Math.sin(performance.now()/180)*i,this.local.pitch-=e*n+Math.cos(performance.now()/210)*i,this.local.pitch=Math.max(-1.45,Math.min(1.45,this.local.pitch))}updateMove(t){const e=Vn(this.local.limbs.leftLeg)||Vn(this.local.limbs.rightLeg),n=this.local.limbs.leftLeg<40||this.local.limbs.rightLeg<40;this.crouched=this.input.down("ControlLeft")||this.input.down("ControlRight")||this.input.down("KeyC");const i=!this.crouched&&this.hunger>0&&!e&&(this.input.down("ShiftLeft")||this.input.down("ShiftRight"));this.sprinting=i;const r=(i?Yu:qu)*(this.crouched?.48:1)*(this.scoped?.45:1)*(e?.52:n?.78:1);this.camera.rotation.order="YXZ",this.camera.rotation.y=this.local.yaw,this.camera.rotation.x=this.local.pitch,this.camera.rotation.z=0,this.camera.updateMatrixWorld();const o=this.camera.getWorldDirection(new I);o.y=0,o.lengthSq()<1e-8?o.set(-Math.sin(this.local.yaw),0,-Math.cos(this.local.yaw)):o.normalize();const a=new I().crossVectors(o,new I(0,1,0)).normalize(),c=new I;this.input.down("KeyW")&&c.add(o),this.input.down("KeyS")&&c.sub(o),this.input.down("KeyA")&&c.sub(a),this.input.down("KeyD")&&c.add(a);const l=c.length();l>0&&c.multiplyScalar(r/l),this.local.vx=c.x,this.local.vz=c.z,this.input.down("Space")&&this.local.onGround&&!this.crouched&&(this.local.vy=ju,this.local.onGround=!1,this.jumped=!0,this.audio.play("jump",.5)),this.local.vy-=Ma*t;const h=this.world.collideAABB(this.local.x,this.local.y,this.local.z,$u/2,this.crouched?1.25:ll,this.local.vx,this.local.vy,this.local.vz,t);this.local.x=h.x,this.local.y=h.y,this.local.z=h.z,this.local.vx=h.vx,this.local.vy=h.vy,this.local.vz=h.vz,this.local.onGround=h.onGround,i&&l>0&&this.mobs.hear(this.local.x,this.local.z,this.hasGhillie?4:8)}updateHotbar(){for(let e=0;e<9;e++)(this.input.down(`Digit${e+1}`)||this.input.down(`Numpad${e+1}`))&&this.selectSlot(e);(this.input.down("Digit0")||this.input.down("Numpad0"))&&this.selectSlot(9);const t=this.input.consumeWheel();t&&this.selectSlot((this.local.slot+(t>0?1:9))%10),this.input.down("KeyR")&&this.weapons.reloading<=0&&this.startReload()}selectSlot(t){if(t>=1&&t<=5&&!this.owned[t]){this.showToast(t===3?"Heavy LMG is a Forest Warden boss drop":t===4?"Sniper Rifle is a Canyon Juggernaut boss drop":"Craft this weapon first");return}this.local.slot=t,this.view.setSlot(t,t<1||t>5||this.owned[t]),this.scoped=!1,this.camera.fov=75,this.camera.updateProjectionMatrix()}updateCombat(t){const e=this.local.slot,n=e>=6,i=this.lookDir(),r=this.eye();if(this.punchCd=Math.max(0,this.punchCd-t),e===4&&this.input.rightPressed&&this.owned[4]&&(this.scoped=!this.scoped,this.camera.fov=this.scoped?22:75,this.camera.updateProjectionMatrix()),n)this.input.left?this.tryBreak(t,r,i):(this.breaking=0,this.breakTarget=""),this.input.rightPressed&&this.tryPlace(r,i);else if(e===0||!this.owned[e])this.input.left?this.tryBreak(t,r,i):(this.breaking=0,this.breakTarget=""),this.input.leftPressed&&this.tryPunch(r,i);else{this.input.left||(this.breaking=0,this.breakTarget="");const o=this.gunIndex(e);(Pn[o].auto?this.input.left:this.input.leftPressed)&&this.tryFire(r,i)}}tryFire(t,e){var o;const n=this.gunIndex();if(n<0||!this.owned[this.local.slot])return;const i=Pn[n];if(this.weapons.cooldown>0||this.weapons.reloading>0)return;if(n===3){if(this.weapons.grenades<=0)return;this.weapons.grenades-=1,this.weapons.cooldown=1/i.fireRate,this.throwGrenade(t,e),this.view.punch();return}if(this.weapons.mag[n]<=0){this.startReload();return}this.weapons.mag[n]-=1,this.weapons.cooldown=1/i.fireRate,this.view.punch(),this.muzzleLight.intensity=3.4,this.audio.duckAmbience(.55,.35),this.local.pitch+=i.recoil;const r=n===1?"shotgun_shot":n===2?"sniper_shot":"ar_shot";this.audio.play(r),this.mobs.hear(this.local.x,this.local.z,this.hasGhillie?12:28),(o=this.net)==null||o.send({t:"shot",x:t.x,y:t.y,z:t.z,dx:e.x,dy:e.y,dz:e.z,w:n});for(let a=0;a<i.pellets;a++){const c=e.clone();c.x+=(Math.random()-.5)*i.spread*(this.scoped?.15:1),c.y+=(Math.random()-.5)*i.spread*(this.scoped?.15:1),c.z+=(Math.random()-.5)*i.spread*(this.scoped?.15:1),c.normalize(),this.hitscan(t,c,i.range,i.damage,i.headMult,!0)}}hitscan(t,e,n,i,r,o){var f,g;const a=this.world.raycast(t.x,t.y,t.z,e.x,e.y,e.z,n);let c=a?a.dist:n,l=a?"block":"none",h=-1,d=!1;if((f=this.remote)!=null&&f.alive&&o){const _=ay(t.x,t.y,t.z,e.x,e.y,e.z,this.remote.x-.3,this.remote.y,this.remote.z-.3,this.remote.x+.3,this.remote.y+1.8,this.remote.z+.3,c);_!==null&&this.canHurt(this.remote)&&(c=_,l="remote",d=t.y+e.y*_>this.remote.y+1.45)}for(const _ of this.mobs.mobs){const m=Px(_,t.x,t.y,t.z,e.x,e.y,e.z,c);m&&(c=m.dist,l="mob",h=_.id,d=m.headshot)}const u=t.clone().add(e.clone().multiplyScalar(c));if(this.spawnTracer(t,u),l==="block"&&a)a.id===fi?this.primeTnt(a.x,a.y,a.z):this.damageBlock(a.x,a.y,a.z,a.id,i),this.burst(a.x+.5,a.y+.5,a.z+.5,8947848,3);else if(l==="remote"&&this.remote){const _=i*(d?r:1),m=t.y+e.y*c,p=(this.remote.x-t.x)*Math.cos(this.local.yaw)-(this.remote.z-t.z)*Math.sin(this.local.yaw);this.damageRemote(_,d,Rh(m,this.remote.y,d,p))}else if(l==="mob"){const _=this.mobs.mobs.find(m=>m.id===h);if(_){const m=_.hit(i*(d?r:1),this.local.x,this.local.z,d);this.markHit(m,d),(g=this.net)==null||g.send({t:"mobhit",id:_.id,dmg:i,head:d,x:this.local.x,z:this.local.z}),m&&this.onMobKilled(_)}}}canHurt(t){return this.mode==="coop"?!1:t.team!==this.local.team}damageRemote(t,e,n="torso"){var i,r;this.remote&&(this.markHit(!1,e),(i=this.net)==null||i.send({t:"hit",dmg:t,head:e,part:n}),((r=this.net)==null?void 0:r.role)!=="guest"&&this.applyDamage(this.remote,t,this.local.name,e,n))}applyDamage(t,e,n,i,r=i?"head":"torso"){var o;if(t.alive){if(t.id==="local"){const a=sx(this.armor,r,e);e=a.damage,a.broke&&this.showToast("Armor piece broke")}t.health-=e,da(t.limbs,r,e),t.id==="local"&&(this.audio.play("hurt"),this.blood=Math.min(1,this.blood+Math.min(.85,e/28)+this.injuryBlood()*.25),this.healing=!1),t.health<=0&&(t.health=0,t.alive=!1,t.deaths+=1,t.respawn=Ku,n===this.local.name&&(this.local.kills+=1,this.markHit(!0,i)),this.pushFeed(`${n} eliminated ${t.name}${i?" (headshot)":""}`),(o=this.net)==null||o.send({t:"die",killer:n,victim:t.id,head:i}))}}markHit(t,e){this.hitmarker=t||e?"kill":"hit",this.hitT=.12,this.audio.play("hitmarker",t?1:.7)}onMobKilled(t){if(this.local.kills+=1,this.pushFeed(`You took down a ${t.kind}`),t.kind==="warden"){this.owned[3]=!0,Vr(this.weapons,4),this.selectSlot(3),this.showToast("Forest Warden defeated — Heavy LMG acquired");return}if(t.kind==="colossus"){this.owned[4]=!0,Vr(this.weapons,2),this.selectSlot(4),this.showToast("Canyon Juggernaut defeated — Sniper Rifle acquired");return}if(!t.hostile){const n=1+(Math.random()<.45?1:0),i=1+(Math.random()<.5?1:0);this.inventory.fur+=n,this.inventory.meat+=i,this.showToast(`+${n} Fur  +${i} Meat`);return}Math.random()<.5?this.addPickup(t.x,t.y+.4,t.z,"health"):(this.inventory.gunpowder+=1,this.showToast("+1 Gunpowder"))}tryBreak(t,e,n){var o;const i=this.world.raycast(e.x,e.y,e.z,n.x,n.y,n.z,Po);if(!i||!nn(i.id).breakable){this.breaking=0;return}const r=`${i.x},${i.y},${i.z}`;if(this.breakTarget!==r&&(this.breakTarget=r,this.breaking=0),this.breaking+=t/Math.max(.12,nn(i.id).hardness),this.breaking>=1){this.world.set(i.x,i.y,i.z,Kt),this.audio.play("block_break"),this.burst(i.x+.5,i.y+.5,i.z+.5,9071162,8),(o=this.net)==null||o.send({t:"block",x:i.x,y:i.y,z:i.z,id:Kt}),i.id===fi&&this.explode(i.x+.5,i.y+.5,i.z+.5,4.2,95);const a=Ch(i.id);a&&this.showToast(Ah(this.inventory,a)),this.syncBlocks(),this.collapseAround([{x:i.x,y:i.y,z:i.z}]),this.breaking=0}}tryPlace(t,e){var l;const n=this.world.raycast(t.x,t.y,t.z,e.x,e.y,e.z,Po);if(!n)return;const i=this.local.slot-6;if(i<0||i>=cc.length||this.blocks[i]<=0)return;const r=n.x+n.nx,o=n.y+n.ny,a=n.z+n.nz;if(!this.world.inBounds(r,o,a)||this.world.get(r,o,a)!==Kt||this.overlapsActor(r,o,a,this.local)||this.remote&&this.overlapsActor(r,o,a,this.remote))return;const c=cc[i];this.world.set(r,o,a,c),this.spendPlace(i),this.audio.play("block_place"),(l=this.net)==null||l.send({t:"block",x:r,y:o,z:a,id:c})}overlapsActor(t,e,n,i){return i.x+.3>t&&i.x-.3<t+1&&i.y+ll>e&&i.y<e+1&&i.z+.3>n&&i.z-.3<n+1}startReload(){const t=this.gunIndex();if(t<0||t===3)return;const e=Pn[t];if(this.weapons.mag[t]>=e.magSize||this.weapons.reserve[t]<=0)return;const n=Vn(this.local.limbs.rightArm)?1.9:this.local.limbs.rightArm<40?1.35:1;this.weapons.reloading=e.reloadTime*n,this.view.startReload(),this.audio.play("reload")}finishReload(){const t=this.gunIndex();if(t<0||t===3)return;const n=Pn[t].magSize-this.weapons.mag[t],i=Math.min(n,this.weapons.reserve[t]);this.weapons.mag[t]+=i,this.weapons.reserve[t]-=i,this.weapons.reloading=0}throwGrenade(t,e){var r;const n=new zt(new Ee(.18,.22,.18),new as({color:4156210}));this.scene.add(n);const i={x:t.x+e.x*.4,y:t.y+e.y*.4,z:t.z+e.z*.4,vx:e.x*16,vy:e.y*16+3,vz:e.z*16,fuse:1.55,mesh:n,owner:this.local.id};this.grenades.push(i),(r=this.net)==null||r.send({t:"nade",x:i.x,y:i.y,z:i.z,vx:i.vx,vy:i.vy,vz:i.vz})}updateGrenades(t){for(let e=this.grenades.length-1;e>=0;e--){const n=this.grenades[e];n.fuse-=t,n.vy-=Ma*t;const i=this.world.collideAABB(n.x,n.y,n.z,.12,.22,n.vx,n.vy,n.vz,t);i.x===n.x&&Math.abs(n.vx)>.2&&(n.vx*=-.45),i.z===n.z&&Math.abs(n.vz)>.2&&(n.vz*=-.45),i.onGround?(n.vy=Math.abs(n.vy)*.35,n.vx*=.7,n.vz*=.7):(n.vx=i.vx,n.vy=i.vy,n.vz=i.vz),n.x=i.x,n.y=i.y,n.z=i.z,n.mesh.position.set(n.x,n.y+.1,n.z);const r=n.fuse<.5&&Math.sin(n.fuse*40)>0;n.mesh.material.emissive.setHex(r?11149824:0),n.fuse<=0&&(this.explode(n.x,n.y,n.z,3.3,88),this.scene.remove(n.mesh),this.grenades.splice(e,1))}}explode(t,e,n,i,r){var a;this.audio.setListener({x:this.local.x,y:this.local.y+ur,z:this.local.z,yaw:this.local.yaw}),this.audio.playAt("grenade_explode",t,e,n,1,52,.96+Math.random()*.08,3.4),this.audio.duckAmbience(.28,1.1),this.blastLight.position.set(t,e+.6,n),this.blastLight.intensity=8,this.mobs.hear(t,n,36),this.applyBlastShake(t,e,n,i);const o=this.world.explode(t,e,n,i);for(const c of o)this.burst(c.x+.5,c.y+.5,c.z+.5,7829367,2),c.id===fi&&this.primedTnt.push({x:c.x,y:c.y,z:c.z,fuse:.15+Math.random()*.25});this.collapseAround(o),(a=this.net)==null||a.send({t:"boom",x:t,y:e,z:n,r:i}),this.hurtFromBlast(this.local,t,e,n,i,r),this.remote&&this.hurtFromBlast(this.remote,t,e,n,i,r);for(const c of this.mobs.mobs){const l=Math.hypot(c.x-t,c.y-e,c.z-n);if(l<i+1.2){const h=Math.max(0,1-l/(i+1.2));c.hit(r*h*h,t,n,!1)&&this.onMobKilled(c)}}this.burst(t,e,n,16755268,16)}applyBlastShake(t,e,n,i){const r=i*2.6,o=Math.hypot(this.local.x-t,this.local.y+ur-e,this.local.z-n);if(o>=r)return;const a=Math.max(0,1-o/r),c=a*a*(3-2*a),l=.08+c*.62,h=.22+c*.42;(l>=this.shakeAmp*(this.shakeTime/this.shakeDur)||this.shakeTime<=0)&&(this.shakeAmp=l,this.shakeDur=h,this.shakeTime=h)}hurtFromBlast(t,e,n,i,r,o){if(!t.alive)return;const a=t.x-e,c=t.y+.9-n,l=t.z-i,h=Math.hypot(a,c,l),d=r+.7;if(h>=d)return;const u=Math.max(0,1-h/d),f=o*u*u;if(f<1)return;const g=a*Math.cos(t.yaw)-l*Math.sin(t.yaw),_=Rh(n,t.y,n>t.y+1.45,g);this.applyDamage(t,f,"Explosion",_==="head",_),u>.45&&(da(t.limbs,n<t.y+.7?"leftLeg":"torso",f*.35),da(t.limbs,g<0?"rightLeg":"leftLeg",f*.28));const m=1/Math.max(.35,h),p=16*u;t.vx+=a*m*p,t.vz+=l*m*p,t.vy+=3.2+7.5*u,t.onGround=!1}primeTnt(t,e,n){this.primedTnt.some(i=>i.x===t&&i.y===e&&i.z===n)||this.primedTnt.push({x:t,y:e,z:n,fuse:1.2})}updateTnt(t){for(let e=this.primedTnt.length-1;e>=0;e--){const n=this.primedTnt[e];n.fuse-=t,n.fuse<=0&&(this.world.set(n.x,n.y,n.z,Kt),this.explode(n.x+.5,n.y+.5,n.z+.5,4.2,100),this.primedTnt.splice(e,1))}}spawnTracer(t,e){const n=new $e().setFromPoints([t,e]),i=new kc(n,new ao({color:16772744}));this.scene.add(i),this.tracers.push({line:i,life:.06})}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--)this.tracers[e].life-=t,this.tracers[e].life<=0&&(this.scene.remove(this.tracers[e].line),this.tracers[e].line.geometry.dispose(),this.tracers.splice(e,1))}burst(t,e,n,i,r){for(let o=0;o<r;o++){const a=new zt(new Ee(.08,.08,.08),new as({color:i}));a.position.set(t,e,n),this.scene.add(a),this.particles.push({mesh:a,vx:(Math.random()-.5)*6,vy:Math.random()*5,vz:(Math.random()-.5)*6,life:.35+Math.random()*.25})}}updateParticles(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];n.life-=t,n.vy-=12*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.life<=0&&(this.scene.remove(n.mesh),this.particles.splice(e,1))}}spawnPads(){for(const t of this.arena.pickups)this.addPickup(t.x,t.y+.4,t.z,t.kind)}addPickup(t,e,n,i){const r=i==="health"||i==="food"?14826299:i==="ammo"?13939786:4156210,o=new zt(new Ee(.35,.35,.35),new as({color:r}));o.position.set(t,e,n),this.scene.add(o),this.pickups.push({x:t,y:e,z:n,kind:i,mesh:o,cooldown:0})}updatePickups(t){for(const e of this.pickups)e.cooldown=Math.max(0,e.cooldown-t),e.mesh.rotation.y+=t*1.5,e.mesh.position.y=e.y+Math.sin(performance.now()/300)*.08,e.mesh.visible=e.cooldown<=0,!(e.cooldown>0||!this.local.alive)&&Math.hypot(this.local.x-e.x,this.local.y-e.y,this.local.z-e.z)<1.2&&(e.kind==="health"&&(this.local.health=Math.min(Tn,this.local.health+40)),e.kind==="food"&&(this.hunger=Math.min(100,this.hunger+20)),e.kind==="ammo"&&Ih(this.weapons),e.kind==="grenade"&&(this.weapons.grenades=Math.min(4,this.weapons.grenades+2)),e.cooldown=12,this.audio.play("pickup"))}updateArrows(t){for(let e=this.arrows.length-1;e>=0;e--){const n=this.arrows[e];n.life-=t,n.vy-=8*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.mesh.position.set(n.x,n.y,n.z),n.mesh.lookAt(n.x+n.vx,n.y+n.vy,n.z+n.vz);const i=this.world.get(Math.floor(n.x),Math.floor(n.y),Math.floor(n.z))!==Kt&&this.world.get(Math.floor(n.x),Math.floor(n.y),Math.floor(n.z))!==0,r=this.local.alive&&Math.hypot(this.local.x-n.x,this.local.y+1-n.y,this.local.z-n.z)<.7;r&&this.applyDamage(this.local,11,"Raider",n.y>this.local.y+1.4),(n.life<=0||i||r||this.world.get(Math.floor(n.x),Math.floor(n.y),Math.floor(n.z))===Nn)&&(this.scene.remove(n.mesh),this.arrows.splice(e,1))}}updateMobs(t){if(!this.mobsOn&&this.mode==="pvp"||!(!this.net||this.net.role!=="guest"))return;const n=[{id:"local",x:this.local.x,y:this.local.y,z:this.local.z,alive:this.local.alive,team:this.local.team,detectScale:this.detectScale()}];this.remote&&n.push({id:"remote",x:this.remote.x,y:this.remote.y,z:this.remote.z,alive:this.remote.alive,team:this.remote.team}),this.mobs.update(t,this.world,n,{hurtPlayer:(i,r,o)=>{const a=i==="local"?this.local:this.remote;a&&this.applyDamage(a,r,o,!1)},explode:(i,r,o,a,c)=>this.explode(i,r,o,a,c),arrow:(i,r,o,a,c,l)=>this.spawnArrow(i,r,o,a,c,l),drop:(i,r,o,a)=>this.addPickup(i,r+.4,o,a),hiss:(i,r,o)=>this.audio.playAt("hiss",i,r,o,.8,22),vocal:(i,r,o,a)=>{const c=i==="zombie_groan"?1.04+Math.random()*.16:i==="spider_hiss"?.94+Math.random()*.12:1;this.audio.playAt(i,r,o,a,i.startsWith("spider")?.82:.9,26,c)}})}updateMobAudio(t){if(this.audio.setListener({x:this.local.x,y:this.local.y+ur,z:this.local.z,yaw:this.local.yaw}),!!this.mobsOn)for(const e of this.mobs.mobs){const n=this.mobAudio.get(e.id)??{mood:e.mood,cd:.4+Math.random()};if(n.cd-=t,n.mood!=="dead"&&e.mood==="dead"&&(e.kind==="zombie"&&this.audio.playAt("zombie_death",e.x,e.y+1.2,e.z,.88,26,.74+Math.random()*.1),e.kind==="spider"&&this.audio.playAt("spider_hiss",e.x,e.y+.4,e.z,.8,26,.9+Math.random()*.12)),e.mood!=="dead"&&n.cd<=0){const i=Math.hypot(e.x-this.local.x,e.z-this.local.z);if(e.kind==="zombie"&&i<26)this.audio.playAt("zombie_groan",e.x,e.y+1.4,e.z,.86,26,.9+Math.random()*.18),n.cd=2.4+Math.random()*2.2;else if(e.kind==="spider"&&i<26){const r=e.mood==="chase"||e.mood==="patrol"||e.mood==="flee";this.audio.playAt(r?"spider_skitter":"spider_hiss",e.x,e.y+.35,e.z,.78,26,.92+Math.random()*.14),n.cd=r?.32+Math.random()*.16:1.8+Math.random()}else e.kind==="deer"&&i<26?(this.audio.playAt("animal_deer",e.x,e.y+1.1,e.z,.7,26,.94+Math.random()*.12),n.cd=3.6+Math.random()*3.4):e.kind==="boar"&&i<26?(this.audio.playAt("animal_boar",e.x,e.y+.6,e.z,.68,26,.9+Math.random()*.14),n.cd=4.2+Math.random()*3.8):e.kind==="wolf"&&i<26?(this.audio.playAt("animal_wolf",e.x,e.y+.8,e.z,.66,26,.92+Math.random()*.12),n.cd=5.2+Math.random()*4.2):e.kind==="bear"&&i<26?(this.audio.playAt("animal_bear",e.x,e.y+1,e.z,.7,26,.88+Math.random()*.1),n.cd=6.4+Math.random()*4.6):e.kind==="eagle"&&i<28?(this.audio.playAt("animal_eagle",e.x,e.y+.6,e.z,.62,28,.94+Math.random()*.12),n.cd=5.8+Math.random()*4.4):e.kind==="coyote"&&i<26?(this.audio.playAt("animal_coyote",e.x,e.y+.7,e.z,.52,26,.94+Math.random()*.12),n.cd=7.2+Math.random()*5.4):e.kind==="rattlesnake"&&i<22?(this.audio.playAt("animal_rattlesnake",e.x,e.y+.2,e.z,.5,22,.96+Math.random()*.1),n.cd=6.8+Math.random()*5.2):e.kind==="lizard"&&i<22?(this.audio.playAt("animal_lizard",e.x,e.y+.2,e.z,.46,22,.94+Math.random()*.12),n.cd=7.4+Math.random()*5.6):e.kind==="hawk"&&i<28?(this.audio.playAt("animal_hawk",e.x,e.y+.5,e.z,.5,28,.94+Math.random()*.12),n.cd=6.6+Math.random()*5):e.kind==="owl"&&i<26?(this.audio.playAt("animal_owl",e.x,e.y+.5,e.z,.48,26,.92+Math.random()*.12),n.cd=7.8+Math.random()*5.8):n.cd=.6}n.mood=e.mood,this.mobAudio.set(e.id,n)}}updateWildlifeAudio(t){const e=us(this.local.x);for(const n of Object.keys(this.wildlifeCd))this.wildlifeCd[n]-=t;e>.42&&(this.wildlifeCd.woodsDeer<=0&&(this.emitWildlife("animal_deer",!0,8,18,1.1,.55,28),this.wildlifeCd.woodsDeer=5.5+Math.random()*4.5),this.wildlifeCd.wolf<=0&&(this.emitWildlife("animal_wolf",!0,10,22,1,.5,32),this.wildlifeCd.wolf=8+Math.random()*6),this.wildlifeCd.bear<=0&&(this.emitWildlife("animal_bear",!0,7,16,1.2,.58,28),this.wildlifeCd.bear=11+Math.random()*7),this.wildlifeCd.eagle<=0&&(this.emitWildlife("animal_eagle",!0,6,18,0,.48,36,3.2,!0),this.wildlifeCd.eagle=7+Math.random()*5)),e<.52&&(this.wildlifeCd.snake<=0&&(this.emitWildlife("animal_rattlesnake",!1,4,12,.3,.42,22),this.wildlifeCd.snake=12+Math.random()*9),this.wildlifeCd.lizard<=0&&(this.emitWildlife("animal_lizard",!1,4,11,.25,.38,20),this.wildlifeCd.lizard=14+Math.random()*10),this.wildlifeCd.coyote<=0&&(this.emitWildlife("animal_coyote",!1,18,30,1.4,.3,44,7),this.wildlifeCd.coyote=18+Math.random()*12),this.wildlifeCd.hawk<=0&&(this.emitWildlife("animal_hawk",!1,8,20,0,.36,38,3.4,!0),this.wildlifeCd.hawk=15+Math.random()*9),this.wildlifeCd.owl<=0&&(this.emitWildlife("animal_owl",!1,10,22,0,.32,36,3.6,!0),this.wildlifeCd.owl=17+Math.random()*11))}emitWildlife(t,e,n,i,r,o,a,c=2.2,l=!1){const h=Math.random()*Math.PI*2,d=n+Math.random()*(i-n);let u=this.local.x+Math.cos(h)*d,f=this.local.z+Math.sin(h)*d;u=e?Math.max(4,Math.min(Ft/2-2,u)):Math.max(Ft/2+2,Math.min(Ft-4,u)),f=Math.max(4,Math.min(he-5,f));const g=this.world.surfaceY(Math.floor(u),Math.floor(f)),_=l?Math.min(36,g+14+Math.random()*10):g+r;this.audio.playAt(t,u,_,f,o,a,.92+Math.random()*.14,c)}spawnArrow(t,e,n,i,r,o){const a=Math.hypot(i,r,o)||1,c=22,l=new zt(new Ee(.05,.05,.45),new as({color:7031336}));this.scene.add(l),this.arrows.push({x:t,y:e,z:n,vx:i/a*c,vy:r/a*c,vz:o/a*c,life:2.5,mesh:l}),this.audio.play("arrow",.5)}beginWave(){Di(this.dayTime).hostileTime&&(this.wave+=1,this.mobsOn?this.mobs.spawnNightHostiles(this.world,this.wave,this.mode==="pvp"):this.spawnBlockyWave(),this.pushFeed(`Night ${this.wave} — hostiles incoming`),this.nightSpawned=!0)}spawnBlockyWave(){for(const e of this.blocky)this.scene.remove(e.mesh);this.blocky=[];const t=3+this.wave;for(let e=0;e<t;e++){const n=this.arena.botSpawns[e%this.arena.botSpawns.length],i=this.makeSoldier(5913208);Ws(i,this.playerSkin),this.scene.add(i),this.blocky.push({mesh:i,x:n.x+e,y:this.world.surfaceY(n.x,n.z),z:n.z,hp:40,yaw:0,cd:0})}}updateWaves(t){if(this.mode==="pvp"){this.mobsOn&&Di(this.dayTime).hostileTime&&!this.nightSpawned&&(!this.net||this.net.role!=="guest")&&(this.mobs.spawnNightHostiles(this.world,1,!0),this.nightSpawned=!0,this.pushFeed("Night falls — zombies and spiders are out"));return}if(this.mobsOn||this.updateBlocky(t),!Di(this.dayTime).hostileTime)return;const e=this.mobsOn?this.mobs.livingHostiles():this.blocky.filter(n=>n.hp>0).length;e===0&&!this.matchOver&&!this.nightSpawned?(this.waveDelay-=t,this.waveDelay<=0&&(this.wave>=hl?this.finish(!0,`${Bi} — Valley secured`):(this.beginWave(),this.waveDelay=2.2))):e>0&&(this.waveDelay=2.2)}updateBlocky(t){for(const e of this.blocky){if(e.hp<=0){e.mesh.visible=!1;continue}const n=this.local.x-e.x,i=this.local.z-e.z,r=Math.hypot(n,i)||1;e.yaw=Math.atan2(n,i);const o=3.1,a=this.world.collideAABB(e.x,e.y,e.z,.3,1.8,n/r*o,-2,i/r*o,t);if(e.x=a.x,e.y=a.y,e.z=a.z,e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.y=e.yaw,e.cd-=t,r<18&&e.cd<=0&&this.local.alive){e.cd=.9,Math.random()<.55&&this.applyDamage(this.local,8,"Bot",!1);const c=new I(e.x,e.y+1.5,e.z),l=new I(this.local.x,this.local.y+1.4,this.local.z);this.spawnTracer(c,l)}}}updateRemote(t){if(this.remote){this.remoteMesh.visible=this.remote.alive,this.remoteMesh.position.set(this.remote.x,this.remote.y,this.remote.z),this.remoteMesh.rotation.y=this.remote.yaw;for(const e of["head","torso","leftArm","rightArm","leftLeg","rightLeg"]){const n=this.remoteParts[e];n&&(n.visible=!Vn(this.remote.limbs[e]))}this.remote.alive||(this.remote.respawn-=t,this.remote.respawn<=0&&(!this.net||this.net.role!=="guest")&&this.spawnActor(this.remote))}}updateCamera(){const t=this.lastDt,e=Math.hypot(this.local.vx,this.local.vz)>.4,n=Vn(this.local.limbs.leftLeg)||Vn(this.local.limbs.rightLeg);this.limpT+=t*(e?8:2);const i=n&&e?Math.sin(this.limpT)*.045:0;this.shakeTime=Math.max(0,this.shakeTime-t);const r=this.shakeTime>0?this.shakeAmp*(this.shakeTime/this.shakeDur):0,o=r?(Math.random()-.5)*r:0,a=r?(Math.random()-.5)*r*.7:0,c=r?(Math.random()-.5)*r:0;this.camera.position.set(this.local.x+o,this.local.y+this.eyeHeight()+i+a,this.local.z+c),this.camera.rotation.order="YXZ",this.camera.rotation.y=this.local.yaw+(r?(Math.random()-.5)*r*.35:0),this.camera.rotation.x=this.local.pitch+(r?(Math.random()-.5)*r*.28:0),this.camera.rotation.z=r?(Math.random()-.5)*r*.22:0;const l=!n&&this.input.down("ShiftLeft");this.view.setSlot(this.local.slot,this.local.slot<1||this.local.slot>5||this.owned[this.local.slot]),this.view.setArm(Vn(this.local.limbs.rightArm));const h=Vn(this.local.limbs.rightArm)?.04:this.local.limbs.leftArm<40?.015:0;this.view.update(t,e,l,this.scoped,i,h+r*.08)}updateHighlight(){const t=this.eye(),e=this.lookDir(),n=this.world.raycast(t.x,t.y,t.z,e.x,e.y,e.z,Po);n?(this.highlight.visible=!0,this.highlight.position.set(n.x+.5,n.y+.5,n.z+.5)):this.highlight.visible=!1}eye(){return new I(this.local.x,this.local.y+this.eyeHeight(),this.local.z)}lookDir(){const t=new I(0,0,-1);return t.applyEuler(new gn(this.local.pitch,this.local.yaw,0,"YXZ")),t}netTick(t){var e;(e=this.net)!=null&&e.connected&&(this.sendAcc+=t,this.mobAcc+=t,this.sendAcc>.05&&(this.sendAcc=0,this.net.send({t:"state",x:this.local.x,y:this.local.y,z:this.local.z,yaw:this.local.yaw,pitch:this.local.pitch,slot:this.local.slot,health:this.local.health,alive:this.local.alive,limbs:this.local.limbs})),this.net.role==="host"&&this.mobAcc>.1&&(this.mobAcc=0,this.net.send({t:"mobs",list:this.mobs.snapshot()})))}onNet(t){var e,n,i,r,o;if(t.t==="peer-open"){((e=this.net)==null?void 0:e.role)==="host"&&this.net.send({t:"start",seed:this.seed,mode:this.mode,mobs:this.mobsOn}),this.sendPlayerSkin();return}if(t.t==="start"&&((n=this.net)==null?void 0:n.role)==="guest"){this.startMatch({mode:t.mode,seed:Number(t.seed),mobs:!!t.mobs,localTeam:this.mode==="coop"?Xn:dl}),this.sendPlayerSkin();return}if(t.t==="skin"){this.remoteSkin={preset:t.preset||"custom",dataUrl:String(t.dataUrl||""),minecraft:!!t.minecraft},this.remoteSkin.dataUrl&&Ws(this.remoteMesh,this.remoteSkin);return}if(t.t==="state"&&this.remote){this.remote.x=Number(t.x),this.remote.y=Number(t.y),this.remote.z=Number(t.z),this.remote.yaw=Number(t.yaw),this.remote.pitch=Number(t.pitch),this.remote.slot=Number(t.slot),this.remote.health=Number(t.health),this.remote.alive=!!t.alive,t.limbs&&(this.remote.limbs=t.limbs);return}if(t.t==="block"){this.world.set(Number(t.x),Number(t.y),Number(t.z),Number(t.id),!0);return}if(t.t==="shot"){const a=new I(Number(t.x),Number(t.y),Number(t.z)),c=new I(Number(t.dx),Number(t.dy),Number(t.dz)).normalize(),l=this.world.raycast(a.x,a.y,a.z,c.x,c.y,c.z,80),h=l?l.dist:40;this.spawnTracer(a,a.clone().add(c.multiplyScalar(h))),this.mobs.hear(a.x,a.z,28);return}if(t.t==="nade"){const a=new zt(new Ee(.18,.22,.18),new as({color:4156210}));this.scene.add(a),this.grenades.push({x:Number(t.x),y:Number(t.y),z:Number(t.z),vx:Number(t.vx),vy:Number(t.vy),vz:Number(t.vz),fuse:1.55,mesh:a,owner:"remote"});return}if(t.t==="hit"){this.applyDamage(this.local,Number(t.dmg),((i=this.remote)==null?void 0:i.name)??"Rival",!!t.head,t.part||"torso");return}if(t.t==="mobhit"&&((r=this.net)==null?void 0:r.role)==="host"){const a=this.mobs.mobs.find(c=>c.id===Number(t.id));a&&a.hit(Number(t.dmg),Number(t.x),Number(t.z),!!t.head)&&this.onMobKilled(a);return}if(t.t==="mobs"&&((o=this.net)==null?void 0:o.role)==="guest"){this.mobs.applySnapshot(t.list);return}if(t.t==="die"){this.pushFeed(`${String(t.killer)} eliminated ${String(t.victim)}`);return}t.t==="respawn"&&this.remote&&this.spawnActor(this.remote)}scoreRows(){const t=[{name:this.local.name,kills:this.local.kills,deaths:this.local.deaths,team:this.local.team===Xn?"Blue":"Red"}];return this.remote&&t.push({name:this.remote.name,kills:this.remote.kills,deaths:this.remote.deaths,team:this.remote.team===Xn?"Blue":"Red"}),t}objectiveText(){return this.mode==="pvp"?`${Bi}  ·  ${this.local.kills} / ${Ro}  ·  E craft`:`${Bi}  ·  Night ${Math.max(0,this.wave)} / ${hl}  ·  E craft`}pushFeed(t){this.feed.unshift(t),this.feed=this.feed.slice(0,5)}checkEnd(){this.matchOver||this.mode!=="pvp"||(this.local.kills>=Ro?this.finish(!0,"Victory"):this.remote&&this.remote.kills>=Ro&&this.finish(!1,"Defeat"))}finish(t,e){var n,i;this.matchOver||(this.matchOver=!0,document.exitPointerLock(),(n=this.onEnd)==null||n.call(this,t?e:"Defeat",t?"The valley is yours.":"Rematch and take it back."),(i=this.net)==null||i.send({t:"end",title:e}))}clearDynamic(){for(const t of this.grenades)this.scene.remove(t.mesh);for(const t of this.tracers)this.scene.remove(t.line);for(const t of this.pickups)this.scene.remove(t.mesh);for(const t of this.arrows)this.scene.remove(t.mesh);for(const t of this.particles)this.scene.remove(t.mesh);for(const t of this.falling)this.scene.remove(t.mesh);for(const t of this.blocky)this.scene.remove(t.mesh);this.grenades=[],this.tracers=[],this.pickups=[],this.arrows=[],this.particles=[],this.falling=[],this.blockDamage.clear(),this.blocky=[],this.primedTnt=[],this.mobs.clear(),this.mobAudio.clear(),this.clearTitleBattle()}clearTitleBattle(){var t;(t=this.titleBattle)==null||t.dispose(),this.titleBattle=null}applyWeaponSkin(t){this.skin=t,yx(t),this.view.applySkin(t)}setPlayerSkin(t){this.playerSkin=t,px(t),this.view.applyPlayerSkin(t),this.remoteSkin||Ws(this.remoteMesh,t),this.sendPlayerSkin()}getPlayerSkin(){return this.playerSkin}sendPlayerSkin(){var t;(t=this.net)!=null&&t.connected&&this.net.send({t:"skin",preset:this.playerSkin.preset,dataUrl:this.playerSkin.dataUrl,minecraft:this.playerSkin.minecraft})}detectScale(){return this.hasGhillie?this.crouched?.16:.34:1}eyeHeight(){return this.crouched?1.12:ur}gunIndex(t=this.local.slot){return t===1?1:t===2?0:t===3?4:t===4?2:t===5?3:-1}syncBlocks(){this.blocks=[this.inventory.wood,this.inventory.stone,this.inventory.sandstone,this.inventory.dirt]}spendPlace(t){t===0&&(this.inventory.wood-=1),t===1&&(this.inventory.stone-=1),t===2&&(this.inventory.sandstone-=1),t===3&&(this.inventory.dirt-=1),this.syncBlocks()}showToast(t){this.toast=t,this.toastT=2.4}findSafeSpawn(){for(let t=0;t<80;t++){const e=4+Math.floor(Math.random()*(Ft-8)),n=4+Math.floor(Math.random()*(he-8)),i=this.world.surfaceY(e,n),r=this.world.get(e,i-1,n);if(r!==vi&&r!==Kn&&r!==bi&&r!==wn||this.world.get(e,i,n)!==Kt||this.world.get(e,i+1,n)!==Kt)continue;let o=!1;for(let a=0;a<=2&&!o;a++)for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){const h=this.world.get(e+l,i+a,n+c);h!==Kt&&nn(h).solid&&(o=!0)}if(!o)return{x:e+.5,y:i,z:n+.5,yaw:Math.random()*Math.PI*2}}return{x:20.5,y:this.world.surfaceY(20,20),z:20.5,yaw:0}}updateSurvival(t){if(this.toastT=Math.max(0,this.toastT-t),this.dayTime+=t,!Di(this.dayTime).hostileTime&&this.nightSpawned){this.mobs.burnHostiles()>0&&this.pushFeed("Dawn breaks — night hostiles burn away"),this.nightSpawned=!1;for(const a of this.blocky)a.hp=0,a.mesh.visible=!1}const n=this.input.down("KeyE");n&&!this.craftLatch&&(this.craftOpen=!this.craftOpen,this.craftOpen?document.exitPointerLock():this.input.requestLock()),this.craftLatch=n;const i=this.input.down("KeyB");i&&!this.sleepLatch&&this.trySleep(),this.sleepLatch=i;const r=this.input.down("KeyF");r&&!this.eatLatch&&!this.craftOpen&&this.tryEat(),this.eatLatch=r,this.updateHunger(t),this.hasGhillie?this.view.setGhillie(us(this.local.x)>.5?"forest":"desert"):this.view.setGhillie("none"),this.sleeping>0?(this.sleeping-=t,this.sleepFade=Math.min(1,this.sleepFade+t*1.6),this.sleeping<=0&&(this.dayTime=En+gs+_o,this.mobs.burnHostiles(),this.nightSpawned=!1,this.local.health=Math.min(Tn,this.local.health+28),this.bedSpawn={x:this.local.x,y:this.local.y,z:this.local.z},this.sleepFade=0,this.showToast("You slept until sunrise"))):this.sleepFade=Math.max(0,this.sleepFade-t*2)}updateHunger(t){if(!this.local.alive||this.sleeping>0)return;const e=Math.hypot(this.local.vx,this.local.vz)>.4;let n=.18;e&&(n+=.1),this.sprinting&&(n+=.42),this.crouched&&(n*=.7),this.hunger=Math.max(0,this.hunger-n*t),this.jumped&&(this.hunger=Math.max(0,this.hunger-1.6),this.jumped=!1),this.hunger<=0?(this.starveAcc+=t,this.starveAcc>=1.6&&(this.starveAcc=0,this.applyDamage(this.local,2,"Starvation",!1,"torso"))):this.starveAcc=0}tryEat(){if(this.hunger>=99){this.showToast("You're not hungry");return}if(this.inventory.cookedMeat>0){this.inventory.cookedMeat-=1,this.hunger=Math.min(100,this.hunger+55),this.audio.play("pickup"),this.showToast("Ate cooked meat  +55 hunger");return}if(this.inventory.meat>0){this.inventory.meat-=1,this.hunger=Math.min(100,this.hunger+35),this.audio.play("pickup"),this.showToast("Ate raw meat  +35 hunger");return}this.showToast("No meat to eat")}trySleep(){if(!this.hasBed){this.showToast("Craft a Bedroll first");return}const t=Di(this.dayTime).phase;if(t!=="night"&&t!=="sunset"){this.showToast("You can only sleep at night");return}if(this.mobs.mobs.some(n=>n.hostile&&n.mood!=="dead"&&Math.hypot(n.x-this.local.x,n.z-this.local.z)<8)){this.showToast("Hostile mobs are too close to sleep");return}this.sleeping=1.4,this.sleepFade=.2}craftRecipe(t){const e=js.find(n=>n.id===t);if(!e||e.locked){this.showToast((e==null?void 0:e.locked)??"That item cannot be crafted");return}if(!kd(this.inventory,e.cost,e.locked,e.id)){this.showToast("Not enough materials");return}cx(this.inventory,e.cost,e.id),this.syncBlocks(),t==="shotgun"?(this.owned[1]=!0,Vr(this.weapons,1),this.selectSlot(1)):t==="rifle"?(this.owned[2]=!0,Vr(this.weapons,0),this.selectSlot(2)):t==="grenades"?(this.owned[5]=!0,this.weapons.grenades+=3,this.selectSlot(5)):t==="ammo"?Ih(this.weapons):t==="bed"?this.hasBed=!0:t==="cooked"?this.inventory.cookedMeat+=1:t==="ghillie"?(this.hasGhillie=!0,this.view.setGhillie(us(this.local.x)>.5?"forest":"desert")):this.equipArmor(t),this.audio.play("pickup"),this.showToast(`Crafted ${e.name}`)}equipArmor(t){const n={furHelmet:{slot:"helmet",tier:"fur"},furChest:{slot:"chest",tier:"fur"},furArms:{slot:"arms",tier:"fur"},furLegs:{slot:"legs",tier:"fur"},ironHelmet:{slot:"helmet",tier:"iron"},ironChest:{slot:"chest",tier:"iron"},ironArms:{slot:"arms",tier:"iron"},ironLegs:{slot:"legs",tier:"iron"}}[t];n&&(this.armor[n.slot]=nx(n.tier))}tryPunch(t,e){this.punchCd>0||(this.punchCd=.42,this.view.punch(),this.hitscan(t,e,2.6,9,1.4,!0))}bossHud(){const t=this.mobs.mobs.filter(o=>(o.kind==="warden"||o.kind==="colossus")&&o.mood!=="dead");let e=null,n=1/0;for(const o of t){const a=Math.hypot(o.x-this.local.x,o.z-this.local.z);a<n&&(n=a,e=o)}if(!e)return{bossName:"",bossHp:0,bossMax:1,bossHint:""};const i=e.kind==="warden"?"Forest Warden":"Canyon Juggernaut",r=`${i} · ${Math.round(n)}m ${this.compass(e.x-this.local.x,e.z-this.local.z)}`;return n>28?{bossName:"",bossHp:0,bossMax:1,bossHint:r}:{bossName:i,bossHp:e.hp,bossMax:e.maxHp,bossHint:r}}compass(t,e){const n=Math.atan2(t,-e),i=["N","NE","E","SE","S","SW","W","NW"],r=Math.round((n+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8;return i[r]}damageBlock(t,e,n,i,r){var l;if(!nn(i).breakable)return;const o=`${t},${e},${n}`,a=(this.blockDamage.get(o)??0)+r,c=Math.max(18,nn(i).hardness*55);if(a<c){this.blockDamage.set(o,a);return}this.blockDamage.delete(o),this.world.set(t,e,n,Kt),this.audio.play("block_break",.7),(l=this.net)==null||l.send({t:"block",x:t,y:e,z:n,id:Kt}),i===fi&&this.explode(t+.5,e+.5,n+.5,4.2,95),this.collapseAround([{x:t,y:e,z:n}])}collapseAround(t){const e=yv(this.world,t),n=Mv(this.world,e);if(n.length!==0){this.pushFeed(`${n.length} blocks collapsed`);for(const i of n)this.spawnFalling(i)}}spawnFalling(t){const e=new Ee(.92,.92,.92),n=this.atlas.tileUV(nn(t.id).tiles.side),i=e.getAttribute("uv");for(let o=0;o<6;o++){const a=o*4;i.setXY(a,n.u0,n.v1),i.setXY(a+1,n.u1,n.v1),i.setXY(a+2,n.u0,n.v0),i.setXY(a+3,n.u1,n.v0)}i.needsUpdate=!0;const r=new zt(e,new sn({map:this.atlas.texture,normalMap:this.atlas.normal,roughnessMap:this.atlas.roughness,roughness:.9,metalness:.04}));r.castShadow=!0,r.position.set(t.x+.5,t.y+.5,t.z+.5),this.scene.add(r),this.falling.push({x:t.x+.5,y:t.y+.5,z:t.z+.5,vx:(Math.random()-.5)*1.6,vy:.4+Math.random()*.6,vz:(Math.random()-.5)*1.6,rx:(Math.random()-.5)*4,ry:(Math.random()-.5)*4,rz:(Math.random()-.5)*4,id:t.id,mesh:r}),this.burst(t.x+.5,t.y+.5,t.z+.5,10127986,3)}updateFalling(t){for(let e=this.falling.length-1;e>=0;e--){const n=this.falling[e];n.vy-=22*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.x+=n.rx*t,n.mesh.rotation.y+=n.ry*t,n.mesh.rotation.z+=n.rz*t;const i=Math.floor(n.x),r=Math.floor(n.y-.46),o=Math.floor(n.z),a=this.world.get(i,r,o);(n.y<=1.05||a!==Kt&&nn(a).solid&&n.vy<0)&&(this.audio.play("block_place",.55),this.burst(n.x,Math.max(1,n.y),n.z,9075298,6),this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.falling.splice(e,1),this.landDebris(n.id,i,r+1,o))}}landDebris(t,e,n,i){if(!(t===cr||t===Ps||Math.random()<.38)&&this.world.inBounds(e,n,i)&&this.world.get(e,n,i)===Kt&&nn(this.world.get(e,n-1,i)).solid){this.world.set(e,n,i,t);return}const o=Ch(t);o&&Math.hypot(this.local.x-(e+.5),this.local.z-(i+.5))<5&&(this.showToast(Ah(this.inventory,o)),this.syncBlocks())}updateAtmosphere(t){const e=Di(this.playing?this.dayTime:En+10),n=this.playing?this.local.x:this.camera.position.x,i=this.playing?this.local.z:this.camera.position.z,r=Math.sin(e.sunAngle);this.sun.position.set(n+Math.cos(e.sunAngle)*70,18+Math.max(-8,r)*70,i+18),this.sun.target.position.set(n,8,i),this.sun.intensity=.12+e.daylight*1.35,this.sun.color.set(e.phase==="sunset"||e.phase==="sunrise"?16756848:e.daylight<.3?10204376:16773576),this.hemi.intensity=.22+e.daylight*.55;const o=this.scene.fog,a=us(n);o.color.setRGB(.35+a*.25+e.daylight*.25,.4+e.daylight*.35,.48+e.daylight*.4),this.scene.background=o.color,this.renderer.toneMappingExposure=.72+e.daylight*.38,this.world.waterMat.envMapIntensity=.8+Math.sin(performance.now()/400)*.2}}const Zc=document.querySelector("#app"),Du=new mv,_n=new cy(Zc,Du),lr=new iy;_n.attachNet(lr);const ke=document.createElement("div");ke.id="title";ke.innerHTML=`
  <div class="title-card">
    <h1 class="logo">${Bi}</h1>
    <p class="tagline">Tactical voxel FPS · golden-hour front line · 2-player ready</p>
    <div class="title-skin">
      <canvas id="skin-preview" width="64" height="128" aria-label="Skin preview"></canvas>
      <div class="title-skin-controls">
        <div class="skin-grid" id="skin-presets"></div>
        <label class="skin-upload">Upload Custom Skin <input id="skin-upload" type="file" accept="image/*" /></label>
      </div>
    </div>
    <div class="mode-grid">
      <button class="mc-btn primary" data-mode="solo">Solo</button>
      <button class="mc-btn" data-host="pvp">Host 1v1</button>
      <button class="mc-btn" data-join="pvp">Join 1v1</button>
      <button class="mc-btn" data-host="coop">Host Co-op</button>
      <button class="mc-btn" data-join="coop">Join Co-op</button>
    </div>
    <div class="join-row">
      <input id="room" maxlength="4" placeholder="CODE" />
      <button class="mc-btn" id="join-go">Join Room</button>
    </div>
    <label class="mobs-toggle"><input id="mobs" type="checkbox" checked /> Arena mobs (wildlife, zombies, spiders, raiders) — default ON</label>
    <p class="status" id="status">Pick a mode. Host shares a 4-letter room code.</p>
    <div class="controls">
      <div>WASD move · Mouse look · Space jump</div>
      <div>Shift sprint · Ctrl crouch · R reload</div>
      <div>1 fists · 2–6 weapons · 7–0 blocks · Wheel cycle</div>
      <div>LMB punch/fire/mine · RMB place/scope · Tab scores</div>
      <div>[E] Craft · [B] Sleep · [F] Eat · H heal</div>
    </div>
    <details class="adv">
      <summary>Advanced: optional local relay</summary>
      <p>If PeerJS is blocked, run <code>npm run relay</code> and paste <code>ws://HOST:8787</code>.</p>
      <input id="relay" placeholder="ws://192.168.x.x:8787" />
    </details>
  </div>
`;Zc.appendChild(ke);const Ln=document.createElement("div");Ln.id="end";Ln.className="hidden";Ln.innerHTML=`
  <div class="end-card">
    <h2 id="end-title">${Bi}</h2>
    <p id="end-detail"></p>
    <button class="mc-btn primary" id="rematch">Rematch</button>
    <button class="mc-btn" id="menu">Title Screen</button>
  </div>
`;Zc.appendChild(Ln);const zi=ke.querySelector("#status"),Jc=ke.querySelector("#room"),ly=ke.querySelector("#relay"),hy=ke.querySelector("#mobs");lr.onStatus=s=>{zi.textContent=s};_n.setEndHandler((s,t)=>{Ln.classList.remove("hidden"),Ln.querySelector("#end-title").textContent=s,Ln.querySelector("#end-detail").textContent=t});function Iu(){return hy.checked}const dy=ke.querySelector("#skin-preview"),Qc=ke.querySelector("#skin-presets"),qh=ke.querySelector("#skin-upload");function tl(s){zd(dy,s),Qc.querySelectorAll("button").forEach(t=>{t.classList.toggle("active",t.dataset.playerSkin===s.preset)})}Qc.innerHTML=Ud.map(s=>`<button type="button" class="mc-btn" data-player-skin="${s.id}">${s.name}</button>`).join("");tl(_n.getPlayerSkin()??Wc());Qc.addEventListener("click",s=>{const t=s.target.closest("button[data-player-skin]"),e=t==null?void 0:t.dataset.playerSkin;if(e!=="specops"&&e!=="woodland"&&e!=="desert"&&e!=="urban")return;const n=Od(e);_n.setPlayerSkin(n),tl(n)});qh.addEventListener("change",()=>{var t;const s=(t=qh.files)==null?void 0:t[0];s&&Bd(s).then(e=>{_n.setPlayerSkin(e),tl(e)})});function ku(){return ly.value.trim()||void 0}async function el(){await Du.unlock()}ke.querySelector("[data-mode='solo']").addEventListener("click",async()=>{try{await el()}catch{}ke.classList.add("hidden"),_n.startMatch({mode:"solo",seed:Math.random()*9999|0,mobs:Iu(),localTeam:Xn})});ke.querySelectorAll("[data-host]").forEach(s=>{s.addEventListener("click",async()=>{await el();const t=s.dataset.host,e=sy();Jc.value=e,zi.textContent=`Hosting ${e}…`;try{await lr.host(e,ku()),ke.classList.add("hidden"),_n.startMatch({mode:t,seed:Math.random()*9999|0,mobs:Iu(),localTeam:Xn})}catch(n){zi.textContent=`Could not host: ${n.message}`}})});ke.querySelectorAll("[data-join]").forEach(s=>{s.addEventListener("click",()=>{s.dataset.join,zi.textContent="Enter the 4-letter code, then Join Room.",Jc.focus()})});ke.querySelector("#join-go").addEventListener("click",async()=>{await el();const s=Jc.value.trim().toUpperCase();if(s.length!==4){zi.textContent="Room codes are 4 letters.";return}zi.textContent=`Joining ${s}…`;try{await lr.join(s,ku()),ke.classList.add("hidden"),_n.startPreview()}catch(t){zi.textContent=`Could not join: ${t.message}`}});Ln.querySelector("#rematch").addEventListener("click",()=>{Ln.classList.add("hidden"),_n.rematch()});Ln.querySelector("#menu").addEventListener("click",()=>{Ln.classList.add("hidden"),ke.classList.remove("hidden"),lr.close(),_n.startPreview()});_n.startPreview();function Uu(){_n.tick(),requestAnimationFrame(Uu)}Uu();
