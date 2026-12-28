var nf=Object.defineProperty;var sf=s=>{throw TypeError(s)};var rf=(s,t,e)=>t in s?nf(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var E=(s,t,e)=>rf(s,typeof t!="symbol"?t+"":t,e);var Cs=(s,t,e)=>t.has(s)?sf("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(s):t.set(s,e);function of(s,t){for(var e=0;e<t.length;e++){const n=t[e];if(typeof n!="string"&&!Array.isArray(n)){for(const i in n)if(i!=="default"&&!(i in s)){const r=Object.getOwnPropertyDescriptor(n,i);r&&Object.defineProperty(s,i,r.get?r:{enumerable:!0,get:()=>n[i]})}}}return Object.freeze(Object.defineProperty(s,Symbol.toStringTag,{value:"Module"}))}(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const oi="ADHDCraft",af=56,ve=64,cf=32,Ai=4,os=5,lr=1.62,lf=.6,_l=1.8,hf=4.4,df=6.6,uf=8.4,Ca=26,Tn=100,ff=3,Io=15,vl=5,ko=6,pf=6,Hn=0,Uo=1,yl="adhdcraft-",mf="Oak Forest Valley",gf="Desert Canyon",_f="Rocky Mountains",vf="Biome Border";function hr(s,t,e){const n=Math.sin(s*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)}function xl(s){return s*s*(3-2*s)}function dr(s,t,e){const n=Math.floor(s),i=Math.floor(t),r=xl(s-n),o=xl(t-i),a=hr(n,i,e),c=hr(n+1,i,e),l=hr(n,i+1,e),h=hr(n+1,i+1,e);return a*(1-r)*(1-o)+c*r*(1-o)+l*(1-r)*o+h*r*o}function is(s,t,e){return dr(s,t,e)*.52+dr(s*2.03,t*2.03,e+5)*.28+dr(s*4.07,t*4.07,e+11)*.14+dr(s*8.11,t*8.11,e+19)*.06}function Ml(s,t,e){const n=Math.max(0,Math.min(1,(e-s)/(t-s)));return n*n*(3-2*n)}function Ms(s,t,e=1){const n=is(s*.0027,t*.0027,e+3),i=is(s*.0031+18.2,t*.0031-9.4,e+11),r=Ml(.56,.7,n),o=(1-r)*Ml(.4,.56,i),a=Math.max(0,1-r-o),c=o+a+r||1;return{forest:o/c,desert:a/c,mountain:r/c}}function Qs(s,t,e=1){const n=Ms(s,t,e);return n.mountain>=n.forest&&n.mountain>=n.desert&&n.mountain>.42?"mountain":n.forest>=n.desert?"forest":"desert"}function yf(s,t,e=1){const n=Ms(s,t,e);return n.mountain>.55?_f:n.forest>.52?mf:n.desert>.52?gf:vf}function ur(s){return Math.floor(s/ve)}function Yr(s,t){return`${s},${t}`}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Rc="172",xf=0,Sl=1,Mf=2,Pc=1,Aa=2,Bn=3,di=0,je=1,Gn=2,ai=0,as=1,bl=2,Tl=3,El=4,Sf=5,Ei=100,bf=101,Tf=102,Ef=103,wf=104,Cf=200,Af=201,Rf=202,Pf=203,Ra=204,Pa=205,Lf=206,Df=207,If=208,kf=209,Uf=210,Nf=211,Of=212,Ff=213,zf=214,La=0,Da=1,Ia=2,us=3,ka=4,Ua=5,Na=6,Oa=7,Lc=0,Bf=1,Hf=2,ci=0,Gf=1,Vf=2,Wf=3,nd=4,Xf=5,$f=6,qf=7,id=300,fs=301,ps=302,Fa=303,za=304,To=306,Rn=1e3,Vn=1001,Ba=1002,Ne=1003,Yf=1004,fr=1005,on=1006,No=1007,ii=1008,Yn=1009,sd=1010,rd=1011,tr=1012,Dc=1013,Ri=1014,Wn=1015,nr=1016,Ic=1017,kc=1018,ms=1020,od=35902,ad=1021,cd=1022,Cn=1023,ld=1024,hd=1025,cs=1026,gs=1027,dd=1028,Uc=1029,ud=1030,Nc=1031,Oc=1033,jr=33776,Jr=33777,Kr=33778,Zr=33779,Ha=35840,Ga=35841,Va=35842,Wa=35843,Xa=36196,$a=37492,qa=37496,Ya=37808,ja=37809,Ja=37810,Ka=37811,Za=37812,Qa=37813,tc=37814,ec=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,Qr=36492,cc=36494,lc=36495,fd=36283,hc=36284,dc=36285,uc=36286,jf=3200,Jf=3201,Fc=0,Kf=1,wn="",be="srgb",_s="srgb-linear",co="linear",oe="srgb",Oi=7680,wl=519,Zf=512,Qf=513,tp=514,pd=515,ep=516,np=517,ip=518,sp=519,Cl=35044,Al="300 es",Xn=2e3,lo=2001;class Ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],to=Math.PI/180,fc=180/Math.PI;function ir(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[s&255]+Be[s>>8&255]+Be[s>>16&255]+Be[s>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Vt(s,t,e){return Math.max(t,Math.min(e,s))}function rp(s,t){return(s%t+t)%t}function Oo(s,t,e){return(1-e)*s+e*t}function As(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ze(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class zt{constructor(t,e,n,i,r,o,a,c,l){zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],S=i[1],T=i[4],v=i[7],R=i[2],C=i[5],A=i[8];return r[0]=o*_+a*S+c*R,r[3]=o*m+a*T+c*C,r[6]=o*p+a*v+c*A,r[1]=l*_+h*S+d*R,r[4]=l*m+h*T+d*C,r[7]=l*p+h*v+d*A,r[2]=u*_+f*S+g*R,r[5]=u*m+f*T+g*C,r[8]=u*p+f*v+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*l-h*n)*_,t[2]=(a*n-i*o)*_,t[3]=u*_,t[4]=(h*e-i*c)*_,t[5]=(i*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Fo.makeScale(t,e)),this}rotate(t){return this.premultiply(Fo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Fo=new zt;function md(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function ho(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function op(){const s=ho("canvas");return s.style.display="block",s}const Rl={};function ns(s){s in Rl||(Rl[s]=!0,console.warn(s))}function ap(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function cp(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lp(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Pl=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){const s={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===oe&&(i.r=$n(i.r),i.g=$n(i.g),i.b=$n(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===oe&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wn?co:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[_s]:{primaries:t,whitePoint:n,transfer:co,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Pl,fromXYZ:Ll,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:be}}}),s}const Qt=hp();function $n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Fi;class dp{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Fi===void 0&&(Fi=ho("canvas")),Fi.width=t.width,Fi.height=t.height;const n=Fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ho("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let up=0;class gd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ir(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(zo(i[o].image)):r.push(zo(i[o]))}else r=zo(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function zo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dp.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fp=0;class We extends Ss{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Vn,i=Vn,r=on,o=ii,a=Cn,c=Yn,l=We.DEFAULT_ANISOTROPY,h=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ir(),this.name="",this.source=new gd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==id)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case Ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case Ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=id;We.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,i=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(l+1)/2,v=(f+1)/2,R=(p+1)/2,C=(h+u)/4,A=(d+_)/4,L=(g+m)/4;return T>v&&T>R?T<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(T),i=C/n,r=A/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=C/i,r=L/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=A/r,i=L/r),this.set(n,i,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-_)/S,this.z=(u-h)/S,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this.w=Vt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this.w=Vt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pp extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new We(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new gd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends pp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _d extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mp extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sr{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*_,S=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){const R=Math.sqrt(T),C=Math.atan2(R,p*S);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}const v=a*S;if(c=c*m+u*v,l=l*m+f*v,h=h*m+g*v,d=d*m+_*v,m===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),u=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Dl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Vt(this.x,t.x,e.x),this.y=Vt(this.y,t.y,e.y),this.z=Vt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Vt(this.x,t,e),this.y=Vt(this.y,t,e),this.z=Vt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bo.copy(this).projectOnVector(t),this.sub(Bo)}reflect(t){return this.sub(Bo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Vt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bo=new P,Dl=new sr;class rr{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rs),mr.subVectors(this.max,Rs),zi.subVectors(t.a,Rs),Bi.subVectors(t.b,Rs),Hi.subVectors(t.c,Rs),jn.subVectors(Bi,zi),Jn.subVectors(Hi,Bi),mi.subVectors(zi,Hi);let e=[0,-jn.z,jn.y,0,-Jn.z,Jn.y,0,-mi.z,mi.y,jn.z,0,-jn.x,Jn.z,0,-Jn.x,mi.z,0,-mi.x,-jn.y,jn.x,0,-Jn.y,Jn.x,0,-mi.y,mi.x,0];return!Ho(e,zi,Bi,Hi,mr)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,zi,Bi,Hi,mr))?!1:(gr.crossVectors(jn,Jn),e=[gr.x,gr.y,gr.z],Ho(e,zi,Bi,Hi,mr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new P,new P,new P,new P,new P,new P,new P,new P],yn=new P,pr=new rr,zi=new P,Bi=new P,Hi=new P,jn=new P,Jn=new P,mi=new P,Rs=new P,mr=new P,gr=new P,gi=new P;function Ho(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){gi.fromArray(s,r);const a=i.x*Math.abs(gi.x)+i.y*Math.abs(gi.y)+i.z*Math.abs(gi.z),c=t.dot(gi),l=e.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const gp=new rr,Ps=new P,Go=new P;class Eo{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):gp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(Go)),this.expandByPoint(Ps.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new P,Vo=new P,_r=new P,Kn=new P,Wo=new P,vr=new P,Xo=new P;class vd{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Vo.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(Vo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(_r),a=Kn.dot(this.direction),c=-Kn.dot(_r),l=Kn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Vo).addScaledVector(_r,u),f}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),i=Un.dot(Un)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,i,r){Wo.subVectors(e,t),vr.subVectors(n,t),Xo.crossVectors(Wo,vr);let o=this.direction.dot(Xo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kn.subVectors(this.origin,t);const c=a*this.direction.dot(vr.crossVectors(Kn,vr));if(c<0)return null;const l=a*this.direction.dot(Wo.cross(Kn));if(l<0||c+l>o)return null;const h=-a*Kn.dot(Xo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,i,r,o,a,c,l,h,d,u,f,g,_,m){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,u,f,g,_,m)}set(t,e,n,i,r,o,a,c,l,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_p,t,vp)}lookAt(t,e,n){const i=this.elements;return nn.subVectors(t,e),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Zn.crossVectors(n,nn),Zn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Zn.crossVectors(n,nn)),Zn.normalize(),yr.crossVectors(nn,Zn),i[0]=Zn.x,i[4]=yr.x,i[8]=nn.x,i[1]=Zn.y,i[5]=yr.y,i[9]=nn.y,i[2]=Zn.z,i[6]=yr.z,i[10]=nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],S=n[3],T=n[7],v=n[11],R=n[15],C=i[0],A=i[4],L=i[8],b=i[12],x=i[1],D=i[5],G=i[9],F=i[13],q=i[2],Z=i[6],$=i[10],et=i[14],W=i[3],ct=i[7],gt=i[11],wt=i[15];return r[0]=o*C+a*x+c*q+l*W,r[4]=o*A+a*D+c*Z+l*ct,r[8]=o*L+a*G+c*$+l*gt,r[12]=o*b+a*F+c*et+l*wt,r[1]=h*C+d*x+u*q+f*W,r[5]=h*A+d*D+u*Z+f*ct,r[9]=h*L+d*G+u*$+f*gt,r[13]=h*b+d*F+u*et+f*wt,r[2]=g*C+_*x+m*q+p*W,r[6]=g*A+_*D+m*Z+p*ct,r[10]=g*L+_*G+m*$+p*gt,r[14]=g*b+_*F+m*et+p*wt,r[3]=S*C+T*x+v*q+R*W,r[7]=S*A+T*D+v*Z+R*ct,r[11]=S*L+T*G+v*$+R*gt,r[15]=S*b+T*F+v*et+R*wt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*d-i*l*d-r*a*u+n*l*u+i*a*f-n*c*f)+_*(+e*c*f-e*l*u+r*o*u-i*o*f+i*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*u+i*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=d*m*l-_*u*l+_*c*f-a*m*f-d*c*p+a*u*p,T=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,v=h*_*l-g*d*l+g*a*f-o*_*f-h*a*p+o*d*p,R=g*d*c-h*_*c-g*a*u+o*_*u+h*a*m-o*d*m,C=e*S+n*T+i*v+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/C;return t[0]=S*A,t[1]=(_*u*r-d*m*r-_*i*f+n*m*f+d*i*p-n*u*p)*A,t[2]=(a*m*r-_*c*r+_*i*l-n*m*l-a*i*p+n*c*p)*A,t[3]=(d*c*r-a*u*r-d*i*l+n*u*l+a*i*f-n*c*f)*A,t[4]=T*A,t[5]=(h*m*r-g*u*r+g*i*f-e*m*f-h*i*p+e*u*p)*A,t[6]=(g*c*r-o*m*r-g*i*l+e*m*l+o*i*p-e*c*p)*A,t[7]=(o*u*r-h*c*r+h*i*l-e*u*l-o*i*f+e*c*f)*A,t[8]=v*A,t[9]=(g*d*r-h*_*r-g*n*f+e*_*f+h*n*p-e*d*p)*A,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*A,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*A,t[12]=R*A,t[13]=(h*_*i-g*d*i+g*n*u-e*_*u-h*n*m+e*d*m)*A,t[14]=(g*a*i-o*_*i-g*n*c+e*_*c+o*n*m-e*a*m)*A,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,_=o*h,m=o*d,p=a*d,S=c*l,T=c*h,v=c*d,R=n.x,C=n.y,A=n.z;return i[0]=(1-(_+p))*R,i[1]=(f+v)*R,i[2]=(g-T)*R,i[3]=0,i[4]=(f-v)*C,i[5]=(1-(u+p))*C,i[6]=(m+S)*C,i[7]=0,i[8]=(g+T)*A,i[9]=(m-S)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Gi.set(i[0],i[1],i[2]).length();const o=Gi.set(i[4],i[5],i[6]).length(),a=Gi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],xn.copy(this);const l=1/r,h=1/o,d=1/a;return xn.elements[0]*=l,xn.elements[1]*=l,xn.elements[2]*=l,xn.elements[4]*=h,xn.elements[5]*=h,xn.elements[6]*=h,xn.elements[8]*=d,xn.elements[9]*=d,xn.elements[10]*=d,e.setFromRotationMatrix(xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=Xn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(a===Xn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===lo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Xn){const c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-r),u=(e+t)*l,f=(n+i)*h;let g,_;if(a===Xn)g=(o+r)*d,_=-2*d;else if(a===lo)g=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new P,xn=new ue,_p=new P(0,0,0),vp=new P(1,1,1),Zn=new P,yr=new P,nn=new P,Il=new ue,kl=new sr;class gn{constructor(t=0,e=0,n=0,i=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Il.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Il,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return kl.setFromEuler(this),this.setFromQuaternion(kl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class yd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let yp=0;const Ul=new P,Vi=new sr,Nn=new ue,xr=new P,Ls=new P,xp=new P,Mp=new sr,Nl=new P(1,0,0),Ol=new P(0,1,0),Fl=new P(0,0,1),zl={type:"added"},Sp={type:"removed"},Wi={type:"childadded",child:null},$o={type:"childremoved",child:null};class Ie extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ie.DEFAULT_UP.clone();const t=new P,e=new gn,n=new sr,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new zt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ie.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Nl,t)}rotateY(t){return this.rotateOnAxis(Ol,t)}rotateZ(t){return this.rotateOnAxis(Fl,t)}translateOnAxis(t,e){return Ul.copy(t).applyQuaternion(this.quaternion),this.position.add(Ul.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nl,t)}translateY(t){return this.translateOnAxis(Ol,t)}translateZ(t){return this.translateOnAxis(Fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xr.copy(t):xr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ls.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Ls,xr,this.up):Nn.lookAt(xr,Ls,this.up),this.quaternion.setFromRotationMatrix(Nn),i&&(Nn.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sp),$o.child=t,this.dispatchEvent($o),$o.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zl),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ls,Mp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ie.DEFAULT_UP=new P(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Mn=new P,On=new P,qo=new P,Fn=new P,Xi=new P,$i=new P,Bl=new P,Yo=new P,jo=new P,Jo=new P,Ko=new ae,Zo=new ae,Qo=new ae;class fn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Mn.subVectors(t,e),i.cross(Mn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Mn.subVectors(i,e),On.subVectors(n,e),qo.subVectors(t,e);const o=Mn.dot(Mn),a=Mn.dot(On),c=Mn.dot(qo),l=On.dot(On),h=On.dot(qo),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(o,Fn.y),c.addScaledVector(a,Fn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Ko.setScalar(0),Zo.setScalar(0),Qo.setScalar(0),Ko.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,n),Qo.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Ko,r.x),o.addScaledVector(Zo,r.y),o.addScaledVector(Qo,r.z),o}static isFrontFacing(t,e,n,i){return Mn.subVectors(n,e),On.subVectors(t,e),Mn.cross(On).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),Mn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return fn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;Xi.subVectors(i,n),$i.subVectors(r,n),Yo.subVectors(t,n);const c=Xi.dot(Yo),l=$i.dot(Yo);if(c<=0&&l<=0)return e.copy(n);jo.subVectors(t,i);const h=Xi.dot(jo),d=$i.dot(jo);if(h>=0&&d<=h)return e.copy(i);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Xi,o);Jo.subVectors(t,r);const f=Xi.dot(Jo),g=$i.dot(Jo);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector($i,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Bl.subVectors(r,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(Bl,a);const p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(Xi,o).addScaledVector($i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function ta(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Gt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=rp(t,1),e=Vt(e,0,1),n=Vt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ta(o,r,t+1/3),this.g=ta(o,r,t),this.b=ta(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return Qt.fromWorkingColorSpace(He.copy(this),t),Math.round(Vt(He.r*255,0,255))*65536+Math.round(Vt(He.g*255,0,255))*256+Math.round(Vt(He.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(He.copy(this),e);const n=He.r,i=He.g,r=He.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=be){Qt.fromWorkingColorSpace(He.copy(this),t);const e=He.r,n=He.g,i=He.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(Mr);const n=Oo(Qn.h,Mr.h,e),i=Oo(Qn.s,Mr.s,e),r=Oo(Qn.l,Mr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Gt;Gt.NAMES=xd;let bp=0;class Li extends Ss{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ir(),this.name="",this.type="Material",this.blending=as,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Pa,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==di&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qn extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ee=new P,Sr=new pt;class An{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=As(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=As(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=As(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=As(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=As(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),i=Ze(i,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cl&&(t.usage=this.usage),t}}class Md extends An{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Sd extends An{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class se extends An{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Tp=0;const un=new ue,ea=new Ie,qi=new P,sn=new rr,Ds=new rr,De=new P;class Fe extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?Sd:Md)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return ea.lookAt(t),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new se(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ds.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(sn.min,Ds.min),sn.expandByPoint(De),De.addVectors(sn.max,Ds.max),sn.expandByPoint(De)):(sn.expandByPoint(Ds.min),sn.expandByPoint(Ds.max))}sn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&(qi.fromBufferAttribute(t,l),De.add(qi)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new An(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new P,c[L]=new P;const l=new P,h=new P,d=new P,u=new pt,f=new pt,g=new pt,_=new P,m=new P;function p(L,b,x){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,x),u.fromBufferAttribute(r,L),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,x),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(D),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),a[L].add(_),a[b].add(_),a[x].add(_),c[L].add(m),c[b].add(m),c[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,b=S.length;L<b;++L){const x=S[L],D=x.start,G=x.count;for(let F=D,q=D+G;F<q;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}const T=new P,v=new P,R=new P,C=new P;function A(L){R.fromBufferAttribute(i,L),C.copy(R);const b=a[L];T.copy(b),T.sub(R.multiplyScalar(R.dot(b))).normalize(),v.crossVectors(C,b);const D=v.dot(c[L])<0?-1:1;o.setXYZW(L,T.x,T.y,T.z,D)}for(let L=0,b=S.length;L<b;++L){const x=S[L],D=x.start,G=x.count;for(let F=D,q=D+G;F<q;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new An(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,d=new P;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new An(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hl=new ue,_i=new vd,br=new Eo,Gl=new P,Tr=new P,Er=new P,wr=new P,na=new P,Cr=new P,Vl=new P,Ar=new P;class Ot extends Ie{constructor(t=new Fe,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Cr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(na.fromBufferAttribute(d,t),o?Cr.addScaledVector(na,h):Cr.addScaledVector(na.sub(e),h))}e.add(Cr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),_i.copy(t.ray).recast(t.near),!(br.containsPoint(_i.origin)===!1&&(_i.intersectSphere(br,Gl)===null||_i.origin.distanceToSquared(Gl)>(t.far-t.near)**2))&&(Hl.copy(r).invert(),_i.copy(t.ray).applyMatrix4(Hl),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),T=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,R=T;v<R;v+=3){const C=a.getX(v),A=a.getX(v+1),L=a.getX(v+2);i=Rr(this,p,t,n,l,h,d,C,A,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=a.getX(m),T=a.getX(m+1),v=a.getX(m+2);i=Rr(this,o,t,n,l,h,d,S,T,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],S=Math.max(m.start,f.start),T=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=S,R=T;v<R;v+=3){const C=v,A=v+1,L=v+2;i=Rr(this,p,t,n,l,h,d,C,A,L),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const S=m,T=m+1,v=m+2;i=Rr(this,o,t,n,l,h,d,S,T,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Ep(s,t,e,n,i,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===di,a),c===null)return null;Ar.copy(a),Ar.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ar);return l<e.near||l>e.far?null:{distance:l,point:Ar.clone(),object:s}}function Rr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Tr),s.getVertexPosition(c,Er),s.getVertexPosition(l,wr);const h=Ep(s,t,e,n,Tr,Er,wr,Vl);if(h){const d=new P;fn.getBarycoord(Vl,Tr,Er,wr,d),i&&(h.uv=fn.getInterpolatedAttribute(i,a,c,l,d,new pt)),r&&(h.uv1=fn.getInterpolatedAttribute(r,a,c,l,d,new pt)),o&&(h.normal=fn.getInterpolatedAttribute(o,a,c,l,d,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new P,materialIndex:0};fn.getNormal(Tr,Er,wr,u.normal),h.face=u,h.barycoord=d}return h}class ye extends Fe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new se(l,3)),this.setAttribute("normal",new se(h,3)),this.setAttribute("uv",new se(d,2));function g(_,m,p,S,T,v,R,C,A,L,b){const x=v/A,D=R/L,G=v/2,F=R/2,q=C/2,Z=A+1,$=L+1;let et=0,W=0;const ct=new P;for(let gt=0;gt<$;gt++){const wt=gt*D-F;for(let Wt=0;Wt<Z;Wt++){const ce=Wt*x-G;ct[_]=ce*S,ct[m]=wt*T,ct[p]=q,l.push(ct.x,ct.y,ct.z),ct[_]=0,ct[m]=0,ct[p]=C>0?1:-1,h.push(ct.x,ct.y,ct.z),d.push(Wt/A),d.push(1-gt/L),et+=1}}for(let gt=0;gt<L;gt++)for(let wt=0;wt<A;wt++){const Wt=u+wt+Z*gt,ce=u+wt+Z*(gt+1),j=u+(wt+1)+Z*(gt+1),st=u+(wt+1)+Z*gt;c.push(Wt,ce,st),c.push(ce,j,st),W+=6}a.addGroup(f,W,b),f+=W,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function qe(s){const t={};for(let e=0;e<s.length;e++){const n=vs(s[e]);for(const i in n)t[i]=n[i]}return t}function wp(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function bd(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Cp={clone:vs,merge:qe};var Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=wp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Td extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new P,Wl=new pt,Xl=new pt;class rn extends Td{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(to*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fc*2*Math.atan(Math.tan(to*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ti.x,ti.y).multiplyScalar(-t/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-t/ti.z)}getViewSize(t,e){return this.getViewBounds(t,Wl,Xl),e.subVectors(Xl,Wl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(to*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Yi=-90,ji=1;class Pp extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(Yi,ji,t,e);i.layers=this.layers,this.add(i);const r=new rn(Yi,ji,t,e);r.layers=this.layers,this.add(r);const o=new rn(Yi,ji,t,e);o.layers=this.layers,this.add(o);const a=new rn(Yi,ji,t,e);a.layers=this.layers,this.add(a);const c=new rn(Yi,ji,t,e);c.layers=this.layers,this.add(c);const l=new rn(Yi,ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ed extends We{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:fs,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Lp extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ed(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ye(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:ai});r.uniforms.tEquirect.value=e;const o=new Ot(i,r),a=e.minFilter;return e.minFilter===ii&&(e.minFilter=on),new Pp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}class uo{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new uo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dp extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const ia=new P,Ip=new P,kp=new zt;class bi{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ia.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ia),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||kp.getNormalMatrix(t),i=this.coplanarPoint(ia).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const vi=new Eo,Pr=new P;class zc{constructor(t=new bi,e=new bi,n=new bi,i=new bi,r=new bi,o=new bi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],S=i[13],T=i[14],v=i[15];if(n[0].setComponents(c-r,u-l,m-f,v-p).normalize(),n[1].setComponents(c+r,u+l,m+f,v+p).normalize(),n[2].setComponents(c+o,u+h,m+g,v+S).normalize(),n[3].setComponents(c-o,u-h,m-g,v-S).normalize(),n[4].setComponents(c-a,u-d,m-_,v-T).normalize(),e===Xn)n[5].setComponents(c+a,u+d,m+_,v+T).normalize();else if(e===lo)n[5].setComponents(a,d,_,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vi)}intersectsSprite(t){return vi.center.set(0,0,0),vi.radius=.7071067811865476,vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(vi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Pr.x=i.normal.x>0?t.max.x:t.min.x,Pr.y=i.normal.y>0?t.max.y:t.min.y,Pr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fo extends Li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const po=new P,mo=new P,$l=new ue,Is=new vd,Lr=new Eo,sa=new P,ql=new P;class Bc extends Ie{constructor(t=new Fe,e=new fo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)po.fromBufferAttribute(e,i-1),mo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=po.distanceTo(mo);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lr.copy(n.boundingSphere),Lr.applyMatrix4(i),Lr.radius+=r,t.ray.intersectsSphere(Lr)===!1)return;$l.copy(i).invert(),Is.copy(t.ray).applyMatrix4($l);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=h.getX(_),S=h.getX(_+1),T=Dr(this,t,Is,c,p,S);T&&e.push(T)}if(this.isLineLoop){const _=h.getX(g-1),m=h.getX(f),p=Dr(this,t,Is,c,_,m);p&&e.push(p)}}else{const f=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=f,m=g-1;_<m;_+=l){const p=Dr(this,t,Is,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Dr(this,t,Is,c,g-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Dr(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(po.fromBufferAttribute(o,i),mo.fromBufferAttribute(o,r),e.distanceSqToSegment(po,mo,sa,ql)>n)return;sa.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(sa);if(!(c<t.near||c>t.far))return{distance:c,point:ql.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Yl=new P,jl=new P;class Up extends Bc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Yl.fromBufferAttribute(e,i),jl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Yl.distanceTo(jl);t.setAttribute("lineDistance",new se(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class dt extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Di extends We{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wd extends We{constructor(t,e,n,i,r,o,a,c,l,h=cs){if(h!==cs&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=Ri),n===void 0&&h===gs&&(n=ms),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ne,this.minFilter=c!==void 0?c:Ne,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],u=n[i+1]-h,f=(o-h)/u;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new pt:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],r=[],o=[],a=new P,c=new ue;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Vt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Vt(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hc extends Dn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Np extends Hc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Gc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,i(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Ir=new P,ra=new Gc,oa=new Gc,aa=new Gc;class Op extends Dn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Ir.subVectors(i[0],i[1]).add(i[0]),l=Ir);const d=i[a%r],u=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Ir.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Ir),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),ra.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,_,m),oa.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,_,m),aa.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(ra.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),oa.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),aa.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(ra.calc(c),oa.calc(c),aa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Jl(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Fp(s,t){const e=1-s;return e*e*t}function zp(s,t){return 2*(1-s)*s*t}function Bp(s,t){return s*s*t}function qs(s,t,e,n){return Fp(s,t)+zp(s,e)+Bp(s,n)}function Hp(s,t){const e=1-s;return e*e*e*t}function Gp(s,t){const e=1-s;return 3*e*e*s*t}function Vp(s,t){return 3*(1-s)*s*s*t}function Wp(s,t){return s*s*s*t}function Ys(s,t,e,n,i){return Hp(s,t)+Gp(s,e)+Vp(s,n)+Wp(s,i)}class Cd extends Dn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ys(t,i.x,r.x,o.x,a.x),Ys(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xp extends Dn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ys(t,i.x,r.x,o.x,a.x),Ys(t,i.y,r.y,o.y,a.y),Ys(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ad extends Dn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $p extends Dn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Rd extends Dn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(qs(t,i.x,r.x,o.x),qs(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qp extends Dn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(qs(t,i.x,r.x,o.x),qs(t,i.y,r.y,o.y),qs(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pd extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(Jl(a,c.x,l.x,h.x,d.x),Jl(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var Kl=Object.freeze({__proto__:null,ArcCurve:Np,CatmullRomCurve3:Op,CubicBezierCurve:Cd,CubicBezierCurve3:Xp,EllipseCurve:Hc,LineCurve:Ad,LineCurve3:$p,QuadraticBezierCurve:Rd,QuadraticBezierCurve3:qp,SplineCurve:Pd});class Yp extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Kl[i.type]().fromJSON(i))}return this}}class jp extends Yp{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ad(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Rd(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Cd(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Pd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new Hc(t,e,n,i,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Vc extends Fe{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Vt(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new P,u=new pt,f=new P,g=new P,_=new P;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let S=0;S<=e;S++){const T=n+S*h*i,v=Math.sin(T),R=Math.cos(T);for(let C=0;C<=t.length-1;C++){d.x=t[C].x*v,d.y=t[C].y,d.z=t[C].x*R,o.push(d.x,d.y,d.z),u.x=S/e,u.y=C/(t.length-1),a.push(u.x,u.y);const A=c[3*C+0]*v,L=c[3*C+1],b=c[3*C+0]*R;l.push(A,L,b)}}for(let S=0;S<e;S++)for(let T=0;T<t.length-1;T++){const v=T+S*t.length,R=v,C=v+t.length,A=v+t.length+1,L=v+1;r.push(R,C,L),r.push(A,L,C)}this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("uv",new se(a,2)),this.setAttribute("normal",new se(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.points,t.segments,t.phiStart,t.phiLength)}}class wo extends Vc{constructor(t=1,e=1,n=4,i=8){const r=new jp;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new wo(t.radius,t.length,t.capSegments,t.radialSegments)}}class go extends Fe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new P,h=new pt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new se(o,3)),this.setAttribute("normal",new se(a,3)),this.setAttribute("uv",new se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new go(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ye extends Fe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;S(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new se(d,3)),this.setAttribute("normal",new se(u,3)),this.setAttribute("uv",new se(f,2));function S(){const v=new P,R=new P;let C=0;const A=(e-t)/n;for(let L=0;L<=r;L++){const b=[],x=L/r,D=x*(e-t)+t;for(let G=0;G<=i;G++){const F=G/i,q=F*c+a,Z=Math.sin(q),$=Math.cos(q);R.x=D*Z,R.y=-x*n+m,R.z=D*$,d.push(R.x,R.y,R.z),v.set(Z,A,$).normalize(),u.push(v.x,v.y,v.z),f.push(F,1-x),b.push(g++)}_.push(b)}for(let L=0;L<i;L++)for(let b=0;b<r;b++){const x=_[b][L],D=_[b+1][L],G=_[b+1][L+1],F=_[b][L+1];(t>0||b!==0)&&(h.push(x,D,F),C+=3),(e>0||b!==r-1)&&(h.push(D,G,F),C+=3)}l.addGroup(p,C,0),p+=C}function T(v){const R=g,C=new pt,A=new P;let L=0;const b=v===!0?t:e,x=v===!0?1:-1;for(let G=1;G<=i;G++)d.push(0,m*x,0),u.push(0,x,0),f.push(.5,.5),g++;const D=g;for(let G=0;G<=i;G++){const q=G/i*c+a,Z=Math.cos(q),$=Math.sin(q);A.x=b*$,A.y=m*x,A.z=b*Z,d.push(A.x,A.y,A.z),u.push(0,x,0),C.x=Z*.5+.5,C.y=$*.5*x+.5,f.push(C.x,C.y),g++}for(let G=0;G<i;G++){const F=R+G,q=D+G;v===!0?h.push(q,q+1,F):h.push(q+1,q,F),L+=3}l.addGroup(p,L,v===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ye(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wc extends Ye{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Wc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Co extends Fe{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new se(r,3)),this.setAttribute("normal",new se(r.slice(),3)),this.setAttribute("uv",new se(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const T=new P,v=new P,R=new P;for(let C=0;C<e.length;C+=3)f(e[C+0],T),f(e[C+1],v),f(e[C+2],R),c(T,v,R,S)}function c(S,T,v,R){const C=R+1,A=[];for(let L=0;L<=C;L++){A[L]=[];const b=S.clone().lerp(v,L/C),x=T.clone().lerp(v,L/C),D=C-L;for(let G=0;G<=D;G++)G===0&&L===C?A[L][G]=b:A[L][G]=b.clone().lerp(x,G/D)}for(let L=0;L<C;L++)for(let b=0;b<2*(C-L)-1;b++){const x=Math.floor(b/2);b%2===0?(u(A[L][x+1]),u(A[L+1][x]),u(A[L][x])):(u(A[L][x+1]),u(A[L+1][x+1]),u(A[L+1][x]))}}function l(S){const T=new P;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(S),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){const S=new P;for(let T=0;T<r.length;T+=3){S.x=r[T+0],S.y=r[T+1],S.z=r[T+2];const v=m(S)/2/Math.PI+.5,R=p(S)/Math.PI+.5;o.push(v,1-R)}g(),d()}function d(){for(let S=0;S<o.length;S+=6){const T=o[S+0],v=o[S+2],R=o[S+4],C=Math.max(T,v,R),A=Math.min(T,v,R);C>.9&&A<.1&&(T<.2&&(o[S+0]+=1),v<.2&&(o[S+2]+=1),R<.2&&(o[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,T){const v=S*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function g(){const S=new P,T=new P,v=new P,R=new P,C=new pt,A=new pt,L=new pt;for(let b=0,x=0;b<r.length;b+=9,x+=6){S.set(r[b+0],r[b+1],r[b+2]),T.set(r[b+3],r[b+4],r[b+5]),v.set(r[b+6],r[b+7],r[b+8]),C.set(o[x+0],o[x+1]),A.set(o[x+2],o[x+3]),L.set(o[x+4],o[x+5]),R.copy(S).add(T).add(v).divideScalar(3);const D=m(R);_(C,x+0,S,D),_(A,x+2,T,D),_(L,x+4,v,D)}}function _(S,T,v,R){R<0&&S.x===1&&(o[T]=S.x-1),v.x===0&&v.z===0&&(o[T]=R/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Co(t.vertices,t.indices,t.radius,t.details)}}class Xc extends Co{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xc(t.radius,t.detail)}}const kr=new P,Ur=new P,ca=new P,Nr=new fn;class Jp extends Fe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(to*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},f=[];for(let g=0;g<c;g+=3){o?(l[0]=o.getX(g),l[1]=o.getX(g+1),l[2]=o.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:_,b:m,c:p}=Nr;if(_.fromBufferAttribute(a,l[0]),m.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Nr.getNormal(ca),d[0]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,d[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,d[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let S=0;S<3;S++){const T=(S+1)%3,v=d[S],R=d[T],C=Nr[h[S]],A=Nr[h[T]],L=`${v}_${R}`,b=`${R}_${v}`;b in u&&u[b]?(ca.dot(u[b].normal)<=r&&(f.push(C.x,C.y,C.z),f.push(A.x,A.y,A.z)),u[b]=null):L in u||(u[L]={index0:l[S],index1:l[T],normal:ca.clone()})}}for(const g in u)if(u[g]){const{index0:_,index1:m}=u[g];kr.fromBufferAttribute(a,_),Ur.fromBufferAttribute(a,m),f.push(kr.x,kr.y,kr.z),f.push(Ur.x,Ur.y,Ur.z)}this.setAttribute("position",new se(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class $c extends Co{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new $c(t.radius,t.detail)}}class bs extends Fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const S=p*u-o;for(let T=0;T<l;T++){const v=T*d-r;g.push(v,-S,0),_.push(0,0,1),m.push(T/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const T=S+l*p,v=S+l*(p+1),R=S+1+l*(p+1),C=S+1+l*p;f.push(T,v,C),f.push(v,R,C)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.width,t.height,t.widthSegments,t.heightSegments)}}class me extends Fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new P,u=new P,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const S=[],T=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const C=R/e;d.x=-t*Math.cos(i+C*r)*Math.sin(o+T*a),d.y=t*Math.cos(o+T*a),d.z=t*Math.sin(i+C*r)*Math.sin(o+T*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(C+v,1-T),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const T=h[p][S+1],v=h[p][S],R=h[p+1][S],C=h[p+1][S+1];(p!==0||o>0)&&f.push(T,v,C),(p!==n-1||c<Math.PI)&&f.push(v,R,C)}this.setIndex(f),this.setAttribute("position",new se(g,3)),this.setAttribute("normal",new se(_,3)),this.setAttribute("uv",new se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ao extends Fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new P,d=new P,u=new P;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,S=(i+1)*f+g;o.push(_,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new se(a,3)),this.setAttribute("normal",new se(c,3)),this.setAttribute("uv",new se(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ao(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Oe extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ji extends Li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Kp extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Zp extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class qc extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Qp extends qc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const la=new ue,Zl=new P,Ql=new P;class Ld{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Zl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zl),Ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ql),e.updateMatrixWorld(),la.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(la)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const th=new ue,ks=new P,ha=new P;class t0 extends Ld{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ks.setFromMatrixPosition(t.matrixWorld),n.position.copy(ks),ha.copy(n.position),ha.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ha),n.updateMatrixWorld(),i.makeTranslation(-ks.x,-ks.y,-ks.z),th.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(th)}}class _o extends qc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new t0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Dd extends Td{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class e0 extends Ld{constructor(){super(new Dd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class n0 extends qc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new e0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class i0 extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class s0{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=eh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=eh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function eh(){return performance.now()}function nh(s,t,e,n){const i=r0(n);switch(e){case ad:return s*t;case ld:return s*t;case hd:return s*t*2;case dd:return s*t/i.components*i.byteLength;case Uc:return s*t/i.components*i.byteLength;case ud:return s*t*2/i.components*i.byteLength;case Nc:return s*t*2/i.components*i.byteLength;case cd:return s*t*3/i.components*i.byteLength;case Cn:return s*t*4/i.components*i.byteLength;case Oc:return s*t*4/i.components*i.byteLength;case jr:case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Kr:case Zr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Wa:return Math.max(s,16)*Math.max(t,8)/4;case Ha:case Va:return Math.max(s,8)*Math.max(t,8)/2;case Xa:case $a:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Za:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Qa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ec:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case nc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ac:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Qr:case cc:case lc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case fd:case hc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case dc:case uc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function r0(s){switch(s){case Yn:case sd:return{byteLength:1,components:1};case tr:case rd:case nr:return{byteLength:2,components:1};case Ic:case kc:return{byteLength:2,components:4};case Ri:case Dc:case Wn:return{byteLength:4,components:1};case od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Id(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function o0(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=s.createBuffer();s.bindBuffer(c,u),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];s.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,l0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,d0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,u0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,x0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,w0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,A0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,R0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,L0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,D0=`vec3 transformedNormal = objectNormal;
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
#endif`,I0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",F0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,B0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,H0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,X0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,j0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Z0=`uniform bool receiveShadow;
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
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`struct PhysicalMaterial {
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
}`,om=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Rm=`#ifdef USE_NORMALMAP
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,km=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,$m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jm=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`uniform float scale;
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
}`,yg=`uniform vec3 diffuse;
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
}`,xg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,Eg=`#define MATCAP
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
}`,wg=`#define NORMAL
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
}`,Cg=`#define NORMAL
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
}`,Ag=`#define PHONG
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
}`,Rg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Lg=`#define STANDARD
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
}`,Dg=`#define TOON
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
}`,Ig=`#define TOON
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
}`,kg=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Ng=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,Fg=`uniform float rotation;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:a0,alphahash_pars_fragment:c0,alphamap_fragment:l0,alphamap_pars_fragment:h0,alphatest_fragment:d0,alphatest_pars_fragment:u0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:_0,beginnormal_vertex:v0,bsdfs:y0,iridescence_fragment:x0,bumpmap_pars_fragment:M0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:E0,color_fragment:w0,color_pars_fragment:C0,color_pars_vertex:A0,color_vertex:R0,common:P0,cube_uv_reflection_fragment:L0,defaultnormal_vertex:D0,displacementmap_pars_vertex:I0,displacementmap_vertex:k0,emissivemap_fragment:U0,emissivemap_pars_fragment:N0,colorspace_fragment:O0,colorspace_pars_fragment:F0,envmap_fragment:z0,envmap_common_pars_fragment:B0,envmap_pars_fragment:H0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:Q0,envmap_vertex:V0,fog_vertex:W0,fog_pars_vertex:X0,fog_fragment:$0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:j0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:K0,lights_pars_begin:Z0,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:om,lights_fragment_maps:am,lights_fragment_end:cm,logdepthbuf_fragment:lm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:dm,logdepthbuf_vertex:um,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:vm,morphinstance_vertex:ym,morphcolor_vertex:xm,morphnormal_vertex:Mm,morphtarget_pars_vertex:Sm,morphtarget_vertex:bm,normal_fragment_begin:Tm,normal_fragment_maps:Em,normal_pars_fragment:wm,normal_pars_vertex:Cm,normal_vertex:Am,normalmap_pars_fragment:Rm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Lm,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Im,opaque_fragment:km,packing:Um,premultiplied_alpha_fragment:Nm,project_vertex:Om,dithering_fragment:Fm,dithering_pars_fragment:zm,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:$m,skinning_pars_vertex:qm,skinning_vertex:Ym,skinnormal_vertex:jm,specularmap_fragment:Jm,specularmap_pars_fragment:Km,tonemapping_fragment:Zm,tonemapping_pars_fragment:Qm,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:og,background_frag:ag,backgroundCube_vert:cg,backgroundCube_frag:lg,cube_vert:hg,cube_frag:dg,depth_vert:ug,depth_frag:fg,distanceRGBA_vert:pg,distanceRGBA_frag:mg,equirect_vert:gg,equirect_frag:_g,linedashed_vert:vg,linedashed_frag:yg,meshbasic_vert:xg,meshbasic_frag:Mg,meshlambert_vert:Sg,meshlambert_frag:bg,meshmatcap_vert:Tg,meshmatcap_frag:Eg,meshnormal_vert:wg,meshnormal_frag:Cg,meshphong_vert:Ag,meshphong_frag:Rg,meshphysical_vert:Pg,meshphysical_frag:Lg,meshtoon_vert:Dg,meshtoon_frag:Ig,points_vert:kg,points_frag:Ug,shadow_vert:Ng,shadow_frag:Og,sprite_vert:Fg,sprite_frag:zg},rt={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Ln={basic:{uniforms:qe([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:qe([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:qe([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:qe([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:qe([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:qe([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:qe([rt.points,rt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:qe([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:qe([rt.common,rt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:qe([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:qe([rt.sprite,rt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:qe([rt.common,rt.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:qe([rt.lights,rt.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Ln.physical={uniforms:qe([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Or={r:0,b:0,g:0},yi=new gn,Bg=new ue;function Hg(s,t,e,n,i,r,o){const a=new Gt(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(T){let v=T.isScene===!0?T.background:null;return v&&v.isTexture&&(v=(T.backgroundBlurriness>0?e:t).get(v)),v}function _(T){let v=!1;const R=g(T);R===null?p(a,c):R&&R.isColor&&(p(R,1),v=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(T,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===To)?(h===void 0&&(h=new Ot(new ye(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:vs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),yi.copy(v.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(yi)),h.material.toneMapped=Qt.getTransfer(R.colorSpace)!==oe,(d!==R||u!==R.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=R,u=R.version,f=s.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Ot(new bs(2,2),new ui({name:"BackgroundMaterial",uniforms:vs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(R.colorSpace)!==oe,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,d=R,u=R.version,f=s.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function p(T,v){T.getRGB(Or,bd(s)),n.buffers.color.setClear(Or.r,Or.g,Or.b,v,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(T,v=1){a.set(T),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,p(a,c)},render:_,addToRenderList:m,dispose:S}}function Gg(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let r=i,o=!1;function a(x,D,G,F,q){let Z=!1;const $=d(F,G,D);r!==$&&(r=$,l(r.object)),Z=f(x,F,G,q),Z&&g(x,F,G,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(x,D,G,F),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return s.createVertexArray()}function l(x){return s.bindVertexArray(x)}function h(x){return s.deleteVertexArray(x)}function d(x,D,G){const F=G.wireframe===!0;let q=n[x.id];q===void 0&&(q={},n[x.id]=q);let Z=q[D.id];Z===void 0&&(Z={},q[D.id]=Z);let $=Z[F];return $===void 0&&($=u(c()),Z[F]=$),$}function u(x){const D=[],G=[],F=[];for(let q=0;q<e;q++)D[q]=0,G[q]=0,F[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:F,object:x,attributes:{},index:null}}function f(x,D,G,F){const q=r.attributes,Z=D.attributes;let $=0;const et=G.getAttributes();for(const W in et)if(et[W].location>=0){const gt=q[W];let wt=Z[W];if(wt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(wt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(wt=x.instanceColor)),gt===void 0||gt.attribute!==wt||wt&&gt.data!==wt.data)return!0;$++}return r.attributesNum!==$||r.index!==F}function g(x,D,G,F){const q={},Z=D.attributes;let $=0;const et=G.getAttributes();for(const W in et)if(et[W].location>=0){let gt=Z[W];gt===void 0&&(W==="instanceMatrix"&&x.instanceMatrix&&(gt=x.instanceMatrix),W==="instanceColor"&&x.instanceColor&&(gt=x.instanceColor));const wt={};wt.attribute=gt,gt&&gt.data&&(wt.data=gt.data),q[W]=wt,$++}r.attributes=q,r.attributesNum=$,r.index=F}function _(){const x=r.newAttributes;for(let D=0,G=x.length;D<G;D++)x[D]=0}function m(x){p(x,0)}function p(x,D){const G=r.newAttributes,F=r.enabledAttributes,q=r.attributeDivisors;G[x]=1,F[x]===0&&(s.enableVertexAttribArray(x),F[x]=1),q[x]!==D&&(s.vertexAttribDivisor(x,D),q[x]=D)}function S(){const x=r.newAttributes,D=r.enabledAttributes;for(let G=0,F=D.length;G<F;G++)D[G]!==x[G]&&(s.disableVertexAttribArray(G),D[G]=0)}function T(x,D,G,F,q,Z,$){$===!0?s.vertexAttribIPointer(x,D,G,q,Z):s.vertexAttribPointer(x,D,G,F,q,Z)}function v(x,D,G,F){_();const q=F.attributes,Z=G.getAttributes(),$=D.defaultAttributeValues;for(const et in Z){const W=Z[et];if(W.location>=0){let ct=q[et];if(ct===void 0&&(et==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),et==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor)),ct!==void 0){const gt=ct.normalized,wt=ct.itemSize,Wt=t.get(ct);if(Wt===void 0)continue;const ce=Wt.buffer,j=Wt.type,st=Wt.bytesPerElement,St=j===s.INT||j===s.UNSIGNED_INT||ct.gpuType===Dc;if(ct.isInterleavedBufferAttribute){const lt=ct.data,Lt=lt.stride,kt=ct.offset;if(lt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<W.locationSize;Xt++)p(W.location+Xt,lt.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Xt=0;Xt<W.locationSize;Xt++)m(W.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let Xt=0;Xt<W.locationSize;Xt++)T(W.location+Xt,wt/W.locationSize,j,gt,Lt*st,(kt+wt/W.locationSize*Xt)*st,St)}else{if(ct.isInstancedBufferAttribute){for(let lt=0;lt<W.locationSize;lt++)p(W.location+lt,ct.meshPerAttribute);x.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let lt=0;lt<W.locationSize;lt++)m(W.location+lt);s.bindBuffer(s.ARRAY_BUFFER,ce);for(let lt=0;lt<W.locationSize;lt++)T(W.location+lt,wt/W.locationSize,j,gt,wt*st,wt/W.locationSize*lt*st,St)}}else if($!==void 0){const gt=$[et];if(gt!==void 0)switch(gt.length){case 2:s.vertexAttrib2fv(W.location,gt);break;case 3:s.vertexAttrib3fv(W.location,gt);break;case 4:s.vertexAttrib4fv(W.location,gt);break;default:s.vertexAttrib1fv(W.location,gt)}}}}S()}function R(){L();for(const x in n){const D=n[x];for(const G in D){const F=D[G];for(const q in F)h(F[q].object),delete F[q];delete D[G]}delete n[x]}}function C(x){if(n[x.id]===void 0)return;const D=n[x.id];for(const G in D){const F=D[G];for(const q in F)h(F[q].object),delete F[q];delete D[G]}delete n[x.id]}function A(x){for(const D in n){const G=n[D];if(G[x.id]===void 0)continue;const F=G[x.id];for(const q in F)h(F[q].object),delete F[q];delete G[x.id]}}function L(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Vg(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Wg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(A){return!(A!==Cn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const L=A===nr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Yn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Wn&&!L)}function c(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),S=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:R,maxSamples:C}}function Xg(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new bi,a=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||r&&!m)r?h(null):l();else{const S=r?0:n,T=S*4;let v=p.clippingState||null;c.value=v,v=h(g,u,T,f);for(let R=0;R!==T;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,S=u.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,v=f;T!==_;++T,v+=4)o.copy(d[T]).applyMatrix4(S,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function $g(s){let t=new WeakMap;function e(o,a){return a===Fa?o.mapping=fs:a===za&&(o.mapping=ps),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fa||a===za)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Lp(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ss=4,ih=[.125,.215,.35,.446,.526,.582],wi=20,da=new Dd,sh=new Gt;let ua=null,fa=0,pa=0,ma=!1;const Ti=(1+Math.sqrt(5))/2,Ki=1/Ti,rh=[new P(-Ti,Ki,0),new P(Ti,Ki,0),new P(-Ki,0,Ti),new P(Ki,0,Ti),new P(0,Ti,-Ki),new P(0,Ti,Ki),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class oh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ua,fa,pa),this._renderer.xr.enabled=ma,t.scissorTest=!1,Fr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fs||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:nr,format:Cn,colorSpace:_s,depthBuffer:!1},i=ah(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ah(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qg(r)),this._blurMaterial=Yg(r,t,e)}return i}_compileMaterial(t){const e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,da)}_sceneToCubeUV(t,e,n,i){const a=new rn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(sh),h.toneMapping=ci,h.autoClear=!1;const f=new qn({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),g=new Ot(new ye,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(sh),_=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):S===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const T=this._cubeSize;Fr(i,S*T,p>2?T:0,T,T),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===fs||t.mapping===ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ch());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Fr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,da)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rh[(i-r-1)%rh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Ot(this._lodPlanes[i],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*wi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):wi;m>wi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${wi}`);const p=[];let S=0;for(let A=0;A<wi;++A){const L=A/_,b=Math.exp(-L*L/2);p.push(b),A===0?S+=b:A<m&&(S+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:T}=this;u.dTheta.value=g,u.mipInt.value=T-n;const v=this._sizeLods[i],R=3*v*(i>T-ss?i-T+ss:0),C=4*(this._cubeSize-v);Fr(e,R,C,3*v,2*v),c.setRenderTarget(e),c.render(d,da)}}function qg(s){const t=[],e=[],n=[];let i=s;const r=s-ss+1+ih.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ss?c=ih[o-s+ss-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*f),T=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let C=0;C<f;C++){const A=C%3*2/3-1,L=C>2?0:-1,b=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];S.set(b,_*g*C),T.set(u,m*g*C);const x=[C,C,C,C,C,C];v.set(x,p*g*C)}const R=new Fe;R.setAttribute("position",new An(S,_)),R.setAttribute("uv",new An(T,m)),R.setAttribute("faceIndex",new An(v,p)),t.push(R),i>ss&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ah(s,t,e){const n=new Pi(s,t,e);return n.texture.mapping=To,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Yg(s,t,e){const n=new Float32Array(wi),i=new P(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:wi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function ch(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function lh(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function jg(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Fa||c===za,h=c===fs||c===ps;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new oh(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new oh(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Jg(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&ns("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Kg(s,t,e,n){const i={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete i[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",o),i[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],s.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const S=f.array;_=f.version;for(let T=0,v=S.length;T<v;T+=3){const R=S[T+0],C=S[T+1],A=S[T+2];u.push(R,C,C,A,A,R)}}else if(g!==void 0){const S=g.array;_=g.version;for(let T=0,v=S.length/3-1;T<v;T+=3){const R=T+0,C=T+1,A=T+2;u.push(R,C,C,A,A,R)}}else return;const m=new(md(u)?Sd:Md)(u,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Zg(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*_[S];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Qg(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function t_(s,t,e){const n=new WeakMap,i=new ae;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let x=function(){L.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),m===!0&&(v=3);let R=a.attributes.position.count*v,C=1;R>t.maxTextureSize&&(C=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const A=new Float32Array(R*C*4*d),L=new _d(A,R,C,d);L.type=Wn,L.needsUpdate=!0;const b=v*4;for(let D=0;D<d;D++){const G=p[D],F=S[D],q=T[D],Z=R*C*4*D;for(let $=0;$<G.count;$++){const et=$*b;g===!0&&(i.fromBufferAttribute(G,$),A[Z+et+0]=i.x,A[Z+et+1]=i.y,A[Z+et+2]=i.z,A[Z+et+3]=0),_===!0&&(i.fromBufferAttribute(F,$),A[Z+et+4]=i.x,A[Z+et+5]=i.y,A[Z+et+6]=i.z,A[Z+et+7]=0),m===!0&&(i.fromBufferAttribute(q,$),A[Z+et+8]=i.x,A[Z+et+9]=i.y,A[Z+et+10]=i.z,A[Z+et+11]=q.itemSize===4?i.w:1)}}u={count:d,texture:L,size:new pt(R,C)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(s,"morphTargetBaseInfluence",_),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function e_(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const kd=new We,hh=new wd(1,1),Ud=new _d,Nd=new mp,Od=new Ed,dh=[],uh=[],fh=new Float32Array(16),ph=new Float32Array(9),mh=new Float32Array(4);function Ts(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=dh[i];if(r===void 0&&(r=new Float32Array(i),dh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Re(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ro(s,t){let e=uh[t];e===void 0&&(e=new Int32Array(t),uh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function n_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function i_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function s_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function r_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function o_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;mh.set(n),s.uniformMatrix2fv(this.addr,!1,mh),Pe(e,n)}}function a_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;ph.set(n),s.uniformMatrix3fv(this.addr,!1,ph),Pe(e,n)}}function c_(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;fh.set(n),s.uniformMatrix4fv(this.addr,!1,fh),Pe(e,n)}}function l_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function h_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function d_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function u_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function f_(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function p_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function m_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function g_(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function __(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(hh.compareFunction=pd,r=hh):r=kd,e.setTexture2D(t||r,i)}function v_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Nd,i)}function y_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Od,i)}function x_(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ud,i)}function M_(s){switch(s){case 5126:return n_;case 35664:return i_;case 35665:return s_;case 35666:return r_;case 35674:return o_;case 35675:return a_;case 35676:return c_;case 5124:case 35670:return l_;case 35667:case 35671:return h_;case 35668:case 35672:return d_;case 35669:case 35673:return u_;case 5125:return f_;case 36294:return p_;case 36295:return m_;case 36296:return g_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return v_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return x_}}function S_(s,t){s.uniform1fv(this.addr,t)}function b_(s,t){const e=Ts(t,this.size,2);s.uniform2fv(this.addr,e)}function T_(s,t){const e=Ts(t,this.size,3);s.uniform3fv(this.addr,e)}function E_(s,t){const e=Ts(t,this.size,4);s.uniform4fv(this.addr,e)}function w_(s,t){const e=Ts(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function C_(s,t){const e=Ts(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function A_(s,t){const e=Ts(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function R_(s,t){s.uniform1iv(this.addr,t)}function P_(s,t){s.uniform2iv(this.addr,t)}function L_(s,t){s.uniform3iv(this.addr,t)}function D_(s,t){s.uniform4iv(this.addr,t)}function I_(s,t){s.uniform1uiv(this.addr,t)}function k_(s,t){s.uniform2uiv(this.addr,t)}function U_(s,t){s.uniform3uiv(this.addr,t)}function N_(s,t){s.uniform4uiv(this.addr,t)}function O_(s,t,e){const n=this.cache,i=t.length,r=Ro(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||kd,r[o])}function F_(s,t,e){const n=this.cache,i=t.length,r=Ro(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Nd,r[o])}function z_(s,t,e){const n=this.cache,i=t.length,r=Ro(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Od,r[o])}function B_(s,t,e){const n=this.cache,i=t.length,r=Ro(e,i);Re(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Ud,r[o])}function H_(s){switch(s){case 5126:return S_;case 35664:return b_;case 35665:return T_;case 35666:return E_;case 35674:return w_;case 35675:return C_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return I_;case 36294:return k_;case 36295:return U_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return O_;case 35679:case 36299:case 36307:return F_;case 35680:case 36300:case 36308:case 36293:return z_;case 36289:case 36303:case 36311:case 36292:return B_}}class G_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M_(e.type)}}class V_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H_(e.type)}}class W_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function gh(s,t){s.seq.push(t),s.map[t.id]=t}function X_(s,t,e){const n=s.name,i=n.length;for(ga.lastIndex=0;;){const r=ga.exec(n),o=ga.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){gh(e,l===void 0?new G_(a,s,t):new V_(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new W_(a),gh(e,d)),e=d}}}class eo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);X_(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function _h(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const $_=37297;let q_=0;function Y_(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const vh=new zt;function j_(s){Qt._getMatrix(vh,Qt.workingColorSpace,s);const t=`mat3( ${vh.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case co:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function yh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Y_(s.getShaderSource(t),o)}else return i}function J_(s,t){const e=j_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K_(s,t){let e;switch(t){case Gf:e="Linear";break;case Vf:e="Reinhard";break;case Wf:e="Cineon";break;case nd:e="ACESFilmic";break;case $f:e="AgX";break;case qf:e="Neutral";break;case Xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const zr=new P;function Z_(){Qt.getLuminanceCoefficients(zr);const s=zr.x.toFixed(4),t=zr.y.toFixed(4),e=zr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function tv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ev(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Hs(s){return s!==""}function xh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pc(s){return s.replace(nv,sv)}const iv=new Map;function sv(s,t){let e=Ht[t];if(e===void 0){const n=iv.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pc(e)}const rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sh(s){return s.replace(rv,ov)}function ov(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function av(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Pc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Aa?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bn&&(t="SHADOWMAP_TYPE_VSM"),t}function cv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case fs:case ps:t="ENVMAP_TYPE_CUBE";break;case To:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function hv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Lc:t="ENVMAP_BLENDING_MULTIPLY";break;case Bf:t="ENVMAP_BLENDING_MIX";break;case Hf:t="ENVMAP_BLENDING_ADD";break}return t}function dv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function uv(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=av(e),l=cv(e),h=lv(e),d=hv(e),u=dv(e),f=Q_(e),g=tv(r),_=i.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(m=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[bh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?Ht.tonemapping_pars_fragment:"",e.toneMapping!==ci?K_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,J_("linearToOutputTexel",e.outputColorSpace),Z_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),o=pc(o),o=xh(o,e),o=Mh(o,e),a=pc(a),a=xh(a,e),a=Mh(a,e),o=Sh(o),a=Sh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=S+m+o,v=S+p+a,R=_h(i,i.VERTEX_SHADER,T),C=_h(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,C),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(D){if(s.debug.checkShaderErrors){const G=i.getProgramInfoLog(_).trim(),F=i.getShaderInfoLog(R).trim(),q=i.getShaderInfoLog(C).trim();let Z=!0,$=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,C);else{const et=yh(i,R,"vertex"),W=yh(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+et+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(F===""||q==="")&&($=!1);$&&(D.diagnostics={runnable:Z,programLog:G,vertexShader:{log:F,prefix:m},fragmentShader:{log:q,prefix:p}})}i.deleteShader(R),i.deleteShader(C),L=new eo(i,_),b=ev(i,_)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=i.getProgramParameter(_,$_)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}let fv=0;class pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mv(t),e.set(t,n)),n}}class mv{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}}function gv(s,t,e,n,i,r,o){const a=new yd,c=new pv,l=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,x,D,G,F){const q=G.fog,Z=F.geometry,$=b.isMeshStandardMaterial?G.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||$),W=et&&et.mapping===To?et.image.height:null,ct=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const gt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,wt=gt!==void 0?gt.length:0;let Wt=0;Z.morphAttributes.position!==void 0&&(Wt=1),Z.morphAttributes.normal!==void 0&&(Wt=2),Z.morphAttributes.color!==void 0&&(Wt=3);let ce,j,st,St;if(ct){const ie=Ln[ct];ce=ie.vertexShader,j=ie.fragmentShader}else ce=b.vertexShader,j=b.fragmentShader,c.update(b),st=c.getVertexShaderID(b),St=c.getFragmentShaderID(b);const lt=s.getRenderTarget(),Lt=s.state.buffers.depth.getReversed(),kt=F.isInstancedMesh===!0,Xt=F.isBatchedMesh===!0,ge=!!b.map,jt=!!b.matcap,Se=!!et,I=!!b.aoMap,ln=!!b.lightMap,$t=!!b.bumpMap,qt=!!b.normalMap,Ct=!!b.displacementMap,de=!!b.emissiveMap,Tt=!!b.metalnessMap,w=!!b.roughnessMap,y=b.anisotropy>0,O=b.clearcoat>0,J=b.dispersion>0,tt=b.iridescence>0,Y=b.sheen>0,bt=b.transmission>0,ht=y&&!!b.anisotropyMap,_t=O&&!!b.clearcoatMap,Jt=O&&!!b.clearcoatNormalMap,it=O&&!!b.clearcoatRoughnessMap,vt=tt&&!!b.iridescenceMap,Pt=tt&&!!b.iridescenceThicknessMap,Dt=Y&&!!b.sheenColorMap,yt=Y&&!!b.sheenRoughnessMap,Yt=!!b.specularMap,Bt=!!b.specularColorMap,le=!!b.specularIntensityMap,k=bt&&!!b.transmissionMap,ot=bt&&!!b.thicknessMap,V=!!b.gradientMap,K=!!b.alphaMap,ft=b.alphaTest>0,ut=!!b.alphaHash,Ft=!!b.extensions;let xe=ci;b.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(xe=s.toneMapping);const ze={shaderID:ct,shaderType:b.type,shaderName:b.name,vertexShader:ce,fragmentShader:j,defines:b.defines,customVertexShaderID:st,customFragmentShaderID:St,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:Xt,batchingColor:Xt&&F._colorsTexture!==null,instancing:kt,instancingColor:kt&&F.instanceColor!==null,instancingMorph:kt&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?s.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:_s,alphaToCoverage:!!b.alphaToCoverage,map:ge,matcap:jt,envMap:Se,envMapMode:Se&&et.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:ln,bumpMap:$t,normalMap:qt,displacementMap:u&&Ct,emissiveMap:de,normalMapObjectSpace:qt&&b.normalMapType===Kf,normalMapTangentSpace:qt&&b.normalMapType===Fc,metalnessMap:Tt,roughnessMap:w,anisotropy:y,anisotropyMap:ht,clearcoat:O,clearcoatMap:_t,clearcoatNormalMap:Jt,clearcoatRoughnessMap:it,dispersion:J,iridescence:tt,iridescenceMap:vt,iridescenceThicknessMap:Pt,sheen:Y,sheenColorMap:Dt,sheenRoughnessMap:yt,specularMap:Yt,specularColorMap:Bt,specularIntensityMap:le,transmission:bt,transmissionMap:k,thicknessMap:ot,gradientMap:V,opaque:b.transparent===!1&&b.blending===as&&b.alphaToCoverage===!1,alphaMap:K,alphaTest:ft,alphaHash:ut,combine:b.combine,mapUv:ge&&_(b.map.channel),aoMapUv:I&&_(b.aoMap.channel),lightMapUv:ln&&_(b.lightMap.channel),bumpMapUv:$t&&_(b.bumpMap.channel),normalMapUv:qt&&_(b.normalMap.channel),displacementMapUv:Ct&&_(b.displacementMap.channel),emissiveMapUv:de&&_(b.emissiveMap.channel),metalnessMapUv:Tt&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:ht&&_(b.anisotropyMap.channel),clearcoatMapUv:_t&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:yt&&_(b.sheenRoughnessMap.channel),specularMapUv:Yt&&_(b.specularMap.channel),specularColorMapUv:Bt&&_(b.specularColorMap.channel),specularIntensityMapUv:le&&_(b.specularIntensityMap.channel),transmissionMapUv:k&&_(b.transmissionMap.channel),thicknessMapUv:ot&&_(b.thicknessMap.channel),alphaMapUv:K&&_(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(qt||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(ge||K),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Lt,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:wt,morphTextureStride:Wt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:xe,decodeVideoTexture:ge&&b.map.isVideoTexture===!0&&Qt.getTransfer(b.map.colorSpace)===oe,decodeVideoTextureEmissive:de&&b.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(b.emissiveMap.colorSpace)===oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Gn,flipSided:b.side===je,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ft&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&b.extensions.multiDraw===!0||Xt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function p(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)x.push(D),x.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(S(x,b),T(x,b),x.push(s.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function S(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function T(b,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){const x=g[b.type];let D;if(x){const G=Ln[x];D=Cp.clone(G.uniforms)}else D=b.uniforms;return D}function R(b,x){let D;for(let G=0,F=h.length;G<F;G++){const q=h[G];if(q.cacheKey===x){D=q,++D.usedTimes;break}}return D===void 0&&(D=new uv(s,x,b,r),h.push(D)),D}function C(b){if(--b.usedTimes===0){const x=h.indexOf(b);h[x]=h[h.length-1],h.pop(),b.destroy()}}function A(b){c.remove(b)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:C,releaseShaderCache:A,programs:h,dispose:L}}function _v(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function vv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Th(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Eh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,u,f,g,_,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||vv),n.length>1&&n.sort(u||Th),i.length>1&&i.sort(u||Th)}function h(){for(let d=t,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function yv(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Eh,s.set(n,[o])):i>=r.length?(o=new Eh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function xv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Gt};break;case"SpotLight":e={position:new P,direction:new P,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Mv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Sv=0;function bv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Tv(s){const t=new xv,e=Mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,r=new ue,o=new ue;function a(l){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,S=0,T=0,v=0,R=0,C=0,A=0;l.sort(bv);for(let b=0,x=l.length;b<x;b++){const D=l[b],G=D.color,F=D.intensity,q=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=G.r*F,d+=G.g*F,u+=G.b*F;else if(D.isLightProbe){for(let $=0;$<9;$++)n.probe[$].addScaledVector(D.sh.coefficients[$],F);A++}else if(D.isDirectionalLight){const $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const et=D.shadow,W=e.get(D);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=D.shadow.matrix,S++}n.directional[f]=$,f++}else if(D.isSpotLight){const $=t.get(D);$.position.setFromMatrixPosition(D.matrixWorld),$.color.copy(G).multiplyScalar(F),$.distance=q,$.coneCos=Math.cos(D.angle),$.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),$.decay=D.decay,n.spot[_]=$;const et=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,et.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[_]=et.matrix,D.castShadow){const W=e.get(D);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=Z,v++}_++}else if(D.isRectAreaLight){const $=t.get(D);$.color.copy(G).multiplyScalar(F),$.halfWidth.set(D.width*.5,0,0),$.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=$,m++}else if(D.isPointLight){const $=t.get(D);if($.color.copy(D.color).multiplyScalar(D.intensity),$.distance=D.distance,$.decay=D.decay,D.castShadow){const et=D.shadow,W=e.get(D);W.shadowIntensity=et.intensity,W.shadowBias=et.bias,W.shadowNormalBias=et.normalBias,W.shadowRadius=et.radius,W.shadowMapSize=et.mapSize,W.shadowCameraNear=et.camera.near,W.shadowCameraFar=et.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=D.shadow.matrix,T++}n.point[g]=$,g++}else if(D.isHemisphereLight){const $=t.get(D);$.skyColor.copy(D.color).multiplyScalar(F),$.groundColor.copy(D.groundColor).multiplyScalar(F),n.hemi[p]=$,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=rt.LTC_FLOAT_1,n.rectAreaLTC2=rt.LTC_FLOAT_2):(n.rectAreaLTC1=rt.LTC_HALF_1,n.rectAreaLTC2=rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==T||L.numSpotShadows!==v||L.numSpotMaps!==R||L.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=A,L.directionalLength=f,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=T,L.numSpotShadows=v,L.numSpotMaps=R,L.numLightProbes=A,n.version=Sv++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const T=l[p];if(T.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),d++}else if(T.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(T.matrixWorld),i.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(T.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(T.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(T.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(m),u++}else if(T.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function wh(s){const t=new Tv(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Ev(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new wh(s),t.set(i,[a])):r>=o.length?(a=new wh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`;function Av(s,t,e){let n=new zc;const i=new pt,r=new pt,o=new ae,a=new Kp({depthPacking:Jf}),c=new Zp,l={},h=e.maxTextureSize,d={[di]:je,[je]:di,[Gn]:Gn},u=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:wv,fragmentShader:Cv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ot(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let p=this.type;this.render=function(C,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const b=s.getRenderTarget(),x=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),G=s.state;G.setBlending(ai),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const F=p!==Bn&&this.type===Bn,q=p===Bn&&this.type!==Bn;for(let Z=0,$=C.length;Z<$;Z++){const et=C[Z],W=et.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const ct=W.getFrameExtents();if(i.multiply(ct),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ct.x),i.x=r.x*ct.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ct.y),i.y=r.y*ct.y,W.mapSize.y=r.y)),W.map===null||F===!0||q===!0){const wt=this.type!==Bn?{minFilter:Ne,magFilter:Ne}:{};W.map!==null&&W.map.dispose(),W.map=new Pi(i.x,i.y,wt),W.map.texture.name=et.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const gt=W.getViewportCount();for(let wt=0;wt<gt;wt++){const Wt=W.getViewport(wt);o.set(r.x*Wt.x,r.y*Wt.y,r.x*Wt.z,r.y*Wt.w),G.viewport(o),W.updateMatrices(et,wt),n=W.getFrustum(),v(A,L,W.camera,et,this.type)}W.isPointLightShadow!==!0&&this.type===Bn&&S(W,L),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,x,D)};function S(C,A){const L=t.update(_);u.defines.VSM_SAMPLES!==C.blurSamples&&(u.defines.VSM_SAMPLES=C.blurSamples,f.defines.VSM_SAMPLES=C.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Pi(i.x,i.y)),u.uniforms.shadow_pass.value=C.map.texture,u.uniforms.resolution.value=C.mapSize,u.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(A,null,L,u,_,null),f.uniforms.shadow_pass.value=C.mapPass.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(A,null,L,f,_,null)}function T(C,A,L,b){let x=null;const D=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)x=D;else if(x=L.isPointLight===!0?c:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=x.uuid,F=A.uuid;let q=l[G];q===void 0&&(q={},l[G]=q);let Z=q[F];Z===void 0&&(Z=x.clone(),q[F]=Z,A.addEventListener("dispose",R)),x=Z}if(x.visible=A.visible,x.wireframe=A.wireframe,b===Bn?x.side=A.shadowSide!==null?A.shadowSide:A.side:x.side=A.shadowSide!==null?A.shadowSide:d[A.side],x.alphaMap=A.alphaMap,x.alphaTest=A.alphaTest,x.map=A.map,x.clipShadows=A.clipShadows,x.clippingPlanes=A.clippingPlanes,x.clipIntersection=A.clipIntersection,x.displacementMap=A.displacementMap,x.displacementScale=A.displacementScale,x.displacementBias=A.displacementBias,x.wireframeLinewidth=A.wireframeLinewidth,x.linewidth=A.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const G=s.properties.get(x);G.light=L}return x}function v(C,A,L,b,x){if(C.visible===!1)return;if(C.layers.test(A.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&x===Bn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const F=t.update(C),q=C.material;if(Array.isArray(q)){const Z=F.groups;for(let $=0,et=Z.length;$<et;$++){const W=Z[$],ct=q[W.materialIndex];if(ct&&ct.visible){const gt=T(C,ct,b,x);C.onBeforeShadow(s,C,A,L,F,gt,W),s.renderBufferDirect(L,null,F,gt,C,W),C.onAfterShadow(s,C,A,L,F,gt,W)}}}else if(q.visible){const Z=T(C,q,b,x);C.onBeforeShadow(s,C,A,L,F,Z,null),s.renderBufferDirect(L,null,F,Z,C,null),C.onAfterShadow(s,C,A,L,F,Z,null)}}const G=C.children;for(let F=0,q=G.length;F<q;F++)v(G[F],A,L,b,x)}function R(C){C.target.removeEventListener("dispose",R);for(const L in l){const b=l[L],x=C.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}const Rv={[La]:Da,[Ia]:Na,[ka]:Oa,[us]:Ua,[Da]:La,[Na]:Ia,[Oa]:ka,[Ua]:us};function Pv(s,t){function e(){let k=!1;const ot=new ae;let V=null;const K=new ae(0,0,0,0);return{setMask:function(ft){V!==ft&&!k&&(s.colorMask(ft,ft,ft,ft),V=ft)},setLocked:function(ft){k=ft},setClear:function(ft,ut,Ft,xe,ze){ze===!0&&(ft*=xe,ut*=xe,Ft*=xe),ot.set(ft,ut,Ft,xe),K.equals(ot)===!1&&(s.clearColor(ft,ut,Ft,xe),K.copy(ot))},reset:function(){k=!1,V=null,K.set(-1,0,0,0)}}}function n(){let k=!1,ot=!1,V=null,K=null,ft=null;return{setReversed:function(ut){if(ot!==ut){const Ft=t.get("EXT_clip_control");ot?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const xe=ft;ft=null,this.setClear(xe)}ot=ut},getReversed:function(){return ot},setTest:function(ut){ut?lt(s.DEPTH_TEST):Lt(s.DEPTH_TEST)},setMask:function(ut){V!==ut&&!k&&(s.depthMask(ut),V=ut)},setFunc:function(ut){if(ot&&(ut=Rv[ut]),K!==ut){switch(ut){case La:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case Ia:s.depthFunc(s.LESS);break;case us:s.depthFunc(s.LEQUAL);break;case ka:s.depthFunc(s.EQUAL);break;case Ua:s.depthFunc(s.GEQUAL);break;case Na:s.depthFunc(s.GREATER);break;case Oa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ut}},setLocked:function(ut){k=ut},setClear:function(ut){ft!==ut&&(ot&&(ut=1-ut),s.clearDepth(ut),ft=ut)},reset:function(){k=!1,V=null,K=null,ft=null,ot=!1}}}function i(){let k=!1,ot=null,V=null,K=null,ft=null,ut=null,Ft=null,xe=null,ze=null;return{setTest:function(ie){k||(ie?lt(s.STENCIL_TEST):Lt(s.STENCIL_TEST))},setMask:function(ie){ot!==ie&&!k&&(s.stencilMask(ie),ot=ie)},setFunc:function(ie,_n,In){(V!==ie||K!==_n||ft!==In)&&(s.stencilFunc(ie,_n,In),V=ie,K=_n,ft=In)},setOp:function(ie,_n,In){(ut!==ie||Ft!==_n||xe!==In)&&(s.stencilOp(ie,_n,In),ut=ie,Ft=_n,xe=In)},setLocked:function(ie){k=ie},setClear:function(ie){ze!==ie&&(s.clearStencil(ie),ze=ie)},reset:function(){k=!1,ot=null,V=null,K=null,ft=null,ut=null,Ft=null,xe=null,ze=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,T=null,v=null,R=null,C=null,A=new Gt(0,0,0),L=0,b=!1,x=null,D=null,G=null,F=null,q=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let $=!1,et=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(W)[1]),$=et>=1):W.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),$=et>=2);let ct=null,gt={};const wt=s.getParameter(s.SCISSOR_BOX),Wt=s.getParameter(s.VIEWPORT),ce=new ae().fromArray(wt),j=new ae().fromArray(Wt);function st(k,ot,V,K){const ft=new Uint8Array(4),ut=s.createTexture();s.bindTexture(k,ut),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ft=0;Ft<V;Ft++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(ot+Ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return ut}const St={};St[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),St[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),St[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(s.DEPTH_TEST),o.setFunc(us),$t(!1),qt(Sl),lt(s.CULL_FACE),I(ai);function lt(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function Lt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function kt(k,ot){return d[k]!==ot?(s.bindFramebuffer(k,ot),d[k]=ot,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ot),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function Xt(k,ot){let V=f,K=!1;if(k){V=u.get(ot),V===void 0&&(V=[],u.set(ot,V));const ft=k.textures;if(V.length!==ft.length||V[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Ft=ft.length;ut<Ft;ut++)V[ut]=s.COLOR_ATTACHMENT0+ut;V.length=ft.length,K=!0}}else V[0]!==s.BACK&&(V[0]=s.BACK,K=!0);K&&s.drawBuffers(V)}function ge(k){return g!==k?(s.useProgram(k),g=k,!0):!1}const jt={[Ei]:s.FUNC_ADD,[bf]:s.FUNC_SUBTRACT,[Tf]:s.FUNC_REVERSE_SUBTRACT};jt[Ef]=s.MIN,jt[wf]=s.MAX;const Se={[Cf]:s.ZERO,[Af]:s.ONE,[Rf]:s.SRC_COLOR,[Ra]:s.SRC_ALPHA,[Uf]:s.SRC_ALPHA_SATURATE,[If]:s.DST_COLOR,[Lf]:s.DST_ALPHA,[Pf]:s.ONE_MINUS_SRC_COLOR,[Pa]:s.ONE_MINUS_SRC_ALPHA,[kf]:s.ONE_MINUS_DST_COLOR,[Df]:s.ONE_MINUS_DST_ALPHA,[Nf]:s.CONSTANT_COLOR,[Of]:s.ONE_MINUS_CONSTANT_COLOR,[Ff]:s.CONSTANT_ALPHA,[zf]:s.ONE_MINUS_CONSTANT_ALPHA};function I(k,ot,V,K,ft,ut,Ft,xe,ze,ie){if(k===ai){_===!0&&(Lt(s.BLEND),_=!1);return}if(_===!1&&(lt(s.BLEND),_=!0),k!==Sf){if(k!==m||ie!==b){if((p!==Ei||v!==Ei)&&(s.blendEquation(s.FUNC_ADD),p=Ei,v=Ei),ie)switch(k){case as:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bl:s.blendFunc(s.ONE,s.ONE);break;case Tl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case El:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case as:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case bl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Tl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case El:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,T=null,R=null,C=null,A.set(0,0,0),L=0,m=k,b=ie}return}ft=ft||ot,ut=ut||V,Ft=Ft||K,(ot!==p||ft!==v)&&(s.blendEquationSeparate(jt[ot],jt[ft]),p=ot,v=ft),(V!==S||K!==T||ut!==R||Ft!==C)&&(s.blendFuncSeparate(Se[V],Se[K],Se[ut],Se[Ft]),S=V,T=K,R=ut,C=Ft),(xe.equals(A)===!1||ze!==L)&&(s.blendColor(xe.r,xe.g,xe.b,ze),A.copy(xe),L=ze),m=k,b=!1}function ln(k,ot){k.side===Gn?Lt(s.CULL_FACE):lt(s.CULL_FACE);let V=k.side===je;ot&&(V=!V),$t(V),k.blending===as&&k.transparent===!1?I(ai):I(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const K=k.stencilWrite;a.setTest(K),K&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),de(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?lt(s.SAMPLE_ALPHA_TO_COVERAGE):Lt(s.SAMPLE_ALPHA_TO_COVERAGE)}function $t(k){x!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),x=k)}function qt(k){k!==xf?(lt(s.CULL_FACE),k!==D&&(k===Sl?s.cullFace(s.BACK):k===Mf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Lt(s.CULL_FACE),D=k}function Ct(k){k!==G&&($&&s.lineWidth(k),G=k)}function de(k,ot,V){k?(lt(s.POLYGON_OFFSET_FILL),(F!==ot||q!==V)&&(s.polygonOffset(ot,V),F=ot,q=V)):Lt(s.POLYGON_OFFSET_FILL)}function Tt(k){k?lt(s.SCISSOR_TEST):Lt(s.SCISSOR_TEST)}function w(k){k===void 0&&(k=s.TEXTURE0+Z-1),ct!==k&&(s.activeTexture(k),ct=k)}function y(k,ot,V){V===void 0&&(ct===null?V=s.TEXTURE0+Z-1:V=ct);let K=gt[V];K===void 0&&(K={type:void 0,texture:void 0},gt[V]=K),(K.type!==k||K.texture!==ot)&&(ct!==V&&(s.activeTexture(V),ct=V),s.bindTexture(k,ot||St[k]),K.type=k,K.texture=ot)}function O(){const k=gt[ct];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Y(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(k){ce.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),ce.copy(k))}function yt(k){j.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),j.copy(k))}function Yt(k,ot){let V=l.get(ot);V===void 0&&(V=new WeakMap,l.set(ot,V));let K=V.get(k);K===void 0&&(K=s.getUniformBlockIndex(ot,k.name),V.set(k,K))}function Bt(k,ot){const K=l.get(ot).get(k);c.get(ot)!==K&&(s.uniformBlockBinding(ot,K,k.__bindingPointIndex),c.set(ot,K))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ct=null,gt={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,S=null,T=null,v=null,R=null,C=null,A=new Gt(0,0,0),L=0,b=!1,x=null,D=null,G=null,F=null,q=null,ce.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Lt,bindFramebuffer:kt,drawBuffers:Xt,useProgram:ge,setBlending:I,setMaterial:ln,setFlipSided:$t,setCullFace:qt,setLineWidth:Ct,setPolygonOffset:de,setScissorTest:Tt,activeTexture:w,bindTexture:y,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:vt,texImage3D:Pt,updateUBOMapping:Yt,uniformBlockBinding:Bt,texStorage2D:Jt,texStorage3D:it,texSubImage2D:Y,texSubImage3D:bt,compressedTexSubImage2D:ht,compressedTexSubImage3D:_t,scissor:Dt,viewport:yt,reset:le}}function Lv(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return f?new OffscreenCanvas(w,y):ho("canvas")}function _(w,y,O){let J=1;const tt=Tt(w);if((tt.width>O||tt.height>O)&&(J=O/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Y=Math.floor(J*tt.width),bt=Math.floor(J*tt.height);d===void 0&&(d=g(Y,bt));const ht=y?g(Y,bt):d;return ht.width=Y,ht.height=bt,ht.getContext("2d").drawImage(w,0,0,Y,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+bt+")."),ht}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){s.generateMipmap(w)}function S(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function T(w,y,O,J,tt=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Y=y;if(y===s.RED&&(O===s.FLOAT&&(Y=s.R32F),O===s.HALF_FLOAT&&(Y=s.R16F),O===s.UNSIGNED_BYTE&&(Y=s.R8)),y===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.R8UI),O===s.UNSIGNED_SHORT&&(Y=s.R16UI),O===s.UNSIGNED_INT&&(Y=s.R32UI),O===s.BYTE&&(Y=s.R8I),O===s.SHORT&&(Y=s.R16I),O===s.INT&&(Y=s.R32I)),y===s.RG&&(O===s.FLOAT&&(Y=s.RG32F),O===s.HALF_FLOAT&&(Y=s.RG16F),O===s.UNSIGNED_BYTE&&(Y=s.RG8)),y===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RG8UI),O===s.UNSIGNED_SHORT&&(Y=s.RG16UI),O===s.UNSIGNED_INT&&(Y=s.RG32UI),O===s.BYTE&&(Y=s.RG8I),O===s.SHORT&&(Y=s.RG16I),O===s.INT&&(Y=s.RG32I)),y===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),O===s.UNSIGNED_INT&&(Y=s.RGB32UI),O===s.BYTE&&(Y=s.RGB8I),O===s.SHORT&&(Y=s.RGB16I),O===s.INT&&(Y=s.RGB32I)),y===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),O===s.UNSIGNED_INT&&(Y=s.RGBA32UI),O===s.BYTE&&(Y=s.RGBA8I),O===s.SHORT&&(Y=s.RGBA16I),O===s.INT&&(Y=s.RGBA32I)),y===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),y===s.RGBA){const bt=tt?co:Qt.getTransfer(J);O===s.FLOAT&&(Y=s.RGBA32F),O===s.HALF_FLOAT&&(Y=s.RGBA16F),O===s.UNSIGNED_BYTE&&(Y=bt===oe?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(w,y){let O;return w?y===null||y===Ri||y===ms?O=s.DEPTH24_STENCIL8:y===Wn?O=s.DEPTH32F_STENCIL8:y===tr&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ri||y===ms?O=s.DEPTH_COMPONENT24:y===Wn?O=s.DEPTH_COMPONENT32F:y===tr&&(O=s.DEPTH_COMPONENT16),O}function R(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==Ne&&w.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function C(w){const y=w.target;y.removeEventListener("dispose",C),L(y),y.isVideoTexture&&h.delete(y)}function A(w){const y=w.target;y.removeEventListener("dispose",A),x(y)}function L(w){const y=n.get(w);if(y.__webglInit===void 0)return;const O=w.source,J=u.get(O);if(J){const tt=J[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(w),Object.keys(J).length===0&&u.delete(O)}n.remove(w)}function b(w){const y=n.get(w);s.deleteTexture(y.__webglTexture);const O=w.source,J=u.get(O);delete J[y.__cacheKey],o.memory.textures--}function x(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let tt=0;tt<y.__webglFramebuffer[J].length;tt++)s.deleteFramebuffer(y.__webglFramebuffer[J][tt]);else s.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)s.deleteFramebuffer(y.__webglFramebuffer[J]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=w.textures;for(let J=0,tt=O.length;J<tt;J++){const Y=n.get(O[J]);Y.__webglTexture&&(s.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(O[J])}n.remove(w)}let D=0;function G(){D=0}function F(){const w=D;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),D+=1,w}function q(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function Z(w,y){const O=n.get(w);if(w.isVideoTexture&&Ct(w),w.isRenderTargetTexture===!1&&w.version>0&&O.__version!==w.version){const J=w.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,w,y);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+y)}function $(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){j(O,w,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+y)}function et(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){j(O,w,y);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+y)}function W(w,y){const O=n.get(w);if(w.version>0&&O.__version!==w.version){st(O,w,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+y)}const ct={[Rn]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[Ba]:s.MIRRORED_REPEAT},gt={[Ne]:s.NEAREST,[Yf]:s.NEAREST_MIPMAP_NEAREST,[fr]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[No]:s.LINEAR_MIPMAP_NEAREST,[ii]:s.LINEAR_MIPMAP_LINEAR},wt={[Zf]:s.NEVER,[sp]:s.ALWAYS,[Qf]:s.LESS,[pd]:s.LEQUAL,[tp]:s.EQUAL,[ip]:s.GEQUAL,[ep]:s.GREATER,[np]:s.NOTEQUAL};function Wt(w,y){if(y.type===Wn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===on||y.magFilter===No||y.magFilter===fr||y.magFilter===ii||y.minFilter===on||y.minFilter===No||y.minFilter===fr||y.minFilter===ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,ct[y.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,ct[y.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,ct[y.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,gt[y.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,gt[y.minFilter]),y.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,wt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ne||y.minFilter!==fr&&y.minFilter!==ii||y.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ce(w,y){let O=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",C));const J=y.source;let tt=u.get(J);tt===void 0&&(tt={},u.set(J,tt));const Y=q(y);if(Y!==w.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,O=!0),tt[Y].usedTimes++;const bt=tt[w.__cacheKey];bt!==void 0&&(tt[w.__cacheKey].usedTimes--,bt.usedTimes===0&&b(y)),w.__cacheKey=Y,w.__webglTexture=tt[Y].texture}return O}function j(w,y,O){let J=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=s.TEXTURE_3D);const tt=ce(w,y),Y=y.source;e.bindTexture(J,w.__webglTexture,s.TEXTURE0+O);const bt=n.get(Y);if(Y.version!==bt.__version||tt===!0){e.activeTexture(s.TEXTURE0+O);const ht=Qt.getPrimaries(Qt.workingColorSpace),_t=y.colorSpace===wn?null:Qt.getPrimaries(y.colorSpace),Jt=y.colorSpace===wn||ht===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let it=_(y.image,!1,i.maxTextureSize);it=de(y,it);const vt=r.convert(y.format,y.colorSpace),Pt=r.convert(y.type);let Dt=T(y.internalFormat,vt,Pt,y.colorSpace,y.isVideoTexture);Wt(J,y);let yt;const Yt=y.mipmaps,Bt=y.isVideoTexture!==!0,le=bt.__version===void 0||tt===!0,k=Y.dataReady,ot=R(y,it);if(y.isDepthTexture)Dt=v(y.format===gs,y.type),le&&(Bt?e.texStorage2D(s.TEXTURE_2D,1,Dt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Dt,it.width,it.height,0,vt,Pt,null));else if(y.isDataTexture)if(Yt.length>0){Bt&&le&&e.texStorage2D(s.TEXTURE_2D,ot,Dt,Yt[0].width,Yt[0].height);for(let V=0,K=Yt.length;V<K;V++)yt=Yt[V],Bt?k&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,yt.width,yt.height,vt,Pt,yt.data):e.texImage2D(s.TEXTURE_2D,V,Dt,yt.width,yt.height,0,vt,Pt,yt.data);y.generateMipmaps=!1}else Bt?(le&&e.texStorage2D(s.TEXTURE_2D,ot,Dt,it.width,it.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,vt,Pt,it.data)):e.texImage2D(s.TEXTURE_2D,0,Dt,it.width,it.height,0,vt,Pt,it.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Bt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Dt,Yt[0].width,Yt[0].height,it.depth);for(let V=0,K=Yt.length;V<K;V++)if(yt=Yt[V],y.format!==Cn)if(vt!==null)if(Bt){if(k)if(y.layerUpdates.size>0){const ft=nh(yt.width,yt.height,y.format,y.type);for(const ut of y.layerUpdates){const Ft=yt.data.subarray(ut*ft/yt.data.BYTES_PER_ELEMENT,(ut+1)*ft/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,ut,yt.width,yt.height,1,vt,Ft)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,yt.width,yt.height,it.depth,vt,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,V,Dt,yt.width,yt.height,it.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,V,0,0,0,yt.width,yt.height,it.depth,vt,Pt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,V,Dt,yt.width,yt.height,it.depth,0,vt,Pt,yt.data)}else{Bt&&le&&e.texStorage2D(s.TEXTURE_2D,ot,Dt,Yt[0].width,Yt[0].height);for(let V=0,K=Yt.length;V<K;V++)yt=Yt[V],y.format!==Cn?vt!==null?Bt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,V,0,0,yt.width,yt.height,vt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,V,Dt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?k&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,yt.width,yt.height,vt,Pt,yt.data):e.texImage2D(s.TEXTURE_2D,V,Dt,yt.width,yt.height,0,vt,Pt,yt.data)}else if(y.isDataArrayTexture)if(Bt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ot,Dt,it.width,it.height,it.depth),k)if(y.layerUpdates.size>0){const V=nh(it.width,it.height,y.format,y.type);for(const K of y.layerUpdates){const ft=it.data.subarray(K*V/it.data.BYTES_PER_ELEMENT,(K+1)*V/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,it.width,it.height,1,vt,Pt,ft)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,vt,Pt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Dt,it.width,it.height,it.depth,0,vt,Pt,it.data);else if(y.isData3DTexture)Bt?(le&&e.texStorage3D(s.TEXTURE_3D,ot,Dt,it.width,it.height,it.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,vt,Pt,it.data)):e.texImage3D(s.TEXTURE_3D,0,Dt,it.width,it.height,it.depth,0,vt,Pt,it.data);else if(y.isFramebufferTexture){if(le)if(Bt)e.texStorage2D(s.TEXTURE_2D,ot,Dt,it.width,it.height);else{let V=it.width,K=it.height;for(let ft=0;ft<ot;ft++)e.texImage2D(s.TEXTURE_2D,ft,Dt,V,K,0,vt,Pt,null),V>>=1,K>>=1}}else if(Yt.length>0){if(Bt&&le){const V=Tt(Yt[0]);e.texStorage2D(s.TEXTURE_2D,ot,Dt,V.width,V.height)}for(let V=0,K=Yt.length;V<K;V++)yt=Yt[V],Bt?k&&e.texSubImage2D(s.TEXTURE_2D,V,0,0,vt,Pt,yt):e.texImage2D(s.TEXTURE_2D,V,Dt,vt,Pt,yt);y.generateMipmaps=!1}else if(Bt){if(le){const V=Tt(it);e.texStorage2D(s.TEXTURE_2D,ot,Dt,V.width,V.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Pt,it)}else e.texImage2D(s.TEXTURE_2D,0,Dt,vt,Pt,it);m(y)&&p(J),bt.__version=Y.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function st(w,y,O){if(y.image.length!==6)return;const J=ce(w,y),tt=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+O);const Y=n.get(tt);if(tt.version!==Y.__version||J===!0){e.activeTexture(s.TEXTURE0+O);const bt=Qt.getPrimaries(Qt.workingColorSpace),ht=y.colorSpace===wn?null:Qt.getPrimaries(y.colorSpace),_t=y.colorSpace===wn||bt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Jt=y.isCompressedTexture||y.image[0].isCompressedTexture,it=y.image[0]&&y.image[0].isDataTexture,vt=[];for(let K=0;K<6;K++)!Jt&&!it?vt[K]=_(y.image[K],!0,i.maxCubemapSize):vt[K]=it?y.image[K].image:y.image[K],vt[K]=de(y,vt[K]);const Pt=vt[0],Dt=r.convert(y.format,y.colorSpace),yt=r.convert(y.type),Yt=T(y.internalFormat,Dt,yt,y.colorSpace),Bt=y.isVideoTexture!==!0,le=Y.__version===void 0||J===!0,k=tt.dataReady;let ot=R(y,Pt);Wt(s.TEXTURE_CUBE_MAP,y);let V;if(Jt){Bt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Yt,Pt.width,Pt.height);for(let K=0;K<6;K++){V=vt[K].mipmaps;for(let ft=0;ft<V.length;ft++){const ut=V[ft];y.format!==Cn?Dt!==null?Bt?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,0,0,ut.width,ut.height,Dt,ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,Yt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,0,0,ut.width,ut.height,Dt,yt,ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,Yt,ut.width,ut.height,0,Dt,yt,ut.data)}}}else{if(V=y.mipmaps,Bt&&le){V.length>0&&ot++;const K=Tt(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Yt,K.width,K.height)}for(let K=0;K<6;K++)if(it){Bt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,vt[K].width,vt[K].height,Dt,yt,vt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,vt[K].width,vt[K].height,0,Dt,yt,vt[K].data);for(let ft=0;ft<V.length;ft++){const Ft=V[ft].image[K].image;Bt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,0,0,Ft.width,Ft.height,Dt,yt,Ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,Yt,Ft.width,Ft.height,0,Dt,yt,Ft.data)}}else{Bt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Dt,yt,vt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,Dt,yt,vt[K]);for(let ft=0;ft<V.length;ft++){const ut=V[ft];Bt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,0,0,Dt,yt,ut.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,Yt,Dt,yt,ut.image[K])}}}m(y)&&p(s.TEXTURE_CUBE_MAP),Y.__version=tt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function St(w,y,O,J,tt,Y){const bt=r.convert(O.format,O.colorSpace),ht=r.convert(O.type),_t=T(O.internalFormat,bt,ht,O.colorSpace),Jt=n.get(y),it=n.get(O);if(it.__renderTarget=y,!Jt.__hasExternalTextures){const vt=Math.max(1,y.width>>Y),Pt=Math.max(1,y.height>>Y);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,_t,vt,Pt,y.depth,0,bt,ht,null):e.texImage2D(tt,Y,_t,vt,Pt,0,bt,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),qt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,tt,it.__webglTexture,0,$t(y)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,tt,it.__webglTexture,Y),e.bindFramebuffer(s.FRAMEBUFFER,null)}function lt(w,y,O){if(s.bindRenderbuffer(s.RENDERBUFFER,w),y.depthBuffer){const J=y.depthTexture,tt=J&&J.isDepthTexture?J.type:null,Y=v(y.stencilBuffer,tt),bt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=$t(y);qt(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,Y,y.width,y.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,Y,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,Y,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,w)}else{const J=y.textures;for(let tt=0;tt<J.length;tt++){const Y=J[tt],bt=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),_t=T(Y.internalFormat,bt,ht,Y.colorSpace),Jt=$t(y);O&&qt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,_t,y.width,y.height):qt(y)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Jt,_t,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,_t,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Lt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);const tt=J.__webglTexture,Y=$t(y);if(y.depthTexture.format===cs)qt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(y.depthTexture.format===gs)qt(y)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function kt(w){const y=n.get(w),O=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const J=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){const tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=J}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Lt(y.__webglFramebuffer,w)}else if(O){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=s.createRenderbuffer(),lt(y.__webglDepthbuffer[J],w,!1);else{const tt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),lt(y.__webglDepthbuffer,w,!1);else{const J=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Xt(w,y,O){const J=n.get(w);y!==void 0&&St(J.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&kt(w)}function ge(w){const y=w.texture,O=n.get(w),J=n.get(y);w.addEventListener("dispose",A);const tt=w.textures,Y=w.isWebGLCubeRenderTarget===!0,bt=tt.length>1;if(bt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=y.version,o.memory.textures++),Y){O.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[ht]=[];for(let _t=0;_t<y.mipmaps.length;_t++)O.__webglFramebuffer[ht][_t]=s.createFramebuffer()}else O.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)O.__webglFramebuffer[ht]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(bt)for(let ht=0,_t=tt.length;ht<_t;ht++){const Jt=n.get(tt[ht]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=s.createTexture(),o.memory.textures++)}if(w.samples>0&&qt(w)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const _t=tt[ht];O.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ht]);const Jt=r.convert(_t.format,_t.colorSpace),it=r.convert(_t.type),vt=T(_t.internalFormat,Jt,it,_t.colorSpace,w.isXRRenderTarget===!0),Pt=$t(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,Pt,vt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,O.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),lt(O.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Wt(s.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps&&y.mipmaps.length>0)for(let _t=0;_t<y.mipmaps.length;_t++)St(O.__webglFramebuffer[ht][_t],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,_t);else St(O.__webglFramebuffer[ht],w,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(y)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let ht=0,_t=tt.length;ht<_t;ht++){const Jt=tt[ht],it=n.get(Jt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),Wt(s.TEXTURE_2D,Jt),St(O.__webglFramebuffer,w,Jt,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),m(Jt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ht=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,J.__webglTexture),Wt(ht,y),y.mipmaps&&y.mipmaps.length>0)for(let _t=0;_t<y.mipmaps.length;_t++)St(O.__webglFramebuffer[_t],w,y,s.COLOR_ATTACHMENT0,ht,_t);else St(O.__webglFramebuffer,w,y,s.COLOR_ATTACHMENT0,ht,0);m(y)&&p(ht),e.unbindTexture()}w.depthBuffer&&kt(w)}function jt(w){const y=w.textures;for(let O=0,J=y.length;O<J;O++){const tt=y[O];if(m(tt)){const Y=S(w),bt=n.get(tt).__webglTexture;e.bindTexture(Y,bt),p(Y),e.unbindTexture()}}}const Se=[],I=[];function ln(w){if(w.samples>0){if(qt(w)===!1){const y=w.textures,O=w.width,J=w.height;let tt=s.COLOR_BUFFER_BIT;const Y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=n.get(w),ht=y.length>1;if(ht)for(let _t=0;_t<y.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let _t=0;_t<y.length;_t++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);const Jt=n.get(y[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Jt,0)}s.blitFramebuffer(0,0,O,J,0,0,O,J,tt,s.NEAREST),c===!0&&(Se.length=0,I.length=0,Se.push(s.COLOR_ATTACHMENT0+_t),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Se.push(Y),I.push(Y),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Se))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let _t=0;_t<y.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,bt.__webglColorRenderbuffer[_t]);const Jt=n.get(y[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function $t(w){return Math.min(i.maxSamples,w.samples)}function qt(w){const y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ct(w){const y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function de(w,y){const O=w.colorSpace,J=w.format,tt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||O!==_s&&O!==wn&&(Qt.getTransfer(O)===oe?(J!==Cn||tt!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Tt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=G,this.setTexture2D=Z,this.setTexture2DArray=$,this.setTexture3D=et,this.setTextureCube=W,this.rebindTextures=Xt,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=jt,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=qt}function Dv(s,t){function e(n,i=wn){let r;const o=Qt.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===Ic)return s.UNSIGNED_SHORT_4_4_4_4;if(n===kc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===od)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===sd)return s.BYTE;if(n===rd)return s.SHORT;if(n===tr)return s.UNSIGNED_SHORT;if(n===Dc)return s.INT;if(n===Ri)return s.UNSIGNED_INT;if(n===Wn)return s.FLOAT;if(n===nr)return s.HALF_FLOAT;if(n===ad)return s.ALPHA;if(n===cd)return s.RGB;if(n===Cn)return s.RGBA;if(n===ld)return s.LUMINANCE;if(n===hd)return s.LUMINANCE_ALPHA;if(n===cs)return s.DEPTH_COMPONENT;if(n===gs)return s.DEPTH_STENCIL;if(n===dd)return s.RED;if(n===Uc)return s.RED_INTEGER;if(n===ud)return s.RG;if(n===Nc)return s.RG_INTEGER;if(n===Oc)return s.RGBA_INTEGER;if(n===jr||n===Jr||n===Kr||n===Zr)if(o===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Ga||n===Va||n===Wa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xa||n===$a||n===qa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xa||n===$a)return o===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ya||n===ja||n===Ja||n===Ka||n===Za||n===Qa||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ya)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Za)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qa)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ec)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qr||n===cc||n===lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qr)return o===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fd||n===hc||n===dc||n===uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const Iv={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Iv)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uv=`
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

}`;class Nv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new We,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ui({vertexShader:kv,fragmentShader:Uv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ov extends Ss{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=new Nv,m=e.getContextAttributes();let p=null,S=null;const T=[],v=[],R=new pt;let C=null;const A=new rn;A.viewport=new ae;const L=new rn;L.viewport=new ae;const b=[A,L],x=new i0;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let st=T[j];return st===void 0&&(st=new _a,T[j]=st),st.getTargetRaySpace()},this.getControllerGrip=function(j){let st=T[j];return st===void 0&&(st=new _a,T[j]=st),st.getGripSpace()},this.getHand=function(j){let st=T[j];return st===void 0&&(st=new _a,T[j]=st),st.getHandSpace()};function F(j){const st=v.indexOf(j.inputSource);if(st===-1)return;const St=T[st];St!==void 0&&(St.update(j.inputSource,j.frame,l||o),St.dispatchEvent({type:j.type,data:j.inputSource}))}function q(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",Z);for(let j=0;j<T.length;j++){const st=v[j];st!==null&&(v[j]=null,T[j].disconnect(st))}D=null,G=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,S=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",q),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let St=null,lt=null,Lt=null;m.depth&&(Lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=m.stencil?gs:cs,lt=m.stencil?ms:Ri);const kt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(kt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),S=new Pi(u.textureWidth,u.textureHeight,{format:Cn,type:Yn,depthTexture:new wd(u.textureWidth,u.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const St={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,St),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Pi(f.framebufferWidth,f.framebufferHeight,{format:Cn,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ce.setContext(i),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(j){for(let st=0;st<j.removed.length;st++){const St=j.removed[st],lt=v.indexOf(St);lt>=0&&(v[lt]=null,T[lt].disconnect(St))}for(let st=0;st<j.added.length;st++){const St=j.added[st];let lt=v.indexOf(St);if(lt===-1){for(let kt=0;kt<T.length;kt++)if(kt>=v.length){v.push(St),lt=kt;break}else if(v[kt]===null){v[kt]=St,lt=kt;break}if(lt===-1)break}const Lt=T[lt];Lt&&Lt.connect(St)}}const $=new P,et=new P;function W(j,st,St){$.setFromMatrixPosition(st.matrixWorld),et.setFromMatrixPosition(St.matrixWorld);const lt=$.distanceTo(et),Lt=st.projectionMatrix.elements,kt=St.projectionMatrix.elements,Xt=Lt[14]/(Lt[10]-1),ge=Lt[14]/(Lt[10]+1),jt=(Lt[9]+1)/Lt[5],Se=(Lt[9]-1)/Lt[5],I=(Lt[8]-1)/Lt[0],ln=(kt[8]+1)/kt[0],$t=Xt*I,qt=Xt*ln,Ct=lt/(-I+ln),de=Ct*-I;if(st.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(de),j.translateZ(Ct),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Lt[10]===-1)j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Tt=Xt+Ct,w=ge+Ct,y=$t-de,O=qt+(lt-de),J=jt*ge/w*Tt,tt=Se*ge/w*Tt;j.projectionMatrix.makePerspective(y,O,J,tt,Tt,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ct(j,st){st===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(st.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let st=j.near,St=j.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(St=_.depthFar)),x.near=L.near=A.near=st,x.far=L.far=A.far=St,(D!==x.near||G!==x.far)&&(i.updateRenderState({depthNear:x.near,depthFar:x.far}),D=x.near,G=x.far),A.layers.mask=j.layers.mask|2,L.layers.mask=j.layers.mask|4,x.layers.mask=A.layers.mask|L.layers.mask;const lt=j.parent,Lt=x.cameras;ct(x,lt);for(let kt=0;kt<Lt.length;kt++)ct(Lt[kt],lt);Lt.length===2?W(x,A,L):x.projectionMatrix.copy(A.projectionMatrix),gt(j,x,lt)};function gt(j,st,St){St===null?j.matrix.copy(st.matrixWorld):(j.matrix.copy(St.matrixWorld),j.matrix.invert(),j.matrix.multiply(st.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(st.projectionMatrix),j.projectionMatrixInverse.copy(st.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=fc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let wt=null;function Wt(j,st){if(h=st.getViewerPose(l||o),g=st,h!==null){const St=h.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let lt=!1;St.length!==x.cameras.length&&(x.cameras.length=0,lt=!0);for(let kt=0;kt<St.length;kt++){const Xt=St[kt];let ge=null;if(f!==null)ge=f.getViewport(Xt);else{const Se=d.getViewSubImage(u,Xt);ge=Se.viewport,kt===0&&(t.setRenderTargetTextures(S,Se.colorTexture,u.ignoreDepthValues?void 0:Se.depthStencilTexture),t.setRenderTarget(S))}let jt=b[kt];jt===void 0&&(jt=new rn,jt.layers.enable(kt),jt.viewport=new ae,b[kt]=jt),jt.matrix.fromArray(Xt.transform.matrix),jt.matrix.decompose(jt.position,jt.quaternion,jt.scale),jt.projectionMatrix.fromArray(Xt.projectionMatrix),jt.projectionMatrixInverse.copy(jt.projectionMatrix).invert(),jt.viewport.set(ge.x,ge.y,ge.width,ge.height),kt===0&&(x.matrix.copy(jt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),lt===!0&&x.cameras.push(jt)}const Lt=i.enabledFeatures;if(Lt&&Lt.includes("depth-sensing")){const kt=d.getDepthInformation(St[0]);kt&&kt.isValid&&kt.texture&&_.init(t,kt,i.renderState)}}for(let St=0;St<T.length;St++){const lt=v[St],Lt=T[St];lt!==null&&Lt!==void 0&&Lt.update(lt,st,l||o)}wt&&wt(j,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),g=null}const ce=new Id;ce.setAnimationLoop(Wt),this.setAnimationLoop=function(j){wt=j},this.dispose=function(){}}}const xi=new gn,Fv=new ue;function zv(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,bd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,S,T,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,T):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),T=S.envMap,v=S.envMapRotation;T&&(m.envMap.value=T,xi.copy(v),xi.x*=-1,xi.y*=-1,xi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(xi)),m.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=T*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Bv(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,T){const v=T.program;n.uniformBlockBinding(S,v)}function l(S,T){let v=i[S.id];v===void 0&&(g(S),v=h(S),i[S.id]=v,S.addEventListener("dispose",m));const R=T.program;n.updateUBOMapping(S,R);const C=t.render.frame;r[S.id]!==C&&(u(S),r[S.id]=C)}function h(S){const T=d();S.__bindingPointIndex=T;const v=s.createBuffer(),R=S.__size,C=S.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,T,v),v}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(S){const T=i[S.id],v=S.uniforms,R=S.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let C=0,A=v.length;C<A;C++){const L=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,x=L.length;b<x;b++){const D=L[b];if(f(D,C,b,R)===!0){const G=D.__offset,F=Array.isArray(D.value)?D.value:[D.value];let q=0;for(let Z=0;Z<F.length;Z++){const $=F[Z],et=_($);typeof $=="number"||typeof $=="boolean"?(D.__data[0]=$,s.bufferSubData(s.UNIFORM_BUFFER,G+q,D.__data)):$.isMatrix3?(D.__data[0]=$.elements[0],D.__data[1]=$.elements[1],D.__data[2]=$.elements[2],D.__data[3]=0,D.__data[4]=$.elements[3],D.__data[5]=$.elements[4],D.__data[6]=$.elements[5],D.__data[7]=0,D.__data[8]=$.elements[6],D.__data[9]=$.elements[7],D.__data[10]=$.elements[8],D.__data[11]=0):($.toArray(D.__data,q),q+=et.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(S,T,v,R){const C=S.value,A=T+"_"+v;if(R[A]===void 0)return typeof C=="number"||typeof C=="boolean"?R[A]=C:R[A]=C.clone(),!0;{const L=R[A];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return R[A]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function g(S){const T=S.uniforms;let v=0;const R=16;for(let A=0,L=T.length;A<L;A++){const b=Array.isArray(T[A])?T[A]:[T[A]];for(let x=0,D=b.length;x<D;x++){const G=b[x],F=Array.isArray(G.value)?G.value:[G.value];for(let q=0,Z=F.length;q<Z;q++){const $=F[q],et=_($),W=v%R,ct=W%et.boundary,gt=W+ct;v+=ct,gt!==0&&R-gt<et.storage&&(v+=R-gt),G.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=et.storage}}}const C=v%R;return C>0&&(v+=R-C),S.__size=v,S.__cache={},this}function _(S){const T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=48,T.storage=48):S.isMatrix4?(T.boundary=64,T.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),T}function m(S){const T=S.target;T.removeEventListener("dispose",m);const v=o.indexOf(T.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[T.id]),delete i[T.id],delete r[T.id]}function p(){for(const S in i)s.deleteBuffer(i[S]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class Hv{constructor(t={}){const{canvas:e=op(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=ci,this.toneMappingExposure=1;const v=this;let R=!1,C=0,A=0,L=null,b=-1,x=null;const D=new ae,G=new ae;let F=null;const q=new Gt(0);let Z=0,$=e.width,et=e.height,W=1,ct=null,gt=null;const wt=new ae(0,0,$,et),Wt=new ae(0,0,$,et);let ce=!1;const j=new zc;let st=!1,St=!1;this.transmissionResolutionScale=1;const lt=new ue,Lt=new ue,kt=new P,Xt=new ae,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let jt=!1;function Se(){return L===null?W:1}let I=n;function ln(M,U){return e.getContext(M,U)}try{const M={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rc}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),I===null){const U="webgl2";if(I=ln(U,M),I===null)throw ln(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let $t,qt,Ct,de,Tt,w,y,O,J,tt,Y,bt,ht,_t,Jt,it,vt,Pt,Dt,yt,Yt,Bt,le,k;function ot(){$t=new Jg(I),$t.init(),Bt=new Dv(I,$t),qt=new Wg(I,$t,t,Bt),Ct=new Pv(I,$t),qt.reverseDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),de=new Qg(I),Tt=new _v,w=new Lv(I,$t,Ct,Tt,qt,Bt,de),y=new $g(v),O=new jg(v),J=new o0(I),le=new Gg(I,J),tt=new Kg(I,J,de,le),Y=new e_(I,tt,J,de),Dt=new t_(I,qt,w),it=new Xg(Tt),bt=new gv(v,y,O,$t,qt,le,it),ht=new zv(v,Tt),_t=new yv,Jt=new Ev($t),Pt=new Hg(v,y,O,Ct,Y,f,c),vt=new Av(v,Y,qt),k=new Bv(I,de,qt,Ct),yt=new Vg(I,$t,de),Yt=new Zg(I,$t,de),de.programs=bt.programs,v.capabilities=qt,v.extensions=$t,v.properties=Tt,v.renderLists=_t,v.shadowMap=vt,v.state=Ct,v.info=de}ot();const V=new Ov(v,I);this.xr=V,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const M=$t.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=$t.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(M){M!==void 0&&(W=M,this.setSize($,et,!1))},this.getSize=function(M){return M.set($,et)},this.setSize=function(M,U,z=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}$=M,et=U,e.width=Math.floor(M*W),e.height=Math.floor(U*W),z===!0&&(e.style.width=M+"px",e.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set($*W,et*W).floor()},this.setDrawingBufferSize=function(M,U,z){$=M,et=U,W=z,e.width=Math.floor(M*z),e.height=Math.floor(U*z),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(D)},this.getViewport=function(M){return M.copy(wt)},this.setViewport=function(M,U,z,H){M.isVector4?wt.set(M.x,M.y,M.z,M.w):wt.set(M,U,z,H),Ct.viewport(D.copy(wt).multiplyScalar(W).round())},this.getScissor=function(M){return M.copy(Wt)},this.setScissor=function(M,U,z,H){M.isVector4?Wt.set(M.x,M.y,M.z,M.w):Wt.set(M,U,z,H),Ct.scissor(G.copy(Wt).multiplyScalar(W).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(M){Ct.setScissorTest(ce=M)},this.setOpaqueSort=function(M){ct=M},this.setTransparentSort=function(M){gt=M},this.getClearColor=function(M){return M.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(M=!0,U=!0,z=!0){let H=0;if(M){let N=!1;if(L!==null){const nt=L.texture.format;N=nt===Oc||nt===Nc||nt===Uc}if(N){const nt=L.texture.type,at=nt===Yn||nt===Ri||nt===tr||nt===ms||nt===Ic||nt===kc,mt=Pt.getClearColor(),xt=Pt.getClearAlpha(),It=mt.r,Ut=mt.g,At=mt.b;at?(g[0]=It,g[1]=Ut,g[2]=At,g[3]=xt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=It,_[1]=Ut,_[2]=At,_[3]=xt,I.clearBufferiv(I.COLOR,0,_))}else H|=I.COLOR_BUFFER_BIT}U&&(H|=I.DEPTH_BUFFER_BIT),z&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),Pt.dispose(),_t.dispose(),Jt.dispose(),Tt.dispose(),y.dispose(),O.dispose(),Y.dispose(),le.dispose(),k.dispose(),bt.dispose(),V.dispose(),V.removeEventListener("sessionstart",hl),V.removeEventListener("sessionend",dl),fi.stop()};function K(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const M=de.autoReset,U=vt.enabled,z=vt.autoUpdate,H=vt.needsUpdate,N=vt.type;ot(),de.autoReset=M,vt.enabled=U,vt.autoUpdate=z,vt.needsUpdate=H,vt.type=N}function ut(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ft(M){const U=M.target;U.removeEventListener("dispose",Ft),xe(U)}function xe(M){ze(M),Tt.remove(M)}function ze(M){const U=Tt.get(M).programs;U!==void 0&&(U.forEach(function(z){bt.releaseProgram(z)}),M.isShaderMaterial&&bt.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,z,H,N,nt){U===null&&(U=ge);const at=N.isMesh&&N.matrixWorld.determinant()<0,mt=Ju(M,U,z,H,N);Ct.setMaterial(H,at);let xt=z.index,It=1;if(H.wireframe===!0){if(xt=tt.getWireframeAttribute(z),xt===void 0)return;It=2}const Ut=z.drawRange,At=z.attributes.position;let Kt=Ut.start*It,ee=(Ut.start+Ut.count)*It;nt!==null&&(Kt=Math.max(Kt,nt.start*It),ee=Math.min(ee,(nt.start+nt.count)*It)),xt!==null?(Kt=Math.max(Kt,0),ee=Math.min(ee,xt.count)):At!=null&&(Kt=Math.max(Kt,0),ee=Math.min(ee,At.count));const Te=ee-Kt;if(Te<0||Te===1/0)return;le.setup(N,H,mt,z,xt);let Me,Zt=yt;if(xt!==null&&(Me=J.get(xt),Zt=Yt,Zt.setIndex(Me)),N.isMesh)H.wireframe===!0?(Ct.setLineWidth(H.wireframeLinewidth*Se()),Zt.setMode(I.LINES)):Zt.setMode(I.TRIANGLES);else if(N.isLine){let Rt=H.linewidth;Rt===void 0&&(Rt=1),Ct.setLineWidth(Rt*Se()),N.isLineSegments?Zt.setMode(I.LINES):N.isLineLoop?Zt.setMode(I.LINE_LOOP):Zt.setMode(I.LINE_STRIP)}else N.isPoints?Zt.setMode(I.POINTS):N.isSprite&&Zt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Zt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if($t.get("WEBGL_multi_draw"))Zt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Rt=N._multiDrawStarts,ke=N._multiDrawCounts,ne=N._multiDrawCount,vn=xt?J.get(xt).bytesPerElement:1,Ni=Tt.get(H).currentProgram.getUniforms();for(let en=0;en<ne;en++)Ni.setValue(I,"_gl_DrawID",en),Zt.render(Rt[en]/vn,ke[en])}else if(N.isInstancedMesh)Zt.renderInstances(Kt,Te,N.count);else if(z.isInstancedBufferGeometry){const Rt=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,ke=Math.min(z.instanceCount,Rt);Zt.renderInstances(Kt,Te,ke)}else Zt.render(Kt,Te)};function ie(M,U,z){M.transparent===!0&&M.side===Gn&&M.forceSinglePass===!1?(M.side=je,M.needsUpdate=!0,cr(M,U,z),M.side=di,M.needsUpdate=!0,cr(M,U,z),M.side=Gn):cr(M,U,z)}this.compile=function(M,U,z=null){z===null&&(z=M),p=Jt.get(z),p.init(U),T.push(p),z.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),M!==z&&M.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();const H=new Set;return M.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const nt=N.material;if(nt)if(Array.isArray(nt))for(let at=0;at<nt.length;at++){const mt=nt[at];ie(mt,z,N),H.add(mt)}else ie(nt,z,N),H.add(nt)}),T.pop(),p=null,H},this.compileAsync=function(M,U,z=null){const H=this.compile(M,U,z);return new Promise(N=>{function nt(){if(H.forEach(function(at){Tt.get(at).currentProgram.isReady()&&H.delete(at)}),H.size===0){N(M);return}setTimeout(nt,10)}$t.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let _n=null;function In(M){_n&&_n(M)}function hl(){fi.stop()}function dl(){fi.start()}const fi=new Id;fi.setAnimationLoop(In),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(M){_n=M,V.setAnimationLoop(M),M===null?fi.stop():fi.start()},V.addEventListener("sessionstart",hl),V.addEventListener("sessionend",dl),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(U),U=V.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,U,L),p=Jt.get(M,T.length),p.init(U),T.push(p),Lt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(Lt),St=this.localClippingEnabled,st=it.init(this.clippingPlanes,St),m=_t.get(M,S.length),m.init(),S.push(m),V.enabled===!0&&V.isPresenting===!0){const nt=v.xr.getDepthSensingMesh();nt!==null&&Lo(nt,U,-1/0,v.sortObjects)}Lo(M,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ct,gt),jt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,jt&&Pt.addToRenderList(m,M),this.info.render.frame++,st===!0&&it.beginShadows();const z=p.state.shadowsArray;vt.render(z,M,U),st===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){const nt=U.cameras;if(N.length>0)for(let at=0,mt=nt.length;at<mt;at++){const xt=nt[at];fl(H,N,M,xt)}jt&&Pt.render(M);for(let at=0,mt=nt.length;at<mt;at++){const xt=nt[at];ul(m,M,xt,xt.viewport)}}else N.length>0&&fl(H,N,M,U),jt&&Pt.render(M),ul(m,M,U);L!==null&&A===0&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),M.isScene===!0&&M.onAfterRender(v,M,U),le.resetDefaultState(),b=-1,x=null,T.pop(),T.length>0?(p=T[T.length-1],st===!0&&it.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Lo(M,U,z,H){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||j.intersectsSprite(M)){H&&Xt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Lt);const at=Y.update(M),mt=M.material;mt.visible&&m.push(M,at,mt,z,Xt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||j.intersectsObject(M))){const at=Y.update(M),mt=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Xt.copy(M.boundingSphere.center)):(at.boundingSphere===null&&at.computeBoundingSphere(),Xt.copy(at.boundingSphere.center)),Xt.applyMatrix4(M.matrixWorld).applyMatrix4(Lt)),Array.isArray(mt)){const xt=at.groups;for(let It=0,Ut=xt.length;It<Ut;It++){const At=xt[It],Kt=mt[At.materialIndex];Kt&&Kt.visible&&m.push(M,at,Kt,z,Xt.z,At)}}else mt.visible&&m.push(M,at,mt,z,Xt.z,null)}}const nt=M.children;for(let at=0,mt=nt.length;at<mt;at++)Lo(nt[at],U,z,H)}function ul(M,U,z,H){const N=M.opaque,nt=M.transmissive,at=M.transparent;p.setupLightsView(z),st===!0&&it.setGlobalState(v.clippingPlanes,z),H&&Ct.viewport(D.copy(H)),N.length>0&&ar(N,U,z),nt.length>0&&ar(nt,U,z),at.length>0&&ar(at,U,z),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function fl(M,U,z,H){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Pi(1,1,{generateMipmaps:!0,type:$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float")?nr:Yn,minFilter:ii,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const nt=p.state.transmissionRenderTarget[H.id],at=H.viewport||D;nt.setSize(at.z*v.transmissionResolutionScale,at.w*v.transmissionResolutionScale);const mt=v.getRenderTarget();v.setRenderTarget(nt),v.getClearColor(q),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),jt&&Pt.render(z);const xt=v.toneMapping;v.toneMapping=ci;const It=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),st===!0&&it.setGlobalState(v.clippingPlanes,H),ar(M,z,H),w.updateMultisampleRenderTarget(nt),w.updateRenderTargetMipmap(nt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let At=0,Kt=U.length;At<Kt;At++){const ee=U[At],Te=ee.object,Me=ee.geometry,Zt=ee.material,Rt=ee.group;if(Zt.side===Gn&&Te.layers.test(H.layers)){const ke=Zt.side;Zt.side=je,Zt.needsUpdate=!0,pl(Te,z,H,Me,Zt,Rt),Zt.side=ke,Zt.needsUpdate=!0,Ut=!0}}Ut===!0&&(w.updateMultisampleRenderTarget(nt),w.updateRenderTargetMipmap(nt))}v.setRenderTarget(mt),v.setClearColor(q,Z),It!==void 0&&(H.viewport=It),v.toneMapping=xt}function ar(M,U,z){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,nt=M.length;N<nt;N++){const at=M[N],mt=at.object,xt=at.geometry,It=H===null?at.material:H,Ut=at.group;mt.layers.test(z.layers)&&pl(mt,U,z,xt,It,Ut)}}function pl(M,U,z,H,N,nt){M.onBeforeRender(v,U,z,H,N,nt),M.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(v,U,z,H,M,nt),N.transparent===!0&&N.side===Gn&&N.forceSinglePass===!1?(N.side=je,N.needsUpdate=!0,v.renderBufferDirect(z,U,H,N,M,nt),N.side=di,N.needsUpdate=!0,v.renderBufferDirect(z,U,H,N,M,nt),N.side=Gn):v.renderBufferDirect(z,U,H,N,M,nt),M.onAfterRender(v,U,z,H,N,nt)}function cr(M,U,z){U.isScene!==!0&&(U=ge);const H=Tt.get(M),N=p.state.lights,nt=p.state.shadowsArray,at=N.state.version,mt=bt.getParameters(M,N.state,nt,U,z),xt=bt.getProgramCacheKey(mt);let It=H.programs;H.environment=M.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(M.isMeshStandardMaterial?O:y).get(M.envMap||H.environment),H.envMapRotation=H.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,It===void 0&&(M.addEventListener("dispose",Ft),It=new Map,H.programs=It);let Ut=It.get(xt);if(Ut!==void 0){if(H.currentProgram===Ut&&H.lightsStateVersion===at)return gl(M,mt),Ut}else mt.uniforms=bt.getUniforms(M),M.onBeforeCompile(mt,v),Ut=bt.acquireProgram(mt,xt),It.set(xt,Ut),H.uniforms=mt.uniforms;const At=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(At.clippingPlanes=it.uniform),gl(M,mt),H.needsLights=Zu(M),H.lightsStateVersion=at,H.needsLights&&(At.ambientLightColor.value=N.state.ambient,At.lightProbe.value=N.state.probe,At.directionalLights.value=N.state.directional,At.directionalLightShadows.value=N.state.directionalShadow,At.spotLights.value=N.state.spot,At.spotLightShadows.value=N.state.spotShadow,At.rectAreaLights.value=N.state.rectArea,At.ltc_1.value=N.state.rectAreaLTC1,At.ltc_2.value=N.state.rectAreaLTC2,At.pointLights.value=N.state.point,At.pointLightShadows.value=N.state.pointShadow,At.hemisphereLights.value=N.state.hemi,At.directionalShadowMap.value=N.state.directionalShadowMap,At.directionalShadowMatrix.value=N.state.directionalShadowMatrix,At.spotShadowMap.value=N.state.spotShadowMap,At.spotLightMatrix.value=N.state.spotLightMatrix,At.spotLightMap.value=N.state.spotLightMap,At.pointShadowMap.value=N.state.pointShadowMap,At.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ut,H.uniformsList=null,Ut}function ml(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=eo.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function gl(M,U){const z=Tt.get(M);z.outputColorSpace=U.outputColorSpace,z.batching=U.batching,z.batchingColor=U.batchingColor,z.instancing=U.instancing,z.instancingColor=U.instancingColor,z.instancingMorph=U.instancingMorph,z.skinning=U.skinning,z.morphTargets=U.morphTargets,z.morphNormals=U.morphNormals,z.morphColors=U.morphColors,z.morphTargetsCount=U.morphTargetsCount,z.numClippingPlanes=U.numClippingPlanes,z.numIntersection=U.numClipIntersection,z.vertexAlphas=U.vertexAlphas,z.vertexTangents=U.vertexTangents,z.toneMapping=U.toneMapping}function Ju(M,U,z,H,N){U.isScene!==!0&&(U=ge),w.resetTextureUnits();const nt=U.fog,at=H.isMeshStandardMaterial?U.environment:null,mt=L===null?v.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:_s,xt=(H.isMeshStandardMaterial?O:y).get(H.envMap||at),It=H.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Ut=!!z.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),At=!!z.morphAttributes.position,Kt=!!z.morphAttributes.normal,ee=!!z.morphAttributes.color;let Te=ci;H.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Te=v.toneMapping);const Me=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Zt=Me!==void 0?Me.length:0,Rt=Tt.get(H),ke=p.state.lights;if(st===!0&&(St===!0||M!==x)){const $e=M===x&&H.id===b;it.setState(H,M,$e)}let ne=!1;H.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==ke.state.version||Rt.outputColorSpace!==mt||N.isBatchedMesh&&Rt.batching===!1||!N.isBatchedMesh&&Rt.batching===!0||N.isBatchedMesh&&Rt.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Rt.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Rt.instancing===!1||!N.isInstancedMesh&&Rt.instancing===!0||N.isSkinnedMesh&&Rt.skinning===!1||!N.isSkinnedMesh&&Rt.skinning===!0||N.isInstancedMesh&&Rt.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Rt.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Rt.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Rt.instancingMorph===!1&&N.morphTexture!==null||Rt.envMap!==xt||H.fog===!0&&Rt.fog!==nt||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==it.numPlanes||Rt.numIntersection!==it.numIntersection)||Rt.vertexAlphas!==It||Rt.vertexTangents!==Ut||Rt.morphTargets!==At||Rt.morphNormals!==Kt||Rt.morphColors!==ee||Rt.toneMapping!==Te||Rt.morphTargetsCount!==Zt)&&(ne=!0):(ne=!0,Rt.__version=H.version);let vn=Rt.currentProgram;ne===!0&&(vn=cr(H,U,N));let Ni=!1,en=!1,ws=!1;const fe=vn.getUniforms(),hn=Rt.uniforms;if(Ct.useProgram(vn.program)&&(Ni=!0,en=!0,ws=!0),H.id!==b&&(b=H.id,en=!0),Ni||x!==M){Ct.buffers.depth.getReversed()?(lt.copy(M.projectionMatrix),cp(lt),lp(lt),fe.setValue(I,"projectionMatrix",lt)):fe.setValue(I,"projectionMatrix",M.projectionMatrix),fe.setValue(I,"viewMatrix",M.matrixWorldInverse);const Ke=fe.map.cameraPosition;Ke!==void 0&&Ke.setValue(I,kt.setFromMatrixPosition(M.matrixWorld)),qt.logarithmicDepthBuffer&&fe.setValue(I,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&fe.setValue(I,"isOrthographic",M.isOrthographicCamera===!0),x!==M&&(x=M,en=!0,ws=!0)}if(N.isSkinnedMesh){fe.setOptional(I,N,"bindMatrix"),fe.setOptional(I,N,"bindMatrixInverse");const $e=N.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),fe.setValue(I,"boneTexture",$e.boneTexture,w))}N.isBatchedMesh&&(fe.setOptional(I,N,"batchingTexture"),fe.setValue(I,"batchingTexture",N._matricesTexture,w),fe.setOptional(I,N,"batchingIdTexture"),fe.setValue(I,"batchingIdTexture",N._indirectTexture,w),fe.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&fe.setValue(I,"batchingColorTexture",N._colorsTexture,w));const dn=z.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&Dt.update(N,z,vn),(en||Rt.receiveShadow!==N.receiveShadow)&&(Rt.receiveShadow=N.receiveShadow,fe.setValue(I,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(hn.envMap.value=xt,hn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(hn.envMapIntensity.value=U.environmentIntensity),en&&(fe.setValue(I,"toneMappingExposure",v.toneMappingExposure),Rt.needsLights&&Ku(hn,ws),nt&&H.fog===!0&&ht.refreshFogUniforms(hn,nt),ht.refreshMaterialUniforms(hn,H,W,et,p.state.transmissionRenderTarget[M.id]),eo.upload(I,ml(Rt),hn,w)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(eo.upload(I,ml(Rt),hn,w),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&fe.setValue(I,"center",N.center),fe.setValue(I,"modelViewMatrix",N.modelViewMatrix),fe.setValue(I,"normalMatrix",N.normalMatrix),fe.setValue(I,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const $e=H.uniformsGroups;for(let Ke=0,Do=$e.length;Ke<Do;Ke++){const pi=$e[Ke];k.update(pi,vn),k.bind(pi,vn)}}return vn}function Ku(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function Zu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(M,U,z){Tt.get(M.texture).__webglTexture=U,Tt.get(M.depthTexture).__webglTexture=z;const H=Tt.get(M);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=z===void 0,H.__autoAllocateDepthBuffer||$t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){const z=Tt.get(M);z.__webglFramebuffer=U,z.__useDefaultFramebuffer=U===void 0};const Qu=I.createFramebuffer();this.setRenderTarget=function(M,U=0,z=0){L=M,C=U,A=z;let H=!0,N=null,nt=!1,at=!1;if(M){const xt=Tt.get(M);if(xt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(xt.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(xt.__hasExternalTextures)w.rebindTextures(M,Tt.get(M.texture).__webglTexture,Tt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const At=M.depthTexture;if(xt.__boundDepthTexture!==At){if(At!==null&&Tt.has(At)&&(M.width!==At.image.width||M.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}const It=M.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(at=!0);const Ut=Tt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?N=Ut[U][z]:N=Ut[U],nt=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?N=Tt.get(M).__webglMultisampledFramebuffer:Array.isArray(Ut)?N=Ut[z]:N=Ut,D.copy(M.viewport),G.copy(M.scissor),F=M.scissorTest}else D.copy(wt).multiplyScalar(W).floor(),G.copy(Wt).multiplyScalar(W).floor(),F=ce;if(z!==0&&(N=Qu),Ct.bindFramebuffer(I.FRAMEBUFFER,N)&&H&&Ct.drawBuffers(M,N),Ct.viewport(D),Ct.scissor(G),Ct.setScissorTest(F),nt){const xt=Tt.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,z)}else if(at){const xt=Tt.get(M.texture),It=U;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.__webglTexture,z,It)}else if(M!==null&&z!==0){const xt=Tt.get(M.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,xt.__webglTexture,z)}b=-1},this.readRenderTargetPixels=function(M,U,z,H,N,nt,at){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=Tt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&at!==void 0&&(mt=mt[at]),mt){Ct.bindFramebuffer(I.FRAMEBUFFER,mt);try{const xt=M.texture,It=xt.format,Ut=xt.type;if(!qt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-H&&z>=0&&z<=M.height-N&&I.readPixels(U,z,H,N,Bt.convert(It),Bt.convert(Ut),nt)}finally{const xt=L!==null?Tt.get(L).__webglFramebuffer:null;Ct.bindFramebuffer(I.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(M,U,z,H,N,nt,at){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=Tt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&at!==void 0&&(mt=mt[at]),mt){const xt=M.texture,It=xt.format,Ut=xt.type;if(!qt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-H&&z>=0&&z<=M.height-N){Ct.bindFramebuffer(I.FRAMEBUFFER,mt);const At=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,At),I.bufferData(I.PIXEL_PACK_BUFFER,nt.byteLength,I.STREAM_READ),I.readPixels(U,z,H,N,Bt.convert(It),Bt.convert(Ut),0);const Kt=L!==null?Tt.get(L).__webglFramebuffer:null;Ct.bindFramebuffer(I.FRAMEBUFFER,Kt);const ee=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ap(I,ee,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,At),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,nt),I.deleteBuffer(At),I.deleteSync(ee),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,z=0){M.isTexture!==!0&&(ns("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);const H=Math.pow(2,-z),N=Math.floor(M.image.width*H),nt=Math.floor(M.image.height*H),at=U!==null?U.x:0,mt=U!==null?U.y:0;w.setTexture2D(M,0),I.copyTexSubImage2D(I.TEXTURE_2D,z,0,0,at,mt,N,nt),Ct.unbindTexture()};const tf=I.createFramebuffer(),ef=I.createFramebuffer();this.copyTextureToTexture=function(M,U,z=null,H=null,N=0,nt=null){M.isTexture!==!0&&(ns("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1],U=arguments[2],nt=arguments[3]||0,z=null),nt===null&&(N!==0?(ns("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),nt=N,N=0):nt=0);let at,mt,xt,It,Ut,At,Kt,ee,Te;const Me=M.isCompressedTexture?M.mipmaps[nt]:M.image;if(z!==null)at=z.max.x-z.min.x,mt=z.max.y-z.min.y,xt=z.isBox3?z.max.z-z.min.z:1,It=z.min.x,Ut=z.min.y,At=z.isBox3?z.min.z:0;else{const dn=Math.pow(2,-N);at=Math.floor(Me.width*dn),mt=Math.floor(Me.height*dn),M.isDataArrayTexture?xt=Me.depth:M.isData3DTexture?xt=Math.floor(Me.depth*dn):xt=1,It=0,Ut=0,At=0}H!==null?(Kt=H.x,ee=H.y,Te=H.z):(Kt=0,ee=0,Te=0);const Zt=Bt.convert(U.format),Rt=Bt.convert(U.type);let ke;U.isData3DTexture?(w.setTexture3D(U,0),ke=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),ke=I.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),ke=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);const ne=I.getParameter(I.UNPACK_ROW_LENGTH),vn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ni=I.getParameter(I.UNPACK_SKIP_PIXELS),en=I.getParameter(I.UNPACK_SKIP_ROWS),ws=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,Me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,It),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,At);const fe=M.isDataArrayTexture||M.isData3DTexture,hn=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){const dn=Tt.get(M),$e=Tt.get(U),Ke=Tt.get(dn.__renderTarget),Do=Tt.get($e.__renderTarget);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,Ke.__webglFramebuffer),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,Do.__webglFramebuffer);for(let pi=0;pi<xt;pi++)fe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(M).__webglTexture,N,At+pi),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(U).__webglTexture,nt,Te+pi)),I.blitFramebuffer(It,Ut,at,mt,Kt,ee,at,mt,I.DEPTH_BUFFER_BIT,I.NEAREST);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(N!==0||M.isRenderTargetTexture||Tt.has(M)){const dn=Tt.get(M),$e=Tt.get(U);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,tf),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,ef);for(let Ke=0;Ke<xt;Ke++)fe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,dn.__webglTexture,N,At+Ke):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,dn.__webglTexture,N),hn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,$e.__webglTexture,nt,Te+Ke):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,$e.__webglTexture,nt),N!==0?I.blitFramebuffer(It,Ut,at,mt,Kt,ee,at,mt,I.COLOR_BUFFER_BIT,I.NEAREST):hn?I.copyTexSubImage3D(ke,nt,Kt,ee,Te+Ke,It,Ut,at,mt):I.copyTexSubImage2D(ke,nt,Kt,ee,It,Ut,at,mt);Ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else hn?M.isDataTexture||M.isData3DTexture?I.texSubImage3D(ke,nt,Kt,ee,Te,at,mt,xt,Zt,Rt,Me.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(ke,nt,Kt,ee,Te,at,mt,xt,Zt,Me.data):I.texSubImage3D(ke,nt,Kt,ee,Te,at,mt,xt,Zt,Rt,Me):M.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,nt,Kt,ee,at,mt,Zt,Rt,Me.data):M.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,nt,Kt,ee,Me.width,Me.height,Zt,Me.data):I.texSubImage2D(I.TEXTURE_2D,nt,Kt,ee,at,mt,Zt,Rt,Me);I.pixelStorei(I.UNPACK_ROW_LENGTH,ne),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ni),I.pixelStorei(I.UNPACK_SKIP_ROWS,en),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ws),nt===0&&U.generateMipmaps&&I.generateMipmap(ke),Ct.unbindTexture()},this.copyTextureToTexture3D=function(M,U,z=null,H=null,N=0){return M.isTexture!==!0&&(ns("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,H=arguments[1]||null,M=arguments[2],U=arguments[3],N=arguments[4]||0),ns('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,z,H,N)},this.initRenderTarget=function(M){Tt.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),Ct.unbindTexture()},this.resetState=function(){C=0,A=0,L=null,Ct.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}const Gv=["ar_shot","shotgun_shot","sniper_shot","grenade_explode","block_break","block_place","hitmarker","reload","zombie_groan","zombie_death","spider_hiss","spider_skitter","nature_ambience","nature_forest","nature_desert","animal_deer","animal_boar","animal_wolf","animal_bear","animal_eagle","animal_rattlesnake","animal_coyote","animal_lizard","animal_hawk","animal_owl","nature_mountain","animal_mountain_goat","animal_mountain_lion","animal_ram","animal_vulture"],Vv=2.2,Wv=26,Xv=1.8,Ch=.34,Ah=.16,Rh=.22;class $v{constructor(){E(this,"ctx",null);E(this,"buffers",new Map);E(this,"master",.55);E(this,"volume",.55);E(this,"muted",!1);E(this,"masterGain",null);E(this,"listener",{x:0,y:0,z:0,yaw:0});E(this,"ambienceGain",null);E(this,"forestGain",null);E(this,"desertGain",null);E(this,"mountainGain",null);E(this,"ambienceSources",[]);E(this,"forestMix",1);E(this,"desertMix",0);E(this,"mountainMix",0);E(this,"birdTimer",0);E(this,"unlocked",!1)}async unlock(){this.ctx||(this.ctx=new AudioContext),this.ctx.state==="suspended"&&await Promise.race([this.ctx.resume(),new Promise(t=>window.setTimeout(t,1500))]),this.unlocked=!0,this.ensureMaster(),await this.preload()}setOutput(t,e){this.volume=Math.max(0,Math.min(1,t)),this.muted=e,this.master=this.muted?0:this.volume,this.ensureMaster(),this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.master,this.ctx.currentTime,.02)}ensureMaster(){this.ctx&&(this.masterGain||(this.masterGain=this.ctx.createGain(),this.masterGain.gain.value=this.master,this.masterGain.connect(this.ctx.destination)))}out(){return this.ensureMaster(),this.masterGain??this.ctx.destination}setListener(t){if(this.listener=t,!this.ctx)return;const e=this.ctx.listener,n=this.ctx.currentTime;e.positionX?(e.positionX.setTargetAtTime(t.x,n,.02),e.positionY.setTargetAtTime(t.y,n,.02),e.positionZ.setTargetAtTime(t.z,n,.02),e.forwardX.setTargetAtTime(-Math.sin(t.yaw),n,.02),e.forwardY.setTargetAtTime(0,n,.02),e.forwardZ.setTargetAtTime(-Math.cos(t.yaw),n,.02),e.upX.setTargetAtTime(0,n,.02),e.upY.setTargetAtTime(1,n,.02),e.upZ.setTargetAtTime(0,n,.02)):(e.setPosition(t.x,t.y,t.z),e.setOrientation(-Math.sin(t.yaw),0,-Math.cos(t.yaw),0,1,0))}async preload(){this.ctx&&await Promise.all(Gv.map(async t=>{try{const e=await fetch(`./sfx/${t}.mp3`);if(!e.ok)return;const n=await e.arrayBuffer(),i=await Promise.race([this.ctx.decodeAudioData(n.slice(0)),new Promise((r,o)=>{window.setTimeout(()=>o(new Error("decode timeout")),6e3)})]);this.buffers.set(t,i)}catch{}}))}startAmbience(){if(!this.ctx||!this.unlocked||this.ambienceGain)return;const t=this.ctx.createGain();t.gain.value=1,t.connect(this.out()),this.ambienceGain=t;const e=this.ctx.createGain(),n=this.ctx.createGain(),i=this.ctx.createGain();e.gain.value=Ch*this.forestMix,n.gain.value=Ah*this.desertMix,i.gain.value=Rh*this.mountainMix,e.connect(t),n.connect(t),i.connect(t),this.forestGain=e,this.desertGain=n,this.mountainGain=i,this.loopAmbience("nature_forest",e,380),this.loopAmbience("nature_desert",n,620),this.loopAmbience("nature_mountain",i,740)}stopAmbience(){var t,e,n,i;for(const r of this.ambienceSources)try{r.stop()}catch{}this.ambienceSources=[],(t=this.forestGain)==null||t.disconnect(),(e=this.desertGain)==null||e.disconnect(),(n=this.mountainGain)==null||n.disconnect(),(i=this.ambienceGain)==null||i.disconnect(),this.forestGain=null,this.desertGain=null,this.mountainGain=null,this.ambienceGain=null,this.birdTimer=0}setBiomeMix(t,e=1-t,n=0){const i=Math.max(0,t),r=Math.max(0,e),o=Math.max(0,n),a=i+r+o||1;if(this.forestMix=i/a,this.desertMix=r/a,this.mountainMix=o/a,!this.ctx||!this.forestGain||!this.desertGain||!this.mountainGain)return;const c=this.ctx.currentTime;this.forestGain.gain.setTargetAtTime(Ch*this.forestMix,c,.18),this.desertGain.gain.setTargetAtTime(Ah*this.desertMix,c,.18),this.mountainGain.gain.setTargetAtTime(Rh*this.mountainMix,c,.18)}duckAmbience(t=.38,e=.85){if(!this.ctx||!this.ambienceGain)return;const n=this.ctx.currentTime,i=1,r=this.ambienceGain.gain;r.cancelScheduledValues(n),r.setValueAtTime(Math.max(1e-4,r.value),n),r.linearRampToValueAtTime(i*t,n+.04),r.linearRampToValueAtTime(i,n+e)}tickAmbience(t){if(!this.forestGain||this.buffers.has("nature_forest")||this.forestMix<.35||(this.birdTimer-=t,this.birdTimer>0||!this.ctx))return;this.birdTimer=1.6+Math.random()*3.4;const e=this.forestGain,n=1400+Math.random()*1600;this.tone(n,.08,.08,e,"sine",n*1.4),this.tone(n*1.25,.06,.04,e,"sine")}loopAmbience(t,e,n){const i=this.buffers.get(t)??this.buffers.get("nature_ambience");if(i&&this.ctx){const r=this.ctx.createBufferSource();r.buffer=i,r.loop=!0,r.connect(e),r.start(),this.ambienceSources.push(r);return}this.startWind(e,n)}startWind(t,e){const n=this.ctx,r=Math.floor(n.sampleRate*2),o=n.createBuffer(1,r,n.sampleRate),a=o.getChannelData(0);let c=0;for(let u=0;u<r;u++){const f=Math.random()*2-1;c=c*.98+f*.02,a[u]=c*3.2}const l=n.createBufferSource();l.buffer=o,l.loop=!0;const h=n.createBiquadFilter();h.type="lowpass",h.frequency.value=e;const d=n.createBiquadFilter();d.type="highpass",d.frequency.value=80,l.connect(d).connect(h).connect(t),l.start(),this.ambienceSources.push(l)}play(t,e=1){this.emit(t,e,null,1)}playAt(t,e,n,i,r=1,o=Wv,a=1,c=Vv){const l=e-this.listener.x,h=n-this.listener.y,d=i-this.listener.z,u=Math.hypot(l,h,d);u>o||this.emit(t,r,{x:e,y:n,z:i,dist:u,maxDist:o,refDist:c},a)}distanceGain(t,e,n){if(t>=n)return 0;const i=Math.min(t,n);let r=i<=e?1:e/(e+Xv*(i-e));const o=Math.max(e,n-4);return t>o&&(r*=Math.max(0,1-(t-o)/(n-o))),r}bufferFor(t){return t==="zombie_death"?this.buffers.get("zombie_death")??this.buffers.get("zombie_groan"):this.buffers.get(t)}emit(t,e,n,i){if(!this.ctx||!this.unlocked)return;const r=n?this.spatialOut(n):this.out(),o=this.bufferFor(t);if(o){const a=this.ctx.createBufferSource(),c=this.ctx.createGain();a.buffer=o,a.playbackRate.value=i,c.gain.value=e,a.connect(c).connect(r),a.start();return}this.synth(t,e,r)}spatialOut(t){const e=this.ctx,n=e.createGain();n.gain.value=this.distanceGain(t.dist,t.refDist,t.maxDist);const i=e.createPanner();return i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=t.refDist,i.maxDistance=t.maxDist,i.rolloffFactor=0,i.coneInnerAngle=360,i.positionX?(i.positionX.value=t.x,i.positionY.value=t.y,i.positionZ.value=t.z):i.setPosition(t.x,t.y,t.z),n.connect(i).connect(this.out()),n}envGain(t,e,n){const i=this.ctx,r=i.createGain(),o=i.currentTime;return r.gain.setValueAtTime(1e-4,o),r.gain.exponentialRampToValueAtTime(Math.max(2e-4,e),o+.008),r.gain.exponentialRampToValueAtTime(1e-4,o+t),r.connect(n),r}noise(t,e,n,i=400,r=4e3){const o=this.ctx,a=Math.floor(o.sampleRate*t),c=o.createBuffer(1,a,o.sampleRate),l=c.getChannelData(0);for(let f=0;f<a;f++)l[f]=Math.random()*2-1;const h=o.createBufferSource();h.buffer=c;const d=o.createBiquadFilter();d.type="highpass",d.frequency.value=i;const u=o.createBiquadFilter();u.type="lowpass",u.frequency.value=r,h.connect(d).connect(u).connect(this.envGain(t,e,n)),h.start()}tone(t,e,n,i,r="square",o){const a=this.ctx,c=a.createOscillator();c.type=r,c.frequency.setValueAtTime(t,a.currentTime),o!==void 0&&c.frequency.exponentialRampToValueAtTime(Math.max(20,o),a.currentTime+e),c.connect(this.envGain(e,n,i)),c.start(),c.stop(a.currentTime+e+.02)}synth(t,e,n){switch(t){case"ar_shot":this.noise(.07,.7*e,n,800,5e3),this.tone(180,.05,.25*e,n,"sawtooth");break;case"shotgun_shot":this.noise(.16,.95*e,n,200,2800),this.tone(90,.12,.4*e,n,"sawtooth");break;case"sniper_shot":this.noise(.2,1*e,n,300,3500),this.tone(70,.18,.5*e,n,"triangle"),this.tone(420,.04,.2*e,n,"square");break;case"grenade_explode":this.noise(.45,1*e,n,60,1400),this.tone(48,.4,.7*e,n,"sine");break;case"block_break":this.noise(.09,.55*e,n,500,2400),this.tone(140,.06,.15*e,n,"square");break;case"block_place":this.tone(220,.06,.25*e,n,"triangle"),this.noise(.05,.3*e,n,200,1200);break;case"hitmarker":this.tone(880,.05,.28*e,n,"square"),this.tone(1320,.04,.18*e,n,"square");break;case"reload":this.tone(320,.05,.2*e,n,"square"),setTimeout(()=>this.tone(240,.06,.18*e,n,"square"),90),setTimeout(()=>this.tone(400,.05,.16*e,n,"square"),180);break;case"jump":this.tone(180,.08,.12*e,n,"triangle");break;case"pickup":this.tone(520,.07,.2*e,n,"square"),this.tone(780,.08,.16*e,n,"square");break;case"hurt":this.tone(110,.12,.3*e,n,"sawtooth");break;case"hiss":this.noise(.35,.45*e,n,1200,5e3),this.tone(180,.3,.12*e,n,"sawtooth");break;case"arrow":this.noise(.08,.25*e,n,1500,6e3),this.tone(640,.05,.1*e,n,"triangle");break;case"zombie_groan":this.synthZombieGroan(e,n,.85);break;case"zombie_death":this.synthZombieGroan(e,n,1.45),this.noise(.5,.22*e,n,200,900);break;case"spider_hiss":this.synthSpiderHiss(e,n);break;case"spider_skitter":this.synthSpiderSkitter(e,n);break;case"nature_ambience":case"nature_forest":case"nature_desert":case"nature_mountain":this.noise(1.2,.2*e,n,80,500);break;case"animal_deer":this.tone(420,.28,.16*e,n,"triangle",280),this.tone(640,.18,.08*e,n,"sine",500);break;case"animal_boar":this.noise(.22,.22*e,n,180,900),this.tone(140,.2,.14*e,n,"sawtooth",90);break;case"animal_wolf":this.tone(280,.7,.14*e,n,"sine",420),this.tone(360,.5,.08*e,n,"triangle",240);break;case"animal_bear":this.tone(90,.55,.2*e,n,"sawtooth",60),this.noise(.4,.16*e,n,80,500);break;case"animal_eagle":this.tone(1400,.35,.12*e,n,"sawtooth",900),this.tone(1800,.22,.08*e,n,"square",1200);break;case"animal_rattlesnake":this.noise(.45,.28*e,n,2500,8e3);break;case"animal_coyote":this.tone(520,.55,.12*e,n,"sine",780),this.tone(760,.4,.08*e,n,"triangle",420);break;case"animal_lizard":this.noise(.32,.2*e,n,1800,6500),this.tone(220,.18,.06*e,n,"sawtooth",140);break;case"animal_hawk":this.tone(1100,.4,.12*e,n,"sawtooth",760),this.tone(1500,.2,.07*e,n,"triangle",980);break;case"animal_owl":this.tone(340,.28,.12*e,n,"sine",300),this.tone(320,.32,.1*e,n,"sine",280);break;case"animal_mountain_goat":this.tone(380,.22,.14*e,n,"triangle",260),this.tone(520,.16,.08*e,n,"sine",340);break;case"animal_mountain_lion":this.tone(160,.55,.16*e,n,"sawtooth",90),this.noise(.35,.12*e,n,120,700);break;case"animal_ram":this.tone(240,.28,.14*e,n,"triangle",160),this.noise(.18,.1*e,n,200,900);break;case"animal_vulture":this.tone(780,.32,.12*e,n,"sawtooth",420),this.tone(980,.18,.07*e,n,"square",640);break}}synthZombieGroan(t,e,n){const i=this.ctx,r=i.currentTime,o=i.createOscillator();o.type="sawtooth",o.frequency.setValueAtTime(118,r),o.frequency.exponentialRampToValueAtTime(72,r+n);const a=i.createBiquadFilter();a.type="bandpass",a.frequency.value=420,a.Q.value=4.5;const c=i.createOscillator();c.frequency.value=5.2;const l=i.createGain();l.gain.value=7,c.connect(l).connect(o.frequency),o.connect(a).connect(this.envGain(n,.34*t,e)),o.start(),c.start(),o.stop(r+n+.05),c.stop(r+n+.05),this.tone(210,n*.9,.08*t,e,"sine",140),this.noise(n,.12*t,e,300,1400)}synthSpiderHiss(t,e){const n=this.ctx,i=.42;this.noise(i,.38*t,e,1800,7e3),this.tone(2400,i,.06*t,e,"sawtooth",1600);const r=n.currentTime;for(let o=0;o<5;o++){const a=r+.04*o,c=n.createOscillator();c.type="square",c.frequency.value=1800+o*90;const l=n.createGain();l.gain.setValueAtTime(1e-4,a),l.gain.exponentialRampToValueAtTime(.08*t,a+.004),l.gain.exponentialRampToValueAtTime(1e-4,a+.03),c.connect(l).connect(e),c.start(a),c.stop(a+.04)}}synthSpiderSkitter(t,e){const n=this.ctx,i=n.currentTime;for(let r=0;r<8;r++){const o=i+r*.028,a=n.createOscillator();a.type="triangle",a.frequency.value=900+r%3*220;const c=n.createGain();c.gain.setValueAtTime(1e-4,o),c.gain.exponentialRampToValueAtTime(.07*t,o+.003),c.gain.exponentialRampToValueAtTime(1e-4,o+.022),a.connect(c).connect(e),a.start(o),a.stop(o+.03)}this.noise(.22,.1*t,e,2500,8e3)}}const Fd=0,qv=1,zd=2,Bd=3,Yv=4,jv=5,Hd=6,Jv=7,Kv=8,Zv=9,Qv=10,ty=11,Gd=12,ey=13,ny=14,iy=15,sy=16,ry=17,oy=18,ay=19,cy=20,ly=21,hy=22,dy=23,uy=24,fy=25,X={grassTop:0,grassSide:1,dirt:2,planks:3,logSide:4,logTop:5,leaves:6,cobble:7,brick:8,glass:9,bedrock:10,tntSide:11,tntTop:12,tntBottom:13,sand:14,sandstoneSide:15,sandstoneTop:16,redSandSide:17,redSandTop:18,cactusSide:19,cactusTop:20,mossy:21,water:22,iron:23,sulfur:24,concrete:25,ruin:26,ruinTop:27,granite:28,slate:29,snow:30,pineLogSide:31,pineLogTop:32,pineLeaves:33},Ph=[{id:Fd,name:"Air",solid:!1,opaque:!1,breakable:!1,hardness:0,tiles:{top:0,side:0,bottom:0}},{id:qv,name:"Grass",solid:!0,opaque:!0,breakable:!0,hardness:.35,tiles:{top:X.grassTop,side:X.grassSide,bottom:X.dirt}},{id:zd,name:"Dirt",solid:!0,opaque:!0,breakable:!0,hardness:.3,tiles:{top:X.dirt,side:X.dirt,bottom:X.dirt}},{id:Bd,name:"Oak Planks",solid:!0,opaque:!0,breakable:!0,hardness:.45,tiles:{top:X.planks,side:X.planks,bottom:X.planks}},{id:Yv,name:"Oak Log",solid:!0,opaque:!0,breakable:!0,hardness:.55,tiles:{top:X.logTop,side:X.logSide,bottom:X.logTop}},{id:jv,name:"Leaves",solid:!0,opaque:!1,breakable:!0,hardness:.15,tiles:{top:X.leaves,side:X.leaves,bottom:X.leaves}},{id:Hd,name:"Cobblestone",solid:!0,opaque:!0,breakable:!0,hardness:.7,tiles:{top:X.cobble,side:X.cobble,bottom:X.cobble}},{id:Jv,name:"Red Brick",solid:!0,opaque:!0,breakable:!0,hardness:.75,tiles:{top:X.brick,side:X.brick,bottom:X.brick}},{id:Kv,name:"Glass",solid:!0,opaque:!1,breakable:!0,hardness:.2,tiles:{top:X.glass,side:X.glass,bottom:X.glass}},{id:Zv,name:"Bedrock",solid:!0,opaque:!0,breakable:!1,hardness:999,tiles:{top:X.bedrock,side:X.bedrock,bottom:X.bedrock}},{id:Qv,name:"TNT",solid:!0,opaque:!0,breakable:!0,hardness:.2,tiles:{top:X.tntTop,side:X.tntSide,bottom:X.tntBottom}},{id:ty,name:"Sand",solid:!0,opaque:!0,breakable:!0,hardness:.28,tiles:{top:X.sand,side:X.sand,bottom:X.sand}},{id:Gd,name:"Sandstone",solid:!0,opaque:!0,breakable:!0,hardness:.65,tiles:{top:X.sandstoneTop,side:X.sandstoneSide,bottom:X.sandstoneTop}},{id:ey,name:"Red Sandstone",solid:!0,opaque:!0,breakable:!0,hardness:.68,tiles:{top:X.redSandTop,side:X.redSandSide,bottom:X.redSandTop}},{id:ny,name:"Cactus",solid:!0,opaque:!0,breakable:!0,hardness:.25,tiles:{top:X.cactusTop,side:X.cactusSide,bottom:X.cactusTop}},{id:iy,name:"Mossy Stone",solid:!0,opaque:!0,breakable:!0,hardness:.72,tiles:{top:X.mossy,side:X.mossy,bottom:X.mossy}},{id:sy,name:"Water",solid:!1,opaque:!1,breakable:!1,hardness:999,tiles:{top:X.water,side:X.water,bottom:X.water}},{id:ry,name:"Iron Ore",solid:!0,opaque:!0,breakable:!0,hardness:.95,tiles:{top:X.iron,side:X.iron,bottom:X.iron}},{id:oy,name:"Sulfur",solid:!0,opaque:!0,breakable:!0,hardness:.7,tiles:{top:X.sulfur,side:X.sulfur,bottom:X.sulfur}},{id:ay,name:"Bunker Concrete",solid:!0,opaque:!0,breakable:!0,hardness:.88,tiles:{top:X.concrete,side:X.concrete,bottom:X.concrete}},{id:cy,name:"Boss Ruin",solid:!0,opaque:!0,breakable:!0,hardness:.8,tiles:{top:X.ruinTop,side:X.ruin,bottom:X.ruinTop}},{id:ly,name:"Granite",solid:!0,opaque:!0,breakable:!0,hardness:.92,tiles:{top:X.granite,side:X.granite,bottom:X.granite}},{id:hy,name:"Slate",solid:!0,opaque:!0,breakable:!0,hardness:.86,tiles:{top:X.slate,side:X.slate,bottom:X.slate}},{id:dy,name:"Snow",solid:!0,opaque:!0,breakable:!0,hardness:.22,tiles:{top:X.snow,side:X.snow,bottom:X.snow}},{id:uy,name:"Pine Log",solid:!0,opaque:!0,breakable:!0,hardness:.55,tiles:{top:X.pineLogTop,side:X.pineLogSide,bottom:X.pineLogTop}},{id:fy,name:"Pine Needles",solid:!0,opaque:!1,breakable:!0,hardness:.15,tiles:{top:X.pineLeaves,side:X.pineLeaves,bottom:X.pineLeaves}}],py=[Bd,Hd,Gd,zd];function my(s){return Ph[s]??Ph[Fd]}const Q=256,ei=4,Br=9;function mc(s){const t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)}function si(s,t,e){return mc(s*19.19+t*47.77+e*13.13)}function Lh(s){return s*s*(3-2*s)}function an(s,t,e){const n=Math.floor(s),i=Math.floor(t),r=Lh(s-n),o=Lh(t-i),a=si(n,i,e),c=si(n+1,i,e),l=si(n,i+1,e),h=si(n+1,i+1,e);return a*(1-r)*(1-o)+c*r*(1-o)+l*(1-r)*o+h*r*o}function Nt(s,t,e){return an(s,t,e)*.52+an(s*2.07,t*2.07,e+3)*.28+an(s*4.13,t*4.13,e+9)*.14+an(s*8.21,t*8.21,e+17)*.06}function Ue(s){return Math.max(0,Math.min(255,Math.round(s)))}function Vd(s){return{ox:s%ei*Q,oy:Math.floor(s/ei)*Q}}function gy(){return{color:new Uint8ClampedArray(Q*Q*4),height:new Float32Array(Q*Q),rough:new Float32Array(Q*Q)}}function te(s,t,e,n,i,r,o,a,c){const l=(e*Q+t)*4;s.color[l]=Ue(n),s.color[l+1]=Ue(i),s.color[l+2]=Ue(r),s.color[l+3]=Ue(o);const h=e*Q+t;s.height[h]=a,s.rough[h]=c}function _y(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.035,t*.035,1),i=Math.sin(e*.55+Nt(e*.08,t*.02,4)*6)*.5+.5,r=Nt(e*.09,t*.09,8),o=Nt(e*.02,t*.02,12);let a=46+n*38+i*18,c=92+n*70+r*28,l=28+n*18;o>.72&&(a+=28,c+=8,l-=4),r<.28&&(a=78+n*20,c=62+n*16,l=32);const h=.35+i*.4+n*.2;te(s,e,t,a,c,l,255,h,.86-i*.08)}}function gc(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.045,t*.045,2),i=an(e*.22,t*.22,21),r=si(e,t,22);let o=98+n*46,a=68+n*30,c=40+n*18;i>.78?(o=128+r*30,a=118+r*22,c=104+r*16):i<.18&&(o*=.72,a*=.7,c*=.68);const l=.28+n*.35+(i>.78?.28:0)-(i<.18?.12:0);te(s,e,t,o,a,c,255,l,.94)}}function vy(s){gc(s);for(let t=0;t<Q;t++){const e=46+Math.floor(Nt(t*.04,.2,11)*38);for(let n=0;n<e;n++){const i=Nt(t*.06,n*.08,12),r=1-n/e,o=42+i*30,a=96+i*70*r+20,c=28+i*16;te(s,t,n,o,a,c,255,.55+r*.3+i*.1,.84)}for(let n=e;n<e+10&&n<Q;n++){const i=(n-e)/10,r=(n*Q+t)*4;s.color[r]=Ue(s.color[r]*(.7+i*.3)+36*(1-i)),s.color[r+1]=Ue(s.color[r+1]*(.75+i*.25)+70*(1-i))}}}function yy(s){for(let e=0;e<Q;e++){const n=Math.floor(e/32),i=e%32,r=i<2||i>29;for(let o=0;o<Q;o++){const a=Math.sin(o*.11+n*1.7+Nt(o*.03,e*.08,4)*4),c=Nt(o*.04,e*.05,5+n),l=Math.hypot(o-(40+n*37)%220,e-(18+n*29)%240);let h=148+c*28+a*10,d=102+c*18+a*6,u=52+c*10;l<11&&(h*=.62,d*=.58,u*=.5),r&&(h*=.45,d*=.42,u*=.38);const f=(o%64===10||o%64===52)&&(i===8||i===22);f&&(h=70,d=70,u=72);const g=r?.12:.48+a*.08+c*.12-(l<11?.16:0);te(s,o,e,h,d,u,255,g,f?.35:.72)}}}function xy(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Math.sin(e*.19+Nt(e*.02,t*.01,5)*3.4),i=Math.abs(Math.sin(e*.07+t*.01))>.96,r=Nt(e*.03,t*.05,6);let o=92+r*28+n*16,a=62+r*18+n*8,c=32+r*10;i&&(o*=.45,a*=.42,c*=.38),n<-.55&&(o*=.7,a*=.68,c*=.62);const l=.4+n*.28+r*.12-(i?.3:0);te(s,e,t,o,a,c,255,l,.88)}}function My(s){const t=Q/2,e=Q/2;for(let n=0;n<Q;n++)for(let i=0;i<Q;i++){const r=i-t,o=n-e,a=Math.hypot(r,o),c=Math.sin(a*.42+Nt(i*.04,n*.04,7)*1.4),l=Nt(i*.05,n*.05,8),h=a>112;let d=h?78+l*20:168+c*18+l*16,u=h?52+l*12:122+c*12+l*10,f=h?28+l*8:68+l*8;a<8&&(d=92,u=64,f=36);const g=h?.35+l*.2:.55+c*.12;te(s,i,n,d,u,f,255,g,h?.9:.7)}}function Sy(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.05,t*.05,9),i=an(e*.18,t*.18,19);if(n<.28||i<.22&&n<.45){te(s,e,t,0,0,0,0,.1,1);continue}const o=Math.abs(Math.sin(e*.2+t*.07))>.92,a=.55+i*.45,c=(28+n*24)*a,l=(78+n*70+i*30)*a,h=(22+n*16)*a;te(s,e,t,o?c*.7:c,o?l*1.05:l,h,255,.35+i*.4,.8)}}function Wd(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Math.floor(e/42),i=Math.floor(t/36),r=(mc(n*13+i*7)-.5)*10,o=(mc(n*3+i*17)-.5)*8,a=e-n*42-r,c=t-i*36-o,l=a<4||c<4||a>36||c>30,h=Nt(e*.05,t*.05,10+n),d=Nt(e*.02,t*.02,18);let u=l?78:118+h*36,f=l?76:116+h*32,g=l?72:108+h*28;!l&&d>.7&&(u*=.82,f*=.9,g*=.78),!l&&h>.78&&(u+=18,f+=16,g+=12);const _=l?.12:.55+h*.25;te(s,e,t,u,f,g,255,_,l?.96:.82)}}function by(s){for(let n=0;n<Q;n++){const i=Math.floor(n/28),r=n%28,o=i%2?64/2:0;for(let a=0;a<Q;a++){const l=(a+o)%64<4||r<4,h=Nt(a*.06,n*.06,15+i),d=h>.84;let u=l?168:148+h*28,f=l?156:58+h*16,g=l?146:46+h*12;!l&&d&&(u+=24,f+=18,g+=12);const _=l?.18:.62+h*.1-(d?.12:0);te(s,a,n,u,f,g,255,_,l?.95:.78)}}}function Ty(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=e<6||t<6||e>Q-7||t>Q-7,i=Math.abs(e-t*.35-40)<2||Math.abs(e+t*.2-180)<1.5,r=Nt(e*.04,t*.04,16),o=n?210:150+r*20,a=n?230:196+r*16,c=n?240:214+r*12;te(s,e,t,o,a,c,n?230:i?150:70,n?.7:.45+r*.05,n?.25:.08)}}function Ey(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.06,t*.06,20),i=an(e*.16,t*.16,23);let r=38+n*40;i>.75&&(r*=.45),te(s,e,t,r,r,r+4,255,.3+n*.4-(i>.75?.2:0),.92)}}function wy(s){for(let n=0;n<Q;n++)for(let i=0;i<Q;i++){const r=Nt(i*.05,n*.05,24),o=n>88&&n<150;let a=o?220:176+r*24,c=o?196:48+r*12,l=o?120:40+r*8;(n<8||n>Q-9)&&(a*=.55,c*=.4,l*=.35),te(s,i,n,a,c,l,255,o?.58:.5+r*.08,.7)}const t=(n,i)=>{n<0||i<0||n>=Q||i>=Q||te(s,n,i,24,18,16,255,.62,.55)},e=n=>{for(let i=104;i<136;i++){for(let r=0;r<8;r++)t(n+18+r,i);for(let r=8;r<28;r++)t(n+r,104),t(n+r,105)}};e(28);for(let n=104;n<136;n++){for(let r=0;r<7;r++)t(92+r,n),t(118+r,n);const i=(n-104)/32;for(let r=0;r<7;r++)t(92+Math.floor(i*26)+r,n)}e(148)}function Cy(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.05,t*.05,25),i=Math.hypot(e-128,t-128)<16;te(s,e,t,i?40:188+n*18,i?36:52+n*10,i?32:42,255,i?.7:.48,.68)}}function Ay(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.05,t*.05,26);te(s,e,t,132+n*16,40+n*8,32,255,.42+n*.08,.74)}}function Ry(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Math.sin(e*.07+Nt(e*.02,t*.03,31)*5+t*.015),i=Nt(e*.08,t*.08,32),r=si(e,t,33),o=206+i*22+n*8+r*8,a=176+i*18+n*6,c=112+i*14;te(s,e,t,o,a,c,255,.4+n*.12+i*.1,.9)}}function Hr(s,t,e){for(let n=0;n<Q;n++)for(let i=0;i<Q;i++){const r=Nt(i*.04,n*.04,t?41:40),o=e?0:Math.sin(n*.09+r*2)*.5+.5,a=!e&&Math.abs(Math.sin(i*.03+n*.05+r*4))>.97;let c=t?168+r*28:198+r*22,l=t?86+r*16:164+r*16,h=t?54+r*10:104+r*12;if(c-=o*16,l-=o*12,h-=o*8,a&&(c*=.62,l*=.58,h*=.52),e){const u=Math.max(Math.abs(i-128),Math.abs(n-128));u>96&&u<104&&(c*=.8,l*=.78)}const d=.42+r*.18-o*.08-(a?.22:0);te(s,i,n,c,l,h,255,d,.86)}}function Py(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Math.sin(e*.2)*.5+.5,i=Nt(e*.05,t*.04,51),r=(e%28===8||e%28===20)&&t%22<3;let o=36+i*16+n*10,a=108+i*36+n*18,c=42+i*12;r&&(o=214,a=206,c=150),te(s,e,t,o,a,c,255,.4+n*.3+(r?.2:0),r?.45:.7)}}function Ly(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Math.hypot(e-128,t-128),i=Nt(e*.05,t*.05,52),r=Math.sin(n*.18)*.5+.5;te(s,e,t,48+i*14,124+i*28+r*10,50+i*10,255,.45+r*.15,.68)}}function Dy(s){Wd(s);for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.045,t*.045,62);if(n<.52)continue;const i=Nt(e*.1,t*.1,63),r=(t*Q+e)*4,o=Math.min(1,(n-.52)/.3);s.color[r]=Ue(s.color[r]*(1-o)+(36+i*20)*o),s.color[r+1]=Ue(s.color[r+1]*(1-o)+(92+i*40)*o),s.color[r+2]=Ue(s.color[r+2]*(1-o)+(34+i*12)*o),s.height[t*Q+e]+=o*.12,s.rough[t*Q+e]=.9}}function Iy(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.05,t*.05,81),i=an(e*.28,t*.28,82);let r=92+n*28,o=94+n*26,a=98+n*24,c=.78,l=.42+n*.16;i>.72?(r=168+i*50,o=172+i*40,a=178+i*36,c=.28,l+=.22):i>.62&&(r=120,o=128,a=138,c=.4),te(s,e,t,r,o,a,255,l,c)}}function ky(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.05,t*.05,91),i=an(e*.24,t*.24,92);let r=118+n*24,o=96+n*18,a=62+n*12,c=.4+n*.14;i>.68&&(r=214+i*30,o=186+i*28,a=48+i*16,c+=.18),te(s,e,t,r,o,a,255,c,i>.68?.55:.88)}}function Uy(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.035,t*.035,101),i=si(e,t,102),r=an(e*.31,t*.31,103),o=Math.abs(Math.sin(e*.021+t*.017+Nt(e*.02,t*.02,104)*5))>.985,a=t%64<2||e%86<2;let c=118+n*28+i*10;r>.78&&(c-=22),o&&(c*=.55),a&&(c*=.82);const l=Nt(e*.015,t*.02,105),h=c-4+l*8,d=c-2,u=c+4,f=.46+n*.16-(r>.78?.18:0)-(o?.28:0)-(a?.08:0);te(s,e,t,h,d,u,255,f,o?.96:.78+i*.08)}}function Dh(s,t){for(let e=0;e<Q;e++)for(let n=0;n<Q;n++){const i=Nt(n*.04,e*.04,t?111:110),r=t?0:Math.sin(e*.07+i*2.2)*.5+.5,o=Math.abs(Math.sin(n*.028+e*.033+i*6))>.972,a=Nt(n*.05,e*.05,112);let c=92+i*26-r*14,l=86+i*22-r*10,h=74+i*16-r*8;o&&(c*=.5,l*=.48,h*=.44),a>.68&&(c=c*.55+34,l=l*.45+78,h=h*.55+28),an(n*.2,e*.2,113)>.84&&(c+=18,l+=16,h+=12);const u=.4+i*.2-r*.08-(o?.26:0)+(a>.68?.08:0);te(s,n,e,c,l,h,255,u,a>.68?.92:.84)}}function Ny(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.045,t*.045,140),i=an(e*.28,t*.28,141),r=Math.abs(Math.sin(e*.03+t*.02+n*5))>.978;let o=118+n*28+(i>.72?22:0),a=112+n*24+(i>.78?10:0),c=108+n*22;i<.22&&(o-=28,a-=26,c-=24),r&&(o*=.55,a*=.54,c*=.52),te(s,e,t,o,a,c,255,.42+n*.22-(r?.2:0),.78+n*.1)}}function Oy(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.04,t*.05,150),i=Math.sin(t*.11+n*2.4)*.5+.5,r=Math.abs(Math.sin(e*.02+i*3))>.97,o=62+n*18-i*10,a=68+n*18-i*8,c=74+n*20-i*6;te(s,e,t,r?o*.6:o,r?a*.6:a,r?c*.62:c,255,.38+i*.18+n*.1,.7+n*.12)}}function Fy(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.05,t*.05,160),i=an(e*.4,t*.4,161),r=228+n*18+(i>.86?12:0),o=234+n*14+(i>.86?10:0),a=240+n*10;te(s,e,t,r,o,a,255,.55+n*.12,.42+n*.1)}}function Ih(s,t){for(let e=0;e<Q;e++)for(let n=0;n<Q;n++)if(t){const i=n-Q/2,r=e-Q/2,o=Math.sin(Math.hypot(i,r)*.18)*.5+.5,a=Nt(n*.05,e*.05,170);te(s,n,e,92+o*28+a*10,62+o*16,38+o*8,255,.4+o*.2,.78)}else{const i=Nt(n*.03,e*.08,171),r=Math.sin(n*.22+i*4)*.5+.5;te(s,n,e,78+r*26+i*12,52+r*14,32+i*8,255,.36+r*.22,.86)}}function zy(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Nt(e*.07,t*.07,180),i=Math.sin(e*.7+t*.15)*.5+.5;if(n<.28){te(s,e,t,0,0,0,0,0,1);continue}te(s,e,t,28+n*18,72+n*36+i*10,34+n*12,255,.4+n*.2,.8)}}function By(s,t){for(let e=0;e<Q;e++)for(let n=0;n<Q;n++){const i=(e*Q+n)*4;if(s.color[i+3]<8)continue;const r=si(n,e,t)-.5,o=Nt(n*.22,e*.22,t+3),a=.86+s.height[e*Q+n]*.18;s.color[i]=Ue(s.color[i]*a+r*10+(o-.5)*8),s.color[i+1]=Ue(s.color[i+1]*a+r*9+(o-.5)*7),s.color[i+2]=Ue(s.color[i+2]*a+r*8+(o-.5)*6),s.height[e*Q+n]=Math.max(0,Math.min(1,s.height[e*Q+n]+r*.045+(o-.5)*.05)),s.rough[e*Q+n]=Math.max(.04,Math.min(1,s.rough[e*Q+n]+r*.03))}}function Hy(s){for(let t=0;t<Q;t++)for(let e=0;e<Q;e++){const n=Math.sin(e*.08+t*.05)*.5+Math.sin(e*.03-t*.09)*.5,i=Nt(e*.04,t*.04,70),r=Math.pow(Math.max(0,Math.sin(e*.11+i*4)*Math.sin(t*.13-i*3)),3),o=28+i*18+r*50,a=92+i*30+n*12+r*60,c=128+i*28+n*10+r*40;te(s,e,t,o,a,c,168,.45+n*.2+r*.2,.08+i*.06)}}function Gy(s){const t=gy();switch(s){case X.grassTop:_y(t);break;case X.grassSide:vy(t);break;case X.dirt:gc(t);break;case X.planks:yy(t);break;case X.logSide:xy(t);break;case X.logTop:My(t);break;case X.leaves:Sy(t);break;case X.cobble:Wd(t);break;case X.brick:by(t);break;case X.glass:Ty(t);break;case X.bedrock:Ey(t);break;case X.tntSide:wy(t);break;case X.tntTop:Cy(t);break;case X.tntBottom:Ay(t);break;case X.sand:Ry(t);break;case X.sandstoneSide:Hr(t,!1,!1);break;case X.sandstoneTop:Hr(t,!1,!0);break;case X.redSandSide:Hr(t,!0,!1);break;case X.redSandTop:Hr(t,!0,!0);break;case X.cactusSide:Py(t);break;case X.cactusTop:Ly(t);break;case X.mossy:Dy(t);break;case X.water:Hy(t);break;case X.iron:Iy(t);break;case X.sulfur:ky(t);break;case X.concrete:Uy(t);break;case X.ruin:Dh(t,!1);break;case X.ruinTop:Dh(t,!0);break;case X.granite:Ny(t);break;case X.slate:Oy(t);break;case X.snow:Fy(t);break;case X.pineLogSide:Ih(t,!1);break;case X.pineLogTop:Ih(t,!0);break;case X.pineLeaves:zy(t);break;default:gc(t);break}return By(t,s*17+5),t}function Vy(s,t,e,n,i,r,o){const{ox:a,oy:c}=Vd(r),l=(h,d)=>{const u=Math.max(0,Math.min(Q-1,h)),f=Math.max(0,Math.min(Q-1,d));return o.height[f*Q+u]};for(let h=0;h<Q;h++)for(let d=0;d<Q;d++){const u=(h*Q+d)*4,f=((c+h)*i+(a+d))*4;s.data[f]=o.color[u],s.data[f+1]=o.color[u+1],s.data[f+2]=o.color[u+2],s.data[f+3]=o.color[u+3];const g=o.height[h*Q+d],_=Ue(g*255);t.data[f]=t.data[f+1]=t.data[f+2]=_,t.data[f+3]=255;const m=(l(d+1,h)-l(d-1,h))*3.1,p=(l(d,h+1)-l(d,h-1))*3.1,S=1/Math.hypot(m,p,1);e.data[f]=Ue((-m*S*.5+.5)*255),e.data[f+1]=Ue((-p*S*.5+.5)*255),e.data[f+2]=Ue((S*.5+.5)*255),e.data[f+3]=255;const T=Ue(o.rough[h*Q+d]*255);n.data[f]=n.data[f+1]=n.data[f+2]=T,n.data[f+3]=255}}function Gr(s,t){const e=new Di(s);return e.magFilter=on,e.minFilter=ii,e.generateMipmaps=!0,e.anisotropy=8,e.colorSpace=t?be:wn,e.needsUpdate=!0,e.wrapS=Vn,e.wrapT=Vn,e}function Wy(){const s=ei*Q,t=Br*Q,e=document.createElement("canvas");e.width=s,e.height=t;const n=document.createElement("canvas");n.width=s,n.height=t;const i=document.createElement("canvas");i.width=s,i.height=t;const r=document.createElement("canvas");r.width=s,r.height=t;const o=e.getContext("2d"),a=n.getContext("2d"),c=i.getContext("2d"),l=r.getContext("2d"),h=o.createImageData(s,t),d=a.createImageData(s,t),u=c.createImageData(s,t),f=l.createImageData(s,t);for(let m=0;m<ei*Br;m++)Vy(h,d,u,f,s,m,Gy(m));o.putImageData(h,0,0),a.putImageData(d,0,0),c.putImageData(u,0,0),l.putImageData(f,0,0);const g=m=>{const p=m%ei,S=Math.floor(m/ei),T=p/ei,v=1-S/Br,R=(p+1)/ei,C=1-(S+1)/Br,A=1.5/s;return{u0:T+A,v0:C+A,u1:R-A,v1:v-A}},_=m=>{const p=document.createElement("canvas");p.width=64,p.height=64;const S=p.getContext("2d"),{ox:T,oy:v}=Vd(m);return S.drawImage(e,T,v,Q,Q,0,0,64,64),p.toDataURL()};return{texture:Gr(e,!0),bump:Gr(n,!1),normal:Gr(i,!1),roughness:Gr(r,!1),canvas:e,tileUV:g,iconURL:_}}function Xy(){const s=t=>{const e=document.createElement("canvas");e.width=64,e.height=64;const n=e.getContext("2d");return n.clearRect(0,0,64,64),t(n),e.toDataURL()};return{ar:s(t=>{t.fillStyle="#2a2e32",t.fillRect(8,28,46,8),t.fillRect(16,36,7,14),t.fillStyle="#6d7378",t.fillRect(46,26,12,5),t.fillStyle="#1a1c1e",t.fillRect(10,22,18,5),t.fillStyle="#c43c2c",t.fillRect(22,20,3,3),t.fillStyle="#3a2a1c",t.fillRect(6,30,8,6)}),shotgun:s(t=>{t.fillStyle="#3a2a1c",t.fillRect(6,32,16,8),t.fillStyle="#2c3136",t.fillRect(20,28,36,6),t.fillRect(22,35,28,4),t.fillStyle="#5a3a22",t.fillRect(24,34,14,6),t.fillStyle="#1a1a1a",t.fillRect(16,40,6,10)}),lmg:s(t=>{t.fillStyle="#2c3338",t.fillRect(4,28,52,7),t.fillRect(18,35,14,10),t.fillStyle="#6d7378",t.fillRect(48,26,12,4),t.fillStyle="#1a1c1e",t.fillRect(10,36,6,12)}),sniper:s(t=>{t.fillStyle="#2c3328",t.fillRect(4,32,52,6),t.fillStyle="#1a1c1a",t.fillRect(22,22,18,8),t.fillStyle="#7eb0d0",t.fillRect(26,24,10,4),t.fillStyle="#4a4034",t.fillRect(8,38,6,12)}),grenade:s(t=>{t.fillStyle="#3f5a32",t.beginPath(),t.arc(32,36,14,0,Math.PI*2),t.fill(),t.fillStyle="#8a8f86",t.fillRect(28,16,8,8),t.strokeStyle="#c9b15a",t.lineWidth=2,t.beginPath(),t.arc(42,18,5,0,Math.PI*2),t.stroke()})}}function Xd(s){const t=Math.sin(s*91.7+17.3)*43758.5453;return t-Math.floor(t)}function js(s,t){const e=document.createElement("canvas");e.width=256,e.height=256,s(e.getContext("2d"),256);const n=new Di(e);return n.wrapS=Rn,n.wrapT=Rn,n.colorSpace=t?be:wn,n.anisotropy=4,n.needsUpdate=!0,n}function Js(s,t,e){const n=s.createImageData(t,t);for(let i=0;i<t;i++)for(let r=0;r<t;r++){const o=Xd(r*13.1+i*7.7),[a,c,l]=e(r,i,o),h=(i*t+r)*4;n.data[h]=a,n.data[h+1]=c,n.data[h+2]=l,n.data[h+3]=255}s.putImageData(n,0,0)}function $y(){const s=js((n,i)=>{Js(n,i,(r,o,a)=>{const c=Math.sin(r*.35+a*4)*.5+.5;return[168+a*40+c*18,176+a*36+c*16,150+a*22]})},!0),t=js((n,i)=>{Js(n,i,(r,o,a)=>[128+(a-.5)*40,128+(Xd(a*20)-.5)*40,255])},!1),e=js((n,i)=>{Js(n,i,(r,o,a)=>{const c=150+a*70;return[c,c,c]})},!1);return s.repeat.set(18,18),t.repeat.set(18,18),e.repeat.set(18,18),{map:s,normal:t,roughness:e}}function Gs(s,t,e,n){return new Oe({color:s,roughness:t,metalness:e,envMapIntensity:.45,...n})}function $d(){const s=js((t,e)=>{Js(t,e,(n,i,r)=>{const o=Math.sin(n*.22+r*5)*.5+.5;return[78+o*28+r*12,52+o*14,30+r*8]})},!0);return s.repeat.set(2,4),new Oe({map:s,roughness:.88,metalness:.03,color:16777215})}function hs(s){return new Oe({color:s,roughness:.78,metalness:.02,flatShading:!1})}function Vs(s,t=.08){const e=js((n,i)=>{Js(n,i,(r,o,a)=>{const c=90+a*80;return[c,c*.96,c*.9]})},!0);return new Oe({map:e,color:s,roughness:.82,metalness:t,envMapIntensity:.4})}const qy=["barricade","stonewall","sandwall","berm"];function Sn(s){const t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)}function he(s,t,e=0,n=0,i=0){const r=new Ot(s,t);return r.position.set(e,n,i),r.castShadow=!0,r.receiveShadow=!0,r}function Yy(s){switch(s){case"oak":case"pine":return{wood:3,foliage:1};case"saguaro":case"scrub":return{foliage:2};case"stone":case"ruin":case"wall":case"stonewall":return{stone:2};case"iron":return{iron:2,stone:1};case"sulfur":return{gunpowder:2};case"sand":return{sand:2};case"sandstone":case"sandwall":return{sandstone:2};case"dirt":case"berm":return{dirt:2};case"plank":case"barricade":return{wood:1};case"pillar":case"concrete":return{stone:1};case"tnt":return{gunpowder:2};default:return null}}function jy(s){return qy[s]??null}function Jy(s){return s==="oak"||s==="pine"||s==="saguaro"?.55:s==="iron"||s==="sulfur"||s==="stone"||s==="concrete"||s==="pillar"?.9:s==="tnt"?.2:.4}function Ky(){const s=new dt,t=$d();s.add(he(new Ye(.16,.28,3.4,10),t,0,1.7,0));const e=he(new Ye(.06,.1,1.4,7),t,.45,2.5,.1);e.rotation.z=-.8,s.add(e);const n=hs(4028978);return s.add(he(new me(1.15,10,8),n,0,3.5,0)),s.add(he(new me(.85,9,7),hs(3107370),.7,3.2,.2)),s.add(he(new me(.8,9,7),hs(4885048),-.55,3.15,-.25)),s}function Zy(){const s=new dt;s.add(he(new Ye(.12,.22,4.6,9),$d(),0,2.3,0));const t=hs(2050610);for(let e=0;e<4;e++){const n=he(new Wc(1.15-e*.18,1.35,9),t,0,2.3+e*.85,0);s.add(n)}return s}function Qy(){const s=new dt,t=Gs(4160058,.7,.04);s.add(he(new Ye(.22,.26,2.8,10),t,0,1.4,0));const e=he(new Ye(.12,.13,1.1,8),t,.38,1.7,0);return e.rotation.z=-.9,s.add(e),s.add(he(new Ye(.12,.12,.7,8),t,.78,2.15,0)),s}function t1(){const s=new dt;return s.add(he(new me(.45,8,6),hs(6978104),0,.35,0)),s.add(he(new me(.32,7,6),hs(9075264),.28,.28,.1)),s}function Zi(s,t,e=1){const n=new dt,i=Vs(s,t),r=he(new Xc(.7*e,0),i,0,.45*e,0);r.rotation.set(.3,.5,.1);const o=he(new $c(.48*e,0),i,.45*e,.32*e,.15);return o.rotation.set(.2,1.1,.4),n.add(r,o),n}function e1(s){const t=new dt;if(s==="pillar"||s==="concrete")t.add(he(new Ye(.28,.32,3.2,10),Gs(9078400,.78,.08),0,1.6,0));else if(s==="wall"||s==="stonewall")t.add(he(new ye(2.2,1.8,.28),Vs(8025452),0,.9,0));else if(s==="sandwall")t.add(he(new ye(2.2,1.8,.28),Vs(12755050),0,.9,0));else if(s==="plank"||s==="barricade"){const e=Gs(8016944,.8,.04);t.add(he(new ye(2.1,.16,.12),e,0,.45,0)),t.add(he(new ye(2.1,.16,.12),e,0,.85,0)),t.add(he(new ye(2.1,.16,.12),e,0,1.25,0)),t.add(he(new Ye(.07,.07,1.5,7),e,-.9,.75,0)),t.add(he(new Ye(.07,.07,1.5,7),e,.9,.75,0))}else s==="berm"?t.add(he(new me(.9,8,6),Gs(6965804,.92,.02),0,.35,0)):s==="ruin"?(t.add(he(new ye(1.6,1.4,.32),Vs(6971992),0,.7,0)),t.add(he(new ye(.32,1.8,1.4),Vs(5919820),.7,.9,.4))):s==="tnt"&&t.add(he(new Ye(.28,.28,.55,10),Gs(11811370,.55,.12),0,.28,0));return t}function n1(s){return s==="oak"?Ky():s==="pine"?Zy():s==="saguaro"?Qy():s==="scrub"?t1():s==="stone"?Zi(9078400,.06,1.1):s==="iron"?Zi(6975608,.55,1):s==="sulfur"?Zi(13942858,.12,.95):s==="sand"?Zi(13807738,.04,.9):s==="sandstone"?Zi(12886122,.05,1.15):s==="dirt"?Zi(6965804,.02,.8):e1(s)}function i1(s){return s==="oak"?{radius:.38,height:4.4,hp:48}:s==="pine"?{radius:.32,height:5.2,hp:46}:s==="saguaro"?{radius:.3,height:2.9,hp:28}:s==="scrub"?{radius:.4,height:.7,hp:12}:s==="tnt"?{radius:.32,height:.55,hp:8}:s==="pillar"||s==="concrete"?{radius:.34,height:3.2,hp:70}:s==="wall"||s==="stonewall"||s==="sandwall"||s==="barricade"||s==="plank"?{radius:1.1,height:1.8,hp:40}:s==="ruin"?{radius:.9,height:1.8,hp:55}:{radius:.7,height:1.1,hp:36}}class s1{constructor(){E(this,"group",new dt);E(this,"props",[]);E(this,"nextId",1);E(this,"loaded",new Set);E(this,"destroyed",new Set);E(this,"placed",[]);E(this,"seed",1)}reset(t){this.seed=t,this.destroyed.clear(),this.placed=[],this.clear()}clear(){for(const t of this.props)this.group.remove(t.mesh);this.props=[],this.loaded.clear()}get(t){return this.props.find(e=>e.id===t&&e.hp>0)}occupy(t,e,n,i=.45){for(const r of this.props)if(!(r.hp<=0)&&Math.hypot(r.x-t,r.z-n)<r.radius+i&&e<r.y+r.height&&e+1.6>r.y)return!0;return!1}raycast(t,e,n,i,r,o,a){const c=Math.hypot(i,r,o)||1;i/=c,r/=c,o/=c;let l=null;for(const h of this.props){if(h.hp<=0)continue;const d=o1(t,e,n,i,r,o,h.x,h.y,h.z,h.radius,h.height,a);d!==null&&(!l||d<l.dist)&&(l={prop:h,dist:d,nx:0,ny:0,nz:0})}return l}collide(t,e,n,i,r){let o=t,a=e;for(const c of this.props){if(c.hp<=0||c.falling>0||n+r<c.y||n>c.y+c.height)continue;const l=o-c.x,h=a-c.z,d=Math.hypot(l,h),u=c.radius+i;d<u&&d>1e-4&&(o=c.x+l/d*u,a=c.z+h/d*u)}return{x:o,z:a}}damage(t,e){const n=this.get(t);return!n||(n.hp-=e,n.hp>0)?null:(n.hp=0,this.destroyed.add(n.key),n.kind==="oak"||n.kind==="pine"||n.kind==="saguaro"?(n.falling=.01,n.fallDir=Math.random()*Math.PI*2,n):(n.mesh.visible=!1,n))}remove(t){const e=this.props.find(n=>n.id===t);e&&(e.hp=0,e.mesh.visible=!1,this.destroyed.add(e.key))}place(t,e,n,i,r){const o=`placed:${this.nextId}`,a=this.spawn(t,e,n,i,r,o,"placed",0);return this.placed.push({kind:t,x:e,y:n,z:i,yaw:r,key:o}),a}explode(t,e,n,i){const r=[];for(const o of[...this.props]){if(o.hp<=0||Math.hypot(o.x-t,o.y+o.height*.4-e,o.z-n)>i+o.radius)continue;const c=this.damage(o.id,80);c&&r.push(c)}return this.collapseUnsupported(),r}collapseUnsupported(){const t=[];let e=!0;for(;e;){e=!1;for(const n of this.props)n.hp<=0||n.grounded||this.props.find(r=>r.id===n.support&&r.hp>0)||(n.hp=0,n.mesh.visible=!1,this.destroyed.add(n.key),t.push(n),e=!0)}return t}update(t){for(const e of this.props){if(e.falling<=0)continue;e.falling+=t;const n=Math.min(1,e.falling/.85);e.mesh.rotation.z=Math.sin(e.fallDir)*n*1.45,e.mesh.rotation.x=Math.cos(e.fallDir)*n*1.45,n>=1&&(e.falling=0,e.mesh.visible=!1)}}stream(t,e,n,i,r){const o=Math.floor(e/ve),a=Math.floor(n/ve);for(let c=-i;c<=i;c++)for(let l=-i;l<=i;l++)this.ensureChunk(t,o+l,a+c);for(const c of[...this.loaded]){const[l,h]=c.split(",").map(Number);Math.max(Math.abs(l-o),Math.abs(h-a))>r&&this.unloadChunk(c)}for(const c of this.placed)this.props.some(l=>l.key===c.key&&l.hp>0)||this.destroyed.has(c.key)||Math.hypot(c.x-e,c.z-n)>r*ve||this.spawn(c.kind,c.x,c.y,c.z,c.yaw,c.key,"placed",0)}ensureChunk(t,e,n){const i=Yr(e,n);if(this.loaded.has(i))return;this.loaded.add(i);const r=e*ve,o=n*ve,a=Qs(r+32,o+32,this.seed),c=a==="forest"?11:a==="mountain"?10:6;for(let l=0;l<c;l++){const h=Sn(this.seed*17+e*91+n*47+l*13),d=Sn(this.seed*29+e*53+n*71+l*19),u=r+4+h*(ve-8),f=o+4+d*(ve-8);if(t.slope(u,f)>.85)continue;const g=Qs(u,f,this.seed),_=r1(g,Sn(l*7+e+n*3+this.seed));this.trySpawn(t,_,u,f,i,l)}for(let l=0;l<5;l++){const h=r+6+Sn(this.seed+e*11+l*23)*(ve-12),d=o+6+Sn(this.seed+n*13+l*29)*(ve-12),u=Ms(h,d,this.seed),f=Sn(this.seed*3+l*41+e*7+n);let g="stone";u.mountain>.45&&f>.45?g=f>.72?"iron":"sulfur":u.desert>.5?g=f>.55?"sandstone":"sand":f>.7?g="iron":f>.5&&(g="dirt"),this.trySpawn(t,g,h,d,i,40+l)}if(Sn(e*19+n*23+this.seed)>.82){const l=r+20+Sn(e+n)*20,h=o+20+Sn(n*3)*20;this.trySpawn(t,"ruin",l,h,i,80)}Sn(e*5+n*9+this.seed+4)>.93&&this.trySpawn(t,"tnt",r+30,o+28,i,90)}spawnFort(t,e,n,i){var l;const r=t.getHeight(e,n),o=`fort:${i?"r":"b"}`,a=[[-4,-4],[4,-4],[-4,4],[4,4]];let c=0;for(const[h,d]of a){const u=t.getHeight(e+h,n+d),f=this.spawn("pillar",e+h,u,n+d,0,`${o}:p${c}`,o,0),g=this.spawn(i?"sandwall":"wall",e+h*.5,u,n+d,h===0?0:Math.PI/2,`${o}:w${c}`,o,f.id);g.grounded=!1,g.y=u+.1,g.mesh.position.y=g.y,c+=1}return this.spawn("plank",e,r+3.1,n,0,`${o}:deck`,o,((l=this.props.find(h=>h.key===`${o}:p0`))==null?void 0:l.id)??0).grounded=!1,this.spawn("concrete",e,r,n,0,`${o}:tower`,o,0),{x:e,y:r+.05,z:n}}trySpawn(t,e,n,i,r,o){const a=`${r}:${e}:${o}`;if(this.destroyed.has(a)||this.props.some(l=>l.key===a))return;const c=t.getHeight(n,i);this.spawn(e,n,c,i,Sn(o+n)*Math.PI*2,a,r,0)}spawn(t,e,n,i,r,o,a,c){const l=i1(t),h=n1(t);h.position.set(e,n,i),h.rotation.y=r,this.group.add(h);const d={id:this.nextId++,key:o,kind:t,x:e,y:n,z:i,yaw:r,hp:l.hp,maxHp:l.hp,radius:l.radius,height:l.height,grounded:c===0,support:c,chunk:a,mesh:h,falling:0,fallDir:0};return this.props.push(d),d}unloadChunk(t){this.loaded.delete(t),this.props=this.props.filter(e=>e.chunk!==t||e.chunk==="placed"||e.chunk.startsWith("fort:")?!0:(this.group.remove(e.mesh),!1))}}function r1(s,t){return s==="mountain"?t>.18?"pine":"scrub":s==="desert"?t>.45?"saguaro":"scrub":t>.12?"oak":"scrub"}function o1(s,t,e,n,i,r,o,a,c,l,h,d){const u=s-o,f=e-c,g=n*n+r*r,_=2*(u*n+f*r),m=u*u+f*f-l*l;if(g<1e-8)return m>0?null:t>a&&t<a+h?0:null;const p=_*_-4*g*m;if(p<0)return null;const S=(-_-Math.sqrt(p))/(2*g);if(S<0||S>d)return null;const T=t+i*S;return T<a-.2||T>a+h+.2?null:S}function a1(s,t,e){let n=0;for(const i of e){const r=Math.hypot(s-i.x,t-i.z);if(r>=i.radius)continue;const o=1-r/i.radius;n+=i.depth*o*o*(3-2*o)}return n}function c1(s,t,e,n=[]){const i=Ms(s,t,e),r=is(s*.018,t*.018,e),o=is(s*.07,t*.07,e+21),a=Math.abs(is(s*.012,t*.012,e+8)*2-1),c=9.2+r*4.4+o*1.1,l=Math.abs(is(s*.01+4,t*.01,e+15)*2-1);let h=8.4+r*3.2+(1-l)*5.6;h=h*.55+Math.round(h/2.4)*2.4*.45;const d=Math.pow(a,1.35),u=13.5+r*5.5+d*18+o*1.6;let f=c*i.forest+h*i.desert+u*i.mountain;return f-=a1(s,t,n),Math.max(2.2,Math.min(af-4,f))}class l1{constructor(){E(this,"group",new dt);E(this,"seed",1);E(this,"craters",[]);E(this,"chunks",new Map);E(this,"material");E(this,"waterMat");const t=$y();this.material=new Oe({map:t.map,normalMap:t.normal,roughnessMap:t.roughness,vertexColors:!0,roughness:.92,metalness:.04,envMapIntensity:.28}),this.waterMat=new Oe({color:6990008,roughness:.08,metalness:.55,transparent:!0,opacity:.72})}setSeed(t){this.seed=t,this.craters.length=0,this.clear()}clear(){for(const t of this.chunks.values())this.group.remove(t.mesh),t.mesh.geometry.dispose();this.chunks.clear()}getHeight(t,e){return c1(t,e,this.seed,this.craters)}slope(t,e){const n=this.getHeight(t,e),i=this.getHeight(t+.8,e)-n,r=this.getHeight(t,e+.8)-n;return Math.hypot(i,r)/.8}addCrater(t,e,n,i){this.craters.push({x:t,z:e,radius:n,depth:i});const r=Math.ceil((n+ve)/ve),o=ur(t),a=ur(e);for(let c=-r;c<=r;c++)for(let l=-r;l<=r;l++){const h=Yr(o+l,a+c);this.chunks.has(h)&&this.rebuildChunk(o+l,a+c)}}update(t,e){const n=ur(t),i=ur(e);for(let r=-Ai;r<=Ai;r++)for(let o=-Ai;o<=Ai;o++){const a=n+o,c=i+r,l=Yr(a,c);this.chunks.has(l)||this.rebuildChunk(a,c)}for(const[r,o]of this.chunks)Math.max(Math.abs(o.cx-n),Math.abs(o.cz-i))>os&&(this.group.remove(o.mesh),o.mesh.geometry.dispose(),this.chunks.delete(r))}raycast(t,e,n,i,r,o,a){const c=Math.hypot(i,r,o)||1;i/=c,r/=c,o/=c;const l=.45;let h=e>=this.getHeight(t,n);for(let d=l;d<=a;d+=l){const u=t+i*d,f=e+r*d,g=n+o*d,_=this.getHeight(u,g),m=f>=_;if(h&&!m){let p=d-l,S=d;for(let G=0;G<7;G++){const F=(p+S)*.5;e+r*F>=this.getHeight(t+i*F,n+o*F)?p=F:S=F}const T=(p+S)*.5,v=t+i*T,R=n+o*T,C=this.getHeight(v,R),A=.6,L=this.getHeight(v-A,R)-this.getHeight(v+A,R),b=this.getHeight(v,R-A)-this.getHeight(v,R+A),x=2*A,D=Math.hypot(L,x,b)||1;return{dist:T,x:v,y:C,z:R,nx:L/D,ny:x/D,nz:b/D}}h=m}return null}rebuildChunk(t,e){const n=Yr(t,e),i=this.chunks.get(n);i&&(this.group.remove(i.mesh),i.mesh.geometry.dispose());const r=cf,o=new bs(ve,ve,r,r);o.rotateX(-Math.PI/2);const a=o.getAttribute("position"),c=new Float32Array(a.count*3),l=t*ve+ve/2,h=e*ve+ve/2;for(let u=0;u<a.count;u++){const f=l+a.getX(u),g=h+a.getZ(u),_=this.getHeight(f,g);a.setY(u,_);const m=Ms(f,g,this.seed),p=this.slope(f,g),S=m.mountain*Math.max(0,Math.min(1,(_-24)/6)),T=Math.max(0,Math.min(1,(p-.55)/.7));let v=.5*m.forest+.82*m.desert+.62*m.mountain,R=.64*m.forest+.66*m.desert+.6*m.mountain,C=.32*m.forest+.38*m.desert+.56*m.mountain;v=v*(1-T)+.38*T,R=R*(1-T)+.36*T,C=C*(1-T)+.34*T,v=v*(1-S)+.9*S,R=R*(1-S)+.93*S,C=C*(1-S)+.96*S;let A=0;for(const L of this.craters){const b=Math.hypot(f-L.x,g-L.z);b<L.radius*1.15&&(A=Math.max(A,1-b/(L.radius*1.15)))}v*=1-A*.55,R*=1-A*.58,C*=1-A*.5,c[u*3]=v,c[u*3+1]=R,c[u*3+2]=C}o.setAttribute("color",new An(c,3)),o.computeVertexNormals(),o.computeBoundingSphere();const d=new Ot(o,this.material);d.position.set(l,0,h),d.receiveShadow=!1,d.castShadow=!1,d.frustumCulled=!0,this.group.add(d),this.chunks.set(n,{cx:t,cz:e,mesh:d})}}class h1{constructor(){E(this,"group",new dt);E(this,"terrain",new l1);E(this,"props",new s1);E(this,"seed",1);E(this,"arena",null);E(this,"waterMat");this.group.add(this.terrain.group),this.group.add(this.props.group),this.waterMat=this.terrain.waterMat}generate(t){this.seed=t,this.terrain.setSeed(t),this.props.reset(t),this.terrain.update(0,0),this.props.stream(this.terrain,0,0,Ai,os);const e=this.findBiomeNear("forest",-40,0),n=this.findBiomeNear("desert",40,0),i=this.props.spawnFort(this.terrain,e.x,e.z,!1),r=this.props.spawnFort(this.terrain,n.x,n.z,!0);return this.arena={blueSpawn:{x:i.x+2.2,y:i.y,z:i.z,yaw:-Math.PI/2},redSpawn:{x:r.x-2.2,y:r.y,z:r.z,yaw:Math.PI/2},botSpawns:[{x:0,y:this.surfaceY(0,8),z:8,yaw:0},{x:8,y:this.surfaceY(8,0),z:0,yaw:0},{x:-8,y:this.surfaceY(-8,0),z:0,yaw:0},{x:0,y:this.surfaceY(0,-8),z:-8,yaw:Math.PI}],pickups:[{x:i.x+3,y:i.y,z:i.z+2,kind:"health"},{x:r.x-3,y:r.y,z:r.z+2,kind:"health"},{x:.5,y:this.surfaceY(0,0),z:.5,kind:"health"}]},this.arena}stream(t,e,n,i){this.terrain.update(t,e),this.props.stream(this.terrain,t,e,Ai,os),n!==void 0&&i!==void 0&&(this.terrain.update(n,i),this.props.stream(this.terrain,n,i,Ai,os))}update(t){this.props.update(t)}getTerrainHeight(t,e){return this.terrain.getHeight(t,e)}surfaceY(t,e){return this.getTerrainHeight(t,e)}biomeName(t,e){return yf(t,e,this.seed)}biomeId(t,e){return Qs(t,e,this.seed)}weights(t,e){return Ms(t,e,this.seed)}inBounds(t,e,n){return!0}get(t,e,n){return e<this.getTerrainHeight(t,n)-.05||this.props.occupy(t,e,n,.05)?1:0}set(t,e,n,i,r=!1){return!1}rebuildDirty(){}raycast(t,e,n,i,r,o,a){const c=this.terrain.raycast(t,e,n,i,r,o,a),l=this.props.raycast(t,e,n,i,r,o,c?c.dist:a);return l&&(!c||l.dist<c.dist)?{x:l.prop.x,y:l.prop.y,z:l.prop.z,nx:l.nx,ny:l.ny,nz:l.nz,dist:l.dist,id:l.prop.id,kind:"prop",prop:l.prop}:c?{...c,id:0,kind:"terrain",prop:null}:null}collideAABB(t,e,n,i,r,o,a,c,l){let h=t+o*l,d=n+c*l;const u=this.props.collide(h,d,e,i,r);u.x!==h&&(o=0),u.z!==d&&(c=0),h=u.x,d=u.z;let f=e+a*l;const g=Math.max(this.getTerrainHeight(h,d),this.getTerrainHeight(h+i*.6,d),this.getTerrainHeight(h-i*.6,d),this.getTerrainHeight(h,d+i*.6),this.getTerrainHeight(h,d-i*.6));let _=!1;if(f<=g+.04){const m=g-e;(a<=.2||m<.62)&&(f=g,a=0,_=!0)}return f<g&&(f=g,a=Math.max(0,a),_=!0),{x:h,y:f,z:d,vx:o,vy:a,vz:c,onGround:_}}explode(t,e,n,i){return this.terrain.addCrater(t,n,i*.85,Math.min(2.4,i*.38)),this.props.explode(t,e,n,i)}damageProp(t,e){const n=this.props.damage(t,e);return n&&this.props.collapseUnsupported(),n}harvest(t){return Yy(t.kind)}hardness(t){return Jy(t.kind)}place(t,e,n,i){const r=jy(t);if(!r)return null;const o=this.surfaceY(e,n);return this.props.occupy(e,o,n,.6)?null:this.props.place(r,e,o,n,i)}findSafeSpawn(t=!1){for(let e=0;e<90;e++){const n=Math.random()*Math.PI*2,i=12+Math.random()*(t?280:220),r=Math.cos(n)*i,o=Math.sin(n)*i;if(this.terrain.slope(r,o)>.72||this.props.occupy(r,this.surfaceY(r,o),o,.7))continue;const a=this.biomeId(r,o);if(!(t&&a!=="mountain"&&e<40))return{x:r,y:this.surfaceY(r,o),z:o,yaw:Math.random()*Math.PI*2}}return{x:6,y:this.surfaceY(6,6),z:6,yaw:0}}findBiomeNear(t,e,n){for(let i=0;i<48;i++)for(let r=0;r<16;r++){const o=r/16*Math.PI*2,a=e+Math.cos(o)*i*8,c=n+Math.sin(o)*i*8;if(this.biomeId(a,c)===t&&this.terrain.slope(a,c)<.55)return{x:a,z:c}}return{x:e,z:n}}}const vo=["helmet","chest","arms","legs"],yo={helmet:"Helmet",chest:"Chestplate",arms:"Arm Guards",legs:"Leg Greaves"};function kh(){return{helmet:null,chest:null,arms:null,legs:null}}function d1(s){return s==="head"?"helmet":s==="torso"?"chest":s==="leftArm"||s==="rightArm"?"arms":"legs"}function u1(s){const t=s==="iron"?90:48;return{tier:s,durability:t,maxDurability:t}}function f1(s){return s==="iron"?.65:.35}function Uh(s){let t=0;for(const e of vo){const n=s[e];if(!n||n.durability<=0)continue;const i=n.tier==="iron"?8:4;t+=i*(n.durability/n.maxDurability)}return Math.round(t)}function p1(s,t,e){const n=d1(t),i=s[n];if(!i||i.durability<=0)return{damage:e,blocked:0,broke:!1};const r=e*f1(i.tier);i.durability=Math.max(0,i.durability-Math.max(1,e*.55));const o=i.durability<=0;return o&&(s[n]=null),{damage:Math.max(0,e-r),blocked:r,broke:o}}function m1(s){return vo.map(t=>{const e=s[t];return e?`${yo[t]}: ${e.tier==="iron"?"Iron":"Fur"} ${Math.ceil(e.durability)}`:`${yo[t]}: none`}).join(" · ")}const En=270,rs=28,xo=150,qd=28,Vr=En+rs+xo+qd;function Mi(s){const t=(s%Vr+Vr)%Vr;let e="day",n=1;t<En*.22?(e="morning",n=.72+t/(En*.22)*.28):t<En?(e="day",n=1):t<En+rs?(e="sunset",n=1-(t-En)/rs*.82):t<En+rs+xo?(e="night",n=.16):(e="sunrise",n=.16+(t-En-rs-xo)/qd*.56);const i=1-n,r=t/Vr*Math.PI*2-Math.PI*.15;return{time:t,phase:e,daylight:n,night:i,sunAngle:r,hostileTime:e==="sunset"||e==="night"}}function g1(s){return s==="morning"?"Morning":s==="day"?"Day":s==="sunset"?"Sunset":s==="night"?"Night":"Sunrise"}const jc={wood:"Wood",stone:"Stone",iron:"Iron",gunpowder:"Gunpowder",sand:"Sand",dirt:"Dirt",sandstone:"Sandstone",fur:"Fur",foliage:"Foliage",meat:"Meat",cookedMeat:"Cooked Meat"},ys=["wood","stone","iron","gunpowder","sand","dirt","sandstone","fur","foliage","meat","cookedMeat"];function Nh(){return{wood:0,stone:0,iron:0,gunpowder:0,sand:0,dirt:0,sandstone:0,fur:0,foliage:0,meat:0,cookedMeat:0}}const Ws=[{id:"shotgun",name:"Shotgun",detail:"Pump 12-gauge",section:"weapons",cost:{iron:3,wood:2,gunpowder:2}},{id:"rifle",name:"Assault Rifle",detail:"Automatic rifle",section:"weapons",cost:{iron:4,wood:2,gunpowder:3}},{id:"grenades",name:"Grenades x3",detail:"Frag grenades",section:"weapons",cost:{iron:2,gunpowder:3}},{id:"ammo",name:"Ammo Pack",detail:"Refills crafted guns",section:"weapons",cost:{iron:1,gunpowder:2}},{id:"bed",name:"Bedroll",detail:"Sleep through the night from Inventory",section:"weapons",cost:{fur:3,wood:3}},{id:"cooked",name:"Cooked Meat",detail:"Campfire meal · restores 55 hunger",section:"food",cost:{meat:1,wood:1}},{id:"ghillie",name:"Ghillie Suit",detail:"Forest or desert camo · stealth vs hostiles and bosses",section:"armor",cost:{fur:4}},{id:"furHelmet",name:"Fur Helmet",detail:"Light armor · 35% less head damage",section:"armor",cost:{fur:2}},{id:"furChest",name:"Fur Chestplate",detail:"Light armor · 35% less torso damage",section:"armor",cost:{fur:4}},{id:"furArms",name:"Fur Arm Guards",detail:"Light armor · 35% less arm damage",section:"armor",cost:{fur:3}},{id:"furLegs",name:"Fur Leg Greaves",detail:"Light armor · 35% less leg damage",section:"armor",cost:{fur:3}},{id:"ironHelmet",name:"Iron Helmet",detail:"Heavy armor · 65% less head damage",section:"armor",cost:{iron:2,fur:1}},{id:"ironChest",name:"Iron Chestplate",detail:"Heavy armor · 65% less torso damage",section:"armor",cost:{iron:4,fur:2}},{id:"ironArms",name:"Iron Arm Guards",detail:"Heavy armor · 65% less arm damage",section:"armor",cost:{iron:3,fur:1}},{id:"ironLegs",name:"Iron Leg Greaves",detail:"Heavy armor · 65% less leg damage",section:"armor",cost:{iron:3,fur:1}},{id:"lmg",name:"Heavy LMG",detail:"BOSS DROP ONLY",section:"boss",cost:{},locked:"Held by the Forest Warden in Oak Forest Valley"},{id:"sniper",name:"Sniper Rifle",detail:"BOSS DROP ONLY",section:"boss",cost:{},locked:"Held by the Canyon Juggernaut in Desert Canyon"}];function _1(s){return s.wood+s.foliage}function Yd(s,t,e,n){return e?!1:n==="ghillie"?s.fur>=4&&_1(s)>=6:ys.every(i=>(s[i]??0)>=(t[i]??0))}function v1(s,t,e){if(e==="ghillie"){s.fur-=4;let n=6;const i=Math.min(s.foliage,n);s.foliage-=i,n-=i,s.wood-=n;return}for(const n of ys)s[n]-=t[n]??0}function y1(s,t){const e=[];for(const n of ys){const i=t[n]??0;i<=0||(s[n]+=i,e.push(`+${i} ${jc[n]}`))}return e.join("  ")}function x1(s,t){return t==="ghillie"?"4 Fur · 6 Wood/Foliage":ys.filter(e=>(s[e]??0)>0).map(e=>`${s[e]} ${jc[e]}`).join(" · ")}const Jc=["head","torso","leftArm","rightArm","leftLeg","rightLeg"];function Xs(){return{head:100,torso:100,leftArm:100,rightArm:100,leftLeg:100,rightLeg:100}}function M1(s){return{...s}}function zn(s){return s<=0}function S1(s){let t=0;for(const e of Jc)t=Math.max(t,1-s[e]/100);return t}function b1(s,t){const e=Math.max(0,Tn-s)/Tn;return 10*Math.max(e,S1(t))}function va(s,t,e){s[t]=Math.max(0,s[t]-e*1.55),t!=="torso"&&(s.torso=Math.max(0,s.torso-e*.35)),t==="head"&&(s.torso=Math.max(0,s.torso-e*.2))}function T1(s,t){const e=Xs();for(const n of Jc)e[n]=s[n]+(100-s[n])*t;return e}function Oh(s,t,e,n){return e||s>t+1.45?"head":s>t+1.05?Math.abs(n)>.22?n<0?"leftArm":"rightArm":"torso":s>t+.55?n<0?"leftArm":"rightArm":n<0?"leftLeg":"rightLeg"}const jd=[{id:"specops",name:"Spec Ops"},{id:"woodland",name:"Woodland Ranger"},{id:"desert",name:"Desert Recon"},{id:"urban",name:"Urban Tactical"}],Qi={head:{u:0,v:0,w:8,h:8,d:8},torso:{u:16,v:16,w:8,h:12,d:4},rightArm:{u:40,v:16,w:4,h:12,d:4},leftArm:{u:32,v:48,w:4,h:12,d:4},rightLeg:{u:0,v:16,w:4,h:12,d:4},leftLeg:{u:16,v:48,w:4,h:12,d:4}},Jd="adhdcraft-player-skin";function ni(s){const t=Math.sin(s*127.1+311.7)*43758.5453;return t-Math.floor(t)}function Qe(s,t,e,n,i,r){s.fillStyle=r,s.fillRect(t,e,n,i)}function Pn(s,t,e,n,i,r,o){Qe(s,t,e,n,i,r);for(let a=0;a<n*i*.4;a++){const c=t+Math.floor(ni(o+a*3.1)*n),l=e+Math.floor(ni(o+a*7.7)*i);s.fillStyle=`rgba(255,255,255,${.04+ni(o+a)*.1})`,s.fillRect(c,l,1,1)}}function pe(s,t,e,n,i,r,o){Qe(s,t,e,n,i,r[0]);for(let a=0;a<18;a++)s.fillStyle=r[1+a%(r.length-1)],s.beginPath(),s.ellipse(t+ni(o+a*2.2)*n,e+ni(o+a*4.4)*i,1.4+ni(o+a)*2.4,1+ni(o+a*1.7)*1.8,ni(o+a*.6)*Math.PI,0,Math.PI*2),s.fill()}function Kd(s){const t=document.createElement("canvas");t.width=64,t.height=64;const e=t.getContext("2d"),i={specops:{skin:"#c4926a",shirt:["#1c2228","#2a333c","#12161a"],pants:["#15191d","#22282e","#0d1013"],accent:"#3d4a38",hair:"#1a1410",boot:"#0c0e10"},woodland:{skin:"#c9966e",shirt:["#3d4f2e","#5a6a38","#24301c"],pants:["#2c3824","#3f4c2c","#1c2418"],accent:"#6b5a32",hair:"#2a2018",boot:"#1a1610"},desert:{skin:"#d2a57a",shirt:["#c2a36b","#d8bc84","#8a6a3a"],pants:["#8a6a3a","#a8844a","#6a4e28"],accent:"#e0c48a",hair:"#3a2a1c",boot:"#3a2a18"},urban:{skin:"#c08a68",shirt:["#3a4450","#5a6674","#242a32"],pants:["#242a32","#343c46","#161a20"],accent:"#6a7684",hair:"#12161a",boot:"#101418"}}[s];return e.clearRect(0,0,64,64),Pn(e,8,8,8,8,i.skin,1),Pn(e,0,8,8,8,i.skin,2),Pn(e,16,8,8,8,i.skin,3),Pn(e,24,8,8,8,i.hair,4),Pn(e,8,0,8,8,i.hair,5),Pn(e,16,0,8,8,i.skin,6),Qe(e,8,8,8,2,i.hair),Qe(e,10,11,2,2,"#f4f0e8"),Qe(e,14,11,2,2,"#f4f0e8"),Qe(e,10,12,1,1,"#2a4a6a"),Qe(e,15,12,1,1,"#2a4a6a"),Qe(e,12,14,2,1,"#8a5040"),s==="specops"&&(Qe(e,8,10,8,1,"#1a1e22"),Qe(e,9,11,6,2,"#2a3330")),pe(e,20,20,8,12,[...i.shirt],7),pe(e,16,20,4,12,[...i.shirt],8),pe(e,28,20,4,12,[...i.shirt],9),pe(e,32,20,8,12,[...i.shirt],10),pe(e,20,16,8,4,[...i.shirt],11),pe(e,28,16,8,4,[...i.pants],12),Qe(e,22,23,4,6,i.accent),Qe(e,21,22,6,1,i.accent),pe(e,44,20,4,12,[...i.shirt],13),Pn(e,40,20,4,12,i.skin,14),pe(e,48,20,4,12,[...i.shirt],15),pe(e,52,20,4,12,[...i.shirt],16),pe(e,44,16,4,4,[...i.shirt],17),Pn(e,48,16,4,4,i.skin,18),pe(e,36,52,4,12,[...i.shirt],19),Pn(e,32,52,4,12,i.skin,20),pe(e,40,52,4,12,[...i.shirt],21),pe(e,44,52,4,12,[...i.shirt],22),pe(e,36,48,4,4,[...i.shirt],23),Pn(e,40,48,4,4,i.skin,24),pe(e,4,20,4,12,[...i.pants],25),pe(e,0,20,4,12,[...i.pants],26),pe(e,8,20,4,12,[...i.pants],27),pe(e,12,20,4,12,[...i.pants],28),pe(e,4,16,4,4,[...i.pants],29),Qe(e,8,16,4,4,i.boot),pe(e,20,52,4,12,[...i.pants],31),pe(e,16,52,4,12,[...i.pants],32),pe(e,24,52,4,12,[...i.pants],33),pe(e,28,52,4,12,[...i.pants],34),pe(e,20,48,4,4,[...i.pants],35),Qe(e,24,48,4,4,i.boot),t}function Kc(s,t,e){return{preset:t,dataUrl:s.toDataURL("image/png"),minecraft:e}}function ya(){return Kc(Kd("specops"),"specops",!0)}function Zc(){try{const s=localStorage.getItem(Jd);if(!s)return ya();const t=JSON.parse(s);return t!=null&&t.dataUrl?t:ya()}catch{return ya()}}function E1(s){localStorage.setItem(Jd,JSON.stringify(s))}function Zd(s){return Kc(Kd(s),s,!0)}async function Qd(s){const t=URL.createObjectURL(s);try{const e=await w1(t),n=document.createElement("canvas"),i=e.width===64&&(e.height===64||e.height===32);n.width=i?64:Math.min(128,Math.max(16,e.width)),n.height=i?64:Math.min(128,Math.max(16,e.height));const r=n.getContext("2d");return r.imageSmoothingEnabled=!i,i&&e.height===32?(r.drawImage(e,0,0),r.drawImage(n,0,16,16,16,16,48,16,16),r.drawImage(n,40,16,16,16,32,48,16,16)):r.drawImage(e,0,0,n.width,n.height),Kc(n,"custom",i)}finally{URL.revokeObjectURL(t)}}function w1(s){return new Promise((t,e)=>{const n=new Image;n.onload=()=>t(n),n.onerror=()=>e(new Error("Could not read skin image")),n.src=s})}function Qc(s){const t=new Image,e=new We(t);return e.magFilter=s.minecraft?Ne:on,e.minFilter=s.minecraft?Ne:on,e.colorSpace=be,t.onload=()=>{e.needsUpdate=!0},t.src=s.dataUrl,e}function ts(s,t,e,n,i,r){const o=s.getAttribute("uv"),a=t*4;o.setXY(a,e,r),o.setXY(a+1,i,r),o.setXY(a+2,e,n),o.setXY(a+3,i,n),o.needsUpdate=!0}function C1(s,t,e,n,i,r){const o=c=>c/64,a=c=>1-c/64;ts(s,0,o(t+r+n),a(e+r+i),o(t+r+n+r),a(e+r)),ts(s,1,o(t),a(e+r+i),o(t+r),a(e+r)),ts(s,2,o(t+r),a(e+r),o(t+r+n),a(e)),ts(s,3,o(t+r+n),a(e+r),o(t+r+n+n),a(e)),ts(s,4,o(t+r),a(e+r+i),o(t+r+n),a(e+r)),ts(s,5,o(t+r+n+r),a(e+r+i),o(t+r+n+r+n),a(e+r))}function A1(s,t,e){const n=s.material;n.map&&n.map.dispose(),n.map=Qc(t),n.color.set(16777215),n.roughness=.72,n.metalness=.04,n.needsUpdate=!0,t.minecraft&&e&&C1(s.geometry,e.u,e.v,e.w,e.h,e.d)}function Us(s,t){const e={head:Qi.head,torso:Qi.torso,rightArm:Qi.rightArm,leftArm:Qi.leftArm,rightLeg:Qi.rightLeg,leftLeg:Qi.leftLeg};s.traverse(n=>{const i=n;i.isMesh&&A1(i,t,e[i.name])})}function tu(s,t){const e=s.getContext("2d"),n=new Image;n.onload=()=>{if(e.imageSmoothingEnabled=!1,e.clearRect(0,0,s.width,s.height),e.fillStyle="#10161c",e.fillRect(0,0,s.width,s.height),t.minecraft){const i=s.width/16;e.drawImage(n,8,8,8,8,4*i,0,8*i,8*i),e.drawImage(n,20,20,8,12,4*i,8*i,8*i,12*i),e.drawImage(n,44,20,4,12,0,8*i,4*i,12*i),e.drawImage(n,36,52,4,12,12*i,8*i,4*i,12*i),e.drawImage(n,4,20,4,12,4*i,20*i,4*i,12*i),e.drawImage(n,20,52,4,12,8*i,20*i,4*i,12*i)}else e.drawImage(n,0,0,s.width,s.height)},n.src=t.dataUrl}function R1(s){if(!s.minecraft)return Qc(s);const t=document.createElement("canvas");t.width=16,t.height=16;const e=t.getContext("2d"),n=new Image,i=new Di(t);return i.magFilter=Ne,i.minFilter=Ne,i.colorSpace=be,n.onload=()=>{e.imageSmoothingEnabled=!1,e.drawImage(n,44,20,4,12,0,0,16,16),i.needsUpdate=!0},n.src=s.dataUrl,i}function P1(s){if(!s.minecraft)return Qc(s);const t=document.createElement("canvas");t.width=16,t.height=16;const e=t.getContext("2d"),n=new Image,i=new Di(t);return i.magFilter=Ne,i.minFilter=Ne,i.colorSpace=be,n.onload=()=>{e.imageSmoothingEnabled=!1,e.drawImage(n,48,16,4,4,0,0,16,16),i.needsUpdate=!0},n.src=s.dataUrl,i}const Fh=[{id:"standard",name:"Standard Matte",primary:"#2a2e28",accent:"#3a4046"},{id:"woodland",name:"Woodland Camo",primary:"#3d4a2c",accent:"#6b5a32"},{id:"desert",name:"Desert Camo",primary:"#c2a36b",accent:"#8a6a3a"},{id:"arctic",name:"Arctic",primary:"#d9e2ea",accent:"#8aa0b4"},{id:"carbon",name:"Carbon Fiber",primary:"#1a1d20",accent:"#4a5258"},{id:"gold",name:"Gold Tactical",primary:"#c9a227",accent:"#f0d878"},{id:"crimson",name:"Crimson",primary:"#7a1c22",accent:"#c43c2c"}],xa={preset:"standard",primary:"#2a2e28",accent:"#3a4046"},eu="adhdcraft-weapon-skin";function nu(){try{const s=localStorage.getItem(eu);if(!s)return{...xa};const t=JSON.parse(s);return!(t!=null&&t.primary)||!(t!=null&&t.accent)?{...xa}:{preset:t.preset??"custom",primary:t.primary,accent:t.accent}}catch{return{...xa}}}function L1(s){localStorage.setItem(eu,JSON.stringify(s))}function zh(s){const t=s.replace("#",""),e=Number.parseInt(t.length===3?t.split("").map(n=>n+n).join(""):t,16);return[e>>16&255,e>>8&255,e&255]}function Ma(s,t,e){return[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e]}function D1(s){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=zh(s.primary),i=zh(s.accent);if(e.fillStyle=s.primary,e.fillRect(0,0,256,256),s.preset==="carbon"||s.preset==="custom"&&s.primary<"#444444")for(let o=0;o<256;o+=4)for(let a=0;a<256;a+=4){const l=(a+o)/4%2===0?Ma(n,i,.35):Ma(n,[0,0,0],.25);e.fillStyle=`rgb(${l[0]|0},${l[1]|0},${l[2]|0})`,e.fillRect(a,o,4,4)}else if(s.preset==="gold"){const o=e.createLinearGradient(0,0,256,256);o.addColorStop(0,s.accent),o.addColorStop(.45,s.primary),o.addColorStop(1,"#7a6414"),e.fillStyle=o,e.fillRect(0,0,256,256),e.strokeStyle="rgba(255,240,180,0.18)";for(let a=0;a<18;a++)e.beginPath(),e.moveTo(a*16,0),e.lineTo(a*16-40,256),e.stroke()}else if(s.preset==="standard"){e.fillStyle=s.accent,e.globalAlpha=.18;for(let o=0;o<40;o++)e.fillRect(o*37%256,o*53%256,18,8);e.globalAlpha=1}else for(let o=0;o<70;o++){const a=o%5/5,c=Ma(n,i,.25+a*.7);e.fillStyle=`rgba(${c[0]|0},${c[1]|0},${c[2]|0},0.78)`;const l=o*47%256,h=o*29%256;e.beginPath(),e.ellipse(l,h,18+o%11,10+o%7,o%6*.4,0,Math.PI*2),e.fill()}const r=new Di(t);return r.colorSpace=be,r.wrapS=Rn,r.wrapT=Rn,r.repeat.set(2,2),r.needsUpdate=!0,r}function I1(s){return s.preset==="gold"?{metalness:.92,roughness:.22}:s.preset==="carbon"?{metalness:.55,roughness:.28}:s.preset==="standard"?{metalness:.42,roughness:.52}:{metalness:.18,roughness:.62}}function k1(s){return s<=0?"down":s<45?"hurt":"ok"}class U1{constructor(t,e,n){E(this,"root");E(this,"crosshair");E(this,"hitmarker");E(this,"healthFill");E(this,"healthText");E(this,"hungerFill");E(this,"hungerText");E(this,"feed");E(this,"board");E(this,"objective");E(this,"biome");E(this,"compass");E(this,"ammo");E(this,"death");E(this,"scope");E(this,"breakBar");E(this,"blood");E(this,"body");E(this,"heal");E(this,"healFill");E(this,"healText");E(this,"daynight");E(this,"armorBar");E(this,"armorFill");E(this,"armorText");E(this,"craft");E(this,"craftList");E(this,"toastEl");E(this,"sleepEl");E(this,"bossBar");E(this,"bossFill");E(this,"bossText");E(this,"bossHint");E(this,"stealthEl");E(this,"craftTab","inventory");E(this,"craftSig","");E(this,"icons",{});E(this,"onCraft",null);E(this,"onSkin",null);E(this,"onPlayerSkin",null);E(this,"onUseItem",null);E(this,"onScrollCarry",null);E(this,"onArmorSlot",null);this.root=document.createElement("div"),this.root.id="hud",this.root.innerHTML=`
      <div class="blood"></div>
      <div class="hud-brand">${oi}</div>
      <div class="objective"></div>
      <div class="compass"><span class="compass-dir">N</span><span class="biome"></span></div>
      <div class="bossbar hidden"><div class="boss-fill"></div><span></span></div>
      <div class="boss-hint"></div>
      <div class="daynight"><span class="dn-icon">☀</span><span class="dn-label">Morning</span></div>
      <div class="craft-hint">[E] Inventory · [Esc] Menu</div>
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
      <div class="ammo-readout">Fists</div>
      <div class="scoreboard hidden"></div>
      <div class="death hidden"></div>
      <div class="toast hidden"></div>
      <div class="craft-menu hidden"></div>
      <div class="sleep-fade"></div>
    `,t.appendChild(this.root),this.crosshair=this.root.querySelector(".crosshair"),this.hitmarker=this.root.querySelector(".hitmarker"),this.healthFill=this.root.querySelector(".health-fill"),this.healthText=this.root.querySelector(".health span"),this.hungerFill=this.root.querySelector(".hunger-fill"),this.hungerText=this.root.querySelector(".hunger span"),this.feed=this.root.querySelector(".killfeed"),this.board=this.root.querySelector(".scoreboard"),this.objective=this.root.querySelector(".objective"),this.biome=this.root.querySelector(".biome"),this.compass=this.root.querySelector(".compass-dir"),this.ammo=this.root.querySelector(".ammo-readout"),this.death=this.root.querySelector(".death"),this.scope=this.root.querySelector(".scope"),this.breakBar=this.root.querySelector(".breakbar i"),this.blood=this.root.querySelector(".blood"),this.body=this.root.querySelector(".body-sil"),this.heal=this.root.querySelector(".heal"),this.healFill=this.root.querySelector(".heal-fill"),this.healText=this.root.querySelector(".heal span"),this.daynight=this.root.querySelector(".daynight"),this.armorBar=this.root.querySelector(".armor-readout"),this.armorFill=this.root.querySelector(".armor-fill"),this.armorText=this.root.querySelector(".armor-readout span"),this.craft=this.root.querySelector(".craft-menu"),this.toastEl=this.root.querySelector(".toast"),this.sleepEl=this.root.querySelector(".sleep-fade"),this.bossBar=this.root.querySelector(".bossbar"),this.bossFill=this.root.querySelector(".boss-fill"),this.bossText=this.root.querySelector(".bossbar span"),this.bossHint=this.root.querySelector(".boss-hint"),this.stealthEl=this.root.querySelector(".stealth");const i="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="10" y="8" width="12" height="16" rx="3" fill="#c68642"/></svg>');this.icons={fists:i,shotgun:n.shotgun,rifle:n.ar,lmg:n.lmg??n.ar,sniper:n.sniper,grenades:n.grenade,wood:e.iconURL(X.planks),stone:e.iconURL(X.cobble),sandstone:e.iconURL(X.sandstoneSide),dirt:e.iconURL(X.dirt)},this.craftList=document.createElement("div"),this.craft.innerHTML=`
      <div class="craft-tabs">
        <button type="button" class="mc-btn" data-tab="inventory">Inventory</button>
        <button type="button" class="mc-btn" data-tab="craft">Craft</button>
        <button type="button" class="mc-btn" data-tab="skins">Skins</button>
      </div>
      <p class="craft-help">Open Inventory to scroll the 6-slot window, then click an item to equip or use it.</p>
    `,this.craft.appendChild(this.craftList),this.craft.addEventListener("click",r=>{var f,g,_,m,p,S,T;const o=r.target.closest("button[data-tab]");if(o){const v=o.dataset.tab;this.craftTab=v==="skins"||v==="craft"?v:"inventory",this.craftSig="";return}const a=r.target.closest("button[data-scroll]");if(a){(f=this.onScrollCarry)==null||f.call(this,Number(a.dataset.scroll)||0),this.craftSig="";return}const c=r.target.closest("button[data-item]");if(c!=null&&c.dataset.item){(g=this.onUseItem)==null||g.call(this,c.dataset.item),this.craftSig="";return}const l=r.target.closest("button[data-armor]");if(l!=null&&l.dataset.armor){l.dataset.armor==="ghillie"?(_=this.onUseItem)==null||_.call(this,"ghillie"):(m=this.onArmorSlot)==null||m.call(this,l.dataset.armor),this.craftSig="";return}const h=r.target.closest("button[data-player-skin]");if(h){const v=h.dataset.playerSkin;(v==="specops"||v==="woodland"||v==="desert"||v==="urban")&&((p=this.onPlayerSkin)==null||p.call(this,Zd(v))),this.craftSig="";return}const d=r.target.closest("button[data-skin]");if(d){const v=Fh.find(R=>R.id===d.dataset.skin);v&&((S=this.onSkin)==null||S.call(this,{preset:v.id,primary:v.primary,accent:v.accent})),this.craftSig="";return}const u=r.target.closest("button[data-recipe]");!u||u.disabled||(T=this.onCraft)==null||T.call(this,u.dataset.recipe)}),this.craft.addEventListener("input",r=>{var l,h,d;const o=r.target;if(o.dataset.color!=="primary"&&o.dataset.color!=="accent")return;const a=((l=this.craft.querySelector("[data-color='primary']"))==null?void 0:l.value)??"#2a2e28",c=((h=this.craft.querySelector("[data-color='accent']"))==null?void 0:h.value)??"#3a4046";(d=this.onSkin)==null||d.call(this,{preset:"custom",primary:a,accent:c})}),this.craft.addEventListener("change",r=>{var a;const o=r.target;o.dataset.upload!=="player-skin"||!((a=o.files)!=null&&a[0])||Qd(o.files[0]).then(c=>{var l;(l=this.onPlayerSkin)==null||l.call(this,c),this.craftSig=""})})}setVisible(t){this.root.classList.toggle("hidden",!t)}update(t){this.healthFill.style.width=`${Math.max(0,t.health)}%`,this.healthText.textContent=`${Math.ceil(t.health)}`,this.hungerFill.style.width=`${Math.max(0,t.hunger)}%`,this.hungerText.textContent=`Hunger ${Math.ceil(t.hunger)}`,this.objective.textContent=t.objective,this.biome.textContent=t.biome,this.compass.textContent=t.heading,this.ammo.textContent=t.ammoLabel,this.scope.classList.toggle("hidden",!t.scoped),this.crosshair.classList.toggle("hidden",t.scoped),this.hitmarker.className=`hitmarker ${t.hitmarker}`,this.breakBar.style.width=`${Math.round(t.breaking*100)}%`,this.death.classList.toggle("hidden",t.alive),this.death.textContent=t.alive?"":`Respawning in ${t.respawnIn.toFixed(1)}s`,this.blood.style.opacity=`${Math.max(0,Math.min(1,t.blood))}`,this.heal.classList.toggle("hidden",!t.healing),this.healFill.style.width=`${Math.round(t.healProgress*100)}%`,this.healText.textContent=t.healing?`Healing ${t.healRemaining.toFixed(1)}s`:"",this.stealthEl.classList.toggle("hidden",!t.stealth),this.stealthEl.textContent=t.crouched?"STEALTH · CROUCHED":"STEALTH",this.armorBar.classList.toggle("empty",Uh(t.armor)<=0);const e=t.phase==="night"||t.phase==="sunset";this.daynight.querySelector(".dn-icon").textContent=e?"☾":"☀",this.daynight.querySelector(".dn-label").textContent=g1(t.phase);const n=Uh(t.armor);this.armorFill.style.width=`${Math.min(100,n/32*100)}%`,this.armorText.textContent=`Armor ${n} · ${m1(t.armor)}`;for(const i of Jc){const r=this.body.querySelector(`[data-part="${i}"]`);r&&r.setAttribute("class",k1(t.limbs[i]))}this.feed.innerHTML=t.feed.map(i=>`<div>${i}</div>`).join(""),this.board.classList.toggle("hidden",!t.showBoard),t.showBoard&&(this.board.innerHTML=`<h3>${oi} Scoreboard</h3>`+t.scoreboard.map(i=>`<div class="row"><span>${i.name}</span><span>${i.team}</span><span>${i.kills}</span><span>${i.deaths}</span></div>`).join("")),this.bossBar.classList.toggle("hidden",!t.bossName),this.bossFill.style.width=`${t.bossMax>0?Math.max(0,t.bossHp/t.bossMax*100):0}%`,this.bossText.textContent=t.bossName?`${t.bossName}  ${Math.ceil(t.bossHp)} / ${t.bossMax}`:"",this.bossHint.textContent=t.bossHint,this.toastEl.classList.toggle("hidden",!t.toast),this.toastEl.textContent=t.toast,this.sleepEl.style.opacity=`${Math.max(0,Math.min(1,t.sleepFade))}`,this.craft.classList.toggle("hidden",!t.craftOpen),t.craftOpen?this.renderCraft(t):this.craftTab="inventory"}renderCraft(t){const e=document.activeElement;if(this.craft.contains(e)&&!!(e!=null&&e.matches("input[type='color'], input[type='file']")))return;const i=vo.map(h=>{const d=t.armor[h];return d?`${h}:${d.tier}:${Math.ceil(d.durability)}`:`${h}:none`}).join(","),r=t.carry.map(h=>`${h.id}:${h.count}`).join(","),o=`${this.craftTab}|${ys.map(h=>t.inventory[h]).join(",")}|${t.skin.preset}|${t.skin.primary}|${t.skin.accent}|${t.playerSkin.preset}|${t.playerSkin.dataUrl.length}|${r}|${t.carryOffset}|${t.equippedId}|${i}|${Math.ceil(t.ghillieDurability)}|${t.hasBed}|${t.stealth}`;if(o===this.craftSig)return;if(this.craftSig=o,this.craft.querySelectorAll("button[data-tab]").forEach(h=>{h.classList.toggle("active",h.dataset.tab===this.craftTab)}),this.craftTab==="skins"){this.craftList.innerHTML=`
        <h4>Player skins</h4>
        <div class="player-skin-row">
          <canvas class="skin-preview" width="64" height="128"></canvas>
          <div>
            <div class="skin-grid">
              ${jd.map(d=>`<button class="mc-btn ${t.playerSkin.preset===d.id?"active":""}" data-player-skin="${d.id}"><b>${d.name}</b></button>`).join("")}
            </div>
            <label class="skin-upload">Upload Custom Skin <input type="file" accept="image/*" data-upload="player-skin" /></label>
            <p>Minecraft 64×64 / 64×32 skins and any PNG or JPG wrap onto your arms and character.</p>
          </div>
        </div>
        <h4>Weapon finishes</h4>
        <div class="skin-grid">
          ${Fh.map(d=>`<button class="mc-btn ${t.skin.preset===d.id?"active":""}" data-skin="${d.id}"><b>${d.name}</b></button>`).join("")}
        </div>
        <h4>Custom colors</h4>
        <div class="skin-colors">
          <label>Primary <input type="color" data-color="primary" value="${t.skin.primary}" /></label>
          <label>Accent <input type="color" data-color="accent" value="${t.skin.accent}" /></label>
        </div>
        <p>Custom pickers generate a procedural camo finish and apply it to every gun immediately.</p>
      `;const h=this.craftList.querySelector(".skin-preview");h&&tu(h,t.playerSkin);return}if(this.craftTab==="craft"){const h=(d,u)=>`<h4>${d}</h4>`+u.map(f=>{const g=Yd(t.inventory,f.cost,f.locked,f.id),_=f.locked?f.locked:x1(f.cost,f.id);return`<button class="mc-btn" data-recipe="${f.id}" ${g?"":"disabled"}><b>${f.name}</b><span>${f.detail}</span><em>${_}</em></button>`}).join("");this.craftList.innerHTML=`<p class="inv-stock">${ys.map(d=>`${jc[d]} ${t.inventory[d]}`).join(" · ")}</p>`+h("Weapons & Camp",Ws.filter(d=>d.section==="weapons"))+h("Food",Ws.filter(d=>d.section==="food"))+h("Armor",Ws.filter(d=>d.section==="armor"))+h("Boss Drops",Ws.filter(d=>d.section==="boss"));return}const a=vo.map(h=>{const d=t.armor[h],u=d?Math.round(d.durability/d.maxDurability*100):0,f=d?`${d.tier==="iron"?"Iron":"Fur"} ${yo[h]}`:yo[h];return`<button type="button" class="gear-slot ${d?"filled":""}" data-armor="${h}"><b>${f}</b><i style="width:${u}%"></i><em>${d?`${Math.ceil(d.durability)}/${d.maxDurability}`:"empty"}</em></button>`}).join(""),c=Math.max(0,Math.min(100,t.ghillieDurability)),l=t.carry.map((h,d)=>{const u=this.icons[h.id]?`<img alt="" src="${this.icons[h.id]}" />`:`<span class="inv-glyph">${h.name.slice(0,2)}</span>`;return`<button type="button" class="inv-slot ${h.id===t.equippedId?"equipped":""}" data-item="${h.id}" style="--i:${d}">${u}<b>${h.name}</b><em>${h.count}</em></button>`}).join("");this.craftList.innerHTML=`
      <h3>Inventory</h3>
      <p class="inv-help">Mouse wheel or arrows scroll every item. Click a slot to equip a weapon, eat meat, wear armor, or use a bedroll.</p>
      <div class="inv-window">
        <button type="button" class="mc-btn inv-arrow" data-scroll="-1" aria-label="Scroll left">‹</button>
        <div class="inv-track">${l}</div>
        <button type="button" class="mc-btn inv-arrow" data-scroll="1" aria-label="Scroll right">›</button>
      </div>
      <div class="inv-window inv-window-vert">
        <button type="button" class="mc-btn inv-arrow" data-scroll="-1" aria-label="Scroll up">▲</button>
        <button type="button" class="mc-btn inv-arrow" data-scroll="1" aria-label="Scroll down">▼</button>
      </div>
      <h4>Equipped gear</h4>
      <div class="gear-row">
        ${a}
        <button type="button" class="gear-slot ${t.stealth||t.ghillieDurability>0?"filled":""}" data-armor="ghillie"><b>Ghillie Suit</b><i style="width:${c}%"></i><em>${t.stealth?`${Math.ceil(t.ghillieDurability)}/100`:t.ghillieDurability>0?"packed":"empty"}</em></button>
      </div>
    `}}class N1{constructor(t){E(this,"keys",new Set);E(this,"mouseDX",0);E(this,"mouseDY",0);E(this,"wheel",0);E(this,"left",!1);E(this,"right",!1);E(this,"leftPressed",!1);E(this,"rightPressed",!1);E(this,"locked",!1);E(this,"canvas");this.canvas=t,window.addEventListener("keydown",e=>{this.keys.add(e.code),["Tab","Space"].includes(e.code)&&e.preventDefault()}),window.addEventListener("keyup",e=>this.keys.delete(e.code)),window.addEventListener("mousemove",e=>{this.locked&&(this.mouseDX+=e.movementX,this.mouseDY+=e.movementY)}),window.addEventListener("mousedown",e=>{e.button===0&&(this.left=!0,this.leftPressed=!0),e.button===2&&(this.right=!0,this.rightPressed=!0)}),window.addEventListener("mouseup",e=>{e.button===0&&(this.left=!1),e.button===2&&(this.right=!1)}),window.addEventListener("wheel",e=>{this.wheel+=Math.sign(e.deltaY)},{passive:!0}),window.addEventListener("contextmenu",e=>e.preventDefault()),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===this.canvas})}requestLock(){this.canvas.requestPointerLock()}consumeMouse(){const t=this.mouseDX,e=this.mouseDY;return this.mouseDX=0,this.mouseDY=0,{dx:t,dy:e}}consumeWheel(){const t=this.wheel;return this.wheel=0,t}endFrame(){this.leftPressed=!1,this.rightPressed=!1}down(t){return this.keys.has(t)}}const Bh=new Map;function Ns(s){const t=Math.sin(s*91.7+17.3)*43758.5453;return t-Math.floor(t)}function Wr(s){const t=document.createElement("canvas");return t.width=256,t.height=256,s(t.getContext("2d"),256),t}function Xr(s,t){const e=new Di(s);return e.wrapS=Rn,e.wrapT=Rn,e.colorSpace=t?be:wn,e.needsUpdate=!0,e}function O1(s,t){const e=`${s}:${t}`,n=Bh.get(e);if(n)return n;const i=Wr((l,h)=>{l.fillStyle=t,l.fillRect(0,0,h,h);for(let d=0;d<h;d++)for(let u=0;u<h;u++){const f=Ns(u*13+d*7+s.length*19);s==="fur"||s==="wool"?(l.fillStyle=`rgba(255,255,255,${.04+f*.12})`,l.fillRect(u,d,1,2+Math.floor(f*4))):s==="scale"||s==="chitin"?(u+d)%7<2&&(l.fillStyle=`rgba(0,0,0,${.12+f*.12})`,l.fillRect(u,d,2,2)):s==="feather"?(l.fillStyle=`rgba(255,255,255,${.05+f*.1})`,l.fillRect(u,d,4,1)):s==="decay"?f>.8&&(l.fillStyle=`rgba(40,20,16,${.25+f*.22})`,l.fillRect(u,d,2,2)):f>.7&&(l.fillStyle=`rgba(0,0,0,${.08+f*.08})`,l.fillRect(u,d,1,1))}}),r=Wr((l,h)=>{const d=l.createImageData(h,h);for(let u=0;u<h;u++)for(let f=0;f<h;f++){const g=Ns(f*9+u*5+3),_=Math.floor(90+g*120),m=(u*h+f)*4;d.data[m]=_,d.data[m+1]=_,d.data[m+2]=_,d.data[m+3]=255}l.putImageData(d,0,0)}),o=Wr((l,h)=>{const d=l.createImageData(h,h);for(let u=0;u<h;u++)for(let f=0;f<h;f++){const _=128+(Ns(f*9+u*5+3)-.5)*70,m=128+(Ns(f*3+u*11)-.5)*70,p=(u*h+f)*4;d.data[p]=_,d.data[p+1]=m,d.data[p+2]=255,d.data[p+3]=255}l.putImageData(d,0,0)}),a=Wr((l,h)=>{const d=s==="chitin"||s==="scale"?80:175;for(let u=0;u<h;u++)for(let f=0;f<h;f++){const g=Ns(f*4+u*11),_=Math.floor(d+g*50);l.fillStyle=`rgb(${_},${_},${_})`,l.fillRect(f,u,1,1)}}),c={map:Xr(i,!0),bump:Xr(r,!1),normal:Xr(o,!1),rough:Xr(a,!1)};return Bh.set(e,c),c}function Es(s,t,e){const n=O1(s,t);return new Oe({map:n.map,bumpMap:n.bump,bumpScale:s==="chitin"||s==="scale"?.2:.14,normalMap:n.normal,normalScale:new pt(.7,.7),roughnessMap:n.rough,roughness:.82,metalness:s==="chitin"?.18:.04,flatShading:!1,...e})}function xs(s,t,e,n){return s.position.set(t,e,n),s.castShadow=!0,s.receiveShadow=!0,s}function F1(s,t,e,n,i,r=0,o=0,a=0){const c=Es(n,i),l=Math.max(s,t,e),h=Math.min(s,t,e);let d;if(l>h*1.55){const f=Math.max(.012,h*.5),g=Math.max(.02,l-f*2);d=new wo(f,g,5,10);const _=xs(new Ot(d,c),r,o,a),m=f*2;return t>=s&&t>=e?_.scale.set(s/m,1,e/m):s>=t&&s>=e?(_.rotation.z=Math.PI/2,_.scale.set(t/m,1,e/m)):(_.rotation.x=Math.PI/2,_.scale.set(s/m,1,t/m)),_}d=new me(.5,12,10);const u=xs(new Ot(d,c),r,o,a);return u.scale.set(s,t,e),u}function we(s,t,e,n=0,i=0,r=0,o=1,a=1,c=1){const l=xs(new Ot(new me(s,12,10),Es(t,e)),n,i,r);return l.scale.set(o,a,c),l}function z1(s,t,e,n,i=0,r=0,o=0){return xs(new Ot(new wo(s,t,5,10),Es(e,n)),i,r,o)}function Sa(s,t,e,n,i,r=0,o=0,a=0){return xs(new Ot(new Ye(s,t,e,10),Es(n,i)),r,o,a)}function $r(s,t,e,n,i=0,r=0,o=0,a=Math.PI*1.4){return xs(new Ot(new Ao(s,t,8,16,a),Es(e,n)),i,r,o)}function B1(s,t,e,n,i,r=0,o=0,a=0){return F1(s,t,e,n,i,r,o,a)}function Ae(s,t,e,n,i,r,o=!1){for(const a of[-1,1]){const c=new Ot(new me(.035,10,8),new Oe({color:16052454,roughness:.25,flatShading:!1}));c.position.set(t+a*i,e,n);const l=new Ot(new me(.02,10,8),new Oe({color:r,roughness:.2,emissive:o?r:0,emissiveIntensity:o?.6:0}));l.position.set(t+a*i,e,n+.02);const h=new Ot(new me(.01,8,6),new qn({color:592137}));h.position.set(t+a*i,e,n+.032),s.add(c,l,h)}}function iu(s){return`#${s.toString(16).padStart(6,"0")}`}function Hh(s,t,e="hide"){return Es(e,iu(s),t)}function B(s,t,e,n,i=0,r=0,o=0,a="hide"){return B1(s,t,e,a,iu(n),i,r,o)}function re(s,t){const e=new Gt(s);return e.offsetHSL(0,0,t),e.getHex()}function Os(s){return s==="chicken"||s==="eagle"||s==="hawk"||s==="owl"||s==="vulture"}class es{constructor(t,e){E(this,"id");E(this,"kind");E(this,"hostile");E(this,"x",0);E(this,"y",0);E(this,"z",0);E(this,"vx",0);E(this,"vy",0);E(this,"vz",0);E(this,"yaw",0);E(this,"hp");E(this,"maxHp");E(this,"mood","idle");E(this,"anim",0);E(this,"fuse",0);E(this,"stagger",0);E(this,"height");E(this,"radius");E(this,"headY");E(this,"root",new dt);E(this,"limbs",[]);E(this,"head",null);E(this,"glow",null);E(this,"spiderLegs",[]);E(this,"wings",[]);E(this,"snakeSegs",[]);E(this,"tail",null);E(this,"wanderT",0);E(this,"thinkT",0);E(this,"attackCd",0);E(this,"homeX",0);E(this,"homeZ",0);E(this,"herd",0);E(this,"alert",0);E(this,"onGround",!1);E(this,"graze",0);E(this,"_threatX",0);E(this,"_threatZ",0);this.id=t,this.kind=e,this.hostile=e==="zombie"||e==="spider"||e==="raider"||e==="bomber"||e==="warden"||e==="colossus";const n=H1[e];this.hp=n.hp,this.maxHp=n.hp,this.height=n.height,this.radius=n.radius,this.headY=n.headY,this.build()}spawn(t,e,n,i=0){this.x=t,this.y=e,this.z=n,this.homeX=t,this.homeZ=n,this.herd=i,this.hp=this.maxHp,this.mood=this.hostile?"patrol":"graze",this.fuse=0,this.stagger=0,this.root.visible=!0,this.syncMesh(0)}applyNet(t){this.x=t.x,this.y=t.y,this.z=t.z,this.yaw=t.yaw,this.hp=t.hp,this.mood=t.mood,this.anim=t.anim,this.fuse=t.fuse,this.root.visible=t.mood!=="dead"&&t.hp>0,this.syncMesh(.016)}serialize(){return{id:this.id,kind:this.kind,x:this.x,y:this.y,z:this.z,yaw:this.yaw,hp:this.hp,mood:this.mood,anim:this.anim,fuse:this.fuse}}hit(t,e,n,i){if(this.mood==="dead")return!1;const r=i?t*1.7:t;this.hp-=r,this.stagger=.28;const o=this.x-e,a=this.z-n,c=Math.hypot(o,a)||1;return this.vx+=o/c*(i?7:4.5),this.vz+=a/c*(i?7:4.5),this.vy+=2.2,this.hostile?this.alert=6:this.mood="flee",this.hp<=0?(this.hp=0,this.mood="dead",this.root.visible=!1,!0):!1}hear(t,e,n){Math.hypot(this.x-t,this.z-e)>n||(this.hostile?this.alert=Math.max(this.alert,5):this.mood="flee",this.wanderT=0,this._threatX=t,this._threatZ=e)}update(t,e,n,i,r){if(this.mood==="dead")return;this.anim+=t*(this.mood==="flee"||this.mood==="chase"?12:7),this.stagger=Math.max(0,this.stagger-t),this.attackCd=Math.max(0,this.attackCd-t),this.alert=Math.max(0,this.alert-t),this.thinkT-=t,this.wanderT-=t;const o=n.filter(l=>l.alive);this.stagger<=0&&(this.hostile?this.thinkHostile(t,e,o,i):this.thinkPassive(t,o,r)),this.vy-=Ca*t;const a=Math.hypot(this.vx,this.vz),c=e.collideAABB(this.x,this.y,this.z,this.radius,this.height,this.vx,this.vy,this.vz,t);this.x=c.x,this.y=c.y,this.z=c.z,this.vx=c.vx*.86,this.vy=c.vy,this.vz=c.vz*.86,this.onGround=c.onGround,this.onGround&&a>.4&&this.isBlockedAhead(e)&&(this.vy=7.2),this.syncMesh(t)}thinkHostile(t,e,n,i){const r=Gh(this.x,this.z,n);if(!r){this.patrol(t);return}const o=Math.hypot(r.x-this.x,r.z-this.z),a=G1(e,this.x,this.y+this.headY*.7,this.z,r.x,r.y+1.4,r.z),c=this.sightRange()*(r.detectScale??1);if((a&&o<=c||this.alert>0)&&(this.alert=Math.max(this.alert,3)),this.kind==="warden"||this.kind==="colossus"){this.thinkBoss(t,r,o,a,c,i);return}if(this.kind==="zombie"){if(this.alert<=0&&o>c){this.patrol(t);return}if(this.face(r.x,r.z),o>3.2){this.mood=o>10?"flank":"chase";const l=this.id%2===0?1:-1,h=this.mood==="flank"?r.x+Math.cos(this.yaw)*l*6:r.x,d=this.mood==="flank"?r.z+Math.sin(this.yaw)*l*6:r.z;this.steer(h,d,4.4)}else this.mood="chase",this.steer(r.x,r.z,6.2),this.attackCd<=0&&o<2.1&&(i.hurtPlayer(r.id,14,"Zombie"),i.vocal("zombie_groan",this.x,this.y+1.4,this.z),this.attackCd=.9,this.vx+=Math.sin(this.yaw)*3.4,this.vz+=Math.cos(this.yaw)*3.4);return}if(this.kind==="spider"){if(this.alert<=0&&o>c){this.patrol(t);return}this.face(r.x,r.z),this.mood="chase";const l=o<4.5;this.steer(r.x,r.z,l?8.6:6.4),this.attackCd<=0&&o<1.9&&(i.hurtPlayer(r.id,12,"Spider"),i.vocal("spider_hiss",this.x,this.y+.4,this.z),this.attackCd=.7,this.vx+=Math.sin(this.yaw)*6.5,this.vz+=Math.cos(this.yaw)*6.5,this.vy=3.4);return}if(this.kind==="raider"){if(this.alert<=0&&o>c){this.patrol(t);return}if(this.face(r.x,r.z),!a){this.mood="cover",this.steer(r.x,r.z,3.8);return}if(o<8){this.mood="strafe";const l=this.id%2===0?1:-1;this.steer(this.x+Math.cos(this.yaw)*l*4,this.z-Math.sin(this.yaw)*l*4,4.2)}else o>16?(this.mood="chase",this.steer(r.x,r.z,3.6)):(this.mood="strafe",this.vx*=.4,this.vz*=.4);if(this.attackCd<=0&&a&&o<28){const l=r.x-this.x,h=r.y+1.2-(this.y+this.headY),d=r.z-this.z;i.arrow(this.x,this.y+this.headY,this.z,l,h,d,this.id),this.attackCd=1.35}return}if(this.alert<=0&&o>c){this.patrol(t);return}if(this.face(r.x,r.z),this.mood==="fuse"){this.fuse+=t,this.vx*=.2,this.vz*=.2,this.fuse>1.15&&(i.explode(this.x,this.y+.6,this.z,3.4,70),this.hp=0,this.mood="dead",this.root.visible=!1,i.drop(this.x,this.y,this.z,"ammo"));return}if(o<3.4&&a){this.mood="fuse",this.fuse=0,i.hiss(this.x,this.y+.8,this.z);return}this.mood="chase",this.steer(r.x,r.z,o<8?3.1:2.4)}sightRange(){return this.kind==="spider"?20:this.kind==="raider"?22:this.kind==="bomber"?16:this.kind==="warden"?26:this.kind==="colossus"?28:18}thinkBoss(t,e,n,i,r,o){if(this.alert<=0&&n>r){this.patrol(t);return}this.face(e.x,e.z),this.mood=n>8?"chase":"strafe",this.steer(e.x,e.z,this.kind==="colossus"?3.4:3.8),this.attackCd<=0&&n<3.1?(o.hurtPlayer(e.id,this.kind==="colossus"?22:20,this.kind==="colossus"?"Canyon Juggernaut":"Forest Warden"),this.attackCd=1.15,this.vx+=Math.sin(this.yaw)*4.2,this.vz+=Math.cos(this.yaw)*4.2):this.kind==="colossus"&&this.attackCd<=0&&i&&n<18&&(o.explode(e.x,e.y+.4,e.z,2.4,28),this.attackCd=2.4)}thinkPassive(t,e,n){const i=Gh(this.x,this.z,e),r=i?Math.hypot(i.x-this.x,i.z-this.z):999;if(this.mood==="flee"||i&&r<7){this.mood="flee";const a=i?this.x-(i.x-this.x):this._threatX,c=i?this.z-(i.z-this.z):this._threatZ,l=this.kind==="goat"||this.kind==="ram"?10:8;this.steer(a,c+(this.kind==="goat"?l:0),Os(this.kind)||this.kind==="rattlesnake"?5.4:6.2),r>18&&this.wanderT<=0&&(this.mood="graze");return}const o=n.find(a=>a!==this&&a.kind===this.kind&&a.herd===this.herd&&a.mood!=="dead");if(this.wanderT<=0)if(this.wanderT=2+Math.random()*3,Math.random()<.45)this.mood="graze",this.graze=1.4+Math.random();else{this.mood="wander";const a=o?o.x:this.homeX,c=o?o.z:this.homeZ;this._threatX=a+(Math.random()-.5)*10,this._threatZ=c+(Math.random()-.5)*10}if(this.mood==="graze"){this.graze-=t,this.vx*=.5,this.vz*=.5,this.graze<=0&&(this.mood="idle");return}this.mood==="wander"?this.steer(this._threatX,this._threatZ,Os(this.kind)?1.8:this.kind==="rattlesnake"?1.2:1.5):(this.vx*=.6,this.vz*=.6)}patrol(t){this.mood="patrol",this.wanderT<=0&&(this.wanderT=2.5+Math.random()*2,this._threatX=this.homeX+(Math.random()-.5)*16,this._threatZ=this.homeZ+(Math.random()-.5)*16),this.steer(this._threatX,this._threatZ,2.2)}steer(t,e,n){const i=t-this.x,r=e-this.z,o=Math.hypot(i,r);o<.3||(this.yaw=Math.atan2(i,r),this.vx+=(i/o*n-this.vx)*.18,this.vz+=(r/o*n-this.vz)*.18)}face(t,e){this.yaw=Math.atan2(t-this.x,e-this.z)}isBlockedAhead(t){const e=this.x+Math.sin(this.yaw)*(this.radius+.4),n=this.z+Math.cos(this.yaw)*(this.radius+.4);return t.getTerrainHeight(e,n)>this.y+.85||t.get(e,this.y+.4,n)!==0}syncMesh(t){this.root.position.set(this.x,this.y,this.z),this.root.rotation.y=this.yaw;const e=Math.hypot(this.vx,this.vz)>.4,n=e?Math.sin(this.anim):Math.sin(this.anim*.35)*.15;if(this.kind==="spider"){const a=e?this.anim*1.8:this.anim*.4;for(let c=0;c<this.spiderLegs.length;c++){const l=this.spiderLegs[c],h=c<4?1:-1,d=Math.sin(a+c*.9)*(e?.55:.08);l.rotation.z=h*(.55+d*.35),l.rotation.x=d;const u=l.children[1];u&&(u.rotation.z=h*(.7+Math.cos(a+c*.9)*.25))}}else if(this.kind==="rattlesnake"){const a=e?this.anim*1.4:this.anim*.35;for(let c=0;c<this.snakeSegs.length;c++){const l=this.snakeSegs[c];l.position.x=Math.sin(a+c*.7)*(e?.08:.02),l.rotation.y=Math.sin(a+c*.7)*.35}}else for(const a of this.limbs){const c=n*a.amp*(a.phase<0?-1:1);a.axis==="x"?a.mesh.rotation.x=c:a.mesh.rotation.z=c}const i=e||Os(this.kind)?Math.sin(this.anim*(Os(this.kind)?1.6:1))*(e?.55:.12):0;if(this.wings[0]&&(this.wings[0].rotation.z=.15+i),this.wings[1]&&(this.wings[1].rotation.z=-.15-i),this.tail&&(this.tail.rotation.y=Math.sin(this.anim*.7)*(e?.35:.12)),this.head&&(this.mood==="graze"?this.head.rotation.x=.55:this.head.rotation.x=Math.sin(this.anim*.4)*.08,this.kind==="owl"&&(this.head.rotation.y=Math.sin(this.anim*.25)*.35)),this.glow){const a=this.mood==="fuse"?.4+Math.sin(this.fuse*18)*.4:.05;this.glow.emissive.setRGB(a,a*1.2,.05)}const r=Os(this.kind)?.06:.04,o=this.kind==="vulture"||this.kind==="eagle"||this.kind==="hawk"?.35+Math.sin(this.anim*.35)*.25:0;this.root.position.y=this.y+o+(e?Math.abs(Math.sin(this.anim))*r:0)}addLimb(t,e,n,i="x"){this.limbs.push({mesh:t,axis:i,phase:e,amp:n}),this.root.add(t)}build(){switch(this.kind){case"deer":this.buildDeer();break;case"boar":this.buildBoar();break;case"sheep":this.buildSheep();break;case"chicken":this.buildChicken();break;case"wolf":this.buildWolf(!1);break;case"coyote":this.buildWolf(!0);break;case"bear":this.buildBear();break;case"rattlesnake":this.buildSnake();break;case"lizard":this.buildLizard();break;case"eagle":this.buildRaptor("eagle");break;case"hawk":this.buildRaptor("hawk");break;case"owl":this.buildRaptor("owl");break;case"goat":this.buildGoat();break;case"lion":this.buildLion();break;case"ram":this.buildRam();break;case"vulture":this.buildVulture();break;case"zombie":this.buildZombie();break;case"spider":this.buildSpider();break;case"raider":this.buildRaider();break;case"bomber":this.buildBomber();break;case"warden":this.buildWarden();break;case"colossus":this.buildColossus();break}}addTail(t,e,n,i,r="fur"){const o=new dt;o.position.set(0,e,n),o.add(B(.06,.06,i,t,0,0,-i/2,r)),this.tail=o,this.root.add(o)}buildWarden(){this.root.add(B(.78,.42,.42,4016680,0,1.52,0,"bark")),this.root.add(B(.7,.5,.38,3103282,0,1.12,.02,"hide")),this.root.add(B(.92,.16,.5,7172720,0,1.78,0,"rock")),this.root.add(B(.22,.18,.18,4016680,-.42,1.62,0,"bark")),this.root.add(B(.22,.18,.18,4016680,.42,1.62,0,"bark")),this.root.add(B(.18,.28,.12,3103282,0,1.28,.22,"hide"));const i=new dt;i.position.set(0,2.08,.04),i.add(B(.38,.36,.36,4864552,0,0,0,"bark")),i.add(B(.28,.12,.22,re(4016680,-.08),0,-.08,.16,"bark")),i.add(B(.46,.1,.4,7172720,0,.16,0,"rock")),i.add(B(.07,.32,.07,2761752,-.2,.3,-.02,"bark")),i.add(B(.07,.32,.07,2761752,.2,.3,-.02,"bark")),Ae(i,0,.04,.18,.1,11984986,!0),this.head=i,this.root.add(i);const r=new dt;r.position.set(-.56,1.72,0),r.add(B(.2,.42,.2,4016680,0,-.18,0,"bark")),r.add(B(.18,.4,.18,re(4016680,-.06),0,-.56,.02,"bark")),r.add(B(.26,.14,.26,7172720,0,-.08,0,"rock")),r.add(B(.16,.12,.18,3103282,0,-.78,.04,"hide")),this.addLimb(r,1,.42);const o=new dt;o.position.set(.56,1.72,0),o.add(B(.2,.42,.2,4016680,0,-.18,0,"bark")),o.add(B(.18,.4,.18,re(4016680,-.06),0,-.56,.02,"bark")),o.add(B(.26,.14,.26,7172720,0,-.08,0,"rock")),o.add(B(.16,.12,.18,3103282,0,-.78,.04,"hide")),this.addLimb(o,-1,.42),this.bipedLegs(.22,.72,2761752,.22,"bark")}buildColossus(){this.root.add(B(.86,.48,.48,9062962,0,1.58,0,"rock")),this.root.add(B(.74,.52,.42,4859932,0,1.14,.02,"rock")),this.root.add(B(1.02,.16,.56,11569722,0,1.88,0,"rock")),this.root.add(B(.28,.22,.16,11569722,0,1.42,.26,"rock")),this.root.add(B(.2,.18,.18,9062962,-.48,1.68,0,"rock")),this.root.add(B(.2,.18,.18,9062962,.48,1.68,0,"rock"));const i=new dt;i.position.set(0,2.18,.04),i.add(B(.42,.38,.4,9062962,0,0,0,"rock")),i.add(B(.3,.12,.2,4859932,0,-.1,.16,"rock")),i.add(B(.5,.12,.22,11569722,0,.08,.14,"rock")),Ae(i,0,.02,.2,.11,16738874,!0),this.head=i,this.root.add(i);const r=new dt;r.position.set(-.62,1.78,0),r.add(B(.24,.46,.24,9062962,0,-.2,0,"rock")),r.add(B(.22,.44,.22,4859932,0,-.62,.02,"rock")),r.add(B(.3,.16,.3,11569722,0,-.08,0,"rock")),r.add(B(.2,.14,.22,9062962,0,-.86,.04,"rock")),this.addLimb(r,1,.38);const o=new dt;o.position.set(.62,1.78,0),o.add(B(.24,.46,.24,9062962,0,-.2,0,"rock")),o.add(B(.22,.44,.22,4859932,0,-.62,.02,"rock")),o.add(B(.3,.16,.3,11569722,0,-.08,0,"rock")),o.add(B(.2,.14,.22,9062962,0,-.86,.04,"rock")),this.addLimb(o,-1,.38),this.bipedLegs(.26,.74,4859932,.24,"rock")}buildDeer(){this.root.add(B(.34,.28,.72,9067058,0,.86,-.04,"fur")),this.root.add(B(.3,.22,.42,9067058,0,.8,.28,"fur")),this.root.add(B(.28,.14,.62,12886136,0,.66,.02,"hide"));const n=B(.14,.34,.14,9067058,0,1.12,.42,"fur");n.rotation.x=-.55,this.root.add(n);const i=new dt;i.position.set(0,1.32,.58),i.add(B(.16,.14,.22,9067058,0,.02,.04,"fur")),i.add(B(.1,.08,.16,re(9067058,-.08),0,-.04,.22,"hide")),i.add(B(.04,.03,.04,2759698,0,-.05,.3,"hide")),i.add(B(.03,.22,.03,3811864,-.07,.2,-.02,"bark")),i.add(B(.03,.22,.03,3811864,.07,.2,-.02,"bark")),i.add(B(.12,.03,.03,3811864,-.12,.28,-.02,"bark")),i.add(B(.12,.03,.03,3811864,.12,.28,-.02,"bark")),i.add(B(.04,.12,.08,9067058,-.12,.08,-.02,"fur")),i.add(B(.04,.12,.08,9067058,.12,.08,-.02,"fur")),Ae(i,0,.04,.12,.07,3810324),this.head=i,this.root.add(i),this.addTail(9067058,.9,-.46,.2,"fur"),this.quadLegs(.07,.68,9067058,.13,.3,"fur")}buildBoar(){this.root.add(B(.46,.32,.62,4863016,0,.56,-.04,"hide")),this.root.add(B(.4,.24,.36,re(4863016,.04),0,.52,.28,"hide")),this.root.add(B(.36,.12,.5,re(4863016,.1),0,.4,0,"hide")),this.root.add(B(.08,.16,.42,re(4863016,-.08),0,.74,-.02,"fur"));const e=new dt;e.position.set(0,.58,.52),e.add(B(.28,.22,.24,4863016,0,.02,0,"hide")),e.add(B(.16,.12,.18,6965818,0,-.06,.18,"hide")),e.add(B(.05,.04,.05,2759700,0,-.06,.28,"hide")),e.add(B(.035,.035,.14,15260864,-.08,-.08,.22,"hide")),e.add(B(.035,.035,.14,15260864,.08,-.08,.22,"hide")),e.add(B(.07,.1,.04,4863016,-.16,.12,-.02,"hide")),e.add(B(.07,.1,.04,4863016,.16,.12,-.02,"hide")),Ae(e,0,.05,.1,.09,2759184),this.head=e,this.root.add(e),this.addTail(4863016,.58,-.42,.16,"hide"),this.quadLegs(.09,.38,re(4863016,-.05),.15,.26,"hide")}buildSheep(){this.root.add(B(.5,.4,.7,15261908,0,.64,0,"wool")),this.root.add(B(.42,.16,.58,re(15261908,-.05),0,.44,0,"wool"));const n=new dt;n.position.set(0,.72,.44),n.add(B(.2,.18,.2,14206128,0,0,0,"hide")),n.add(B(.1,.08,.12,re(14206128,-.08),0,-.04,.14,"hide")),n.add(B(.05,.1,.04,14206128,-.13,.04,0,"hide")),n.add(B(.05,.1,.04,14206128,.13,.04,0,"hide")),Ae(n,0,.03,.1,.07,3811864),this.head=n,this.root.add(n),this.addTail(15261908,.62,-.4,.12,"wool"),this.quadLegs(.07,.42,3811874,.15,.24,"hide")}buildChicken(){this.root.add(B(.2,.16,.26,15921386,0,.3,0,"feather")),this.root.add(B(.16,.1,.12,15262940,0,.24,-.1,"feather"));const t=new dt;t.position.set(0,.44,.14),t.add(B(.11,.11,.11,15921386,0,0,0,"feather")),t.add(B(.04,.03,.1,14721056,0,-.02,.1,"hide")),t.add(B(.03,.08,.05,12855336,0,.1,0,"hide")),Ae(t,0,.02,.05,.04,2759184),this.head=t,this.root.add(t);const e=new dt;e.position.set(-.12,.3,0),e.add(B(.04,.1,.2,14999768,-.02,0,0,"feather"));const n=new dt;n.position.set(.12,.3,0),n.add(B(.04,.1,.2,14999768,.02,0,0,"feather")),this.wings=[e,n],this.root.add(e,n),this.bipedLegs(.035,.18,14721056,.06,"hide")}buildWolf(t){const e=t?11569496:6975090,n=t?13808778:10133668,i=t?6965800:3817026,r=t?.86:1;this.root.add(B(.28*r,.24*r,.62*r,e,0,.58*r,-.04,"fur")),this.root.add(B(.24*r,.18*r,.32*r,e,0,.54*r,.28*r,"fur")),this.root.add(B(.22*r,.1*r,.5*r,n,0,.46*r,0,"fur"));const o=B(.14*r,.16*r,.16*r,e,0,.7*r,.38*r,"fur");this.root.add(o);const a=new dt;a.position.set(0,.74*r,.5*r),a.add(B(.16*r,.14*r,.18*r,e,0,.02,0,"fur")),a.add(B(.1*r,.08*r,.16*r,i,0,-.03,.16*r,"fur")),a.add(B(.04,.03,.04,1709072,0,-.03,.25*r,"hide")),a.add(B(.04,.12,.06,e,-.08*r,.12,-.02,"fur")),a.add(B(.04,.12,.06,e,.08*r,.12,-.02,"fur")),Ae(a,0,.04,.08,.055*r,t?12886090:14205040),this.head=a,this.root.add(a),this.addTail(e,.58*r,-.4*r,t?.28:.32,"fur"),this.quadLegs(.06*r,.42*r,i,.11*r,.22*r,"fur")}buildBear(){this.root.add(B(.58,.42,.78,4863012,0,.78,-.04,"fur")),this.root.add(B(.5,.28,.4,4863012,0,.7,.32,"fur")),this.root.add(B(.46,.16,.6,re(4863012,.08),0,.56,0,"fur"));const n=new dt;n.position.set(0,.92,.58),n.add(B(.32,.26,.26,4863012,0,.02,0,"fur")),n.add(B(.18,.12,.16,6965810,0,-.06,.18,"hide")),n.add(B(.06,.04,.05,1708556,0,-.06,.28,"hide")),n.add(B(.08,.08,.05,4863012,-.14,.16,-.02,"fur")),n.add(B(.08,.08,.05,4863012,.14,.16,-.02,"fur")),Ae(n,0,.05,.12,.09,2759184),this.head=n,this.root.add(n),this.addTail(4863012,.78,-.46,.12,"fur"),this.quadLegs(.14,.48,re(4863012,-.06),.2,.28,"fur")}buildGoat(){this.root.add(we(.28,"wool","#e8e4dc",0,.72,-.02,1.05,.9,1.45)),this.root.add(we(.22,"wool","#f2eee6",0,.68,.28,1,.85,1.1));const e=new dt;e.position.set(0,.92,.48),e.add(we(.12,"hide","#d8c8b4",0,0,0,1,.9,1.15)),e.add(Sa(.04,.06,.16,"hide","#c4b49a",0,-.04,.14));const n=$r(.1,.022,"hide","#1a1a1c",-.08,.12,-.02,Math.PI*1.15);n.rotation.set(.4,.6,.8);const i=$r(.1,.022,"hide","#1a1a1c",.08,.12,-.02,Math.PI*1.15);i.rotation.set(.4,-.6,-.8),e.add(n,i),Ae(e,0,.03,.1,.06,3811864),this.head=e,this.root.add(e),this.addTail(15262940,.7,-.38,.12,"wool"),this.quadLegs(.055,.5,3814444,.12,.24,"hide")}buildLion(){this.root.add(we(.3,"fur","#c4a05a",0,.62,-.04,1.05,.85,1.7)),this.root.add(we(.24,"fur","#d4b06a",0,.58,.32,1,.8,1.15));const e=new dt;e.position.set(0,.74,.58),e.add(we(.15,"fur","#c4a05a",0,.02,0,1.05,.95,1.1)),e.add(Sa(.05,.07,.16,"hide","#a07840",0,-.04,.16)),e.add(we(.05,"fur","#c4a05a",-.1,.12,-.02)),e.add(we(.05,"fur","#c4a05a",.1,.12,-.02)),Ae(e,0,.04,.1,.06,13938762),this.head=e,this.root.add(e),this.addTail(12886106,.58,-.52,.55,"fur"),this.quadLegs(.07,.44,9071160,.13,.28,"fur")}buildRam(){this.root.add(we(.32,"wool","#b08958",0,.7,0,1.15,.95,1.4)),this.root.add(we(.26,"wool","#c4a06a",0,.5,0,1.05,.7,1.2));const e=new dt;e.position.set(0,.78,.46),e.add(we(.13,"hide","#8a6a48",0,0,0,1,.9,1.15));const n=$r(.14,.035,"hide","#3a2a18",-.12,.06,-.02,Math.PI*1.7);n.rotation.set(.2,1.1,.4);const i=$r(.14,.035,"hide","#3a2a18",.12,.06,-.02,Math.PI*1.7);i.rotation.set(.2,-1.1,-.4),e.add(n,i),Ae(e,0,.03,.1,.065,2759184),this.head=e,this.root.add(e),this.addTail(11569496,.66,-.4,.12,"wool"),this.quadLegs(.07,.46,4863012,.14,.24,"hide")}buildVulture(){this.root.add(we(.16,"feather","#2a2420",0,.36,0,1.05,.9,1.35));const t=new dt;t.position.set(0,.5,.16),t.add(we(.08,"hide","#c45a4a",0,0,0)),t.add(Sa(.015,.03,.12,"hide","#d4a020",0,-.02,.1)),Ae(t,0,.02,.06,.04,12886048),this.head=t,this.root.add(t);const e=new dt;e.position.set(-.12,.38,0),e.add(we(.08,"feather","#1a1614",-.22,0,0,3.2,.28,1.6)),e.add(we(.06,"feather","#2a221c",-.42,-.02,.04,2.2,.22,1.2));const n=new dt;n.position.set(.12,.38,0),n.add(we(.08,"feather","#1a1614",.22,0,0,3.2,.28,1.6)),n.add(we(.06,"feather","#2a221c",.42,-.02,.04,2.2,.22,1.2)),this.wings=[e,n],this.root.add(e,n),this.addTail(1709588,.32,-.22,.18,"feather"),this.bipedLegs(.03,.16,13934624,.05,"hide")}buildSnake(){const t=new dt;t.position.set(0,.12,.42),t.add(we(.07,"scale","#b08a3a",0,0,0,1.1,.8,1.3)),t.add(we(.045,"scale","#6a4a22",0,-.02,.1,1,.8,1.1)),Ae(t,0,.03,.06,.04,12886048),this.head=t,this.root.add(t);for(let n=0;n<8;n++){const i=new dt,r=.055-n*.003;i.position.set(0,.08,.28-n*.12);const o=z1(r,.08,"scale",n%2?"#6a4a22":"#b08a3a",0,0,0);o.rotation.x=Math.PI/2,i.add(o),this.snakeSegs.push(i),this.root.add(i)}const e=we(.04,"scale","#d8c48a",0,.08,-.72,1,1,1.6);this.tail=e,this.root.add(e)}buildLizard(){this.root.add(B(.22,.1,.42,6978104,0,.16,0,"scale")),this.root.add(B(.18,.05,.34,12891242,0,.11,0,"scale"));const n=new dt;n.position.set(0,.18,.28),n.add(B(.14,.08,.16,6978104,0,0,0,"scale")),n.add(B(.08,.05,.1,re(6978104,-.06),0,-.02,.12,"scale")),Ae(n,0,.03,.06,.05,13942858),this.head=n,this.root.add(n),this.addTail(6978104,.14,-.28,.36,"scale"),this.quadLegs(.04,.12,re(6978104,-.08),.12,.14,"scale")}buildRaptor(t){const e=t==="owl"?9071170:t==="hawk"?9067058:5913122,n=t==="owl"?6966830:t==="hawk"?6963748:3811352,i=t==="owl"?12886122:e,r=t==="eagle"?1.15:t==="owl"?.95:.82;this.root.add(B(.18*r,.16*r,.28*r,e,0,.34*r,0,"feather")),this.root.add(B(.14*r,.08*r,.16*r,re(e,.08),0,.28*r,-.12*r,"feather"));const o=new dt;o.position.set(0,.48*r,.12*r),o.add(B(.14*r,.13*r,.13*r,i,0,0,0,"feather")),t==="owl"?(o.add(B(.16*r,.04,.04,re(i,-.08),0,.08,0,"feather")),Ae(o,0,.02,.07,.045,14725152)):(o.add(B(.04,.03,.1,13934624,0,-.02,.1,"hide")),Ae(o,0,.02,.06,.04,12886048)),this.head=o,this.root.add(o);const a=new dt;a.position.set(-.12*r,.36*r,0),a.add(B(.28*r,.04,.18*r,n,-.14*r,0,0,"feather"));const c=new dt;c.position.set(.12*r,.36*r,0),c.add(B(.28*r,.04,.18*r,n,.14*r,0,0,"feather")),this.wings=[a,c],this.root.add(a,c),this.addTail(n,.3*r,-.2*r,.16*r,"feather"),this.bipedLegs(.03,.16*r,13934624,.05,"hide")}buildZombie(){this.root.add(B(.36,.28,.2,3820130,0,1.22,.02,"cloth")),this.root.add(B(.32,.24,.18,re(3820130,-.06),0,.98,0,"cloth")),this.root.add(B(.28,.14,.16,7178834,0,.8,0,"decay")),this.root.add(B(.16,.12,.1,5071420,.08,1.16,.1,"decay")),this.root.add(B(.1,.1,.1,7178834,0,1.38,.02,"decay"));const r=new dt;r.position.set(0,1.54,.04),r.add(B(.26,.26,.24,7178834,0,.02,0,"decay")),r.add(B(.22,.08,.16,5071420,0,-.12,.08,"decay")),r.add(B(.18,.04,.08,3811874,0,-.08,.12,"decay")),Ae(r,0,.04,.12,.07,12891274),this.head=r,this.root.add(r);const o=new dt;o.position.set(-.26,1.3,.08),o.rotation.x=-1.15,o.add(B(.11,.28,.11,3820130,0,-.1,0,"cloth")),o.add(B(.1,.24,.1,7178834,0,-.34,0,"decay")),o.add(B(.09,.08,.1,5071420,0,-.5,.02,"decay"));const a=new dt;a.position.set(.26,1.3,.08),a.rotation.x=-1.15,a.add(B(.11,.28,.11,3820130,0,-.1,0,"cloth")),a.add(B(.1,.24,.1,7178834,0,-.34,0,"decay")),a.add(B(.09,.08,.1,5071420,0,-.5,.02,"decay")),this.addLimb(o,1,.16),this.addLimb(a,-1,.16),this.bipedLegs(.13,.72,2896704,.12,"cloth")}buildSpider(){this.root.add(B(.4,.22,.46,2761244,0,.34,-.28,"chitin")),this.root.add(B(.28,.1,.34,re(2761244,.06),0,.24,-.28,"chitin")),this.root.add(B(.3,.18,.28,3813416,0,.32,.12,"chitin"));const n=new dt;n.position.set(0,.34,.34),n.add(B(.22,.14,.16,2761244,0,0,0,"chitin"));const i=Hh(16718362,{emissive:11145232,emissiveIntensity:.7},"chitin"),r=[[-.07,.04,.09],[.07,.04,.09],[-.1,.08,.07],[.1,.08,.07],[-.04,.09,.08],[.04,.09,.08],[-.11,.02,.06],[.11,.02,.06]];for(const[a,c,l]of r){const h=new Ot(new me(.022,8,8),i);h.position.set(a,c,l),n.add(h)}n.add(B(.035,.1,.035,1709072,-.05,-.08,.1,"chitin")),n.add(B(.035,.1,.035,1709072,.05,-.08,.1,"chitin")),this.head=n,this.root.add(n);const o=[.22,.08,-.08,-.24];for(let a=-1;a<=1;a+=2)for(let c=0;c<4;c++){const l=new dt;l.position.set(a*.16,.3,o[c]);const h=B(.28,.045,.045,2761244,a*.16,.02,0,"chitin"),d=new dt;d.position.set(a*.3,0,0),d.add(B(.26,.035,.035,re(2761244,-.05),a*.12,-.08,0,"chitin")),d.add(B(.03,.1,.03,1709072,a*.24,-.14,0,"chitin")),l.add(h),l.add(d),this.spiderLegs.push(l),this.root.add(l)}}buildRaider(){this.root.add(B(.32,.28,.18,3820088,0,1.16,0,"cloth")),this.root.add(B(.28,.2,.16,re(3820088,-.05),0,.94,0,"cloth")),this.root.add(B(.22,.12,.14,14209216,0,.78,0,"hide"));const n=new dt;n.position.set(0,1.48,0),n.add(B(.24,.24,.22,14209216,0,0,0,"hide")),n.add(B(.18,.06,.1,re(14209216,-.08),0,-.1,.08,"hide")),Ae(n,0,.03,.11,.06,1708556),this.head=n,this.root.add(n);const i=new dt;i.position.set(-.24,1.26,0),i.add(B(.08,.26,.08,14209216,0,-.12,0,"hide")),i.add(B(.07,.22,.07,re(14209216,-.05),0,-.34,0,"hide"));const r=new dt;r.position.set(.24,1.26,.08),r.add(B(.08,.24,.08,14209216,0,-.1,0,"hide")),r.add(B(.07,.2,.07,re(14209216,-.05),0,-.3,.04,"hide")),r.add(B(.04,.5,.04,7031336,.08,-.1,.18,"bark")),this.addLimb(i,1,.45),this.addLimb(r,-1,.25),this.bipedLegs(.1,.72,14209216,.1,"hide")}buildBomber(){this.glow=Hh(4164154,{emissive:1127185},"hide");const e=new Ot(new me(.22,12,10),this.glow);e.scale.set(1.05,.9,.8),e.position.set(0,1.02,0),e.castShadow=!0,this.root.add(e);const n=new Ot(new me(.18,12,10),this.glow);n.scale.set(1.05,.85,.8),n.position.set(0,.72,.02),this.root.add(n);const i=new dt;i.position.set(0,1.34,.02);const r=new Ot(new me(.15,12,10),this.glow);i.add(r),Ae(i,0,.03,.13,.07,1708556),i.add(B(.14,.05,.04,1710618,0,-.08,.13,"hide")),this.head=i,this.root.add(i),this.quadLegs(.1,.5,re(4164154,-.1),.14,.12,"hide")}quadLegs(t,e,n,i,r,o="hide"){const a=(c,l,h)=>{const d=new dt;d.position.set(c,e,l),d.add(B(t,e*.55,t,n,0,-e*.28,0,o)),d.add(B(t*.85,e*.5,t*.85,re(n,-.05),0,-e*.72,.01,o)),d.add(B(t*1.05,e*.12,t*1.2,re(n,-.12),0,-e+.02,.03,o)),this.addLimb(d,h,.55)};a(-i,r,1),a(i,r,-1),a(-i,-r,-1),a(i,-r,1)}bipedLegs(t,e,n,i,r="hide"){const o=(a,c)=>{const l=new dt;l.position.set(a,e,0),l.add(B(t,e*.52,t,n,0,-e*.26,0,r)),l.add(B(t*.9,e*.46,t*.9,re(n,-.04),0,-e*.72,.01,r)),l.add(B(t*1.05,e*.1,t*1.25,re(n,-.1),0,-e+.02,.04,r)),this.addLimb(l,c,.6)};o(-i,1),o(i,-1)}}const H1={zombie:{hp:55,height:1.75,radius:.32,headY:1.5},spider:{hp:32,height:.7,radius:.42,headY:.42},raider:{hp:40,height:1.75,radius:.3,headY:1.5},bomber:{hp:35,height:1.55,radius:.32,headY:1.35},deer:{hp:24,height:1.4,radius:.32,headY:1.25},boar:{hp:28,height:.95,radius:.34,headY:.7},sheep:{hp:20,height:1.05,radius:.32,headY:.8},chicken:{hp:8,height:.55,radius:.18,headY:.45},wolf:{hp:26,height:.95,radius:.3,headY:.74},bear:{hp:48,height:1.25,radius:.42,headY:.95},coyote:{hp:18,height:.82,radius:.26,headY:.64},rattlesnake:{hp:12,height:.28,radius:.22,headY:.16},lizard:{hp:14,height:.32,radius:.22,headY:.2},eagle:{hp:16,height:.7,radius:.24,headY:.52},hawk:{hp:12,height:.58,radius:.2,headY:.44},owl:{hp:12,height:.58,radius:.2,headY:.46},goat:{hp:22,height:1.15,radius:.3,headY:.95},lion:{hp:36,height:1.05,radius:.34,headY:.78},ram:{hp:26,height:1.1,radius:.34,headY:.82},vulture:{hp:14,height:.72,radius:.26,headY:.52},warden:{hp:420,height:2.35,radius:.55,headY:2.05},colossus:{hp:460,height:2.45,radius:.58,headY:2.15}};function Gh(s,t,e){let n=null,i=1/0;for(const r of e){const o=Math.hypot(r.x-s,r.z-t);o<i&&(i=o,n=r)}return n}function G1(s,t,e,n,i,r,o){const a=i-t,c=r-e,l=o-n,h=Math.hypot(a,c,l),d=s.raycast(t,e,n,a,c,l,h);return!d||d.dist>h-.4}function V1(s,t,e,n,i,r,o,a){if(s.mood==="dead")return null;const c=s.x-s.radius,l=s.x+s.radius,h=s.y,d=s.y+s.height,u=s.z-s.radius,f=s.z+s.radius;let g=0,_=a;const m=[[t,i,c,l],[e,r,h,d],[n,o,u,f]];for(const[S,T,v,R]of m)if(Math.abs(T)<1e-8){if(S<v||S>R)return null}else{let C=(v-S)/T,A=(R-S)/T;if(C>A&&([C,A]=[A,C]),g=Math.max(g,C),_=Math.min(_,A),g>_)return null}const p=e+r*g;return{dist:g,headshot:p>=s.y+s.headY*.82}}class W1{constructor(){E(this,"mobs",[]);E(this,"group",new dt);E(this,"nextId",1);E(this,"enabled",!0);E(this,"liveChunks",new Set);E(this,"bossSites",new Set)}clear(){for(const t of this.mobs)this.group.remove(t.root);this.mobs=[]}spawnWorld(t,e){this.clear(),this.liveChunks.clear(),this.bossSites.clear(),this.enabled&&this.stream(t,0,0)}stream(t,e,n){if(!this.enabled)return;const i=Math.floor(e/ve),r=Math.floor(n/ve);for(let a=-3;a<=3;a++)for(let c=-3;c<=3;c++)this.ensureChunkWildlife(t,i+c,r+a);this.ensureBosses(t,e,n);const o=os*ve+24;for(let a=this.mobs.length-1;a>=0;a--){const c=this.mobs[a];c.kind==="warden"||c.kind==="colossus"||c.hostile&&c.mood!=="dead"||Math.hypot(c.x-e,c.z-n)<=o||(this.group.remove(c.root),this.mobs.splice(a,1))}for(const a of[...this.liveChunks]){const[c,l]=a.split(",").map(Number);Math.max(Math.abs(c-i),Math.abs(l-r))>os&&this.liveChunks.delete(a)}}ensureChunkWildlife(t,e,n){const i=`${e},${n}`;if(this.liveChunks.has(i))return;this.liveChunks.add(i);const r=e*ve+32,o=n*ve+32,a=Qs(r,o,t.seed),c=a==="mountain"?["goat","lion","ram","vulture","goat"]:a==="desert"?["coyote","rattlesnake","lizard","hawk","owl"]:["deer","boar","sheep","chicken","wolf","bear","eagle"],l=a==="desert"?2:3;for(let h=0;h<l;h++){const d=c[(Math.abs(e*13+n*7+h*3)+t.seed)%c.length],u=Fs(t,r-18+(h*11+e)%36,o-18+(h*17+n)%36),f=new es(this.nextId++,d);f.spawn(u.x,u.y,u.z,e*31+n),this.mobs.push(f),this.group.add(f.root)}}ensureBosses(t,e,n){const r=Math.floor(e/320),o=Math.floor(n/320);for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){const l=(r+c)*320+160,h=(o+a)*320+160,d=Qs(l,h,t.seed),u=`${d}:${r+c},${o+a}`;if(!this.bossSites.has(u)){if(d==="forest"){this.bossSites.add(u);const f=Fs(t,l,h),g=new es(this.nextId++,"warden");g.spawn(f.x,f.y,f.z,30),this.mobs.push(g),this.group.add(g.root)}else if(d==="desert"){this.bossSites.add(u);const f=Fs(t,l,h),g=new es(this.nextId++,"colossus");g.spawn(f.x,f.y,f.z,31),this.mobs.push(g),this.group.add(g.root)}}}}boss(t){return this.mobs.find(e=>e.kind===t&&e.mood!=="dead")}spawnNightHostiles(t,e,n,i=0,r=0){if(!this.enabled)return;const o=n?[["zombie",3],["spider",3],["raider",2],["bomber",1]]:[["zombie",2+e],["spider",1+Math.floor(e/2)],["raider",1+Math.floor(e/2)],["bomber",e>=2?1:0]];for(const[a,c]of o)for(let l=0;l<c;l++){const h=l/Math.max(1,c)*Math.PI*2+e,d=Fs(t,i+Math.cos(h)*(18+l*2),r+Math.sin(h)*(18+l*2)),u=new es(this.nextId++,a);u.spawn(d.x,d.y,d.z,20+e),u.mood=n?"patrol":"chase",this.mobs.push(u),this.group.add(u.root)}}burnHostiles(){let t=0;for(const e of this.mobs)!e.hostile||e.mood==="dead"||e.kind==="warden"||e.kind==="colossus"||(e.hp=0,e.mood="dead",e.root.visible=!1,t+=1);return t}spawnWave(t,e,n=0,i=0){const r=[["zombie",2+e],["spider",1+Math.floor(e/2)],["raider",1+Math.floor(e/2)],["bomber",e>=2?1+Math.floor(e/3):0]];for(const[o,a]of r)for(let c=0;c<a;c++){const l=c/Math.max(1,a)*Math.PI*2,h=Fs(t,n+Math.cos(l)*22,i+Math.sin(l)*22),d=new es(this.nextId++,o);d.spawn(h.x,h.y,h.z,20+e),d.mood="chase",this.mobs.push(d),this.group.add(d.root)}}hear(t,e,n){for(const i of this.mobs)i.hear(t,e,n)}update(t,e,n,i){for(const r of this.mobs)r.update(t,e,n,i,this.mobs)}livingHostiles(){return this.mobs.filter(t=>t.hostile&&t.mood!=="dead"&&t.kind!=="warden"&&t.kind!=="colossus").length}snapshot(){return this.mobs.map(t=>t.serialize())}applySnapshot(t){const e=new Map(this.mobs.map(n=>[n.id,n]));for(const n of t){let i=e.get(n.id);i||(i=new es(n.id,n.kind),this.mobs.push(i),this.group.add(i.root)),i.applyNet(n)}}}function Fs(s,t,e){for(let n=0;n<12;n++){const i=t+n,r=e+n*3%7,o=s.surfaceY(i,r);if(o>2&&s.terrain.slope(i,r)<.8)return{x:i+.5,y:o,z:r+.5}}return{x:t+.5,y:s.surfaceY(t,e),z:e+.5}}class X1{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){const t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){const t=[];for(const e of this._parts)t.push(e);return $1(t).buffer}}function $1(s){let t=0;for(const i of s)t+=i.byteLength;const e=new Uint8Array(t);let n=0;for(const i of s){const r=new Uint8Array(i.buffer,i.byteOffset,i.byteLength);e.set(r,n),n+=i.byteLength}return e}function su(s){return new q1(s).unpack()}function ru(s){const t=new Y1,e=t.pack(s);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}class q1{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){const t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){const t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){const t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){const t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){const t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){const t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){const t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){const t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);const e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){const e=this.read(t);let n=0,i="",r,o;for(;n<t;)r=e[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(o=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),i+=String.fromCodePoint(o);return this.index+=t,i}unpack_array(t){const e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){const e={};for(let n=0;n<t;n++){const i=this.unpack();e[i]=this.unpack()}return e}unpack_float(){const t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,i=t&8388607|8388608;return(e===0?1:-1)*i*2**(n-23)}unpack_double(){const t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,i=(t>>20&2047)-1023,o=(t&1048575|1048576)*2**(i-20)+e*2**(i-52);return(n===0?1:-1)*o}read(t){const e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}}class Y1{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{const e=t.constructor;if(t instanceof Array){const n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){const n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){const n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){const e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){const e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){const e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");const n=i=>{if(i<e){const r=this.pack(t[i]);return r instanceof Promise?r.then(()=>n(i+1)):n(i+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);const n=Math.floor(Math.log(t)/Math.LN2),i=t/2**n-1,r=Math.floor(i*2**52),o=2**32,a=e<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(t){const e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const i=r=>{if(r<e.length){const o=e[r];if(t.hasOwnProperty(o)){this.pack(o);const a=this.pack(t[o]);if(a instanceof Promise)return a.then(()=>i(r+1))}return i(r+1)}};return i(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){const e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){const e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){const e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new X1,this._textEncoder=new TextEncoder}}let ou=!0,au=!0;function $s(s,t,e){const n=s.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Ii(s,t,e){if(!s.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){tl("Unable to polyfill events");return}const i=s.RTCPeerConnection.prototype,r=i.addEventListener;i.addEventListener=function(a,c){if(a!==t)return r.apply(this,arguments);const l=h=>{const d=e(h);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[a,l])};const o=i.removeEventListener;i.removeEventListener=function(a,c){if(a!==t||!this._eventMap||!this._eventMap[t])return o.apply(this,arguments);if(!this._eventMap[t].has(c))return o.apply(this,arguments);const l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(i,"on"+t,{get(){return this["_on"+t]},set(a){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),a&&this.addEventListener(t,this["_on"+t]=a)},enumerable:!0,configurable:!0})}function j1(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(ou=s,s?"adapter.js logging disabled":"adapter.js logging enabled")}function J1(s){return typeof s!="boolean"?new Error("Argument type: "+typeof s+". Please use a boolean."):(au=!s,"adapter.js deprecation warnings "+(s?"disabled":"enabled"))}function tl(){if(typeof window=="object"){if(ou)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function el(s,t){au&&console.warn(s+" is deprecated, please use "+t+" instead.")}function K1(s){const t={browser:null,version:null};if(typeof s>"u"||!s.navigator||!s.navigator.userAgent)return t.browser="Not a browser.",t;const{navigator:e}=s;if(e.userAgentData&&e.userAgentData.brands){const n=e.userAgentData.brands.find(i=>i.brand==="Chromium");if(n){const i=parseInt(n.version,10);if(i>=90)return{browser:"chrome",version:i}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt($s(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||s.isSecureContext===!1&&s.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt($s(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(s.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt($s(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=s.RTCRtpTransceiver&&"currentDirection"in s.RTCRtpTransceiver.prototype,t._safariVersion=$s(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Vh(s){return Object.prototype.toString.call(s)==="[object Object]"}function cu(s){return Vh(s)?Object.keys(s).reduce(function(t,e){const n=Vh(s[e]),i=n?cu(s[e]):s[e],r=n&&!Object.keys(i).length;return i===void 0||r?t:Object.assign(t,{[e]:i})},{}):s}function _c(s,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?_c(s,s.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(i=>{_c(s,s.get(i),e)})}))}function Wh(s,t,e){const n=e?"outbound-rtp":"inbound-rtp",i=new Map;if(t===null)return i;const r=[];return s.forEach(o=>{o.type==="track"&&o.trackIdentifier===t.id&&r.push(o)}),r.forEach(o=>{s.forEach(a=>{a.type===n&&a.trackId===o.id&&_c(s,a,i)})}),i}const Xh=tl;function lu(s,t){if(t.version>=64)return;const e=s&&s.navigator;if(!e.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const d=function(u,f){return u?u+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let u={};typeof h.ideal=="number"?(u[d("min",l)]=h.ideal,c.optional.push(u),u={},u[d("max",l)]=h.ideal,c.optional.push(u)):(u[d("",l)]=h.ideal,c.optional.push(u))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=h.exact):["min","max"].forEach(u=>{h[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(u,l)]=h[u])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},i=function(a,c){if(t.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(h,d,u){d in h&&!(u in h)&&(h[u]=h[d],delete h[d])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return e.mediaDevices.enumerateDevices().then(u=>{u=u.filter(g=>g.kind==="videoinput");let f=u.find(g=>d.some(_=>g.label.toLowerCase().includes(_)));return!f&&u.length&&d.includes("back")&&(f=u[u.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),Xh("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Xh("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return t.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){i(a,h=>{e.webkitGetUserMedia(h,c,d=>{l&&l(r(d))})})};if(e.getUserMedia=o.bind(e),e.mediaDevices.getUserMedia){const a=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return i(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function hu(s){s.MediaStream=s.MediaStream||s.webkitMediaStream}function du(s,t){if(!(t.version>102))if(typeof s=="object"&&s.RTCPeerConnection&&!("ontrack"in s.RTCPeerConnection.prototype)){Object.defineProperty(s.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const e=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=i=>{i.stream.addEventListener("addtrack",r=>{let o;s.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[i.stream],this.dispatchEvent(a)}),i.stream.getTracks().forEach(r=>{let o;s.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[i.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Ii(s,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function uu(s){if(typeof s=="object"&&s.RTCPeerConnection&&!("getSenders"in s.RTCPeerConnection.prototype)&&"createDTMFSender"in s.RTCPeerConnection.prototype){const t=function(i,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=i.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:i}};if(!s.RTCPeerConnection.prototype.getSenders){s.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const i=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(a,c){let l=i.apply(this,arguments);return l||(l=t(this,a),this._senders.push(l)),l};const r=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const e=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(t(this,o))})};const n=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof s=="object"&&s.RTCPeerConnection&&"getSenders"in s.RTCPeerConnection.prototype&&"createDTMFSender"in s.RTCPeerConnection.prototype&&s.RTCRtpSender&&!("dtmf"in s.RTCRtpSender.prototype)){const t=s.RTCPeerConnection.prototype.getSenders;s.RTCPeerConnection.prototype.getSenders=function(){const n=t.apply(this,[]);return n.forEach(i=>i._pc=this),n},Object.defineProperty(s.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function fu(s,t){if(t.version>=67||!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender&&s.RTCRtpReceiver))return;if(!("getStats"in s.RTCRtpSender.prototype)){const n=s.RTCPeerConnection.prototype.getSenders;n&&(s.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const i=s.RTCPeerConnection.prototype.addTrack;i&&(s.RTCPeerConnection.prototype.addTrack=function(){const o=i.apply(this,arguments);return o._pc=this,o}),s.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Wh(a,o.track,!0))}}if(!("getStats"in s.RTCRtpReceiver.prototype)){const n=s.RTCPeerConnection.prototype.getReceivers;n&&(s.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ii(s,"track",i=>(i.receiver._pc=i.srcElement,i)),s.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>Wh(o,r.track,!1))}}if(!("getStats"in s.RTCRtpSender.prototype&&"getStats"in s.RTCRtpReceiver.prototype))return;const e=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof s.MediaStreamTrack){const i=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===i&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===i&&(o?a=!0:o=c),c.track===i)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function pu(s){s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const t=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=t.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const e=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();e.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const i=s.RTCPeerConnection.prototype.removeTrack;s.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),i.apply(this,arguments)}}function mu(s,t){if(!s.RTCPeerConnection)return;if(s.RTCPeerConnection.prototype.addTrack&&t.version>=65)return pu(s);const e=s.RTCPeerConnection.prototype.getLocalStreams;s.RTCPeerConnection.prototype.getLocalStreams=function(){const h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(d=>this._reverseStreams[d.id])};const n=s.RTCPeerConnection.prototype.addStream;s.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(d=>{if(this.getSenders().find(f=>f.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const d=new s.MediaStream(h.getTracks());this._streams[h.id]=d,this._reverseStreams[d.id]=h,h=d}n.apply(this,[h])};const i=s.RTCPeerConnection.prototype.removeStream;s.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},i.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},s.RTCPeerConnection.prototype.addTrack=function(h,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const g=this._streams[d.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new s.MediaStream([h]);this._streams[d.id]=_,this._reverseStreams[_.id]=d,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],g=l._streams[f.id];d=d.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:d})}function o(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],g=l._streams[f.id];d=d.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){const h=s.RTCPeerConnection.prototype[l],d={[l](){const u=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{const _=r(this,g);u[0].apply(null,[_])},g=>{u[1]&&u[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};s.RTCPeerConnection.prototype[l]=d[l]});const a=s.RTCPeerConnection.prototype.setLocalDescription;s.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(s.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(s.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),s.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(_=>h.track===_)&&(u=this._streams[f])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function vc(s,t){!s.RTCPeerConnection&&s.webkitRTCPeerConnection&&(s.RTCPeerConnection=s.webkitRTCPeerConnection),s.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=s.RTCPeerConnection.prototype[e],i={[e](){return arguments[0]=new(e==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};s.RTCPeerConnection.prototype[e]=i[e]})}function gu(s,t){t.version>102||Ii(s,"negotiationneeded",e=>{const n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}const $h=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:gu,shimAddTrackRemoveTrack:mu,shimAddTrackRemoveTrackWithNative:pu,shimGetSendersWithDtmf:uu,shimGetUserMedia:lu,shimMediaStream:hu,shimOnTrack:du,shimPeerConnection:vc,shimSenderReceiverGetStats:fu},Symbol.toStringTag,{value:"Module"}));function _u(s,t){const e=s&&s.navigator;if(!e.mediaDevices)return;const n=s&&s.MediaStreamTrack;if(e.getUserMedia=function(i,r,o){el("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(i).then(r,o)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){const i=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),i(o.audio,"autoGainControl","mozAutoGainControl"),i(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return i(a,"mozAutoGainControl","autoGainControl"),i(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),i(a,"autoGainControl","mozAutoGainControl"),i(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Z1(s,t){s.navigator.mediaDevices&&(s.navigator.mediaDevices&&"getDisplayMedia"in s.navigator.mediaDevices||(s.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const i=new DOMException("getDisplayMedia without video constraints is undefined");return i.name="NotFoundError",i.code=8,Promise.reject(i)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,s.navigator.mediaDevices.getUserMedia(n)}))}function vu(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function yc(s,t){typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||(!s.RTCPeerConnection&&s.mozRTCPeerConnection&&(s.RTCPeerConnection=s.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=s.RTCPeerConnection.prototype[e],i={[e](){return arguments[0]=new(e==="addIceCandidate"?s.RTCIceCandidate:s.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};s.RTCPeerConnection.prototype[e]=i[e]}))}function yu(s,t){if(typeof s!="object"||!(s.RTCPeerConnection||s.mozRTCPeerConnection)||t.version>=151)return;const e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=s.RTCPeerConnection.prototype.getStats;s.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!o)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,d)=>{c.set(d,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(o,a)}}function xu(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpSender.prototype)return;const t=s.RTCPeerConnection.prototype.getSenders;t&&(s.RTCPeerConnection.prototype.getSenders=function(){const i=t.apply(this,[]);return i.forEach(r=>r._pc=this),i});const e=s.RTCPeerConnection.prototype.addTrack;e&&(s.RTCPeerConnection.prototype.addTrack=function(){const i=e.apply(this,arguments);return i._pc=this,i}),s.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Mu(s){if(!(typeof s=="object"&&s.RTCPeerConnection&&s.RTCRtpSender)||s.RTCRtpSender&&"getStats"in s.RTCRtpReceiver.prototype)return;const t=s.RTCPeerConnection.prototype.getReceivers;t&&(s.RTCPeerConnection.prototype.getReceivers=function(){const n=t.apply(this,[]);return n.forEach(i=>i._pc=this),n}),Ii(s,"track",e=>(e.receiver._pc=e.srcElement,e)),s.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Su(s){!s.RTCPeerConnection||"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(e){el("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function bu(s){s.DataChannel&&!s.RTCDataChannel&&(s.RTCDataChannel=s.DataChannel)}function Tu(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;const e=s.RTCPeerConnection.prototype.addTransceiver;e&&(s.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let i=arguments[1]&&arguments[1].sendEncodings;i===void 0&&(i=[]),i=[...i];const r=i.length>0;r&&i.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=e.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=i,a.sendEncodings=i,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Eu(s,t){if(!(typeof s=="object"&&s.RTCRtpSender)||t.version>=110)return;const e=s.RTCRtpSender.prototype.getParameters;e&&(s.RTCRtpSender.prototype.getParameters=function(){const i=e.apply(this,arguments);return"encodings"in i||(i.encodings=[].concat(this.sendEncodings||[{}])),i})}function wu(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;const e=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function Cu(s,t){if(!(typeof s=="object"&&s.RTCPeerConnection)||t.version>=110)return;const e=s.RTCPeerConnection.prototype.createAnswer;s.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}const qh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:Tu,shimCreateAnswer:Cu,shimCreateOffer:wu,shimGetDisplayMedia:Z1,shimGetParameters:Eu,shimGetStats:yu,shimGetUserMedia:_u,shimOnTrack:vu,shimPeerConnection:yc,shimRTCDataChannel:bu,shimReceiverGetStats:Mu,shimRemoveStream:Su,shimSenderGetStats:xu},Symbol.toStringTag,{value:"Module"}));function Au(s){if(!(typeof s!="object"||!s.RTCPeerConnection)){if("getLocalStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in s.RTCPeerConnection.prototype)){const t=s.RTCPeerConnection.prototype.addTrack;s.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(i=>t.call(this,i,n)),n.getVideoTracks().forEach(i=>t.call(this,i,n))},s.RTCPeerConnection.prototype.addTrack=function(n,...i){return i&&i.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);const i=e.getTracks();this.getSenders().forEach(r=>{i.includes(r.track)&&this.removeTrack(r)})})}}function Ru(s){if(!(typeof s!="object"||!s.RTCPeerConnection)&&("getRemoteStreams"in s.RTCPeerConnection.prototype||(s.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in s.RTCPeerConnection.prototype))){Object.defineProperty(s.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(i=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(i))return;this._remoteStreams.push(i);const r=new Event("addstream");r.stream=i,this.dispatchEvent(r)})})}});const t=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(i){i.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),t.apply(n,arguments)}}}function Pu(s){if(typeof s!="object"||!s.RTCPeerConnection)return;const t=s.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,i=t.setLocalDescription,r=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=e.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u},t.createAnswer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=n.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u};let a=function(c,l,h){const d=i.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d};t.setLocalDescription=a,a=function(c,l,h){const d=r.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},t.setRemoteDescription=a,a=function(c,l,h){const d=o.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},t.addIceCandidate=a}function Lu(s){const t=s&&s.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){const e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=i=>n(Du(i))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=(function(n,i,r){t.mediaDevices.getUserMedia(n).then(i,r)}).bind(t))}function Du(s){return s&&s.video!==void 0?Object.assign({},s,{video:cu(s.video)}):s}function Iu(s){if(!s.RTCPeerConnection)return;const t=s.RTCPeerConnection;s.RTCPeerConnection=function(n,i){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(el("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new t(n,i)},s.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(s.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function ku(s){typeof s=="object"&&s.RTCTrackEvent&&"receiver"in s.RTCTrackEvent.prototype&&!("transceiver"in s.RTCTrackEvent.prototype)&&Object.defineProperty(s.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Uu(s){const t=s.RTCPeerConnection.prototype.createOffer;s.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const i=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&i?i.direction==="sendrecv"?i.setDirection?i.setDirection("sendonly"):i.direction="sendonly":i.direction==="recvonly"&&(i.setDirection?i.setDirection("inactive"):i.direction="inactive"):n.offerToReceiveAudio===!0&&!i&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function Nu(s){typeof s!="object"||s.AudioContext||(s.AudioContext=s.webkitAudioContext)}const Yh=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:Nu,shimCallbacksAPI:Pu,shimConstraints:Du,shimCreateOfferLegacy:Uu,shimGetUserMedia:Lu,shimLocalStreamsAPI:Au,shimRTCIceServerUrls:Iu,shimRemoteStreamsAPI:Ru,shimTrackEventTransceiver:ku},Symbol.toStringTag,{value:"Module"}));function Q1(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var ba={exports:{}},jh;function tx(){return jh||(jh=1,(function(s){const t={};t.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},t.localCName=t.generateIdentifier(),t.splitLines=function(e){return e.trim().split(`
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
`},t.getDirection=function(e,n){const i=t.splitLines(e);for(let r=0;r<i.length;r++)switch(i[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return i[r].substring(2)}return n?t.getDirection(n):"sendrecv"},t.getKind=function(e){return t.splitLines(e)[0].split(" ")[0].substring(2)},t.isRejected=function(e){return e.split(" ",2)[1]==="0"},t.parseMLine=function(e){const i=t.splitLines(e)[0].substring(2).split(" ");return{kind:i[0],port:parseInt(i[1],10),protocol:i[2],fmt:i.slice(3).join(" ")}},t.parseOLine=function(e){const i=t.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:i[0],sessionId:i[1],sessionVersion:parseInt(i[2],10),netType:i[3],addressType:i[4],address:i[5]}},t.isValidSDP=function(e){if(typeof e!="string"||e.length===0)return!1;const n=t.splitLines(e);for(let i=0;i<n.length;i++)if(n[i].length<2||n[i].charAt(1)!=="=")return!1;return!0},s.exports=t})(ba)),ba.exports}var Ou=tx();const ds=Q1(Ou),ex=of({__proto__:null,default:ds},[Ou]);function no(s){if(!s.RTCIceCandidate||s.RTCIceCandidate&&"foundation"in s.RTCIceCandidate.prototype)return;const t=s.RTCIceCandidate;s.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const i=new t(n),r=ds.parseCandidate(n.candidate);for(const o in r)o in i||Object.defineProperty(i,o,{value:r[o]});return i.toJSON=function(){return{candidate:i.candidate,sdpMid:i.sdpMid,sdpMLineIndex:i.sdpMLineIndex,usernameFragment:i.usernameFragment}},i}return new t(n)},s.RTCIceCandidate.prototype=t.prototype,Ii(s,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new s.RTCIceCandidate(e.candidate),writable:"false"}),e))}function xc(s){!s.RTCIceCandidate||s.RTCIceCandidate&&"relayProtocol"in s.RTCIceCandidate.prototype||Ii(s,"icecandidate",t=>{if(t.candidate){const e=ds.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function io(s,t){if(!s.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in s.RTCPeerConnection.prototype||Object.defineProperty(s.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const e=function(a){if(!a||!a.sdp)return!1;const c=ds.splitSections(a.sdp);return c.shift(),c.some(l=>{const h=ds.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},i=function(a){let c=65536;return t.browser==="firefox"&&(t.version<57?a===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);const h=ds.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){const c=n(arguments[0]),l=i(c),h=r(arguments[0],c);let d;l===0&&h===0?d=Number.POSITIVE_INFINITY:l===0||h===0?d=Math.max(l,h):d=Math.min(l,h);const u={};Object.defineProperty(u,"maxMessageSize",{get(){return d}}),this._sctp=u}return o.apply(this,arguments)}}function so(s,t){if(!(s.RTCPeerConnection&&"createDataChannel"in s.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(i,r){const o=i.send;i.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(i.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(i,arguments)}}const n=s.RTCPeerConnection.prototype.createDataChannel;s.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return e(r,this),r},Ii(s,"datachannel",i=>(e(i.channel,i.target),i))}function Mc(s){if(!s.RTCPeerConnection||"connectionState"in s.RTCPeerConnection.prototype)return;const t=s.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{const n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=i=>{const r=i.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",i);r.dispatchEvent(o)}return i},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Sc(s,t){if(!s.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;const e=s.RTCPeerConnection.prototype.setRemoteDescription;s.RTCPeerConnection.prototype.setRemoteDescription=function(i){if(i&&i.sdp&&i.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=i.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);s.RTCSessionDescription&&i instanceof s.RTCSessionDescription?arguments[0]=new s.RTCSessionDescription({type:i.type,sdp:r}):i.sdp=r}return e.apply(this,arguments)}}function ro(s,t){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;const e=s.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(s.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function oo(s,t){if(!(s.RTCPeerConnection&&s.RTCPeerConnection.prototype))return;const e=s.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(s.RTCPeerConnection.prototype.setLocalDescription=function(){let i=arguments[0]||{};if(typeof i!="object"||i.type&&i.sdp)return e.apply(this,arguments);if(i={type:i.type,sdp:i.sdp},!i.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":i.type="offer";break;default:i.type="answer";break}return i.sdp||i.type!=="offer"&&i.type!=="answer"?e.apply(this,[i]):(i.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>e.apply(this,[o]))})}const nx=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Sc,shimAddIceCandidateNullOrEmpty:ro,shimConnectionState:Mc,shimMaxMessageSize:io,shimParameterlessSetLocalDescription:oo,shimRTCIceCandidate:no,shimRTCIceCandidateRelayProtocol:xc,shimSendThrowTypeError:so},Symbol.toStringTag,{value:"Module"}));function ix({window:s}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const e=tl,n=K1(s),i={browserDetails:n,commonShim:nx,extractVersion:$s,disableLog:j1,disableWarnings:J1,sdp:ex};switch(n.browser){case"chrome":if(!$h||!vc||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),i;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),i;e("adapter.js shimming chrome."),i.browserShim=$h,ro(s,n),oo(s),lu(s,n),hu(s),vc(s,n),du(s,n),mu(s,n),uu(s),fu(s,n),gu(s,n),no(s),xc(s),Mc(s),io(s,n),so(s,n),Sc(s,n);break;case"firefox":if(!qh||!yc||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),i;e("adapter.js shimming firefox."),i.browserShim=qh,ro(s,n),oo(s),_u(s,n),yc(s,n),yu(s,n),vu(s),Su(s),xu(s),Mu(s),bu(s),Tu(s,n),Eu(s,n),wu(s,n),Cu(s,n),no(s),Mc(s),io(s,n),so(s,n);break;case"safari":if(!Yh||!t.shimSafari)return e("Safari shim is not included in this adapter release."),i;e("adapter.js shimming safari."),i.browserShim=Yh,ro(s,n),oo(s),Iu(s),Uu(s),Pu(s),Au(s),Ru(s),ku(s),Lu(s),Nu(s),no(s),xc(s),io(s,n),so(s,n),Sc(s,n);break;default:e("Unsupported browser!");break}return i}const Jh=ix({window:typeof window>"u"?void 0:window});function ki(s,t,e,n){Object.defineProperty(s,t,{get:e,set:n,enumerable:!0,configurable:!0})}class Fu{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{const e=[],n=t.byteLength,i=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=t.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:i};e.push(l),o=a,r++}return this._dataCount++,e}}}function sx(s){let t=0;for(const i of s)t+=i.byteLength;const e=new Uint8Array(t);let n=0;for(const i of s)e.set(i,n),n+=i.byteLength;return e}const Ta=Jh.default||Jh,zs=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const s=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(s)?s==="chrome"?t>=this.minChromeVersion:s==="firefox"?t>=this.minFirefoxVersion:s==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return Ta.browserDetails.browser}getVersion(){return Ta.browserDetails.version||0}isUnifiedPlanSupported(){const s=this.getBrowser(),t=Ta.browserDetails.version||0;if(s==="chrome"&&t<this.minChromeVersion)return!1;if(s==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},rx=s=>!s||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(s),zu=()=>Math.random().toString(36).slice(2),Kh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class ox extends Fu{noop(){}blobToArrayBuffer(t,e){const n=new FileReader;return n.onload=function(i){i.target&&e(i.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Kh,this.browser=zs.getBrowser(),this.browserVersion=zs.getVersion(),this.pack=ru,this.unpack=su,this.supports=(function(){const e={browser:zs.isBrowserSupported(),webRTC:zs.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(Kh),e.audioVideo=!0;let i;try{i=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!i.ordered;try{i.binaryType="blob",e.binaryBlob=!zs.isIOS}catch{}}catch{}finally{i&&i.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=rx,this.randomToken=zu}}const tn=new ox,ax="PeerJS: ";class cx{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){const n=[ax,...e];for(const i in n)n[i]instanceof Error&&(n[i]="("+n[i].name+") "+n[i].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var Mt=new cx,nl={},lx=Object.prototype.hasOwnProperty,Je="~";function er(){}Object.create&&(er.prototype=Object.create(null),new er().__proto__||(Je=!1));function hx(s,t,e){this.fn=s,this.context=t,this.once=e||!1}function Bu(s,t,e,n,i){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new hx(e,n||s,i),o=Je?Je+t:t;return s._events[o]?s._events[o].fn?s._events[o]=[s._events[o],r]:s._events[o].push(r):(s._events[o]=r,s._eventsCount++),s}function ao(s,t){--s._eventsCount===0?s._events=new er:delete s._events[t]}function Xe(){this._events=new er,this._eventsCount=0}Xe.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)lx.call(e,n)&&t.push(Je?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};Xe.prototype.listeners=function(t){var e=Je?Je+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var i=0,r=n.length,o=new Array(r);i<r;i++)o[i]=n[i].fn;return o};Xe.prototype.listenerCount=function(t){var e=Je?Je+t:t,n=this._events[e];return n?n.fn?1:n.length:0};Xe.prototype.emit=function(t,e,n,i,r,o){var a=Je?Je+t:t;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,d;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,i),!0;case 5:return c.fn.call(c.context,e,n,i,r),!0;case 6:return c.fn.call(c.context,e,n,i,r,o),!0}for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c.fn.apply(c.context,h)}else{var u=c.length,f;for(d=0;d<u;d++)switch(c[d].once&&this.removeListener(t,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,e);break;case 3:c[d].fn.call(c[d].context,e,n);break;case 4:c[d].fn.call(c[d].context,e,n,i);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[d].fn.apply(c[d].context,h)}}return!0};Xe.prototype.on=function(t,e,n){return Bu(this,t,e,n,!1)};Xe.prototype.once=function(t,e,n){return Bu(this,t,e,n,!0)};Xe.prototype.removeListener=function(t,e,n,i){var r=Je?Je+t:t;if(!this._events[r])return this;if(!e)return ao(this,r),this;var o=this._events[r];if(o.fn)o.fn===e&&(!i||o.once)&&(!n||o.context===n)&&ao(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==e||i&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:ao(this,r)}return this};Xe.prototype.removeAllListeners=function(t){var e;return t?(e=Je?Je+t:t,this._events[e]&&ao(this,e)):(this._events=new er,this._eventsCount=0),this};Xe.prototype.off=Xe.prototype.removeListener;Xe.prototype.addListener=Xe.prototype.on;Xe.prefixed=Je;Xe.EventEmitter=Xe;nl=Xe;var Ui={};ki(Ui,"ConnectionType",()=>li);ki(Ui,"PeerErrorType",()=>Ce);ki(Ui,"BaseConnectionErrorType",()=>bc);ki(Ui,"DataConnectionErrorType",()=>il);ki(Ui,"SerializationType",()=>Po);ki(Ui,"SocketEventType",()=>ri);ki(Ui,"ServerMessageType",()=>Ve);var li=(function(s){return s.Data="data",s.Media="media",s})({}),Ce=(function(s){return s.BrowserIncompatible="browser-incompatible",s.Disconnected="disconnected",s.InvalidID="invalid-id",s.InvalidKey="invalid-key",s.Network="network",s.PeerUnavailable="peer-unavailable",s.SslUnavailable="ssl-unavailable",s.ServerError="server-error",s.SocketError="socket-error",s.SocketClosed="socket-closed",s.UnavailableID="unavailable-id",s.WebRTC="webrtc",s})({}),bc=(function(s){return s.NegotiationFailed="negotiation-failed",s.ConnectionClosed="connection-closed",s})({}),il=(function(s){return s.NotOpenYet="not-open-yet",s.MessageToBig="message-too-big",s})({}),Po=(function(s){return s.Binary="binary",s.BinaryUTF8="binary-utf8",s.JSON="json",s.None="raw",s})({}),ri=(function(s){return s.Message="message",s.Disconnected="disconnected",s.Error="error",s.Close="close",s})({}),Ve=(function(s){return s.Heartbeat="HEARTBEAT",s.Candidate="CANDIDATE",s.Offer="OFFER",s.Answer="ANSWER",s.Open="OPEN",s.Error="ERROR",s.IdTaken="ID-TAKEN",s.InvalidKey="INVALID-KEY",s.Leave="LEAVE",s.Expire="EXPIRE",s})({});const Hu="1.5.5";class dx extends nl.EventEmitter{constructor(t,e,n,i,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=t?"wss://":"ws://";this._baseUrl=a+e+":"+n+i+"peerjs?key="+r}start(t,e){this._id=t;const n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Hu),this._disconnected=!1,this._socket.onmessage=i=>{let r;try{r=JSON.parse(i.data),Mt.log("Server message received:",r)}catch{Mt.log("Invalid server message",i.data);return}this.emit(ri.Message,r)},this._socket.onclose=i=>{this._disconnected||(Mt.log("Socket closed.",i),this._cleanup(),this._disconnected=!0,this.emit(ri.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Mt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Mt.log("Cannot send heartbeat, because socket closed");return}const t=JSON.stringify({type:Ve.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const t=[...this._messagesQueue];this._messagesQueue=[];for(const e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(ri.Error,"Invalid message");return}if(!this._wsOpen())return;const e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class Gu{constructor(t){this.connection=t}startConnection(t){const e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===li.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){const n=this.connection,i={ordered:!!t.reliable},r=e.createDataChannel(n.label,i);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){Mt.log("Creating RTCPeerConnection.");const t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){const e=this.connection.peer,n=this.connection.connectionId,i=this.connection.type,r=this.connection.provider;Mt.log("Listening for ICE candidates."),t.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Mt.log(`Received ICE candidates for ${e}:`,o.candidate),r.socket.send({type:Ve.Candidate,payload:{candidate:o.candidate,type:i,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":Mt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(bc.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":Mt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(bc.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":Mt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},Mt.log("Listening for data channel"),t.ondatachannel=o=>{Mt.log("Received data channel");const a=o.channel;r.getConnection(e,n)._initializeDataChannel(a)},Mt.log("Listening for remote stream"),t.ontrack=o=>{Mt.log("Received remote stream");const a=o.streams[0],c=r.getConnection(e,n);if(c.type===li.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Mt.log("Cleaning up PeerConnection to "+this.connection.peer);const t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};const e=t.signalingState!=="closed";let n=!1;const i=this.connection.dataChannel;i&&(n=!!i.readyState&&i.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createOffer(this.connection.options.constraints);Mt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Mt.log("Set localDescription:",n,`for:${this.connection.peer}`);let i={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===li.Data){const r=this.connection;i={...i,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:Ve.Offer,payload:i,dst:this.connection.peer})}catch(i){i!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Ce.WebRTC,i),Mt.log("Failed to setLocalDescription, ",i))}}catch(n){e.emitError(Ce.WebRTC,n),Mt.log("Failed to createOffer, ",n)}}async _makeAnswer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createAnswer();Mt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Mt.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:Ve.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(i){e.emitError(Ce.WebRTC,i),Mt.log("Failed to setLocalDescription, ",i)}}catch(n){e.emitError(Ce.WebRTC,n),Mt.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);const n=this.connection.peerConnection,i=this.connection.provider;Mt.log("Setting remote description",e);const r=this;try{await n.setRemoteDescription(e),Mt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(o){i.emitError(Ce.WebRTC,o),Mt.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(t){Mt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),Mt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Ce.WebRTC,e),Mt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(Mt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return Mt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){Mt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}}class Vu extends nl.EventEmitter{emitError(t,e){Mt.error("Error:",e),this.emit("error",new ux(`${t}`,e))}}class ux extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}}class Wu extends Vu{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}}var Ec;const Ks=class Ks extends Wu{get type(){return li.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Ks.ID_PREFIX+tn.randomToken(),this._negotiator=new Gu(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Mt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Mt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){Mt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){const e=t.type,n=t.payload;switch(t.type){case Ve.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case Ve.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Mt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){Mt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});const n=this.provider._getMessages(this.connectionId);for(const i of n)this.handleMessage(i);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Ec=new WeakMap,Cs(Ks,Ec,Ks.ID_PREFIX="mc_");let Mo=Ks;class fx{constructor(t){this._options=t}_buildRequest(t){const e=this._options.secure?"https":"http",{host:n,port:i,path:r,key:o}=this._options,a=new URL(`${e}://${n}:${i}${r}${o}/${t}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Hu),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){Mt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==tn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{const t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===tn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw Mt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}}var wc,Cc;const Ci=class Ci extends Wu{get type(){return li.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||Ci.ID_PREFIX+zu(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Gu(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Mt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{Mt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Mt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(il.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){const e=t.payload;switch(t.type){case Ve.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case Ve.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:Mt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}};wc=new WeakMap,Cc=new WeakMap,Cs(Ci,wc,Ci.ID_PREFIX="dc_"),Cs(Ci,Cc,Ci.MAX_BUFFERED_AMOUNT=8388608);let So=Ci;class sl extends So{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>So.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return Mt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t!=null&&t.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Ea extends sl{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new Fu,this.serialization=Po.Binary,this._chunkedData={}}_handleDataMessage({data:t}){const e=su(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){const e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];const i=sx(n.data);this._handleDataMessage({data:i})}}_send(t,e){const n=ru(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){const e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){const e=this.chunker.chunk(t);Mt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(const n of e)this.send(n,!0)}}class px extends sl{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=Po.None}}class mx extends sl{_handleDataMessage({data:t}){const e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){const n=this.encoder.encode(this.stringify(t));if(n.byteLength>=tn.chunkedMTU){this.emitError(il.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=Po.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var Ac;const Zs=class Zs extends Vu{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const t=Object.create(null);for(const[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:px,json:mx,binary:Ea,"binary-utf8":Ea,default:Ea},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:tn.CLOUD_HOST,port:tn.CLOUD_PORT,path:"/",key:Zs.DEFAULT_KEY,token:tn.randomToken(),config:tn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==tn.CLOUD_HOST?this._options.secure=tn.isSecure():this._options.host==tn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Mt.setLogFunction(this._options.logFunction),Mt.logLevel=this._options.debug||0,this._api=new fx(e),this._socket=this._createServerConnection(),!tn.supports.audioVideo&&!tn.supports.data){this._delayedAbort(Ce.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!tn.validateId(n)){this._delayedAbort(Ce.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(i=>this._initialize(i)).catch(i=>this._abort(Ce.ServerError,i))}_createServerConnection(){const t=new dx(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(ri.Message,e=>{this._handleMessage(e)}),t.on(ri.Error,e=>{this._abort(Ce.SocketError,e)}),t.on(ri.Disconnected,()=>{this.disconnected||(this.emitError(Ce.Network,"Lost connection to server."),this.disconnect())}),t.on(ri.Close,()=>{this.disconnected||this._abort(Ce.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){const e=t.type,n=t.payload,i=t.src;switch(e){case Ve.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Ve.Error:this._abort(Ce.ServerError,n.msg);break;case Ve.IdTaken:this._abort(Ce.UnavailableID,`ID "${this.id}" is taken`);break;case Ve.InvalidKey:this._abort(Ce.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Ve.Leave:Mt.log(`Received leave message from ${i}`),this._cleanupPeer(i),this._connections.delete(i);break;case Ve.Expire:this.emitError(Ce.PeerUnavailable,`Could not connect to peer ${i}`);break;case Ve.Offer:{const r=n.connectionId;let o=this.getConnection(i,r);if(o&&(o.close(),Mt.warn(`Offer received for existing Connection ID:${r}`)),n.type===li.Media){const c=new Mo(i,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(i,o),this.emit("call",c)}else if(n.type===li.Data){const c=new this._serializers[n.serialization](i,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(i,o),this.emit("connection",c)}else{Mt.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!n){Mt.warn(`You received a malformed message from ${i} of type ${e}`);return}const r=n.connectionId,o=this.getConnection(i,r);o&&o.peerConnection?o.handleMessage(t):r?this._storeMessage(r,t):Mt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){const e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){Mt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Ce.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){Mt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Ce.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){Mt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const i=new Mo(t,this,{...n,_stream:e});return this._addConnection(t,i),i}_addConnection(t,e){Mt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){const e=this._connections.get(t.peer);if(e){const n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){const n=this._connections.get(t);if(!n)return null;for(const i of n)if(i.connectionId===e)return i;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){Mt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Mt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){const e=this._connections.get(t);if(e)for(const n of e)n.close()}disconnect(){if(this.disconnected)return;const t=this.id;Mt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)Mt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Mt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Ce.ServerError,e))}};Ac=new WeakMap,Cs(Zs,Ac,Zs.DEFAULT_KEY="peerjs");let Tc=Zs;var Zh=Tc;class gx{constructor(){E(this,"role","offline");E(this,"code","");E(this,"connected",!1);E(this,"onMessage",null);E(this,"onStatus",null);E(this,"peer",null);E(this,"conn",null);E(this,"ws",null)}async host(t,e){if(this.role="host",this.code=t,e){await this.connectRelay(e,t,"host");return}await this.openPeer(yl+t.toLowerCase()),this.peer.on("connection",n=>this.bindConn(n)),this.status(`Hosting room ${t}. Waiting for player 2…`)}async join(t,e){if(this.role="guest",this.code=t,e){await this.connectRelay(e,t,"guest");return}await this.openPeer();const n=this.peer.connect(yl+t.toLowerCase(),{reliable:!0});this.bindConn(n),this.status(`Joining room ${t}…`)}send(t){var e;(e=this.conn)!=null&&e.open&&this.conn.send(t),this.ws&&this.ws.readyState===WebSocket.OPEN&&this.ws.send(JSON.stringify({type:"msg",data:t}))}close(){var t,e,n;(t=this.conn)==null||t.close(),(e=this.peer)==null||e.destroy(),(n=this.ws)==null||n.close(),this.conn=null,this.peer=null,this.ws=null,this.connected=!1,this.role="offline"}status(t){var e;(e=this.onStatus)==null||e.call(this,t)}openPeer(t){return new Promise((e,n)=>{const i=t?new Zh(t):new Zh;this.peer=i;const r=window.setTimeout(()=>n(new Error("PeerJS timed out")),12e3);i.on("open",()=>{window.clearTimeout(r),e()}),i.on("error",o=>{window.clearTimeout(r),this.status(`Network error: ${o.message}`),n(o)})})}bindConn(t){this.conn=t,t.on("open",()=>{var e;this.connected=!0,this.status("Player connected."),(e=this.onMessage)==null||e.call(this,{t:"peer-open"})}),t.on("data",e=>{var n;(n=this.onMessage)==null||n.call(this,e)}),t.on("close",()=>{var e;this.connected=!1,this.status("Peer disconnected."),(e=this.onMessage)==null||e.call(this,{t:"peer-close"})})}connectRelay(t,e,n){return new Promise((i,r)=>{const o=new WebSocket(t);this.ws=o,o.onopen=()=>{o.send(JSON.stringify({type:"join",room:e,role:n})),this.status(`Relay ${n} in ${e}`),i()},o.onerror=()=>r(new Error("Relay connection failed")),o.onmessage=a=>{var c,l;try{const h=JSON.parse(String(a.data));h.type==="ready"?(this.connected=!0,(c=this.onMessage)==null||c.call(this,{t:"peer-open"})):h.type==="msg"&&h.data?(l=this.onMessage)==null||l.call(this,h.data):h.type==="status"&&h.text&&this.status(h.text)}catch{}},o.onclose=()=>{var a;this.connected=!1,(a=this.onMessage)==null||a.call(this,{t:"peer-close"})}})}}function _x(){const s="ABCDEFGHJKLMNPQRSTUVWXYZ";let t="";for(let e=0;e<4;e++)t+=s[Math.floor(Math.random()*s.length)];return t}function _e(s,t,e){return new Oe({color:s,metalness:t,roughness:e,envMapIntensity:.9})}function bo(s,t,e,n,i){const r=new Ot(s,t);return r.position.set(e,n,i),r.castShadow=!1,r}function Et(s,t,e,n,i,r,o){return bo(new ye(s,t,e),n,i,r,o)}function bn(s,t,e,n,i,r){const o=bo(new Ye(s,s,t,10),e,n,i,r);return o.rotation.x=Math.PI/2,o}class vx{constructor(t,e){E(this,"root",new dt);E(this,"weapons",[]);E(this,"fists");E(this,"blockMesh");E(this,"flash");E(this,"flashLight");E(this,"pump",null);E(this,"bob",0);E(this,"kick",0);E(this,"reloadT",0);E(this,"pumpT",0);E(this,"atlas");E(this,"armDown",!1);E(this,"held",0);E(this,"sleeveMats",[]);E(this,"gloveMats",[]);E(this,"skinMap",null);E(this,"skin",nu());E(this,"playerSkin",Zc());E(this,"ghillie","none");this.atlas=e,t.add(this.root),this.root.position.set(.28,-.28,-.45),this.fists=this.makeFists(),this.root.add(this.fists),this.weapons=[this.makeShotgun(),this.makeAR(),this.makeLMG(),this.makeSniper(),this.makeGrenade()];for(const i of this.weapons)this.addWeaponArms(i),this.root.add(i);const n=new ye(.18,.18,.18);this.blockMesh=new Ot(n,new Oe({map:e.texture,roughness:.8})),this.blockMesh.visible=!1,this.root.add(this.blockMesh),this.flash=new Ot(new bs(.16,.16),new qn({color:16773552,transparent:!0,opacity:0,depthWrite:!1})),this.flash.position.set(.02,.03,-.72),this.root.add(this.flash),this.flashLight=new _o(16765065,0,4),this.flashLight.position.set(.02,.03,-.7),this.root.add(this.flashLight),this.applySkin(this.skin),this.applyPlayerSkin(this.playerSkin),this.setSlot(0)}makeFists(){const t=new dt,e=_e(13010498,.02,.62),n=_e(4016696,.04,.78);return this.gloveMats.push(e),this.sleeveMats.push(n),t.add(Et(.09,.08,.16,e,.08,-.06,-.08)),t.add(Et(.08,.07,.1,e,.08,-.05,-.2)),t.add(Et(.1,.09,.12,n,.08,-.07,.04)),t.add(Et(.08,.07,.14,e,-.06,-.1,-.02)),t.add(Et(.07,.16,.07,n,.1,-.16,.1)),t.add(Et(.07,.16,.07,n,-.08,-.18,.08)),t}addWeaponArms(t){const e=_e(13010498,.02,.62),n=_e(4016696,.04,.78);this.gloveMats.push(e),this.sleeveMats.push(n),t.add(Et(.07,.07,.12,e,.07,-.08,.02)),t.add(Et(.08,.18,.08,n,.1,-.18,.12)),t.add(Et(.06,.06,.1,e,-.05,-.1,-.04)),t.add(Et(.07,.16,.07,n,-.08,-.18,.08))}applyPlayerSkin(t){if(this.playerSkin=t,this.ghillie!=="none")return;const e=R1(t),n=P1(t),i=new Set;for(const r of this.sleeveMats)r.map&&i.add(r.map),r.map=e,r.color.set(16777215),r.roughness=.78,r.needsUpdate=!0;for(const r of this.gloveMats)r.map&&i.add(r.map),r.map=n,r.color.set(16777215),r.roughness=.62,r.needsUpdate=!0;for(const r of i)r!==e&&r!==n&&r.dispose()}applySkin(t){this.skin=t,this.skinMap&&this.skinMap.dispose(),this.skinMap=D1(t);const e=I1(t);for(const n of this.weapons)n.traverse(i=>{const o=i.material;!o||!o.isMeshStandardMaterial||this.sleeveMats.includes(o)||this.gloveMats.includes(o)||o.transparent&&o.opacity<.9||(o.map=this.skinMap,o.color.set(t.primary),o.metalness=e.metalness,o.roughness=e.roughness,o.needsUpdate=!0)})}setGhillie(t){if(this.ghillie===t)return;if(this.ghillie=t,t==="none"){this.applyPlayerSkin(this.playerSkin);return}const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d"),i=t==="forest"?"#3d4a28":"#b08958",r=t==="forest"?"#6a7a38":"#d2b07a",o=t==="forest"?"#24301c":"#7a5a32";n.fillStyle=i,n.fillRect(0,0,128,128);for(let c=0;c<46;c++)n.fillStyle=c%2?r:o,n.beginPath(),n.ellipse(c*19%128,c*31%128,10+c%6,5+c%4,c*.3,0,Math.PI*2),n.fill();const a=new Di(e);a.colorSpace=be,a.wrapS=Rn,a.wrapT=Rn,a.repeat.set(2,2);for(const c of[...this.gloveMats,...this.sleeveMats])c.map=a,c.color.set(t==="forest"?9083480:13808778),c.roughness=.9,c.metalness=.02,c.needsUpdate=!0}makeAR(){const t=new dt,e=_e(3817542,.82,.32),n=_e(1842978,.7,.4),i=_e(2764328,.08,.62),r=_e(5913378,.04,.7);t.add(Et(.055,.07,.28,e,0,.01,-.08)),t.add(Et(.05,.055,.16,n,0,-.02,.02)),t.add(Et(.048,.012,.26,n,0,.055,-.1));for(let l=0;l<6;l++)t.add(Et(.05,.01,.012,e,0,.064,-.2+l*.035));t.add(Et(.046,.046,.2,i,0,0,-.32));for(let l=0;l<4;l++)t.add(Et(.05,.008,.03,n,0,.02,-.38+l*.04));t.add(bn(.012,.22,e,0,.012,-.52)),t.add(bn(.018,.05,n,0,.012,-.66)),t.add(Et(.028,.09,.05,i,0,-.08,0));const o=Et(.03,.12,.055,n,0,-.09,-.1);o.rotation.x=.25,t.add(o),t.add(Et(.04,.045,.14,r,0,-.01,.18)),t.add(Et(.05,.07,.03,i,0,-.01,.27)),t.add(Et(.012,.02,.04,e,.03,.03,-.02)),t.add(Et(.034,.034,.05,n,0,.09,-.08));const a=new Ot(new go(.014,12),new Oe({color:8964328,metalness:.2,roughness:.08,transparent:!0,opacity:.55}));a.position.set(0,.09,-.106),t.add(a);const c=new Ot(new me(.004,8,8),new qn({color:16724016}));return c.position.set(0,.09,-.1),t.add(c),t.add(Et(.01,.012,.03,e,.028,.02,.04)),t}makeShotgun(){const t=new dt,e=_e(2765112,.88,.28),n=_e(2369580,.45,.5),i=_e(6964004,.05,.66);t.add(Et(.05,.06,.22,n,0,0,-.02)),t.add(bn(.014,.42,e,0,.018,-.34)),t.add(bn(.011,.36,e,0,-.012,-.3)),this.pump=new dt;const r=Et(.046,.04,.14,i,0,-.012,-.28);this.pump.add(r);for(let o=0;o<5;o++)this.pump.add(Et(.05,.006,.01,_e(3811352,.04,.7),0,-.012,-.33+o*.022));t.add(this.pump),t.add(Et(.008,.016,.01,e,0,.04,-.52)),t.add(Et(.03,.012,.02,e,0,.038,-.08)),t.add(Et(.028,.08,.045,i,0,-.07,.04)),t.add(Et(.042,.05,.16,i,0,-.01,.18));for(let o=0;o<4;o++)t.add(bn(.008,.03,_e(11745834,.2,.45),.032,-.01,-.02+o*.028));return t}makeLMG(){const t=new dt,e=_e(3817800,.84,.3),n=_e(1777186,.55,.42),i=_e(2896680,.1,.6);t.add(Et(.06,.07,.32,e,0,.01,-.08)),t.add(Et(.05,.05,.22,n,0,0,-.34)),t.add(bn(.013,.28,e,0,.014,-.56)),t.add(bn(.02,.05,n,0,.014,-.72)),t.add(Et(.07,.08,.12,n,0,-.07,-.06)),t.add(Et(.055,.1,.08,i,0,-.1,-.02)),t.add(Et(.03,.08,.045,i,0,-.08,.06)),t.add(Et(.045,.05,.16,i,0,-.005,.2)),t.add(Et(.012,.03,.08,e,0,.055,-.12)),t.add(Et(.05,.01,.16,e,0,-.02,-.42));const r=Et(.008,.09,.008,e,-.025,-.06,-.5),o=Et(.008,.09,.008,e,.025,-.06,-.5);return r.rotation.x=.5,o.rotation.x=.5,t.add(r),t.add(o),t}makeSniper(){const t=new dt,e=_e(4870488,.86,.3),n=_e(2896936,.25,.55),i=_e(4863008,.04,.68);t.add(Et(.046,.055,.34,n,0,0,-.08)),t.add(bn(.011,.46,e,0,.01,-.48));for(let c=0;c<5;c++)t.add(Et(.004,.004,.4,_e(2764852,.8,.35),Math.cos(c)*.01,.01+Math.sin(c)*.01,-.48));t.add(bn(.02,.06,e,0,.01,-.74)),t.add(Et(.03,.012,.05,e,0,.01,-.74)),t.add(bn(.022,.16,_e(1711130,.6,.35),0,.07,-.12)),t.add(Et(.05,.012,.02,e,0,.045,-.06)),t.add(Et(.05,.012,.02,e,0,.045,-.18));const r=new Ot(new go(.018,14),new Oe({color:10474734,metalness:.35,roughness:.05,transparent:!0,opacity:.7}));r.position.set(0,.07,-.202),t.add(r);const o=r.clone();o.position.z=-.038,t.add(o),t.add(Et(.012,.012,.05,e,.03,.02,-.02)),t.add(Et(.008,.03,.008,e,.04,0,-.02)),t.add(Et(.05,.06,.2,i,0,-.015,.2)),t.add(Et(.046,.025,.1,i,0,.03,.16)),t.add(Et(.026,.08,.04,n,0,-.07,.04));const a=new dt;return a.add(Et(.008,.08,.008,e,-.02,-.05,-.4)),a.add(Et(.008,.08,.008,e,.02,-.05,-.4)),a.rotation.x=.4,t.add(a),t}makeGrenade(){const t=new dt,e=_e(4150064,.15,.72),n=_e(9277832,.75,.34),i=bo(new me(.055,14,12),e,0,-.02,-.08);t.add(i),t.add(bn(.016,.03,n,0,.04,-.08)),t.add(Et(.012,.05,.01,n,.02,.03,-.08));const r=bo(new Ao(.016,.003,6,12),n,.03,.055,-.08);return t.add(r),t.add(Et(.008,.06,.018,n,-.01,.02,-.05)),t}setSlot(t,e=!0){this.held=t;const n=t>=1&&t<=5?t-1:-1;this.fists.visible=t===0||n>=0&&!e;for(let r=0;r<this.weapons.length;r++)this.weapons[r].visible=n===r&&e;const i=t>=6;if(this.blockMesh.visible=i,i){const r=py[t-6];r!==void 0&&this.applyBlockUV(my(r).tiles.side)}this.flash.visible=t>=1&&t<=3&&e}applyBlockUV(t){const e=this.atlas.tileUV(t===X.tntSide?X.tntSide:t),i=this.blockMesh.geometry.getAttribute("uv");for(let r=0;r<6;r++){const o=r*4;i.setXY(o,e.u0,e.v1),i.setXY(o+1,e.u1,e.v1),i.setXY(o+2,e.u0,e.v0),i.setXY(o+3,e.u1,e.v0)}i.needsUpdate=!0}punch(){this.kick=1,this.held===1&&(this.pumpT=1),this.flash.material.opacity=this.held>=1&&this.held<=4?1:0,this.flashLight.intensity=this.held>=1&&this.held<=4?2.4:0}startReload(){this.reloadT=1}setArm(t){this.armDown=t}update(t,e,n,i,r=0,o=0){this.bob+=t*(e?n?14:9:2.2),this.kick=Math.max(0,this.kick-t*8),this.reloadT=Math.max(0,this.reloadT-t*(o>0?.7:1.4)),this.pumpT=Math.max(0,this.pumpT-t*3.2);const a=this.flash.material;a.opacity=Math.max(0,a.opacity-t*14),this.flashLight.intensity=Math.max(0,this.flashLight.intensity-t*16),this.pump&&(this.pump.position.z=Math.sin(this.pumpT*Math.PI)*.08);const c=Math.sin(this.bob*.55)*.004,l=Math.sin(this.bob)*(e?.018:.005)+r+c,h=Math.cos(this.bob*.5)*(e?.012:.003)+Math.sin(this.bob*1.7)*o;this.root.position.set(.28+h,-.28+l-this.kick*.045-this.reloadT*.12,-.45+this.kick*.09),this.root.rotation.set(-this.kick*.28-this.reloadT*.6,this.reloadT*.4+o,this.kick*.08),this.root.visible=!i,this.armDown&&(this.root.position.y-=.22,this.root.rotation.z+=.55)}}const pn=[{id:0,name:"Assault Rifle",magSize:30,reserve:90,fireRate:10,damage:13,headMult:1.6,pellets:1,spread:.012,range:80,recoil:.018,auto:!0,reloadTime:1.6,scoped:!1},{id:1,name:"Pump Shotgun",magSize:6,reserve:24,fireRate:1.15,damage:9,headMult:1.25,pellets:8,spread:.09,range:28,recoil:.07,auto:!1,reloadTime:2.2,scoped:!1},{id:2,name:"Sniper Rifle",magSize:5,reserve:20,fireRate:.85,damage:78,headMult:1.9,pellets:1,spread:.001,range:120,recoil:.09,auto:!1,reloadTime:2.4,scoped:!0},{id:3,name:"Frag Grenade",magSize:1,reserve:3,fireRate:1.2,damage:90,headMult:1,pellets:1,spread:0,range:40,recoil:.02,auto:!1,reloadTime:.4,scoped:!1},{id:4,name:"Heavy LMG",magSize:80,reserve:160,fireRate:12,damage:11,headMult:1.45,pellets:1,spread:.028,range:70,recoil:.022,auto:!0,reloadTime:3.1,scoped:!1}];function Qh(){return{mag:pn.map(()=>0),reserve:pn.map(()=>0),cooldown:0,reloading:0,grenades:0}}function qr(s,t){t<0||t>4||t===3||(s.mag[t]=pn[t].magSize,s.reserve[t]=pn[t].reserve)}function td(s){for(let t=0;t<pn.length;t++)s.mag[t]=pn[t].magSize,s.reserve[t]=pn[t].reserve;s.grenades=3}function Si(s,t=.62,e=.28){return new Oe({color:s,roughness:t,metalness:e,envMapIntensity:.55})}function Ge(s,t,e,n,i,r,o){const a=new Ot(new ye(s,t,e),n);return a.position.set(i,r,o),a.castShadow=!0,a.receiveShadow=!0,a}class yx{constructor(t,e){E(this,"group",new dt);E(this,"world");E(this,"scene");E(this,"smokes",[]);E(this,"embers",[]);E(this,"tracers",[]);E(this,"flashes",[]);E(this,"flashCd",.4);E(this,"emberCd",0);E(this,"smokeCd",0);E(this,"pan",0);E(this,"smokeSources",[]);E(this,"flashPosts",[]);this.world=t,this.scene=e,this.carveCraters(),this.buildBarricades(),this.buildSilhouettes(),this.buildFlashes(),e.add(this.group)}update(t,e){this.pan+=t*.045;const n=this.pan,i=34+Math.sin(n)*11,r=24+Math.cos(n*.72)*7.5,o=this.world.surfaceY(40,40),a=o+12.4+Math.sin(n*.55)*.85;if(e.position.set(i,a,r),e.lookAt(42+Math.sin(n*.35)*3,o+4.2,41+Math.cos(n*.28)*2.4),e.fov=58,e.updateProjectionMatrix(),this.smokeCd-=t,this.smokeCd<=0){this.smokeCd=.18;for(const c of this.smokeSources)this.spawnSmoke(c.x,c.y,c.z)}if(this.emberCd-=t,this.emberCd<=0){this.emberCd=.08;const c=this.smokeSources[Math.floor(Math.random()*this.smokeSources.length)];this.spawnEmber(c.x,c.y+.4,c.z)}for(let c=this.smokes.length-1;c>=0;c--){const l=this.smokes[c];l.life-=t,l.y+=l.vy*t,l.x+=Math.sin(l.life*1.4+l.drift)*t*.35,l.z+=Math.cos(l.life*1.1+l.drift)*t*.22;const h=1-l.life/l.maxLife;l.mesh.position.set(l.x,l.y,l.z),l.mesh.scale.setScalar(.7+h*2.4),l.mesh.material.opacity=Math.max(0,.34*(1-h)),l.life<=0&&(this.group.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose(),this.smokes.splice(c,1))}for(let c=this.embers.length-1;c>=0;c--){const l=this.embers[c];l.life-=t,l.vy+=.35*t,l.x+=l.vx*t,l.y+=l.vy*t,l.z+=l.vz*t,l.mesh.position.set(l.x,l.y,l.z),l.mesh.material.opacity=Math.max(0,l.life*1.6),l.life<=0&&(this.group.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh.material.dispose(),this.embers.splice(c,1))}this.flashCd-=t,this.flashCd<=0&&(this.flashCd=.28+Math.random()*.85,this.fireBurst());for(const c of this.flashes)c.light.intensity=Math.max(0,c.light.intensity-t*18),c.mesh.material.opacity=Math.max(0,c.mesh.material.opacity-t*10);for(let c=this.tracers.length-1;c>=0;c--){this.tracers[c].life-=t;const l=this.tracers[c].line.material;l.opacity=Math.max(0,this.tracers[c].life*8),this.tracers[c].life<=0&&(this.group.remove(this.tracers[c].line),this.tracers[c].line.geometry.dispose(),l.dispose(),this.tracers.splice(c,1))}}dispose(){this.scene.remove(this.group),this.group.traverse(t=>{const e=t;e.geometry&&e.geometry.dispose();const n=e.material;Array.isArray(n)?n.forEach(i=>i.dispose()):n&&n.dispose()}),this.smokes=[],this.embers=[],this.tracers=[],this.flashes=[]}carveCraters(){const t=[[36,38],[44,34],[48,46],[31,47],[52,39]];for(const[e,n]of t){this.world.terrain.addCrater(e,n,2.6,1.15);const i=this.world.surfaceY(e,n);this.smokeSources.push({x:e+.5,y:i+.3,z:n+.5})}}buildBarricades(){const t=Si(9073480,.88,.04),e=Si(6965802,.78,.06),n=Si(3817800,.42,.62),i=(o,a,c,l)=>{const h=new dt,d=this.world.surfaceY(o,a);for(let u=0;u<l;u++)for(let f=0;f<4;f++)h.add(Ge(.72,.28,.38,t,(f-1.5)*.7,.16+u*.28,u%2*.06));h.position.set(o,d,a),h.rotation.y=c,this.group.add(h)};i(33.5,36.2,.2,3),i(46.8,37.4,-.35,3),i(39.2,48.5,1.2,2),i(50.4,44.1,.8,2);const r=(o,a,c)=>{const l=new dt,h=this.world.surfaceY(o,a);l.add(Ge(2.6,1.15,.16,e,0,.58,0)),l.add(Ge(.12,1.35,.12,n,-1.15,.68,0)),l.add(Ge(.12,1.35,.12,n,1.15,.68,0)),l.position.set(o,h,a),l.rotation.y=c,this.group.add(l)};r(37.4,33.2,.15),r(45.6,49.2,-.4)}buildSilhouettes(){const t=Si(1778216,.38,.72),e=Si(2761756,.8,.08),n=new Oe({color:1120284,roughness:.18,metalness:.85,emissive:3809800,emissiveIntensity:.35}),i=(o,a,c,l=1)=>{const h=new dt,d=this.world.surfaceY(o,a);h.add(Ge(.46*l,.7*l,.28*l,t,0,1.08*l,0)),h.add(Ge(.34*l,.32*l,.34*l,t,0,1.58*l,0)),h.add(Ge(.28*l,.08*l,.08*l,n,0,1.58*l,-.16*l)),h.add(Ge(.16*l,.7*l,.16*l,e,-.14*l,.36*l,0)),h.add(Ge(.16*l,.7*l,.16*l,e,.14*l,.36*l,0)),h.add(Ge(.14*l,.55*l,.14*l,t,-.34*l,1.08*l,0)),h.add(Ge(.14*l,.55*l,.14*l,t,.34*l,1.08*l,-.08*l)),h.add(Ge(.08*l,.08*l,.7*l,Si(2896696,.3,.8),.28*l,1.12*l,-.42*l)),h.position.set(o,d,a),h.rotation.y=c,this.group.add(h)};i(35.2,35.4,.6),i(34.1,37.1,.35),i(47.6,36.6,-2.4),i(49.1,38.2,-2.1),i(40.4,49.4,3,1.05),i(51.2,43.2,-1.6);const r=(o,a,c,l,h)=>{const d=new dt,u=this.world.surfaceY(o,a),f=Si(1316892,.5,.45);d.add(Ge(h,l*.55,h*.55,f,0,l*.42,0)),d.add(Ge(h*.55,l*.28,h*.5,f,0,l*.82,0)),d.add(Ge(h*.22,l*.42,h*.22,f,-h*.42,l*.28,0)),d.add(Ge(h*.22,l*.42,h*.22,f,h*.42,l*.28,0)),d.position.set(o,u,a),d.rotation.y=c,this.group.add(d)};r(28.5,42.5,.9,3.4,1.5),r(56.2,40.8,-1.1,3.8,1.7)}buildFlashes(){const t=[[35.4,35.6],[47.8,36.8],[40.6,49.2],[51,43.4]];for(const[e,n]of t){const i=this.world.surfaceY(e,n)+1.25,r=new _o(16765065,0,10);r.position.set(e,i,n);const o=new Ot(new me(.12,8,8),new qn({color:16773552,transparent:!0,opacity:0,depthWrite:!1}));o.position.set(e,i,n),this.group.add(r),this.group.add(o),this.flashes.push({light:r,mesh:o,x:e,y:i,z:n}),this.flashPosts.push({x:e,y:i,z:n})}}spawnSmoke(t,e,n){if(this.smokes.length>48)return;const i=new Ot(new me(.55,8,8),new qn({color:6971992,transparent:!0,opacity:.32,depthWrite:!1}));i.position.set(t,e,n),this.group.add(i),this.smokes.push({mesh:i,x:t+(Math.random()-.5)*.6,y:e,z:n+(Math.random()-.5)*.6,vy:.55+Math.random()*.45,life:2.8+Math.random()*1.6,maxLife:4.2,drift:Math.random()*6})}spawnEmber(t,e,n){if(this.embers.length>40)return;const i=new Ot(new me(.045,6,6),new qn({color:16757082,transparent:!0,opacity:.9,depthWrite:!1}));this.group.add(i),this.embers.push({mesh:i,x:t+(Math.random()-.5)*.8,y:e,z:n+(Math.random()-.5)*.8,vx:(Math.random()-.5)*.7,vy:.6+Math.random()*.8,vz:(Math.random()-.5)*.7,life:.7+Math.random()*.8})}fireBurst(){if(this.flashes.length===0)return;const t=Math.floor(Math.random()*this.flashes.length),e=this.flashes[t];e.light.intensity=4.5+Math.random()*2,e.mesh.material.opacity=1;const n=this.flashPosts[(t+1+Math.floor(Math.random()*(this.flashPosts.length-1)))%this.flashPosts.length],i=new P(e.x,e.y,e.z),r=new P(n.x+(Math.random()-.5)*1.4,n.y+(Math.random()-.4)*.6,n.z+(Math.random()-.5)*1.4),o=new Fe().setFromPoints([i,r]),a=new Bc(o,new fo({color:16769162,transparent:!0,opacity:.9}));this.group.add(a),this.tracers.push({line:a,life:.09+Math.random()*.05})}}class xx{constructor(t,e){E(this,"root");E(this,"onResume",null);E(this,"onDisconnect",null);E(this,"onSettings",null);E(this,"settings");this.settings={...e},this.root=document.createElement("div"),this.root.id="pause",this.root.className="hidden",this.root.innerHTML=`
      <div class="pause-card">
        <p class="pause-kicker">${oi}</p>
        <h2>Paused</h2>
        <button type="button" class="mc-btn primary" data-pause="resume">Resume</button>
        <div class="pause-settings">
          <h3>Settings</h3>
          <label>Mouse Sensitivity <span data-read="sensitivity"></span>
            <input type="range" min="0.2" max="3" step="0.05" data-setting="sensitivity" />
          </label>
          <label>Master Volume <span data-read="volume"></span>
            <input type="range" min="0" max="1" step="0.01" data-setting="volume" />
          </label>
          <label class="pause-toggle"><input type="checkbox" data-setting="muted" /> Mute</label>
          <label>Field of View <span data-read="fov"></span>
            <input type="range" min="60" max="110" step="1" data-setting="fov" />
          </label>
          <label>Graphics Quality
            <select data-setting="quality">
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </label>
          <label class="pause-toggle"><input type="checkbox" data-setting="invertY" /> Invert Y-Axis</label>
        </div>
        <button type="button" class="mc-btn danger" data-pause="disconnect">Disconnect / Return to Menu</button>
      </div>
    `,t.appendChild(this.root),this.syncControls(),this.root.addEventListener("click",n=>{var r,o;const i=n.target.closest("button[data-pause]");i&&(i.dataset.pause==="resume"&&((r=this.onResume)==null||r.call(this)),i.dataset.pause==="disconnect"&&((o=this.onDisconnect)==null||o.call(this)))}),this.root.addEventListener("input",()=>this.readControls()),this.root.addEventListener("change",()=>this.readControls())}setSettings(t){this.settings={...t},this.syncControls()}show(){this.root.classList.remove("hidden")}hide(){this.root.classList.add("hidden")}get visible(){return!this.root.classList.contains("hidden")}syncControls(){this.root.querySelector("[data-setting='sensitivity']").value=String(this.settings.sensitivity),this.root.querySelector("[data-setting='volume']").value=String(this.settings.volume),this.root.querySelector("[data-setting='muted']").checked=this.settings.muted,this.root.querySelector("[data-setting='fov']").value=String(this.settings.fov),this.root.querySelector("[data-setting='quality']").value=this.settings.quality,this.root.querySelector("[data-setting='invertY']").checked=this.settings.invertY,this.writeReadouts()}readControls(){var e;const t=this.root.querySelector("[data-setting='quality']").value;this.settings={sensitivity:Number(this.root.querySelector("[data-setting='sensitivity']").value),volume:Number(this.root.querySelector("[data-setting='volume']").value),muted:this.root.querySelector("[data-setting='muted']").checked,fov:Number(this.root.querySelector("[data-setting='fov']").value),quality:t==="medium"||t==="low"?t:"high",invertY:this.root.querySelector("[data-setting='invertY']").checked},this.writeReadouts(),(e=this.onSettings)==null||e.call(this,this.settings)}writeReadouts(){this.root.querySelector("[data-read='sensitivity']").textContent=`${this.settings.sensitivity.toFixed(2)}x`,this.root.querySelector("[data-read='volume']").textContent=`${Math.round(this.settings.volume*100)}%`,this.root.querySelector("[data-read='fov']").textContent=`${Math.round(this.settings.fov)}°`}}const Xu="adhdcraft-settings",Bs={sensitivity:1,volume:.55,muted:!1,fov:75,quality:"high",invertY:!1};function wa(s,t,e){return Math.max(t,Math.min(e,s))}function Mx(){try{const s=localStorage.getItem(Xu);if(!s)return{...Bs};const t=JSON.parse(s),e=t.quality==="medium"||t.quality==="low"?t.quality:"high";return{sensitivity:wa(Number(t.sensitivity)||Bs.sensitivity,.2,3),volume:wa(Number(t.volume??Bs.volume),0,1),muted:!!t.muted,fov:wa(Number(t.fov)||Bs.fov,60,110),quality:e,invertY:!!t.invertY}}catch{return{...Bs}}}function Sx(s){localStorage.setItem(Xu,JSON.stringify(s))}function bx(s,t,e,n,i,r,o,a,c,l,h,d,u){let f=0,g=u;const _=[[s,n,o,l],[t,i,a,h],[e,r,c,d]];for(const[m,p,S,T]of _)if(Math.abs(p)<1e-8){if(m<S||m>T)return null}else{let v=(S-m)/p,R=(T-m)/p;if(v>R&&([v,R]=[R,v]),f=Math.max(f,v),g=Math.min(g,R),f>g)return null}return f}class Tx{constructor(t,e){E(this,"renderer");E(this,"scene",new Dp);E(this,"camera");E(this,"world");E(this,"atlas");E(this,"input");E(this,"audio");E(this,"hud");E(this,"net",null);E(this,"canvas");E(this,"view");E(this,"highlight");E(this,"remoteMesh");E(this,"mobs",new W1);E(this,"arena",null);E(this,"local");E(this,"remote",null);E(this,"weapons",Qh());E(this,"blocks",[0,0,0,0]);E(this,"inventory",Nh());E(this,"armor",kh());E(this,"owned",[!0,!1,!1,!1,!1,!1]);E(this,"hasBed",!1);E(this,"craftOpen",!1);E(this,"craftLatch",!1);E(this,"sleepLatch",!1);E(this,"toast","");E(this,"toastT",0);E(this,"sleepFade",0);E(this,"sleeping",0);E(this,"dayTime",18);E(this,"nightSpawned",!1);E(this,"bedSpawn",null);E(this,"punchCd",0);E(this,"hunger",100);E(this,"eatLatch",!1);E(this,"starveAcc",0);E(this,"jumped",!1);E(this,"crouched",!1);E(this,"sprinting",!1);E(this,"hasGhillie",!1);E(this,"skin",nu());E(this,"playerSkin",Zc());E(this,"remoteSkin",null);E(this,"titleBattle",null);E(this,"sun",new n0(16773576,1.35));E(this,"hemi",new Qp(14150911,7178821,.72));E(this,"grenades",[]);E(this,"tracers",[]);E(this,"pickups",[]);E(this,"arrows",[]);E(this,"particles",[]);E(this,"primedTnt",[]);E(this,"lastBiome","");E(this,"carryOffset",0);E(this,"equippedId","fists");E(this,"invArrowLatch",!1);E(this,"ghillieDurability",0);E(this,"packArmor",[]);E(this,"packGhillie",!1);E(this,"falling",[]);E(this,"blockDamage",new Map);E(this,"feed",[]);E(this,"hitmarker","none");E(this,"hitT",0);E(this,"breaking",0);E(this,"breakTarget","");E(this,"scoped",!1);E(this,"playing",!1);E(this,"preview",!0);E(this,"paused",!1);E(this,"settings",Mx());E(this,"pauseMenu",null);E(this,"mode","solo");E(this,"mobsOn",!0);E(this,"seed",1);E(this,"wave",0);E(this,"waveDelay",0);E(this,"matchOver",!1);E(this,"sendAcc",0);E(this,"mobAcc",0);E(this,"clock",new s0);E(this,"previewT",0);E(this,"onEnd",null);E(this,"onDisconnect",null);E(this,"mobAudio",new Map);E(this,"wildlifeCd",{woodsDeer:2.5,wolf:6,bear:9,eagle:4,snake:11,lizard:14,coyote:17,hawk:13,owl:16,goat:8,lion:12,ram:10,vulture:9});E(this,"clouds",new dt);E(this,"muzzleLight",new _o(16769162,0,10));E(this,"blastLight",new _o(16755285,0,18));E(this,"blood",0);E(this,"hWas",!1);E(this,"healing",!1);E(this,"healElapsed",0);E(this,"healTotal",0);E(this,"healStartHealth",Tn);E(this,"healStartLimbs",Xs());E(this,"remoteParts",{});E(this,"limpT",0);E(this,"shakeAmp",0);E(this,"shakeTime",0);E(this,"shakeDur",.01);E(this,"lastDt",.016);E(this,"healLatched",!1);E(this,"blocky",[]);this.audio=e,this.canvas=document.createElement("canvas"),t.appendChild(this.canvas),this.renderer=new Hv({canvas:this.canvas,antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.outputColorSpace=be,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Aa,this.renderer.toneMapping=nd,this.renderer.toneMappingExposure=1.05,this.camera=new rn(75,window.innerWidth/window.innerHeight,.05,240),this.scene.background=new Gt(9357552),this.scene.fog=new uo(12048366,62,175),this.scene.add(this.hemi),this.sun.position.set(28,64,18),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.camera.near=4,this.sun.shadow.camera.far=140,this.sun.shadow.camera.left=-55,this.sun.shadow.camera.right=55,this.sun.shadow.camera.top=55,this.sun.shadow.camera.bottom=-55,this.sun.shadow.bias=-8e-4,this.sun.target.position.set(40,8,40),this.scene.add(this.sun),this.scene.add(this.sun.target),this.buildSky(),this.buildClouds(),this.scene.add(this.clouds),this.muzzleLight.castShadow=!1,this.camera.add(this.muzzleLight),this.muzzleLight.position.set(.2,-.1,-.6),this.scene.add(this.blastLight),this.atlas=Wy(),this.world=new h1,this.scene.add(this.world.group),this.camera.far=520,this.camera.updateProjectionMatrix(),this.scene.fog=new uo(12048366,90,280),this.scene.add(this.mobs.group),this.view=new vx(this.camera,this.atlas),this.scene.add(this.camera);const n=new Jp(new ye(1.01,1.01,1.01));this.highlight=new Up(n,new fo({color:1118481})),this.highlight.visible=!1,this.scene.add(this.highlight),this.remoteMesh=this.makeSoldier(12860460),this.remoteMesh.visible=!1,this.scene.add(this.remoteMesh),this.input=new N1(this.canvas),this.hud=new U1(t,this.atlas,Xy()),this.hud.onCraft=i=>this.craftRecipe(i),this.hud.onSkin=i=>this.applyWeaponSkin(i),this.hud.onPlayerSkin=i=>this.setPlayerSkin(i),this.hud.onUseItem=i=>this.useCarryId(i),this.hud.onScrollCarry=i=>this.scrollCarry(i),this.hud.onArmorSlot=i=>this.toggleArmor(i),this.view.applySkin(this.skin),this.view.applyPlayerSkin(this.playerSkin),Us(this.remoteMesh,this.playerSkin),this.hud.setVisible(!1),this.pauseMenu=new xx(t,this.settings),this.pauseMenu.onResume=()=>this.resumePlay(),this.pauseMenu.onDisconnect=()=>this.disconnectToMenu(),this.pauseMenu.onSettings=i=>this.applySettings(i),this.applySettings(this.settings),this.local=this.makeActor("local","You",Hn),this.rebuildWorld(1),this.camera.position.set(40,28,8),window.addEventListener("resize",()=>this.resize()),window.addEventListener("keydown",i=>this.onEscape(i)),document.addEventListener("pointerlockchange",()=>this.onPointerLockChange()),this.canvas.addEventListener("click",()=>{this.playing&&this.local.alive&&!this.paused&&!this.craftOpen&&this.input.requestLock()})}setEndHandler(t){this.onEnd=t}setDisconnectHandler(t){this.onDisconnect=t}startPreview(){var t;this.preview=!0,this.playing=!1,this.paused=!1,(t=this.pauseMenu)==null||t.hide(),this.hud.setVisible(!1),this.clearTitleBattle(),this.rebuildWorld(7),this.dayTime=En+10,this.titleBattle=new yx(this.world,this.scene)}startMatch(t){var e;this.mode=t.mode,this.mobsOn=t.mobs,this.seed=t.seed,this.preview=!1,this.playing=!0,this.paused=!1,(e=this.pauseMenu)==null||e.hide(),this.matchOver=!1,this.wave=0,this.waveDelay=1.5,this.weapons=Qh(),this.inventory=Nh(),this.armor=kh(),this.owned=[!0,!1,!1,!1,!1,!1],this.hasBed=!1,this.hasGhillie=!1,this.packGhillie=!1,this.packArmor=[],this.ghillieDurability=0,this.carryOffset=0,this.equippedId="fists",this.invArrowLatch=!1,this.lastBiome="",this.bedSpawn=null,this.craftOpen=!1,this.dayTime=18,this.nightSpawned=!1,this.sleeping=0,this.sleepFade=0,this.hunger=100,this.starveAcc=0,this.crouched=!1,this.view.setGhillie("none"),this.view.applySkin(this.skin),this.view.applyPlayerSkin(this.playerSkin),this.sendPlayerSkin(),this.clearTitleBattle(),this.syncBlocks(),this.feed=[],this.clearDynamic(),this.rebuildWorld(t.seed),this.local=this.makeActor("local","You",t.localTeam),this.spawnActor(this.local),t.mode!=="solo"?(this.remote=this.makeActor("remote","Rival",t.localTeam===Hn?Uo:Hn),t.mode==="coop"&&(this.remote.team=Hn),this.spawnActor(this.remote),this.remoteMesh.visible=!0,Us(this.remoteMesh,this.remoteSkin??this.playerSkin)):(this.remote=null,this.remoteMesh.visible=!1),this.mobs.enabled=t.mobs,t.mobs?this.mobs.spawnWorld(this.world,t.mode==="pvp"):this.mobs.clear(),this.spawnPads(),this.hud.setVisible(!0),this.view.setSlot(0,!0),this.showToast("Gather wood, stone, iron, sulfur, fur, and meat. Press E for Inventory."),this.input.requestLock(),this.audio.setOutput(this.settings.volume,this.settings.muted),this.camera.fov=this.settings.fov,this.camera.updateProjectionMatrix(),this.audio.play("pickup",.4),this.audio.startAmbience(),this.blood=0,this.healing=!1,this.shakeAmp=0,this.shakeTime=0,this.wildlifeCd={woodsDeer:2.5,wolf:6,bear:9,eagle:4,snake:11,lizard:14,coyote:17,hawk:13,owl:16,goat:8,lion:12,ram:10,vulture:9}}attachNet(t){this.net=t,t.onMessage=e=>this.onNet(e)}rematch(){var t;(!this.net||this.net.role!=="guest")&&(this.startMatch({mode:this.mode,seed:(this.seed+17)%1e4,mobs:this.mobsOn,localTeam:this.local.team}),(t=this.net)==null||t.send({t:"start",seed:this.seed,mode:this.mode,mobs:this.mobsOn}))}tick(){var a,c;const t=Math.min(.05,this.clock.getDelta()),e=this.paused&&this.mode==="solo",n=this.craftOpen&&this.mode==="solo"&&this.playing&&!this.paused;this.preview?this.updatePreview(t):this.playing&&!e&&this.updatePlay(t),this.updateClouds(t),this.audio.tickAmbience(t);const i=this.playing?this.local.x:this.camera.position.x,r=this.playing?this.local.z:this.camera.position.z;this.world.stream(i,r,(a=this.remote)==null?void 0:a.x,(c=this.remote)==null?void 0:c.z),n||this.world.update(t),this.playing&&this.mobsOn&&!n&&this.mobs.stream(this.world,this.local.x,this.local.z);const o=this.world.weights(i,r);this.audio.setBiomeMix(o.forest,o.desert,o.mountain),this.updateBiomeBanner(i,r),this.updateAtmosphere(t),this.muzzleLight.intensity=Math.max(0,this.muzzleLight.intensity-t*18),this.blastLight.intensity=Math.max(0,this.blastLight.intensity-t*10),this.renderer.render(this.scene,this.camera),this.input.endFrame()}resize(){this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}rebuildWorld(t){this.arena=this.world.generate(t)}makeActor(t,e,n){return{id:t,name:e,team:n,x:0,y:0,z:0,vx:0,vy:0,vz:0,yaw:0,pitch:0,health:Tn,alive:!0,onGround:!1,slot:0,kills:0,deaths:0,respawn:0,limbs:Xs()}}spawnActor(t){const e=t.id==="local"&&this.bedSpawn?{...this.bedSpawn,yaw:Math.random()*Math.PI*2}:this.findSafeSpawn();t.x=e.x,t.y=e.y,t.z=e.z,t.yaw=e.yaw,t.pitch=0,t.vx=t.vy=t.vz=0,t.health=Tn,t.alive=!0,t.respawn=0,t.limbs=Xs(),t.slot=0,t.id==="local"&&(this.hunger=Math.max(this.hunger,70),this.starveAcc=0,this.equippedId="fists",this.view.setSlot(0,!0),this.craftOpen=!1)}makeSoldier(t){const e=new dt,n=(i,r,o,a,c,l,h,d)=>{const u=new Ot(new ye(r,o,a),new Oe({color:c,roughness:.8}));u.position.set(l,h,d),u.castShadow=!0,u.receiveShadow=!0,u.name=i,e.add(u),this.remoteParts[i]=u};return n("torso",.5,.7,.28,t,0,1.05,0),n("head",.38,.38,.38,13010498,0,1.55,0),n("leftLeg",.18,.7,.18,2830390,-.16,.35,0),n("rightLeg",.18,.7,.18,2830390,.16,.35,0),n("leftArm",.16,.55,.16,t,-.36,1.05,0),n("rightArm",.16,.55,.16,t,.36,1.05,0),e}buildSky(){const t=new me(190,24,16),e=[],n=t.getAttribute("position");for(let r=0;r<n.count;r++){const o=n.getY(r)/190,a=Math.max(0,Math.min(1,o*.5+.5)),c=new Gt().setRGB(.55+a*.25,.72+a*.16,.88+a*.1);o<.05&&c.setRGB(.72,.82,.7),e.push(c.r,c.g,c.b)}t.setAttribute("color",new se(e,3));const i=new Ot(t,new qn({vertexColors:!0,side:je,fog:!1}));this.scene.add(i)}buildClouds(){const t=new Ji({color:16054267});for(let e=0;e<14;e++){const n=new dt,i=3+e%3;for(let r=0;r<i;r++){const o=new Ot(new me(2.1+r%2*.4,10,8),t);o.position.set(r*2.4,r%2*.4,r%3*1.2),n.add(o)}n.position.set(e*17%90-5,30+e%4,e*23%90-5),this.clouds.add(n)}}updateClouds(t){for(const e of this.clouds.children)e.position.x+=t*1.4,e.position.x>95&&(e.position.x=-12)}updatePreview(t){this.previewT+=t*.12,this.view.root.visible=!1,this.titleBattle?this.titleBattle.update(t,this.camera):(this.camera.position.set(40+Math.cos(this.previewT)*34,24,40+Math.sin(this.previewT)*34),this.camera.lookAt(40,12,40))}updatePlay(t){var n;this.view.root.visible=!0,this.hitT=Math.max(0,this.hitT-t),this.hitT<=0&&(this.hitmarker="none"),this.blood=Math.max(this.injuryBlood(),this.blood-t*.35),this.updateHeal(t),this.weapons.cooldown=Math.max(0,this.weapons.cooldown-t),this.weapons.reloading>0&&(this.weapons.reloading-=t,this.weapons.reloading<=0&&this.finishReload()),this.local.alive?(this.updateSurvival(t),this.craftOpen&&!this.paused&&this.updateInventoryNav(),!this.craftOpen&&!this.paused&&this.sleeping<=0&&(this.updateLook(),this.updateMove(t),this.updatePlayInput(),this.updateCombat(t))):(this.local.respawn-=t,this.local.respawn<=0&&(this.spawnActor(this.local),this.hunger=70,(n=this.net)==null||n.send({t:"respawn"}))),this.lastDt=t,this.updateCamera(),this.craftOpen&&this.mode==="solo"||(this.updateRemote(t),this.updateGrenades(t),this.updateArrows(t),this.updateTracers(t),this.updateParticles(t),this.updateFalling(t),this.updatePickups(t),this.updateTnt(t),this.updateMobs(t),this.updateMobAudio(t),this.updateWildlifeAudio(t),this.updateWaves(t),this.updateHighlight(),this.netTick(t)),this.hud.update({health:this.local.health,hunger:this.hunger,slot:this.local.slot,weapons:this.weapons,blocks:this.blocks,owned:this.owned,scoped:this.scoped,hitmarker:this.hitmarker,breaking:this.breaking,kills:this.local.kills,deaths:this.local.deaths,feed:this.feed,scoreboard:this.scoreRows(),showBoard:this.input.down("Tab"),alive:this.local.alive,respawnIn:this.local.respawn,objective:this.objectiveText(),biome:this.world.biomeName(this.local.x,this.local.z),heading:this.headingLabel(),ammoLabel:this.ammoLabel(),limbs:this.local.limbs,blood:this.blood,healing:this.healing,healProgress:this.healTotal>0?this.healElapsed/this.healTotal:0,healRemaining:Math.max(0,this.healTotal-this.healElapsed),inventory:this.inventory,armor:this.armor,phase:Mi(this.dayTime).phase,craftOpen:this.craftOpen,toast:this.toastT>0?this.toast:"",sleepFade:this.sleepFade,hasBed:this.hasBed,stealth:this.hasGhillie,ghillieDurability:this.ghillieDurability,carry:this.carryWindow(),carryOffset:this.carryOffset,equippedId:this.equippedId,crouched:this.crouched,skin:this.skin,playerSkin:this.playerSkin,...this.bossHud()}),this.checkEnd()}injuryBlood(){return Math.max(0,(Tn-this.local.health)/Tn)*.62}beginHeal(){const t=b1(this.local.health,this.local.limbs);t<=.02||(this.healing=!0,this.healElapsed=0,this.healTotal=t,this.healStartHealth=this.local.health,this.healStartLimbs=M1(this.local.limbs))}updateHeal(t){const e=this.input.down("KeyH");if(e&&!this.hWas&&this.local.alive&&(this.healLatched?(this.healLatched=!1,this.healing=!1):this.beginHeal()),!e&&this.hWas&&(this.healing&&this.healElapsed<.25?this.healLatched=!0:this.healLatched||(this.healing=!1)),this.hWas=e,!(this.local.alive&&this.healing&&(e||this.healLatched)))return;this.healElapsed+=t;const i=Math.min(1,this.healElapsed/Math.max(.001,this.healTotal));this.local.health=this.healStartHealth+(Tn-this.healStartHealth)*i,this.local.limbs=T1(this.healStartLimbs,i),this.blood=Math.max(0,this.injuryBlood()*(1-i)),i>=1&&(this.local.health=Tn,this.local.limbs=Xs(),this.healing=!1,this.healLatched=!1,this.blood=0)}updateLook(){if(!this.input.locked)return;const{dx:t,dy:e}=this.input.consumeMouse(),n=(this.scoped?7e-4:.0022)*this.settings.sensitivity,i=zn(this.local.limbs.rightArm)?.004:this.local.limbs.rightArm<40?.0015:0,r=this.settings.invertY?1:-1;this.local.yaw-=t*n+Math.sin(performance.now()/180)*i,this.local.pitch+=r*e*n+Math.cos(performance.now()/210)*i,this.local.pitch=Math.max(-1.45,Math.min(1.45,this.local.pitch))}updateMove(t){const e=zn(this.local.limbs.leftLeg)||zn(this.local.limbs.rightLeg),n=this.local.limbs.leftLeg<40||this.local.limbs.rightLeg<40;this.crouched=this.input.down("ControlLeft")||this.input.down("ControlRight")||this.input.down("KeyC");const i=!this.crouched&&this.hunger>0&&!e&&(this.input.down("ShiftLeft")||this.input.down("ShiftRight"));this.sprinting=i;const r=(i?df:hf)*(this.crouched?.48:1)*(this.scoped?.45:1)*(e?.52:n?.78:1);this.camera.rotation.order="YXZ",this.camera.rotation.y=this.local.yaw,this.camera.rotation.x=this.local.pitch,this.camera.rotation.z=0,this.camera.updateMatrixWorld();const o=this.camera.getWorldDirection(new P);o.y=0,o.lengthSq()<1e-8?o.set(-Math.sin(this.local.yaw),0,-Math.cos(this.local.yaw)):o.normalize();const a=new P().crossVectors(o,new P(0,1,0)).normalize(),c=new P;this.input.down("KeyW")&&c.add(o),this.input.down("KeyS")&&c.sub(o),this.input.down("KeyA")&&c.sub(a),this.input.down("KeyD")&&c.add(a);const l=c.length();l>0&&c.multiplyScalar(r/l),this.local.vx=c.x,this.local.vz=c.z,this.input.down("Space")&&this.local.onGround&&!this.crouched&&(this.local.vy=uf,this.local.onGround=!1,this.jumped=!0,this.audio.play("jump",.5)),this.local.vy-=Ca*t;const h=this.world.collideAABB(this.local.x,this.local.y,this.local.z,lf/2,this.crouched?1.25:_l,this.local.vx,this.local.vy,this.local.vz,t);this.local.x=h.x,this.local.y=h.y,this.local.z=h.z,this.local.vx=h.vx,this.local.vy=h.vy,this.local.vz=h.vz,this.local.onGround=h.onGround,i&&l>0&&this.mobs.hear(this.local.x,this.local.z,this.hasGhillie?4:8)}updatePlayInput(){this.input.consumeWheel(),this.input.down("KeyR")&&this.weapons.reloading<=0&&this.startReload()}updateInventoryNav(){const t=this.input.consumeWheel();t&&this.scrollCarry(t>0?1:-1);const e=this.input.down("ArrowLeft")||this.input.down("ArrowUp"),n=this.input.down("ArrowRight")||this.input.down("ArrowDown");(e||n)&&!this.invArrowLatch&&this.scrollCarry(n?1:-1),this.invArrowLatch=e||n}carryList(){const t=[{id:"fists",name:"Fists",count:1,slot:0}];this.owned[1]&&t.push({id:"shotgun",name:"Shotgun",count:this.weapons.mag[1],slot:1}),this.owned[2]&&t.push({id:"rifle",name:"Assault Rifle",count:this.weapons.mag[0],slot:2}),this.owned[3]&&t.push({id:"lmg",name:"Heavy LMG",count:this.weapons.mag[4],slot:3}),this.owned[4]&&t.push({id:"sniper",name:"Sniper Rifle",count:this.weapons.mag[2],slot:4}),(this.owned[5]||this.weapons.grenades>0)&&t.push({id:"grenades",name:"Frag Grenades",count:this.weapons.grenades,slot:5});const e=this.weapons.reserve.reduce((n,i)=>n+i,0);e>0&&t.push({id:"ammo",name:"Ammo",count:e,slot:this.local.slot}),this.hasBed&&t.push({id:"bed",name:"Bedroll",count:1,slot:0}),t.push({id:"meat",name:"Meat",count:this.inventory.meat,slot:0}),this.inventory.cookedMeat>0&&t.push({id:"cooked",name:"Cooked Meat",count:this.inventory.cookedMeat,slot:0}),t.push({id:"wood",name:"Wood",count:this.inventory.wood,slot:6}),t.push({id:"stone",name:"Stone",count:this.inventory.stone,slot:7}),t.push({id:"iron",name:"Iron",count:this.inventory.iron,slot:0}),t.push({id:"sulfur",name:"Sulfur",count:this.inventory.gunpowder,slot:0}),t.push({id:"sand",name:"Sand",count:this.inventory.sand,slot:0}),this.inventory.sandstone>0&&t.push({id:"sandstone",name:"Sandstone",count:this.inventory.sandstone,slot:8}),this.inventory.dirt>0&&t.push({id:"dirt",name:"Dirt",count:this.inventory.dirt,slot:9}),t.push({id:"fur",name:"Fur",count:this.inventory.fur,slot:0}),this.inventory.foliage>0&&t.push({id:"foliage",name:"Foliage",count:this.inventory.foliage,slot:0}),(this.hasGhillie||this.packGhillie)&&t.push({id:"ghillie",name:"Ghillie Suit",count:1,slot:0});for(const n of["helmet","chest","arms","legs"]){const i=this.armor[n];i&&t.push({id:`armor-${n}`,name:`${i.tier==="iron"?"Iron":"Fur"} ${n}`,count:Math.ceil(i.durability),slot:0})}for(const n of this.packArmor)t.push({id:`pack-${n.slot}`,name:`${n.piece.tier==="iron"?"Iron":"Fur"} ${n.slot}`,count:Math.ceil(n.piece.durability),slot:0});return t}carryWindow(){const t=this.carryList();if(t.length===0)return[];this.carryOffset=(this.carryOffset%t.length+t.length)%t.length;const e=[];for(let n=0;n<pf;n++)e.push(t[(this.carryOffset+n)%t.length]);return e}scrollCarry(t){const e=this.carryList();e.length!==0&&(this.carryOffset=(this.carryOffset+t+e.length*8)%e.length)}useCarryId(t){var i;const e=this.carryList(),n=e.findIndex(r=>r.id===t);t==="fists"?(this.equippedId=t,this.selectSlot(0)):t==="shotgun"?(this.equippedId=t,this.selectSlot(1)):t==="rifle"?(this.equippedId=t,this.selectSlot(2)):t==="lmg"?(this.equippedId=t,this.selectSlot(3)):t==="sniper"?(this.equippedId=t,this.selectSlot(4)):t==="grenades"?(this.equippedId=t,this.selectSlot(5)):t==="wood"?this.inventory.wood<=0?this.showToast("No wood to place"):(this.equippedId=t,this.selectSlot(6)):t==="stone"?this.inventory.stone<=0?this.showToast("No stone to place"):(this.equippedId=t,this.selectSlot(7)):t==="sandstone"?(this.equippedId=t,this.selectSlot(8)):t==="dirt"?(this.equippedId=t,this.selectSlot(9)):t==="meat"?this.tryEat("meat"):t==="cooked"?this.tryEat("cooked"):t==="bed"?this.trySleep():t==="ghillie"?this.toggleGhillie():t.startsWith("armor-")?this.toggleArmor(t.slice(6)):t.startsWith("pack-")?this.toggleArmor(t.slice(5)):this.showToast(((i=e[n])==null?void 0:i.name)??t),this.syncBlocks()}headingLabel(){const t=(-this.local.yaw*180/Math.PI+360)%360;return["N","NE","E","SE","S","SW","W","NW"][Math.round(t/45)%8]}ammoLabel(){const t=this.local.slot;if(t===0)return"Fists";if(t===5)return`Frag Grenades  ${this.weapons.grenades}`;if(t===6)return`Wood  ${this.inventory.wood}`;if(t===7)return`Stone  ${this.inventory.stone}`;if(t===8)return`Sandstone  ${this.inventory.sandstone}`;if(t===9)return`Dirt  ${this.inventory.dirt}`;const e=this.gunIndex(t);return e<0?"Fists":`${pn[e].name}  ${this.weapons.mag[e]} / ${this.weapons.reserve[e]}`}toggleGhillie(){if(this.hasGhillie){this.hasGhillie=!1,this.packGhillie=!0,this.view.setGhillie("none"),this.showToast("Ghillie Suit unequipped");return}if(!this.packGhillie){this.showToast("Craft a Ghillie Suit first");return}this.packGhillie=!1,this.hasGhillie=!0,this.view.setGhillie(this.world.weights(this.local.x,this.local.z).desert>.5?"desert":"forest"),this.showToast("Ghillie Suit equipped")}toggleArmor(t){const e=this.armor[t];if(e){this.packArmor.push({slot:t,piece:e}),this.armor[t]=null,this.showToast("Armor unequipped");return}const n=this.packArmor.findIndex(i=>i.slot===t);if(n<0){this.showToast("No armor for that slot");return}this.armor[t]=this.packArmor[n].piece,this.packArmor.splice(n,1),this.showToast("Armor equipped")}selectSlot(t){if(t>=1&&t<=5&&!this.owned[t]){this.showToast(t===3?"Heavy LMG is a Forest Warden boss drop":t===4?"Sniper Rifle is a Canyon Juggernaut boss drop":"Craft this weapon first");return}this.local.slot=t,this.view.setSlot(t,t<1||t>5||this.owned[t]),this.scoped=!1,this.camera.fov=this.settings.fov,this.camera.updateProjectionMatrix()}updateCombat(t){const e=this.local.slot,n=e>=6,i=this.lookDir(),r=this.eye();if(this.punchCd=Math.max(0,this.punchCd-t),e===4&&this.input.rightPressed&&this.owned[4]&&(this.scoped=!this.scoped,this.camera.fov=this.scoped?22:this.settings.fov,this.camera.updateProjectionMatrix()),n)this.input.left?this.tryBreak(t,r,i):(this.breaking=0,this.breakTarget=""),this.input.rightPressed&&this.tryPlace(r,i);else if(e===0||!this.owned[e])this.input.left?this.tryBreak(t,r,i):(this.breaking=0,this.breakTarget=""),this.input.leftPressed&&this.tryPunch(r,i);else{this.input.left||(this.breaking=0,this.breakTarget="");const o=this.gunIndex(e);(pn[o].auto?this.input.left:this.input.leftPressed)&&this.tryFire(r,i)}}tryFire(t,e){var o;const n=this.gunIndex();if(n<0||!this.owned[this.local.slot])return;const i=pn[n];if(this.weapons.cooldown>0||this.weapons.reloading>0)return;if(n===3){if(this.weapons.grenades<=0)return;this.weapons.grenades-=1,this.weapons.cooldown=1/i.fireRate,this.throwGrenade(t,e),this.view.punch();return}if(this.weapons.mag[n]<=0){this.startReload();return}this.weapons.mag[n]-=1,this.weapons.cooldown=1/i.fireRate,this.view.punch(),this.muzzleLight.intensity=3.4,this.audio.duckAmbience(.55,.35),this.local.pitch+=i.recoil;const r=n===1?"shotgun_shot":n===2?"sniper_shot":"ar_shot";this.audio.play(r),this.mobs.hear(this.local.x,this.local.z,this.hasGhillie?12:28),(o=this.net)==null||o.send({t:"shot",x:t.x,y:t.y,z:t.z,dx:e.x,dy:e.y,dz:e.z,w:n});for(let a=0;a<i.pellets;a++){const c=e.clone();c.x+=(Math.random()-.5)*i.spread*(this.scoped?.15:1),c.y+=(Math.random()-.5)*i.spread*(this.scoped?.15:1),c.z+=(Math.random()-.5)*i.spread*(this.scoped?.15:1),c.normalize(),this.hitscan(t,c,i.range,i.damage,i.headMult,!0)}}hitscan(t,e,n,i,r,o){var f,g,_;const a=this.world.raycast(t.x,t.y,t.z,e.x,e.y,e.z,n);let c=a?a.dist:n,l=a?"block":"none",h=-1,d=!1;if((f=this.remote)!=null&&f.alive&&o){const m=bx(t.x,t.y,t.z,e.x,e.y,e.z,this.remote.x-.3,this.remote.y,this.remote.z-.3,this.remote.x+.3,this.remote.y+1.8,this.remote.z+.3,c);m!==null&&this.canHurt(this.remote)&&(c=m,l="remote",d=t.y+e.y*m>this.remote.y+1.45)}for(const m of this.mobs.mobs){const p=V1(m,t.x,t.y,t.z,e.x,e.y,e.z,c);p&&(c=p.dist,l="mob",h=m.id,d=p.headshot)}const u=t.clone().add(e.clone().multiplyScalar(c));if(this.spawnTracer(t,u),l==="block"&&a)((g=a.prop)==null?void 0:g.kind)==="tnt"?this.primeTnt(a.prop.id,a.prop.x,a.prop.z):a.prop&&this.damageProp(a.prop,i),this.burst(a.x,a.y+.6,a.z,8947848,3);else if(l==="remote"&&this.remote){const m=i*(d?r:1),p=t.y+e.y*c,S=(this.remote.x-t.x)*Math.cos(this.local.yaw)-(this.remote.z-t.z)*Math.sin(this.local.yaw);this.damageRemote(m,d,Oh(p,this.remote.y,d,S))}else if(l==="mob"){const m=this.mobs.mobs.find(p=>p.id===h);if(m){const p=m.hit(i*(d?r:1),this.local.x,this.local.z,d);this.markHit(p,d),(_=this.net)==null||_.send({t:"mobhit",id:m.id,dmg:i,head:d,x:this.local.x,z:this.local.z}),p&&this.onMobKilled(m)}}}canHurt(t){return this.mode==="coop"?!1:t.team!==this.local.team}damageRemote(t,e,n="torso"){var i,r;this.remote&&(this.markHit(!1,e),(i=this.net)==null||i.send({t:"hit",dmg:t,head:e,part:n}),((r=this.net)==null?void 0:r.role)!=="guest"&&this.applyDamage(this.remote,t,this.local.name,e,n))}applyDamage(t,e,n,i,r=i?"head":"torso"){var o;if(t.alive){if(t.id==="local"){const a=p1(this.armor,r,e);e=a.damage,a.broke&&this.showToast("Armor piece broke"),this.hasGhillie&&(this.ghillieDurability=Math.max(0,this.ghillieDurability-Math.max(1,e*.2)),this.ghillieDurability<=0&&(this.hasGhillie=!1,this.view.setGhillie("none"),this.showToast("Ghillie Suit wore out")))}t.health-=e,va(t.limbs,r,e),t.id==="local"&&(this.audio.play("hurt"),this.blood=Math.min(1,this.blood+Math.min(.85,e/28)+this.injuryBlood()*.25),this.healing=!1),t.health<=0&&(t.health=0,t.alive=!1,t.deaths+=1,t.respawn=ff,n===this.local.name&&(this.local.kills+=1,this.markHit(!0,i)),t.id==="local"&&(this.craftOpen=!1),this.pushFeed(`${n} eliminated ${t.name}${i?" (headshot)":""}`),(o=this.net)==null||o.send({t:"die",killer:n,victim:t.id,head:i}))}}markHit(t,e){this.hitmarker=t||e?"kill":"hit",this.hitT=.12,this.audio.play("hitmarker",t?1:.7)}onMobKilled(t){if(this.local.kills+=1,this.pushFeed(`You took down a ${t.kind}`),t.kind==="warden"){this.owned[3]=!0,qr(this.weapons,4),this.equippedId="lmg",this.selectSlot(3),this.showToast("Forest Warden defeated — Heavy LMG acquired");return}if(t.kind==="colossus"){this.owned[4]=!0,qr(this.weapons,2),this.equippedId="sniper",this.selectSlot(4),this.showToast("Canyon Juggernaut defeated — Sniper Rifle acquired");return}if(!t.hostile){const n=1+(Math.random()<.45?1:0),i=1+(Math.random()<.5?1:0);this.inventory.fur+=n,this.inventory.meat+=i,this.showToast(`+${n} Fur  +${i} Meat`);return}Math.random()<.5?this.addPickup(t.x,t.y+.4,t.z,"health"):(this.inventory.gunpowder+=1,this.showToast("+1 Gunpowder"))}tryBreak(t,e,n){const i=this.world.raycast(e.x,e.y,e.z,n.x,n.y,n.z,ko);if(!(i!=null&&i.prop)){this.breaking=0;return}const r=`${i.prop.id}`;this.breakTarget!==r&&(this.breakTarget=r,this.breaking=0),this.breaking+=t/Math.max(.12,this.world.hardness(i.prop)),this.breaking>=1&&(this.finishProp(i.prop),this.breaking=0)}tryPlace(t,e){var c;if(!this.world.raycast(t.x,t.y,t.z,e.x,e.y,e.z,ko))return;const i=this.local.slot-6;if(i<0||i>3||this.blocks[i]<=0)return;const r=this.local.x+e.x*2.2,o=this.local.z+e.z*2.2;if(this.overlapsActor(r,this.world.surfaceY(r,o),o,this.local)||this.remote&&this.overlapsActor(r,this.world.surfaceY(r,o),o,this.remote))return;const a=this.world.place(i,r,o,this.local.yaw);a&&(this.spendPlace(i),this.audio.play("block_place"),(c=this.net)==null||c.send({t:"place",kind:a.kind,x:r,z:o,yaw:this.local.yaw}))}finishProp(t){var i;const e=this.world.damageProp(t.id,999);this.audio.play("block_break"),this.burst(t.x,t.y+.6,t.z,9071162,8),(i=this.net)==null||i.send({t:"prop",id:t.id,key:t.key}),t.kind==="tnt"&&this.explode(t.x,t.y+.4,t.z,4.2,95);const n=this.world.harvest(t);n&&this.showToast(y1(this.inventory,n)),this.syncBlocks(),e&&this.collapseAround(t)}overlapsActor(t,e,n,i){return i.x+.3>t&&i.x-.3<t+1&&i.y+_l>e&&i.y<e+1&&i.z+.3>n&&i.z-.3<n+1}startReload(){const t=this.gunIndex();if(t<0||t===3)return;const e=pn[t];if(this.weapons.mag[t]>=e.magSize||this.weapons.reserve[t]<=0)return;const n=zn(this.local.limbs.rightArm)?1.9:this.local.limbs.rightArm<40?1.35:1;this.weapons.reloading=e.reloadTime*n,this.view.startReload(),this.audio.play("reload")}finishReload(){const t=this.gunIndex();if(t<0||t===3)return;const n=pn[t].magSize-this.weapons.mag[t],i=Math.min(n,this.weapons.reserve[t]);this.weapons.mag[t]+=i,this.weapons.reserve[t]-=i,this.weapons.reloading=0}throwGrenade(t,e){var r;const n=new Ot(new ye(.18,.22,.18),new Ji({color:4156210}));this.scene.add(n);const i={x:t.x+e.x*.4,y:t.y+e.y*.4,z:t.z+e.z*.4,vx:e.x*16,vy:e.y*16+3,vz:e.z*16,fuse:1.55,mesh:n,owner:this.local.id};this.grenades.push(i),(r=this.net)==null||r.send({t:"nade",x:i.x,y:i.y,z:i.z,vx:i.vx,vy:i.vy,vz:i.vz})}updateGrenades(t){for(let e=this.grenades.length-1;e>=0;e--){const n=this.grenades[e];n.fuse-=t,n.vy-=Ca*t;const i=this.world.collideAABB(n.x,n.y,n.z,.12,.22,n.vx,n.vy,n.vz,t);i.x===n.x&&Math.abs(n.vx)>.2&&(n.vx*=-.45),i.z===n.z&&Math.abs(n.vz)>.2&&(n.vz*=-.45),i.onGround?(n.vy=Math.abs(n.vy)*.35,n.vx*=.7,n.vz*=.7):(n.vx=i.vx,n.vy=i.vy,n.vz=i.vz),n.x=i.x,n.y=i.y,n.z=i.z,n.mesh.position.set(n.x,n.y+.1,n.z);const r=n.fuse<.5&&Math.sin(n.fuse*40)>0;n.mesh.material.emissive.setHex(r?11149824:0),n.fuse<=0&&(this.explode(n.x,n.y,n.z,3.3,88),this.scene.remove(n.mesh),this.grenades.splice(e,1))}}explode(t,e,n,i,r){var a;this.audio.setListener({x:this.local.x,y:this.local.y+lr,z:this.local.z,yaw:this.local.yaw}),this.audio.playAt("grenade_explode",t,e,n,1,52,.96+Math.random()*.08,3.4),this.audio.duckAmbience(.28,1.1),this.blastLight.position.set(t,e+.6,n),this.blastLight.intensity=8,this.mobs.hear(t,n,36),this.applyBlastShake(t,e,n,i);const o=this.world.explode(t,e,n,i);for(const c of o)this.burst(c.x,c.y+.5,c.z,7829367,2),c.kind==="tnt"&&this.primedTnt.push({id:c.id,x:c.x,y:c.y,z:c.z,fuse:.15+Math.random()*.25}),this.spawnFallingProp(c);(a=this.net)==null||a.send({t:"boom",x:t,y:e,z:n,r:i}),this.hurtFromBlast(this.local,t,e,n,i,r),this.remote&&this.hurtFromBlast(this.remote,t,e,n,i,r);for(const c of this.mobs.mobs){const l=Math.hypot(c.x-t,c.y-e,c.z-n);if(l<i+1.2){const h=Math.max(0,1-l/(i+1.2));c.hit(r*h*h,t,n,!1)&&this.onMobKilled(c)}}this.burst(t,e,n,16755268,16)}applyBlastShake(t,e,n,i){const r=i*2.6,o=Math.hypot(this.local.x-t,this.local.y+lr-e,this.local.z-n);if(o>=r)return;const a=Math.max(0,1-o/r),c=a*a*(3-2*a),l=.08+c*.62,h=.22+c*.42;(l>=this.shakeAmp*(this.shakeTime/this.shakeDur)||this.shakeTime<=0)&&(this.shakeAmp=l,this.shakeDur=h,this.shakeTime=h)}hurtFromBlast(t,e,n,i,r,o){if(!t.alive)return;const a=t.x-e,c=t.y+.9-n,l=t.z-i,h=Math.hypot(a,c,l),d=r+.7;if(h>=d)return;const u=Math.max(0,1-h/d),f=o*u*u;if(f<1)return;const g=a*Math.cos(t.yaw)-l*Math.sin(t.yaw),_=Oh(n,t.y,n>t.y+1.45,g);this.applyDamage(t,f,"Explosion",_==="head",_),u>.45&&(va(t.limbs,n<t.y+.7?"leftLeg":"torso",f*.35),va(t.limbs,g<0?"rightLeg":"leftLeg",f*.28));const m=1/Math.max(.35,h),p=16*u;t.vx+=a*m*p,t.vz+=l*m*p,t.vy+=3.2+7.5*u,t.onGround=!1}primeTnt(t,e,n){this.primedTnt.some(i=>i.id===t)||this.primedTnt.push({id:t,x:e,y:this.world.surfaceY(e,n),z:n,fuse:1.2})}updateTnt(t){for(let e=this.primedTnt.length-1;e>=0;e--){const n=this.primedTnt[e];n.fuse-=t,n.fuse<=0&&(this.world.props.remove(n.id),this.explode(n.x,n.y+.4,n.z,4.2,100),this.primedTnt.splice(e,1))}}spawnTracer(t,e){const n=new Fe().setFromPoints([t,e]),i=new Bc(n,new fo({color:16772744}));this.scene.add(i),this.tracers.push({line:i,life:.06})}updateTracers(t){for(let e=this.tracers.length-1;e>=0;e--)this.tracers[e].life-=t,this.tracers[e].life<=0&&(this.scene.remove(this.tracers[e].line),this.tracers[e].line.geometry.dispose(),this.tracers.splice(e,1))}burst(t,e,n,i,r){for(let o=0;o<r;o++){const a=new Ot(new ye(.08,.08,.08),new Ji({color:i}));a.position.set(t,e,n),this.scene.add(a),this.particles.push({mesh:a,vx:(Math.random()-.5)*6,vy:Math.random()*5,vz:(Math.random()-.5)*6,life:.35+Math.random()*.25})}}updateParticles(t){for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];n.life-=t,n.vy-=12*t,n.mesh.position.x+=n.vx*t,n.mesh.position.y+=n.vy*t,n.mesh.position.z+=n.vz*t,n.life<=0&&(this.scene.remove(n.mesh),this.particles.splice(e,1))}}spawnPads(){for(const t of this.arena.pickups)this.addPickup(t.x,t.y+.4,t.z,t.kind)}addPickup(t,e,n,i){const r=i==="health"||i==="food"?14826299:i==="ammo"?13939786:4156210,o=new Ot(new ye(.35,.35,.35),new Ji({color:r}));o.position.set(t,e,n),this.scene.add(o),this.pickups.push({x:t,y:e,z:n,kind:i,mesh:o,cooldown:0})}updatePickups(t){for(const e of this.pickups)e.cooldown=Math.max(0,e.cooldown-t),e.mesh.rotation.y+=t*1.5,e.mesh.position.y=e.y+Math.sin(performance.now()/300)*.08,e.mesh.visible=e.cooldown<=0,!(e.cooldown>0||!this.local.alive)&&Math.hypot(this.local.x-e.x,this.local.y-e.y,this.local.z-e.z)<1.2&&(e.kind==="health"&&(this.local.health=Math.min(Tn,this.local.health+40)),e.kind==="food"&&(this.hunger=Math.min(100,this.hunger+20)),e.kind==="ammo"&&td(this.weapons),e.kind==="grenade"&&(this.weapons.grenades=Math.min(4,this.weapons.grenades+2)),e.cooldown=12,this.audio.play("pickup"))}updateArrows(t){for(let e=this.arrows.length-1;e>=0;e--){const n=this.arrows[e];n.life-=t,n.vy-=8*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.mesh.position.set(n.x,n.y,n.z),n.mesh.lookAt(n.x+n.vx,n.y+n.vy,n.z+n.vz);const i=n.y<=this.world.getTerrainHeight(n.x,n.z)+.05||this.world.get(n.x,n.y,n.z)!==0,r=this.local.alive&&Math.hypot(this.local.x-n.x,this.local.y+1-n.y,this.local.z-n.z)<.7;r&&this.applyDamage(this.local,11,"Raider",n.y>this.local.y+1.4),(n.life<=0||i||r)&&(this.scene.remove(n.mesh),this.arrows.splice(e,1))}}updateMobs(t){if(!this.mobsOn&&this.mode==="pvp"||!(!this.net||this.net.role!=="guest"))return;const n=[{id:"local",x:this.local.x,y:this.local.y,z:this.local.z,alive:this.local.alive,team:this.local.team,detectScale:this.detectScale()}];this.remote&&n.push({id:"remote",x:this.remote.x,y:this.remote.y,z:this.remote.z,alive:this.remote.alive,team:this.remote.team}),this.mobs.update(t,this.world,n,{hurtPlayer:(i,r,o)=>{const a=i==="local"?this.local:this.remote;a&&this.applyDamage(a,r,o,!1)},explode:(i,r,o,a,c)=>this.explode(i,r,o,a,c),arrow:(i,r,o,a,c,l)=>this.spawnArrow(i,r,o,a,c,l),drop:(i,r,o,a)=>this.addPickup(i,r+.4,o,a),hiss:(i,r,o)=>this.audio.playAt("hiss",i,r,o,.8,22),vocal:(i,r,o,a)=>{const c=i==="zombie_groan"?1.04+Math.random()*.16:i==="spider_hiss"?.94+Math.random()*.12:1;this.audio.playAt(i,r,o,a,i.startsWith("spider")?.82:.9,26,c)}})}updateMobAudio(t){if(this.audio.setListener({x:this.local.x,y:this.local.y+lr,z:this.local.z,yaw:this.local.yaw}),!!this.mobsOn)for(const e of this.mobs.mobs){const n=this.mobAudio.get(e.id)??{mood:e.mood,cd:.4+Math.random()};if(n.cd-=t,n.mood!=="dead"&&e.mood==="dead"&&(e.kind==="zombie"&&this.audio.playAt("zombie_death",e.x,e.y+1.2,e.z,.88,26,.74+Math.random()*.1),e.kind==="spider"&&this.audio.playAt("spider_hiss",e.x,e.y+.4,e.z,.8,26,.9+Math.random()*.12)),e.mood!=="dead"&&n.cd<=0){const i=Math.hypot(e.x-this.local.x,e.z-this.local.z);if(e.kind==="zombie"&&i<26)this.audio.playAt("zombie_groan",e.x,e.y+1.4,e.z,.86,26,.9+Math.random()*.18),n.cd=2.4+Math.random()*2.2;else if(e.kind==="spider"&&i<26){const r=e.mood==="chase"||e.mood==="patrol"||e.mood==="flee";this.audio.playAt(r?"spider_skitter":"spider_hiss",e.x,e.y+.35,e.z,.78,26,.92+Math.random()*.14),n.cd=r?.32+Math.random()*.16:1.8+Math.random()}else e.kind==="deer"&&i<26?(this.audio.playAt("animal_deer",e.x,e.y+1.1,e.z,.7,26,.94+Math.random()*.12),n.cd=3.6+Math.random()*3.4):e.kind==="boar"&&i<26?(this.audio.playAt("animal_boar",e.x,e.y+.6,e.z,.68,26,.9+Math.random()*.14),n.cd=4.2+Math.random()*3.8):e.kind==="wolf"&&i<26?(this.audio.playAt("animal_wolf",e.x,e.y+.8,e.z,.66,26,.92+Math.random()*.12),n.cd=5.2+Math.random()*4.2):e.kind==="bear"&&i<26?(this.audio.playAt("animal_bear",e.x,e.y+1,e.z,.7,26,.88+Math.random()*.1),n.cd=6.4+Math.random()*4.6):e.kind==="eagle"&&i<28?(this.audio.playAt("animal_eagle",e.x,e.y+.6,e.z,.62,28,.94+Math.random()*.12),n.cd=5.8+Math.random()*4.4):e.kind==="coyote"&&i<26?(this.audio.playAt("animal_coyote",e.x,e.y+.7,e.z,.52,26,.94+Math.random()*.12),n.cd=7.2+Math.random()*5.4):e.kind==="rattlesnake"&&i<22?(this.audio.playAt("animal_rattlesnake",e.x,e.y+.2,e.z,.5,22,.96+Math.random()*.1),n.cd=6.8+Math.random()*5.2):e.kind==="lizard"&&i<22?(this.audio.playAt("animal_lizard",e.x,e.y+.2,e.z,.46,22,.94+Math.random()*.12),n.cd=7.4+Math.random()*5.6):e.kind==="hawk"&&i<28?(this.audio.playAt("animal_hawk",e.x,e.y+.5,e.z,.5,28,.94+Math.random()*.12),n.cd=6.6+Math.random()*5):e.kind==="owl"&&i<26?(this.audio.playAt("animal_owl",e.x,e.y+.5,e.z,.48,26,.92+Math.random()*.12),n.cd=7.8+Math.random()*5.8):e.kind==="goat"&&i<26?(this.audio.playAt("animal_mountain_goat",e.x,e.y+.9,e.z,.58,28,.94+Math.random()*.1),n.cd=6.2+Math.random()*4.4):e.kind==="lion"&&i<28?(this.audio.playAt("animal_mountain_lion",e.x,e.y+.8,e.z,.62,30,.9+Math.random()*.1),n.cd=8.4+Math.random()*5.2):e.kind==="ram"&&i<26?(this.audio.playAt("animal_ram",e.x,e.y+.9,e.z,.56,28,.92+Math.random()*.12),n.cd=7.1+Math.random()*4.8):e.kind==="vulture"&&i<32?(this.audio.playAt("animal_vulture",e.x,e.y+.6,e.z,.5,34,.94+Math.random()*.1),n.cd=6.8+Math.random()*5):n.cd=.6}n.mood=e.mood,this.mobAudio.set(e.id,n)}}updateWildlifeAudio(t){const e=this.world.weights(this.local.x,this.local.z);for(const n of Object.keys(this.wildlifeCd))this.wildlifeCd[n]-=t;e.forest>.42&&(this.wildlifeCd.woodsDeer<=0&&(this.emitWildlife("animal_deer",!0,8,18,1.1,.55,28),this.wildlifeCd.woodsDeer=5.5+Math.random()*4.5),this.wildlifeCd.wolf<=0&&(this.emitWildlife("animal_wolf",!0,10,22,1,.5,32),this.wildlifeCd.wolf=8+Math.random()*6),this.wildlifeCd.bear<=0&&(this.emitWildlife("animal_bear",!0,7,16,1.2,.58,28),this.wildlifeCd.bear=11+Math.random()*7),this.wildlifeCd.eagle<=0&&(this.emitWildlife("animal_eagle",!0,6,18,0,.48,36,3.2,!0),this.wildlifeCd.eagle=7+Math.random()*5)),e.desert>.42&&(this.wildlifeCd.snake<=0&&(this.emitWildlife("animal_rattlesnake",!1,4,12,.3,.42,22),this.wildlifeCd.snake=12+Math.random()*9),this.wildlifeCd.lizard<=0&&(this.emitWildlife("animal_lizard",!1,4,11,.25,.38,20),this.wildlifeCd.lizard=14+Math.random()*10),this.wildlifeCd.coyote<=0&&(this.emitWildlife("animal_coyote",!1,18,30,1.4,.3,44,7),this.wildlifeCd.coyote=18+Math.random()*12),this.wildlifeCd.hawk<=0&&(this.emitWildlife("animal_hawk",!1,8,20,0,.36,38,3.4,!0),this.wildlifeCd.hawk=15+Math.random()*9),this.wildlifeCd.owl<=0&&(this.emitWildlife("animal_owl",!1,10,22,0,.32,36,3.6,!0),this.wildlifeCd.owl=17+Math.random()*11)),e.mountain>.42&&(this.wildlifeCd.goat<=0&&(this.emitWildlife("animal_mountain_goat",!0,6,16,1,.52,28),this.wildlifeCd.goat=6+Math.random()*5),this.wildlifeCd.lion<=0&&(this.emitWildlife("animal_mountain_lion",!0,8,18,.8,.55,30),this.wildlifeCd.lion=9+Math.random()*6),this.wildlifeCd.ram<=0&&(this.emitWildlife("animal_ram",!0,7,16,.9,.5,28),this.wildlifeCd.ram=8+Math.random()*6),this.wildlifeCd.vulture<=0&&(this.emitWildlife("animal_vulture",!0,8,22,0,.46,38,3.4,!0),this.wildlifeCd.vulture=7+Math.random()*6))}emitWildlife(t,e,n,i,r,o,a,c=2.2,l=!1){const h=Math.random()*Math.PI*2,d=n+Math.random()*(i-n),u=this.local.x+Math.cos(h)*d,f=this.local.z+Math.sin(h)*d,g=this.world.surfaceY(u,f),_=l?Math.min(36,g+14+Math.random()*10):g+r;this.audio.playAt(t,u,_,f,o,a,.92+Math.random()*.14,c)}spawnArrow(t,e,n,i,r,o){const a=Math.hypot(i,r,o)||1,c=22,l=new Ot(new ye(.05,.05,.45),new Ji({color:7031336}));this.scene.add(l),this.arrows.push({x:t,y:e,z:n,vx:i/a*c,vy:r/a*c,vz:o/a*c,life:2.5,mesh:l}),this.audio.play("arrow",.5)}beginWave(){Mi(this.dayTime).hostileTime&&(this.wave+=1,this.mobsOn?this.mobs.spawnNightHostiles(this.world,this.wave,this.mode==="pvp",this.local.x,this.local.z):this.spawnBlockyWave(),this.pushFeed(`Night ${this.wave} — hostiles incoming`),this.nightSpawned=!0)}spawnBlockyWave(){for(const e of this.blocky)this.scene.remove(e.mesh);this.blocky=[];const t=3+this.wave;for(let e=0;e<t;e++){const n=this.arena.botSpawns[e%this.arena.botSpawns.length],i=this.makeSoldier(5913208);Us(i,this.playerSkin),this.scene.add(i),this.blocky.push({mesh:i,x:n.x+e,y:this.world.surfaceY(n.x,n.z),z:n.z,hp:40,yaw:0,cd:0})}}updateWaves(t){if(this.mode==="pvp"){this.mobsOn&&Mi(this.dayTime).hostileTime&&!this.nightSpawned&&(!this.net||this.net.role!=="guest")&&(this.mobs.spawnNightHostiles(this.world,1,!0,this.local.x,this.local.z),this.nightSpawned=!0,this.pushFeed("Night falls — zombies and spiders are out"));return}if(this.mobsOn||this.updateBlocky(t),!Mi(this.dayTime).hostileTime)return;const e=this.mobsOn?this.mobs.livingHostiles():this.blocky.filter(n=>n.hp>0).length;e===0&&!this.matchOver&&!this.nightSpawned?(this.waveDelay-=t,this.waveDelay<=0&&(this.wave>=vl?this.finish(!0,`${oi} — Valley secured`):(this.beginWave(),this.waveDelay=2.2))):e>0&&(this.waveDelay=2.2)}updateBlocky(t){for(const e of this.blocky){if(e.hp<=0){e.mesh.visible=!1;continue}const n=this.local.x-e.x,i=this.local.z-e.z,r=Math.hypot(n,i)||1;e.yaw=Math.atan2(n,i);const o=3.1,a=this.world.collideAABB(e.x,e.y,e.z,.3,1.8,n/r*o,-2,i/r*o,t);if(e.x=a.x,e.y=a.y,e.z=a.z,e.mesh.position.set(e.x,e.y,e.z),e.mesh.rotation.y=e.yaw,e.cd-=t,r<18&&e.cd<=0&&this.local.alive){e.cd=.9,Math.random()<.55&&this.applyDamage(this.local,8,"Bot",!1);const c=new P(e.x,e.y+1.5,e.z),l=new P(this.local.x,this.local.y+1.4,this.local.z);this.spawnTracer(c,l)}}}updateRemote(t){if(this.remote){this.remoteMesh.visible=this.remote.alive,this.remoteMesh.position.set(this.remote.x,this.remote.y,this.remote.z),this.remoteMesh.rotation.y=this.remote.yaw;for(const e of["head","torso","leftArm","rightArm","leftLeg","rightLeg"]){const n=this.remoteParts[e];n&&(n.visible=!zn(this.remote.limbs[e]))}this.remote.alive||(this.remote.respawn-=t,this.remote.respawn<=0&&(!this.net||this.net.role!=="guest")&&this.spawnActor(this.remote))}}updateCamera(){const t=this.lastDt,e=Math.hypot(this.local.vx,this.local.vz)>.4,n=zn(this.local.limbs.leftLeg)||zn(this.local.limbs.rightLeg);this.limpT+=t*(e?8:2);const i=n&&e?Math.sin(this.limpT)*.045:0;this.shakeTime=Math.max(0,this.shakeTime-t);const r=this.shakeTime>0?this.shakeAmp*(this.shakeTime/this.shakeDur):0,o=r?(Math.random()-.5)*r:0,a=r?(Math.random()-.5)*r*.7:0,c=r?(Math.random()-.5)*r:0;this.camera.position.set(this.local.x+o,this.local.y+this.eyeHeight()+i+a,this.local.z+c),this.camera.rotation.order="YXZ",this.camera.rotation.y=this.local.yaw+(r?(Math.random()-.5)*r*.35:0),this.camera.rotation.x=this.local.pitch+(r?(Math.random()-.5)*r*.28:0),this.camera.rotation.z=r?(Math.random()-.5)*r*.22:0;const l=!n&&this.input.down("ShiftLeft");this.view.setSlot(this.local.slot,this.local.slot<1||this.local.slot>5||this.owned[this.local.slot]),this.view.setArm(zn(this.local.limbs.rightArm));const h=zn(this.local.limbs.rightArm)?.04:this.local.limbs.leftArm<40?.015:0;this.view.update(t,e,l,this.scoped,i,h+r*.08)}updateHighlight(){const t=this.eye(),e=this.lookDir(),n=this.world.raycast(t.x,t.y,t.z,e.x,e.y,e.z,ko);n!=null&&n.prop?(this.highlight.visible=!0,this.highlight.position.set(n.prop.x,n.prop.y+n.prop.height*.5,n.prop.z)):this.highlight.visible=!1}eye(){return new P(this.local.x,this.local.y+this.eyeHeight(),this.local.z)}lookDir(){const t=new P(0,0,-1);return t.applyEuler(new gn(this.local.pitch,this.local.yaw,0,"YXZ")),t}netTick(t){var e;(e=this.net)!=null&&e.connected&&(this.sendAcc+=t,this.mobAcc+=t,this.sendAcc>.05&&(this.sendAcc=0,this.net.send({t:"state",x:this.local.x,y:this.local.y,z:this.local.z,yaw:this.local.yaw,pitch:this.local.pitch,slot:this.local.slot,health:this.local.health,alive:this.local.alive,limbs:this.local.limbs})),this.net.role==="host"&&this.mobAcc>.1&&(this.mobAcc=0,this.net.send({t:"mobs",list:this.mobs.snapshot()})))}onNet(t){var e,n,i,r,o;if(t.t==="peer-open"){((e=this.net)==null?void 0:e.role)==="host"&&this.net.send({t:"start",seed:this.seed,mode:this.mode,mobs:this.mobsOn}),this.sendPlayerSkin();return}if(t.t==="start"&&((n=this.net)==null?void 0:n.role)==="guest"){this.startMatch({mode:t.mode,seed:Number(t.seed),mobs:!!t.mobs,localTeam:this.mode==="coop"?Hn:Uo}),this.sendPlayerSkin();return}if(t.t==="skin"){this.remoteSkin={preset:t.preset||"custom",dataUrl:String(t.dataUrl||""),minecraft:!!t.minecraft},this.remoteSkin.dataUrl&&Us(this.remoteMesh,this.remoteSkin);return}if(t.t==="state"&&this.remote){this.remote.x=Number(t.x),this.remote.y=Number(t.y),this.remote.z=Number(t.z),this.remote.yaw=Number(t.yaw),this.remote.pitch=Number(t.pitch),this.remote.slot=Number(t.slot),this.remote.health=Number(t.health),this.remote.alive=!!t.alive,t.limbs&&(this.remote.limbs=t.limbs);return}if(t.t==="prop"){const a=this.world.props.props.find(c=>c.key===String(t.key)||c.id===Number(t.id));a&&this.world.props.remove(a.id);return}if(t.t==="place"){this.world.place(String(t.kind)==="stonewall"?1:String(t.kind)==="sandwall"?2:String(t.kind)==="berm"?3:0,Number(t.x),Number(t.z),Number(t.yaw));return}if(t.t==="boom"){this.world.explode(Number(t.x),Number(t.y),Number(t.z),Number(t.r));return}if(t.t==="shot"){const a=new P(Number(t.x),Number(t.y),Number(t.z)),c=new P(Number(t.dx),Number(t.dy),Number(t.dz)).normalize(),l=this.world.raycast(a.x,a.y,a.z,c.x,c.y,c.z,80),h=l?l.dist:40;this.spawnTracer(a,a.clone().add(c.multiplyScalar(h))),this.mobs.hear(a.x,a.z,28);return}if(t.t==="nade"){const a=new Ot(new ye(.18,.22,.18),new Ji({color:4156210}));this.scene.add(a),this.grenades.push({x:Number(t.x),y:Number(t.y),z:Number(t.z),vx:Number(t.vx),vy:Number(t.vy),vz:Number(t.vz),fuse:1.55,mesh:a,owner:"remote"});return}if(t.t==="hit"){this.applyDamage(this.local,Number(t.dmg),((i=this.remote)==null?void 0:i.name)??"Rival",!!t.head,t.part||"torso");return}if(t.t==="mobhit"&&((r=this.net)==null?void 0:r.role)==="host"){const a=this.mobs.mobs.find(c=>c.id===Number(t.id));a&&a.hit(Number(t.dmg),Number(t.x),Number(t.z),!!t.head)&&this.onMobKilled(a);return}if(t.t==="mobs"&&((o=this.net)==null?void 0:o.role)==="guest"){this.mobs.applySnapshot(t.list);return}if(t.t==="die"){this.pushFeed(`${String(t.killer)} eliminated ${String(t.victim)}`);return}t.t==="respawn"&&this.remote&&this.spawnActor(this.remote)}scoreRows(){const t=[{name:this.local.name,kills:this.local.kills,deaths:this.local.deaths,team:this.local.team===Hn?"Blue":"Red"}];return this.remote&&t.push({name:this.remote.name,kills:this.remote.kills,deaths:this.remote.deaths,team:this.remote.team===Hn?"Blue":"Red"}),t}objectiveText(){return this.mode==="pvp"?`${oi}  ·  ${this.local.kills} / ${Io}`:`${oi}  ·  Night ${Math.max(0,this.wave)} / ${vl}`}pushFeed(t){this.feed.unshift(t),this.feed=this.feed.slice(0,5)}checkEnd(){this.matchOver||this.mode!=="pvp"||(this.local.kills>=Io?this.finish(!0,"Victory"):this.remote&&this.remote.kills>=Io&&this.finish(!1,"Defeat"))}finish(t,e){var n,i,r;this.matchOver||(this.matchOver=!0,this.paused=!1,(n=this.pauseMenu)==null||n.hide(),document.exitPointerLock(),(i=this.onEnd)==null||i.call(this,t?e:"Defeat",t?"The valley is yours.":"Rematch and take it back."),(r=this.net)==null||r.send({t:"end",title:e}))}clearDynamic(){for(const t of this.grenades)this.scene.remove(t.mesh);for(const t of this.tracers)this.scene.remove(t.line);for(const t of this.pickups)this.scene.remove(t.mesh);for(const t of this.arrows)this.scene.remove(t.mesh);for(const t of this.particles)this.scene.remove(t.mesh);for(const t of this.falling)this.scene.remove(t.mesh);for(const t of this.blocky)this.scene.remove(t.mesh);this.grenades=[],this.tracers=[],this.pickups=[],this.arrows=[],this.particles=[],this.falling=[],this.blockDamage.clear(),this.blocky=[],this.primedTnt=[],this.mobs.clear(),this.mobAudio.clear(),this.clearTitleBattle()}clearTitleBattle(){var t;(t=this.titleBattle)==null||t.dispose(),this.titleBattle=null}onEscape(t){if(t.code==="Escape"&&!(!this.playing||this.preview||this.matchOver)){if(this.paused){this.resumePlay();return}if(this.craftOpen){this.craftOpen=!1;return}this.local.alive&&this.openPause()}}onPointerLockChange(){document.pointerLockElement!==this.canvas&&(!this.playing||this.preview||this.matchOver||this.paused||this.craftOpen||!this.local.alive||this.openPause())}openPause(){var t,e;this.paused=!0,this.craftOpen=!1,document.exitPointerLock(),(t=this.pauseMenu)==null||t.setSettings(this.settings),(e=this.pauseMenu)==null||e.show()}resumePlay(){var t;!this.playing||this.matchOver||(this.paused=!1,(t=this.pauseMenu)==null||t.hide(),this.local.alive&&this.input.requestLock())}disconnectToMenu(){var t,e,n;this.paused=!1,this.craftOpen=!1,(t=this.pauseMenu)==null||t.hide(),this.playing=!1,this.matchOver=!1,this.scoped=!1,document.exitPointerLock(),this.audio.stopAmbience(),this.hud.setVisible(!1),this.remote=null,this.remoteMesh.visible=!1,this.remoteSkin=null,(e=this.net)==null||e.close(),this.clearDynamic(),(n=this.onDisconnect)==null||n.call(this),this.startPreview()}applySettings(t){this.settings=t,Sx(t),this.audio.setOutput(t.volume,t.muted),this.scoped||(this.camera.fov=t.fov,this.camera.updateProjectionMatrix()),this.applyQuality(t.quality)}applyQuality(t){const e=t==="high",n=t==="medium",i=e?Math.min(window.devicePixelRatio,1.75):n?Math.min(window.devicePixelRatio,1.25):1;this.renderer.setPixelRatio(i),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=t!=="low",this.renderer.shadowMap.type=e?Aa:Pc;const r=e?2048:n?1024:512;this.sun.shadow.mapSize.set(r,r),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null),this.sun.castShadow=t!=="low";const o=this.scene.fog;o.near=e?62:n?48:34,o.far=e?175:n?140:100,this.camera.far=e?240:n?210:190,this.camera.updateProjectionMatrix()}applyWeaponSkin(t){this.skin=t,L1(t),this.view.applySkin(t)}setPlayerSkin(t){this.playerSkin=t,E1(t),this.view.applyPlayerSkin(t),this.remoteSkin||Us(this.remoteMesh,t),this.sendPlayerSkin()}getPlayerSkin(){return this.playerSkin}sendPlayerSkin(){var t;(t=this.net)!=null&&t.connected&&this.net.send({t:"skin",preset:this.playerSkin.preset,dataUrl:this.playerSkin.dataUrl,minecraft:this.playerSkin.minecraft})}detectScale(){return this.hasGhillie?this.crouched?.16:.34:1}eyeHeight(){return this.crouched?1.12:lr}gunIndex(t=this.local.slot){return t===1?1:t===2?0:t===3?4:t===4?2:t===5?3:-1}syncBlocks(){this.blocks=[this.inventory.wood,this.inventory.stone,this.inventory.sandstone,this.inventory.dirt]}spendPlace(t){t===0&&(this.inventory.wood-=1),t===1&&(this.inventory.stone-=1),t===2&&(this.inventory.sandstone-=1),t===3&&(this.inventory.dirt-=1),this.syncBlocks()}showToast(t){this.toast=t,this.toastT=2.4}findSafeSpawn(){const t=Math.random()<.34;if(!t&&this.mode!=="solo"&&this.arena){const e=this.local.team===Uo?this.arena.redSpawn:this.arena.blueSpawn;return{...e,yaw:e.yaw}}return this.world.findSafeSpawn(t)}updateSurvival(t){if(this.toastT=Math.max(0,this.toastT-t),this.dayTime+=t,!Mi(this.dayTime).hostileTime&&this.nightSpawned){this.mobs.burnHostiles()>0&&this.pushFeed("Dawn breaks — night hostiles burn away"),this.nightSpawned=!1;for(const a of this.blocky)a.hp=0,a.mesh.visible=!1}const n=this.input.down("KeyE");n&&!this.craftLatch&&!this.paused&&(this.craftOpen=!this.craftOpen,this.craftOpen?document.exitPointerLock():this.input.requestLock()),this.craftLatch=n;const i=this.input.down("KeyB");i&&!this.sleepLatch&&this.trySleep(),this.sleepLatch=i;const r=this.input.down("KeyF");r&&!this.eatLatch&&!this.craftOpen&&this.tryEat(),this.eatLatch=r,this.updateHunger(t),this.hasGhillie?this.view.setGhillie(this.world.weights(this.local.x,this.local.z).desert>.5?"desert":"forest"):this.view.setGhillie("none"),this.sleeping>0?(this.sleeping-=t,this.sleepFade=Math.min(1,this.sleepFade+t*1.6),this.sleeping<=0&&(this.dayTime=En+rs+xo,this.mobs.burnHostiles(),this.nightSpawned=!1,this.local.health=Math.min(Tn,this.local.health+28),this.bedSpawn={x:this.local.x,y:this.local.y,z:this.local.z},this.sleepFade=0,this.showToast("You slept until sunrise"))):this.sleepFade=Math.max(0,this.sleepFade-t*2)}updateHunger(t){if(!this.local.alive||this.sleeping>0)return;const e=Math.hypot(this.local.vx,this.local.vz)>.4;let n=.18;e&&(n+=.1),this.sprinting&&(n+=.42),this.crouched&&(n*=.7),this.hunger=Math.max(0,this.hunger-n*t),this.jumped&&(this.hunger=Math.max(0,this.hunger-1.6),this.jumped=!1),this.hunger<=0?(this.starveAcc+=t,this.starveAcc>=1.6&&(this.starveAcc=0,this.applyDamage(this.local,2,"Starvation",!1,"torso"))):this.starveAcc=0}tryEat(t){if(this.hunger>=99){this.showToast("You're not hungry");return}if(t!=="meat"&&this.inventory.cookedMeat>0){this.inventory.cookedMeat-=1,this.hunger=Math.min(100,this.hunger+55),this.audio.play("pickup"),this.showToast("Ate cooked meat  +55 hunger");return}if(t!=="cooked"&&this.inventory.meat>0){this.inventory.meat-=1,this.hunger=Math.min(100,this.hunger+35),this.audio.play("pickup"),this.showToast("Ate raw meat  +35 hunger");return}this.showToast(t==="cooked"?"No cooked meat to eat":"No meat to eat")}trySleep(){if(!this.hasBed){this.showToast("Craft a Bedroll first");return}const t=Mi(this.dayTime).phase;if(t!=="night"&&t!=="sunset"){this.showToast("You can only sleep at night");return}if(this.mobs.mobs.some(n=>n.hostile&&n.mood!=="dead"&&Math.hypot(n.x-this.local.x,n.z-this.local.z)<8)){this.showToast("Hostile mobs are too close to sleep");return}this.sleeping=1.4,this.sleepFade=.2}craftRecipe(t){const e=Ws.find(n=>n.id===t);if(!e||e.locked){this.showToast((e==null?void 0:e.locked)??"That item cannot be crafted");return}if(!Yd(this.inventory,e.cost,e.locked,e.id)){this.showToast("Not enough materials");return}v1(this.inventory,e.cost,e.id),this.syncBlocks(),t==="shotgun"?(this.owned[1]=!0,qr(this.weapons,1),this.equippedId="shotgun",this.selectSlot(1)):t==="rifle"?(this.owned[2]=!0,qr(this.weapons,0),this.equippedId="rifle",this.selectSlot(2)):t==="grenades"?(this.owned[5]=!0,this.weapons.grenades+=3,this.equippedId="grenades",this.selectSlot(5)):t==="ammo"?td(this.weapons):t==="bed"?this.hasBed=!0:t==="cooked"?this.inventory.cookedMeat+=1:t==="ghillie"?(this.hasGhillie=!0,this.view.setGhillie(this.world.weights(this.local.x,this.local.z).desert>.5?"desert":"forest"),this.ghillieDurability=100,this.packGhillie=!1):this.equipArmor(t),this.audio.play("pickup"),this.showToast(`Crafted ${e.name}`)}equipArmor(t){const n={furHelmet:{slot:"helmet",tier:"fur"},furChest:{slot:"chest",tier:"fur"},furArms:{slot:"arms",tier:"fur"},furLegs:{slot:"legs",tier:"fur"},ironHelmet:{slot:"helmet",tier:"iron"},ironChest:{slot:"chest",tier:"iron"},ironArms:{slot:"arms",tier:"iron"},ironLegs:{slot:"legs",tier:"iron"}}[t];n&&(this.armor[n.slot]=u1(n.tier))}tryPunch(t,e){this.punchCd>0||(this.punchCd=.42,this.view.punch(),this.hitscan(t,e,2.6,9,1.4,!0))}bossHud(){const t=this.mobs.mobs.filter(o=>(o.kind==="warden"||o.kind==="colossus")&&o.mood!=="dead");let e=null,n=1/0;for(const o of t){const a=Math.hypot(o.x-this.local.x,o.z-this.local.z);a<n&&(n=a,e=o)}if(!e)return{bossName:"",bossHp:0,bossMax:1,bossHint:""};const i=e.kind==="warden"?"Forest Warden":"Canyon Juggernaut",r=`${i} · ${Math.round(n)}m ${this.compass(e.x-this.local.x,e.z-this.local.z)}`;return n>28?{bossName:"",bossHp:0,bossMax:1,bossHint:r}:{bossName:i,bossHp:e.hp,bossMax:e.maxHp,bossHint:r}}compass(t,e){const n=Math.atan2(t,-e),i=["N","NE","E","SE","S","SW","W","NW"],r=Math.round((n+Math.PI*2)%(Math.PI*2)/(Math.PI/4))%8;return i[r]}damageProp(t,e){const n=`${t.id}`,i=(this.blockDamage.get(n)??0)+e,r=Math.max(18,this.world.hardness(t)*55);if(i<r){this.blockDamage.set(n,i);return}this.blockDamage.delete(n),this.finishProp(t)}collapseAround(t){const e=this.world.props.collapseUnsupported();if(e.length!==0){this.pushFeed(`${e.length} supports collapsed`);for(const n of e)this.spawnFallingProp(n)}}spawnFallingProp(t){const e=new Ot(new ye(.7,.28,.7),new Oe({color:9075298,roughness:.88,metalness:.04}));e.castShadow=!0,e.position.set(t.x,t.y+.6,t.z),this.scene.add(e),this.falling.push({x:t.x,y:t.y+.6,z:t.z,vx:(Math.random()-.5)*1.6,vy:.4+Math.random()*.6,vz:(Math.random()-.5)*1.6,rx:(Math.random()-.5)*4,ry:(Math.random()-.5)*4,rz:(Math.random()-.5)*4,id:t.id,mesh:e}),this.burst(t.x,t.y+.5,t.z,10127986,3)}updateFalling(t){for(let e=this.falling.length-1;e>=0;e--){const n=this.falling[e];n.vy-=22*t,n.x+=n.vx*t,n.y+=n.vy*t,n.z+=n.vz*t,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.x+=n.rx*t,n.mesh.rotation.y+=n.ry*t,n.mesh.rotation.z+=n.rz*t;const i=this.world.getTerrainHeight(n.x,n.z);n.y>i+.2||n.vy>=0||(this.audio.play("block_place",.55),this.burst(n.x,i+.1,n.z,9075298,6),this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.falling.splice(e,1))}}updateBiomeBanner(t,e){if(!this.playing)return;const n=this.world.biomeName(t,e);n!==this.lastBiome&&(this.lastBiome&&this.showToast(n),this.lastBiome=n)}updateAtmosphere(t){const e=Mi(this.playing?this.dayTime:En+10),n=this.playing?this.local.x:this.camera.position.x,i=this.playing?this.local.z:this.camera.position.z,r=Math.sin(e.sunAngle);this.sun.position.set(n+Math.cos(e.sunAngle)*70,18+Math.max(-8,r)*70,i+18),this.sun.target.position.set(n,this.world.getTerrainHeight(n,i),i),this.sun.intensity=.12+e.daylight*1.35,this.sun.color.set(e.phase==="sunset"||e.phase==="sunrise"?16756848:e.daylight<.3?10204376:16773576),this.hemi.intensity=.22+e.daylight*.55;const o=this.scene.fog,a=this.world.weights(n,i);o.color.setRGB(.32+a.forest*.22+a.desert*.28+a.mountain*.18+e.daylight*.22,.38+a.forest*.12+a.mountain*.16+e.daylight*.32,.46+a.mountain*.18+e.daylight*.38),this.scene.background=o.color,this.renderer.toneMappingExposure=.72+e.daylight*.38,this.world.waterMat.envMapIntensity=.8+Math.sin(performance.now()/400)*.2}}const rl=document.querySelector("#app"),$u=new $v,cn=new Tx(rl,$u),or=new gx;cn.attachNet(or);const Le=document.createElement("div");Le.id="title";Le.innerHTML=`
  <div class="title-card">
    <h1 class="logo">${oi}</h1>
    <p class="tagline">Open-world survival FPS · forest, desert, and mountains · 2-player ready</p>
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
      <div>LMB punch/fire/mine · RMB place/scope · Tab scores</div>
      <div>[E] Inventory · [Esc] Menu · H heal</div>
    </div>
    <details class="adv">
      <summary>Advanced: optional local relay</summary>
      <p>If PeerJS is blocked, run <code>npm run relay</code> and paste <code>ws://HOST:8787</code>.</p>
      <input id="relay" placeholder="ws://192.168.x.x:8787" />
    </details>
  </div>
`;rl.appendChild(Le);const mn=document.createElement("div");mn.id="end";mn.className="hidden";mn.innerHTML=`
  <div class="end-card">
    <h2 id="end-title">${oi}</h2>
    <p id="end-detail"></p>
    <button class="mc-btn primary" id="rematch">Rematch</button>
    <button class="mc-btn" id="menu">Title Screen</button>
  </div>
`;rl.appendChild(mn);const hi=Le.querySelector("#status"),ol=Le.querySelector("#room"),Ex=Le.querySelector("#relay"),wx=Le.querySelector("#mobs");or.onStatus=s=>{hi.textContent=s};cn.setEndHandler((s,t)=>{mn.classList.remove("hidden"),mn.querySelector("#end-title").textContent=s,mn.querySelector("#end-detail").textContent=t});cn.setDisconnectHandler(()=>{mn.classList.add("hidden"),Le.classList.remove("hidden"),hi.textContent="Pick a mode. Host shares a 4-letter room code."});function qu(){return wx.checked}const Cx=Le.querySelector("#skin-preview"),al=Le.querySelector("#skin-presets"),ed=Le.querySelector("#skin-upload");function cl(s){tu(Cx,s),al.querySelectorAll("button").forEach(t=>{t.classList.toggle("active",t.dataset.playerSkin===s.preset)})}al.innerHTML=jd.map(s=>`<button type="button" class="mc-btn" data-player-skin="${s.id}">${s.name}</button>`).join("");cl(cn.getPlayerSkin()??Zc());al.addEventListener("click",s=>{const t=s.target.closest("button[data-player-skin]"),e=t==null?void 0:t.dataset.playerSkin;if(e!=="specops"&&e!=="woodland"&&e!=="desert"&&e!=="urban")return;const n=Zd(e);cn.setPlayerSkin(n),cl(n)});ed.addEventListener("change",()=>{var t;const s=(t=ed.files)==null?void 0:t[0];s&&Qd(s).then(e=>{cn.setPlayerSkin(e),cl(e)})});function Yu(){return Ex.value.trim()||void 0}async function ll(){await $u.unlock()}Le.querySelector("[data-mode='solo']").addEventListener("click",async()=>{try{await ll()}catch{}Le.classList.add("hidden"),cn.startMatch({mode:"solo",seed:Math.random()*9999|0,mobs:qu(),localTeam:Hn})});Le.querySelectorAll("[data-host]").forEach(s=>{s.addEventListener("click",async()=>{await ll();const t=s.dataset.host,e=_x();ol.value=e,hi.textContent=`Hosting ${e}…`;try{await or.host(e,Yu()),Le.classList.add("hidden"),cn.startMatch({mode:t,seed:Math.random()*9999|0,mobs:qu(),localTeam:Hn})}catch(n){hi.textContent=`Could not host: ${n.message}`}})});Le.querySelectorAll("[data-join]").forEach(s=>{s.addEventListener("click",()=>{s.dataset.join,hi.textContent="Enter the 4-letter code, then Join Room.",ol.focus()})});Le.querySelector("#join-go").addEventListener("click",async()=>{await ll();const s=ol.value.trim().toUpperCase();if(s.length!==4){hi.textContent="Room codes are 4 letters.";return}hi.textContent=`Joining ${s}…`;try{await or.join(s,Yu()),Le.classList.add("hidden"),cn.startPreview()}catch(t){hi.textContent=`Could not join: ${t.message}`}});mn.querySelector("#rematch").addEventListener("click",()=>{mn.classList.add("hidden"),cn.rematch()});mn.querySelector("#menu").addEventListener("click",()=>{mn.classList.add("hidden"),Le.classList.remove("hidden"),or.close(),cn.startPreview()});cn.startPreview();function ju(){cn.tick(),requestAnimationFrame(ju)}ju();
