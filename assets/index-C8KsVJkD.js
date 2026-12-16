(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(o){if(o.ep)return;o.ep=!0;const s=e(o);fetch(o.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pa="174",yu=0,ic=1,wu=2,Al=1,La=2,Jn=3,ii=0,cn=1,je=2,pi=0,ro=1,zs=2,oc=3,sc=4,bu=5,Ri=100,Eu=101,Tu=102,Au=103,Ru=104,Cu=200,Pu=201,Lu=202,Du=203,Or=204,zr=205,Nu=206,Iu=207,Uu=208,Fu=209,Bu=210,Ou=211,zu=212,ku=213,Hu=214,kr=0,Hr=1,Gr=2,uo=3,Wr=4,Vr=5,Xr=6,Yr=7,Rl=0,Gu=1,Wu=2,Tn=0,Vu=1,Xu=2,Yu=3,qu=4,$u=5,Cl=6,Zu=7,Pl=300,ho=301,fo=302,qr=303,$r=304,$s=306,Oe=1e3,$t=1001,Zr=1002,ln=1003,Ku=1004,jo=1005,We=1006,er=1007,Qn=1008,Gn=1009,Ll=1010,Dl=1011,Xo=1012,Da=1013,Di=1014,zn=1015,xn=1016,Na=1017,Ia=1018,po=1020,Nl=35902,Il=1021,Ul=1022,pn=1023,Fl=1024,Bl=1025,ao=1026,mo=1027,Ua=1028,Fa=1029,Ol=1030,Ba=1031,Oa=1033,Ls=33776,Ds=33777,Ns=33778,Is=33779,Kr=35840,Jr=35841,jr=35842,Qr=35843,ta=36196,ea=37492,na=37496,ia=37808,oa=37809,sa=37810,ra=37811,aa=37812,ca=37813,la=37814,ua=37815,da=37816,ha=37817,fa=37818,pa=37819,ma=37820,ga=37821,Us=36492,va=36494,_a=36495,zl=36283,xa=36284,Ma=36285,Sa=36286,Ju=3200,za=3201,kl=0,ju=1,xe="",te="srgb",Fn="srgb-linear",ks="linear",Ee="srgb",Bi=7680,rc=519,Qu=512,td=513,ed=514,Hl=515,nd=516,id=517,od=518,sd=519,ya=35044,ac="300 es",kn=2e3,Hs=2001;class _o{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const o=n[t];if(o!==void 0){const s=o.indexOf(e);s!==-1&&o.splice(s,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const o=n.slice(0);for(let s=0,r=o.length;s<r;s++)o[s].call(this,t);t.target=null}}}const $e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let cc=1234567;const zo=Math.PI/180,go=180/Math.PI;function ti(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($e[i&255]+$e[i>>8&255]+$e[i>>16&255]+$e[i>>24&255]+"-"+$e[t&255]+$e[t>>8&255]+"-"+$e[t>>16&15|64]+$e[t>>24&255]+"-"+$e[e&63|128]+$e[e>>8&255]+"-"+$e[e>>16&255]+$e[e>>24&255]+$e[n&255]+$e[n>>8&255]+$e[n>>16&255]+$e[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function ka(i,t){return(i%t+t)%t}function rd(i,t,e,n,o){return n+(i-t)*(o-n)/(e-t)}function ad(i,t,e){return i!==t?(e-i)/(t-i):0}function ko(i,t,e){return(1-e)*i+e*t}function cd(i,t,e,n){return ko(i,t,1-Math.exp(-e*n))}function ld(i,t=1){return t-Math.abs(ka(i,t*2)-t)}function ud(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function dd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function fd(i,t){return i+Math.random()*(t-i)}function pd(i){return i*(.5-Math.random())}function md(i){i!==void 0&&(cc=i);let t=cc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gd(i){return i*zo}function vd(i){return i*go}function _d(i){return(i&i-1)===0&&i!==0}function xd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Md(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sd(i,t,e,n,o){const s=Math.cos,r=Math.sin,a=s(e/2),c=r(e/2),d=s((t+n)/2),l=r((t+n)/2),u=s((t-n)/2),h=r((t-n)/2),f=s((n-t)/2),g=r((n-t)/2);switch(o){case"XYX":i.set(a*l,c*u,c*h,a*d);break;case"YZY":i.set(c*h,a*l,c*u,a*d);break;case"ZXZ":i.set(c*u,c*h,a*l,a*d);break;case"XZX":i.set(a*l,c*g,c*f,a*d);break;case"YXY":i.set(c*f,a*l,c*g,a*d);break;case"ZYZ":i.set(c*g,c*f,a*l,a*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function be(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ei={DEG2RAD:zo,RAD2DEG:go,generateUUID:ti,clamp:ue,euclideanModulo:ka,mapLinear:rd,inverseLerp:ad,lerp:ko,damp:cd,pingpong:ld,smoothstep:ud,smootherstep:dd,randInt:hd,randFloat:fd,randFloatSpread:pd,seededRandom:md,degToRad:gd,radToDeg:vd,isPowerOfTwo:_d,ceilPowerOfTwo:xd,floorPowerOfTwo:Md,setQuaternionFromProperEuler:Sd,normalize:be,denormalize:Nn};class Pt{constructor(t=0,e=0){Pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6],this.y=o[1]*e+o[4]*n+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),o=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*n-r*o+t.x,this.y=s*o+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(t,e,n,o,s,r,a,c,d){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,c,d)}set(t,e,n,o,s,r,a,c,d){const l=this.elements;return l[0]=t,l[1]=o,l[2]=a,l[3]=e,l[4]=s,l[5]=c,l[6]=n,l[7]=r,l[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[3],c=n[6],d=n[1],l=n[4],u=n[7],h=n[2],f=n[5],g=n[8],v=o[0],m=o[3],p=o[6],S=o[1],M=o[4],_=o[7],T=o[2],w=o[5],E=o[8];return s[0]=r*v+a*S+c*T,s[3]=r*m+a*M+c*w,s[6]=r*p+a*_+c*E,s[1]=d*v+l*S+u*T,s[4]=d*m+l*M+u*w,s[7]=d*p+l*_+u*E,s[2]=h*v+f*S+g*T,s[5]=h*m+f*M+g*w,s[8]=h*p+f*_+g*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],d=t[7],l=t[8];return e*r*l-e*a*d-n*s*l+n*a*c+o*s*d-o*r*c}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],d=t[7],l=t[8],u=l*r-a*d,h=a*c-l*s,f=d*s-r*c,g=e*u+n*h+o*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(o*d-l*n)*v,t[2]=(a*n-o*r)*v,t[3]=h*v,t[4]=(l*e-o*c)*v,t[5]=(o*s-a*e)*v,t[6]=f*v,t[7]=(n*c-d*e)*v,t[8]=(r*e-n*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,o,s,r,a){const c=Math.cos(s),d=Math.sin(s);return this.set(n*c,n*d,-n*(c*r+d*a)+r+t,-o*d,o*c,-o*(-d*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nr.makeScale(t,e)),this}rotate(t){return this.premultiply(nr.makeRotation(-t)),this}translate(t,e){return this.premultiply(nr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<9;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const nr=new ce;function Gl(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){const i=Gs("canvas");return i.style.display="block",i}const lc={};function Ti(i){i in lc||(lc[i]=!0,console.warn(i))}function wd(i,t,e){return new Promise(function(n,o){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}function bd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ed(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const uc=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dc=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){const i={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(o,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Ee&&(o.r=ni(o.r),o.g=ni(o.g),o.b=ni(o.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(o.applyMatrix3(this.spaces[s].toXYZ),o.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Ee&&(o.r=co(o.r),o.g=co(o.g),o.b=co(o.b))),o},fromWorkingColorSpace:function(o,s){return this.convert(o,this.workingColorSpace,s)},toWorkingColorSpace:function(o,s){return this.convert(o,s,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===xe?ks:this.spaces[o].transfer},getLuminanceCoefficients:function(o,s=this.workingColorSpace){return o.fromArray(this.spaces[s].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,s,r){return o.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fn]:{primaries:t,whitePoint:n,transfer:ks,toXYZ:uc,fromXYZ:dc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:te},outputColorSpaceConfig:{drawingBufferColorSpace:te}},[te]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:uc,fromXYZ:dc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:te}}}),i}const _e=Td();function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function co(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Oi;class Ad{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Oi===void 0&&(Oi=Gs("canvas")),Oi.width=t.width,Oi.height=t.height;const n=Oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Oi}return e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Gs("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const o=n.getImageData(0,0,t.width,t.height),s=o.data;for(let r=0;r<s.length;r++)s[r]=ni(s[r]/255)*255;return n.putImageData(o,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Rd=0;class Ha{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=ti(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let r=0,a=o.length;r<a;r++)o[r].isDataTexture?s.push(ir(o[r].image)):s.push(ir(o[r]))}else s=ir(o);n.url=s}return e||(t.images[this.uuid]=n),n}}function ir(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ad.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cd=0;class tn extends _o{constructor(t=tn.DEFAULT_IMAGE,e=tn.DEFAULT_MAPPING,n=$t,o=$t,s=We,r=Qn,a=pn,c=Gn,d=tn.DEFAULT_ANISOTROPY,l=xe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=ti(),this.name="",this.source=new Ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=o,this.magFilter=s,this.minFilter=r,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Pt(0,0),this.repeat=new Pt(1,1),this.center=new Pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oe:t.x=t.x-Math.floor(t.x);break;case $t:t.x=t.x<0?0:1;break;case Zr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oe:t.y=t.y-Math.floor(t.y);break;case $t:t.y=t.y<0?0:1;break;case Zr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Pl;tn.DEFAULT_ANISOTROPY=1;class we{constructor(t=0,e=0,n=0,o=1){we.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,o){return this.x=t,this.y=e,this.z=n,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*o+r[12]*s,this.y=r[1]*e+r[5]*n+r[9]*o+r[13]*s,this.z=r[2]*e+r[6]*n+r[10]*o+r[14]*s,this.w=r[3]*e+r[7]*n+r[11]*o+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,o,s;const c=t.elements,d=c[0],l=c[4],u=c[8],h=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(l-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(d+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(d+1)/2,_=(f+1)/2,T=(p+1)/2,w=(l+h)/4,E=(u+v)/4,C=(g+m)/4;return M>_&&M>T?M<.01?(n=0,o=.707106781,s=.707106781):(n=Math.sqrt(M),o=w/n,s=E/n):_>T?_<.01?(n=.707106781,o=0,s=.707106781):(o=Math.sqrt(_),n=w/o,s=C/o):T<.01?(n=.707106781,o=.707106781,s=0):(s=Math.sqrt(T),n=E/s,o=C/s),this.set(n,o,s,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-l)*(h-l));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-v)/S,this.z=(h-l)/S,this.w=Math.acos((d+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pd extends _o{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e);const o={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new tn(o,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=t,this.textures[o].image.height=e,this.textures[o].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const o=Object.assign({},t.textures[e].image);this.textures[e].source=new Ha(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends Pd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wl extends tn{constructor(t=null,e=1,n=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=ln,this.minFilter=ln,this.wrapR=$t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ld extends tn{constructor(t=null,e=1,n=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:o},this.magFilter=ln,this.minFilter=ln,this.wrapR=$t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ie{constructor(t=0,e=0,n=0,o=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=o}static slerpFlat(t,e,n,o,s,r,a){let c=n[o+0],d=n[o+1],l=n[o+2],u=n[o+3];const h=s[r+0],f=s[r+1],g=s[r+2],v=s[r+3];if(a===0){t[e+0]=c,t[e+1]=d,t[e+2]=l,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==h||d!==f||l!==g){let m=1-a;const p=c*h+d*f+l*g+u*v,S=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const T=Math.sqrt(M),w=Math.atan2(T,p*S);m=Math.sin(m*w)/T,a=Math.sin(a*w)/T}const _=a*S;if(c=c*m+h*_,d=d*m+f*_,l=l*m+g*_,u=u*m+v*_,m===1-a){const T=1/Math.sqrt(c*c+d*d+l*l+u*u);c*=T,d*=T,l*=T,u*=T}}t[e]=c,t[e+1]=d,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,o,s,r){const a=n[o],c=n[o+1],d=n[o+2],l=n[o+3],u=s[r],h=s[r+1],f=s[r+2],g=s[r+3];return t[e]=a*g+l*u+c*f-d*h,t[e+1]=c*g+l*h+d*u-a*f,t[e+2]=d*g+l*f+a*h-c*u,t[e+3]=l*g-a*u-c*h-d*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,o){return this._x=t,this._y=e,this._z=n,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,o=t._y,s=t._z,r=t._order,a=Math.cos,c=Math.sin,d=a(n/2),l=a(o/2),u=a(s/2),h=c(n/2),f=c(o/2),g=c(s/2);switch(r){case"XYZ":this._x=h*l*u+d*f*g,this._y=d*f*u-h*l*g,this._z=d*l*g+h*f*u,this._w=d*l*u-h*f*g;break;case"YXZ":this._x=h*l*u+d*f*g,this._y=d*f*u-h*l*g,this._z=d*l*g-h*f*u,this._w=d*l*u+h*f*g;break;case"ZXY":this._x=h*l*u-d*f*g,this._y=d*f*u+h*l*g,this._z=d*l*g+h*f*u,this._w=d*l*u-h*f*g;break;case"ZYX":this._x=h*l*u-d*f*g,this._y=d*f*u+h*l*g,this._z=d*l*g-h*f*u,this._w=d*l*u+h*f*g;break;case"YZX":this._x=h*l*u+d*f*g,this._y=d*f*u+h*l*g,this._z=d*l*g-h*f*u,this._w=d*l*u-h*f*g;break;case"XZY":this._x=h*l*u-d*f*g,this._y=d*f*u-h*l*g,this._z=d*l*g+h*f*u,this._w=d*l*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,o=Math.sin(n);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],o=e[4],s=e[8],r=e[1],a=e[5],c=e[9],d=e[2],l=e[6],u=e[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(l-c)*f,this._y=(s-d)*f,this._z=(r-o)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(l-c)/f,this._x=.25*f,this._y=(o+r)/f,this._z=(s+d)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(s-d)/f,this._x=(o+r)/f,this._y=.25*f,this._z=(c+l)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-o)/f,this._x=(s+d)/f,this._y=(c+l)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const o=Math.min(1,e/n);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,o=t._y,s=t._z,r=t._w,a=e._x,c=e._y,d=e._z,l=e._w;return this._x=n*l+r*a+o*d-s*c,this._y=o*l+r*c+s*a-n*d,this._z=s*l+r*d+n*c-o*a,this._w=r*l-n*a-o*c-s*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,o=this._y,s=this._z,r=this._w;let a=r*t._w+n*t._x+o*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=o,this._z=s,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*o+e*this._y,this._z=f*s+e*this._z,this.normalize(),this}const d=Math.sqrt(c),l=Math.atan2(d,a),u=Math.sin((1-e)*l)/d,h=Math.sin(e*l)/d;return this._w=r*u+this._w*h,this._x=n*u+this._x*h,this._y=o*u+this._y*h,this._z=s*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),o=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(o*Math.sin(t),o*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*o,this.y=s[1]*e+s[4]*n+s[7]*o,this.z=s[2]*e+s[5]*n+s[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,o=this.z,s=t.elements,r=1/(s[3]*e+s[7]*n+s[11]*o+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*o+s[12])*r,this.y=(s[1]*e+s[5]*n+s[9]*o+s[13])*r,this.z=(s[2]*e+s[6]*n+s[10]*o+s[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,o=this.z,s=t.x,r=t.y,a=t.z,c=t.w,d=2*(r*o-a*n),l=2*(a*e-s*o),u=2*(s*n-r*e);return this.x=e+c*d+r*u-a*l,this.y=n+c*l+a*d-s*u,this.z=o+c*u+s*l-r*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,o=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*o,this.y=s[1]*e+s[5]*n+s[9]*o,this.z=s[2]*e+s[6]*n+s[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,o=t.y,s=t.z,r=e.x,a=e.y,c=e.z;return this.x=o*c-s*a,this.y=s*r-n*c,this.z=n*a-o*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return or.copy(this).projectOnVector(t),this.sub(or)}reflect(t){return this.sub(or.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,o=this.z-t.z;return e*e+n*n+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const o=Math.sin(e)*t;return this.x=o*Math.sin(n),this.y=Math.cos(e)*t,this.z=o*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=o,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const or=new R,hc=new Ie;class Ii{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=s.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Pn):Pn.fromBufferAttribute(s,r),Pn.applyMatrix4(t.matrixWorld),this.expandByPoint(Pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qo.copy(n.boundingBox)),Qo.applyMatrix4(t.matrixWorld),this.union(Qo)}const o=t.children;for(let s=0,r=o.length;s<r;s++)this.expandByObject(o[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pn),Pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bo),ts.subVectors(this.max,bo),zi.subVectors(t.a,bo),ki.subVectors(t.b,bo),Hi.subVectors(t.c,bo),ri.subVectors(ki,zi),ai.subVectors(Hi,ki),_i.subVectors(zi,Hi);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-_i.z,_i.y,ri.z,0,-ri.x,ai.z,0,-ai.x,_i.z,0,-_i.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-_i.y,_i.x,0];return!sr(e,zi,ki,Hi,ts)||(e=[1,0,0,0,1,0,0,0,1],!sr(e,zi,ki,Hi,ts))?!1:(es.crossVectors(ri,ai),e=[es.x,es.y,es.z],sr(e,zi,ki,Hi,ts))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Yn=[new R,new R,new R,new R,new R,new R,new R,new R],Pn=new R,Qo=new Ii,zi=new R,ki=new R,Hi=new R,ri=new R,ai=new R,_i=new R,bo=new R,ts=new R,es=new R,xi=new R;function sr(i,t,e,n,o){for(let s=0,r=i.length-3;s<=r;s+=3){xi.fromArray(i,s);const a=o.x*Math.abs(xi.x)+o.y*Math.abs(xi.y)+o.z*Math.abs(xi.z),c=t.dot(xi),d=e.dot(xi),l=n.dot(xi);if(Math.max(-Math.max(c,d,l),Math.min(c,d,l))>a)return!1}return!0}const Dd=new Ii,Eo=new R,rr=new R;class xo{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Dd.setFromPoints(t).getCenter(n);let o=0;for(let s=0,r=t.length;s<r;s++)o=Math.max(o,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Eo.subVectors(t,this.center);const e=Eo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),o=(n-this.radius)*.5;this.center.addScaledVector(Eo,o/n),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Eo.copy(t.center).add(rr)),this.expandByPoint(Eo.copy(t.center).sub(rr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qn=new R,ar=new R,ns=new R,ci=new R,cr=new R,is=new R,lr=new R;class Vl{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,o){ar.copy(t).add(e).multiplyScalar(.5),ns.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(ar);const s=t.distanceTo(e)*.5,r=-this.direction.dot(ns),a=ci.dot(this.direction),c=-ci.dot(ns),d=ci.lengthSq(),l=Math.abs(1-r*r);let u,h,f,g;if(l>0)if(u=r*c-a,h=r*a-c,g=s*l,u>=0)if(h>=-g)if(h<=g){const v=1/l;u*=v,h*=v,f=u*(u+r*h+2*a)+h*(r*u+h+2*c)+d}else h=s,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+d;else h=-s,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+d;else h<=-g?(u=Math.max(0,-(-r*s+a)),h=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+h*(h+2*c)+d):h<=g?(u=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+d):(u=Math.max(0,-(r*s+a)),h=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+h*(h+2*c)+d);else h=r>0?-s:s,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(ar).addScaledVector(ns,h),f}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),o=qn.dot(qn)-n*n,s=t.radius*t.radius;if(o>s)return null;const r=Math.sqrt(s-o),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,o,s,r,a,c;const d=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,h=this.origin;return d>=0?(n=(t.min.x-h.x)*d,o=(t.max.x-h.x)*d):(n=(t.max.x-h.x)*d,o=(t.min.x-h.x)*d),l>=0?(s=(t.min.y-h.y)*l,r=(t.max.y-h.y)*l):(s=(t.max.y-h.y)*l,r=(t.min.y-h.y)*l),n>r||s>o||((s>n||isNaN(n))&&(n=s),(r<o||isNaN(o))&&(o=r),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>o)||((a>n||n!==n)&&(n=a),(c<o||o!==o)&&(o=c),o<0)?null:this.at(n>=0?n:o,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,o,s){cr.subVectors(e,t),is.subVectors(n,t),lr.crossVectors(cr,is);let r=this.direction.dot(lr),a;if(r>0){if(o)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ci.subVectors(this.origin,t);const c=a*this.direction.dot(is.crossVectors(ci,is));if(c<0)return null;const d=a*this.direction.dot(cr.cross(ci));if(d<0||c+d>r)return null;const l=-a*ci.dot(lr);return l<0?null:this.at(l/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wt{constructor(t,e,n,o,s,r,a,c,d,l,u,h,f,g,v,m){Wt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,o,s,r,a,c,d,l,u,h,f,g,v,m)}set(t,e,n,o,s,r,a,c,d,l,u,h,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=o,p[1]=s,p[5]=r,p[9]=a,p[13]=c,p[2]=d,p[6]=l,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Wt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,o=1/Gi.setFromMatrixColumn(t,0).length(),s=1/Gi.setFromMatrixColumn(t,1).length(),r=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*o,e[1]=n[1]*o,e[2]=n[2]*o,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,o=t.y,s=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(o),d=Math.sin(o),l=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){const h=r*l,f=r*u,g=a*l,v=a*u;e[0]=c*l,e[4]=-c*u,e[8]=d,e[1]=f+g*d,e[5]=h-v*d,e[9]=-a*c,e[2]=v-h*d,e[6]=g+f*d,e[10]=r*c}else if(t.order==="YXZ"){const h=c*l,f=c*u,g=d*l,v=d*u;e[0]=h+v*a,e[4]=g*a-f,e[8]=r*d,e[1]=r*u,e[5]=r*l,e[9]=-a,e[2]=f*a-g,e[6]=v+h*a,e[10]=r*c}else if(t.order==="ZXY"){const h=c*l,f=c*u,g=d*l,v=d*u;e[0]=h-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*l,e[9]=v-h*a,e[2]=-r*d,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const h=r*l,f=r*u,g=a*l,v=a*u;e[0]=c*l,e[4]=g*d-f,e[8]=h*d+v,e[1]=c*u,e[5]=v*d+h,e[9]=f*d-g,e[2]=-d,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,f=r*d,g=a*c,v=a*d;e[0]=c*l,e[4]=v-h*u,e[8]=g*u+f,e[1]=u,e[5]=r*l,e[9]=-a*l,e[2]=-d*l,e[6]=f*u+g,e[10]=h-v*u}else if(t.order==="XZY"){const h=r*c,f=r*d,g=a*c,v=a*d;e[0]=c*l,e[4]=-u,e[8]=d*l,e[1]=h*u+v,e[5]=r*l,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*l,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nd,t,Id)}lookAt(t,e,n){const o=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),li.crossVectors(n,gn),li.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),li.crossVectors(n,gn)),li.normalize(),os.crossVectors(gn,li),o[0]=li.x,o[4]=os.x,o[8]=gn.x,o[1]=li.y,o[5]=os.y,o[9]=gn.y,o[2]=li.z,o[6]=os.z,o[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,o=e.elements,s=this.elements,r=n[0],a=n[4],c=n[8],d=n[12],l=n[1],u=n[5],h=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],S=n[3],M=n[7],_=n[11],T=n[15],w=o[0],E=o[4],C=o[8],b=o[12],x=o[1],y=o[5],N=o[9],L=o[13],O=o[2],X=o[6],B=o[10],k=o[14],F=o[3],W=o[7],Y=o[11],et=o[15];return s[0]=r*w+a*x+c*O+d*F,s[4]=r*E+a*y+c*X+d*W,s[8]=r*C+a*N+c*B+d*Y,s[12]=r*b+a*L+c*k+d*et,s[1]=l*w+u*x+h*O+f*F,s[5]=l*E+u*y+h*X+f*W,s[9]=l*C+u*N+h*B+f*Y,s[13]=l*b+u*L+h*k+f*et,s[2]=g*w+v*x+m*O+p*F,s[6]=g*E+v*y+m*X+p*W,s[10]=g*C+v*N+m*B+p*Y,s[14]=g*b+v*L+m*k+p*et,s[3]=S*w+M*x+_*O+T*F,s[7]=S*E+M*y+_*X+T*W,s[11]=S*C+M*N+_*B+T*Y,s[15]=S*b+M*L+_*k+T*et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],o=t[8],s=t[12],r=t[1],a=t[5],c=t[9],d=t[13],l=t[2],u=t[6],h=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+s*c*u-o*d*u-s*a*h+n*d*h+o*a*f-n*c*f)+v*(+e*c*f-e*d*h+s*r*h-o*r*f+o*d*l-s*c*l)+m*(+e*d*u-e*a*f-s*r*u+n*r*f+s*a*l-n*d*l)+p*(-o*a*l-e*c*u+e*a*h+o*r*u-n*r*h+n*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=e,o[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],o=t[2],s=t[3],r=t[4],a=t[5],c=t[6],d=t[7],l=t[8],u=t[9],h=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],S=u*m*d-v*h*d+v*c*f-a*m*f-u*c*p+a*h*p,M=g*h*d-l*m*d-g*c*f+r*m*f+l*c*p-r*h*p,_=l*v*d-g*u*d+g*a*f-r*v*f-l*a*p+r*u*p,T=g*u*c-l*v*c-g*a*h+r*v*h+l*a*m-r*u*m,w=e*S+n*M+o*_+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return t[0]=S*E,t[1]=(v*h*s-u*m*s-v*o*f+n*m*f+u*o*p-n*h*p)*E,t[2]=(a*m*s-v*c*s+v*o*d-n*m*d-a*o*p+n*c*p)*E,t[3]=(u*c*s-a*h*s-u*o*d+n*h*d+a*o*f-n*c*f)*E,t[4]=M*E,t[5]=(l*m*s-g*h*s+g*o*f-e*m*f-l*o*p+e*h*p)*E,t[6]=(g*c*s-r*m*s-g*o*d+e*m*d+r*o*p-e*c*p)*E,t[7]=(r*h*s-l*c*s+l*o*d-e*h*d-r*o*f+e*c*f)*E,t[8]=_*E,t[9]=(g*u*s-l*v*s-g*n*f+e*v*f+l*n*p-e*u*p)*E,t[10]=(r*v*s-g*a*s+g*n*d-e*v*d-r*n*p+e*a*p)*E,t[11]=(l*a*s-r*u*s-l*n*d+e*u*d+r*n*f-e*a*f)*E,t[12]=T*E,t[13]=(l*v*o-g*u*o+g*n*h-e*v*h-l*n*m+e*u*m)*E,t[14]=(g*a*o-r*v*o-g*n*c+e*v*c+r*n*m-e*a*m)*E,t[15]=(r*u*o-l*a*o+l*n*c-e*u*c-r*n*h+e*a*h)*E,this}scale(t){const e=this.elements,n=t.x,o=t.y,s=t.z;return e[0]*=n,e[4]*=o,e[8]*=s,e[1]*=n,e[5]*=o,e[9]*=s,e[2]*=n,e[6]*=o,e[10]*=s,e[3]*=n,e[7]*=o,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,o))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),o=Math.sin(e),s=1-n,r=t.x,a=t.y,c=t.z,d=s*r,l=s*a;return this.set(d*r+n,d*a-o*c,d*c+o*a,0,d*a+o*c,l*a+n,l*c-o*r,0,d*c-o*a,l*c+o*r,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,o,s,r){return this.set(1,n,s,0,t,1,r,0,e,o,1,0,0,0,0,1),this}compose(t,e,n){const o=this.elements,s=e._x,r=e._y,a=e._z,c=e._w,d=s+s,l=r+r,u=a+a,h=s*d,f=s*l,g=s*u,v=r*l,m=r*u,p=a*u,S=c*d,M=c*l,_=c*u,T=n.x,w=n.y,E=n.z;return o[0]=(1-(v+p))*T,o[1]=(f+_)*T,o[2]=(g-M)*T,o[3]=0,o[4]=(f-_)*w,o[5]=(1-(h+p))*w,o[6]=(m+S)*w,o[7]=0,o[8]=(g+M)*E,o[9]=(m-S)*E,o[10]=(1-(h+v))*E,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,e,n){const o=this.elements;let s=Gi.set(o[0],o[1],o[2]).length();const r=Gi.set(o[4],o[5],o[6]).length(),a=Gi.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),t.x=o[12],t.y=o[13],t.z=o[14],Ln.copy(this);const d=1/s,l=1/r,u=1/a;return Ln.elements[0]*=d,Ln.elements[1]*=d,Ln.elements[2]*=d,Ln.elements[4]*=l,Ln.elements[5]*=l,Ln.elements[6]*=l,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,e.setFromRotationMatrix(Ln),n.x=s,n.y=r,n.z=a,this}makePerspective(t,e,n,o,s,r,a=kn){const c=this.elements,d=2*s/(e-t),l=2*s/(n-o),u=(e+t)/(e-t),h=(n+o)/(n-o);let f,g;if(a===kn)f=-(r+s)/(r-s),g=-2*r*s/(r-s);else if(a===Hs)f=-r/(r-s),g=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=l,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,o,s,r,a=kn){const c=this.elements,d=1/(e-t),l=1/(n-o),u=1/(r-s),h=(e+t)*d,f=(n+o)*l;let g,v;if(a===kn)g=(r+s)*u,v=-2*u;else if(a===Hs)g=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let o=0;o<16;o++)if(e[o]!==n[o])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new R,Ln=new Wt,Nd=new R(0,0,0),Id=new R(1,1,1),li=new R,os=new R,gn=new R,fc=new Wt,pc=new Ie;class ze{constructor(t=0,e=0,n=0,o=ze.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,o=this._order){return this._x=t,this._y=e,this._z=n,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const o=t.elements,s=o[0],r=o[4],a=o[8],c=o[1],d=o[5],l=o[9],u=o[2],h=o[6],f=o[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(h,d),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-r,d));break;case"YZX":this._z=Math.asin(ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,d),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ue(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,d),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pc.setFromEuler(this),this.setFromQuaternion(pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ze.DEFAULT_ORDER="XYZ";class Xl{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ud=0;const mc=new R,Wi=new Ie,$n=new Wt,ss=new R,To=new R,Fd=new R,Bd=new Ie,gc=new R(1,0,0),vc=new R(0,1,0),_c=new R(0,0,1),xc={type:"added"},Od={type:"removed"},Vi={type:"childadded",child:null},ur={type:"childremoved",child:null};class Te extends _o{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ti(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new R,e=new ze,n=new Ie,o=new R(1,1,1);function s(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Wt},normalMatrix:{value:new ce}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(gc,t)}rotateY(t){return this.rotateOnAxis(vc,t)}rotateZ(t){return this.rotateOnAxis(_c,t)}translateOnAxis(t,e){return mc.copy(t).applyQuaternion(this.quaternion),this.position.add(mc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gc,t)}translateY(t){return this.translateOnAxis(vc,t)}translateZ(t){return this.translateOnAxis(_c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ss.copy(t):ss.set(t,e,n);const o=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(To,ss,this.up):$n.lookAt(ss,To,this.up),this.quaternion.setFromRotationMatrix($n),o&&($n.extractRotation(o.matrixWorld),Wi.setFromRotationMatrix($n),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Od),ur.child=t,this.dispatchEvent(ur),ur.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xc),Vi.child=t,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,o=this.children.length;n<o;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,t,Fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Bd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,o=e.length;n<o;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const o=this.children;for(let s=0,r=o.length;s<r;s++)o[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let d=0,l=c.length;d<l;d++){const u=c[d];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,d=this.material.length;c<d;c++)a.push(s(t.materials,this.material[c]));o.material=a}else o.material=s(t.materials,this.material);if(this.children.length>0){o.children=[];for(let a=0;a<this.children.length;a++)o.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];o.animations.push(s(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),d=r(t.textures),l=r(t.images),u=r(t.shapes),h=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),l.length>0&&(n.images=l),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=o,n;function r(a){const c=[];for(const d in a){const l=a[d];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const o=t.children[n];this.add(o.clone())}return this}}Te.DEFAULT_UP=new R(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new R,Zn=new R,dr=new R,Kn=new R,Xi=new R,Yi=new R,Mc=new R,hr=new R,fr=new R,pr=new R,mr=new we,gr=new we,vr=new we;class En{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,o){o.subVectors(n,e),Dn.subVectors(t,e),o.cross(Dn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(t,e,n,o,s){Dn.subVectors(o,e),Zn.subVectors(n,e),dr.subVectors(t,e);const r=Dn.dot(Dn),a=Dn.dot(Zn),c=Dn.dot(dr),d=Zn.dot(Zn),l=Zn.dot(dr),u=r*d-a*a;if(u===0)return s.set(0,0,0),null;const h=1/u,f=(d*c-a*l)*h,g=(r*l-a*c)*h;return s.set(1-f-g,g,f)}static containsPoint(t,e,n,o){return this.getBarycoord(t,e,n,o,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,o,s,r,a,c){return this.getBarycoord(t,e,n,o,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Kn.x),c.addScaledVector(r,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(t,e,n,o,s,r){return mr.setScalar(0),gr.setScalar(0),vr.setScalar(0),mr.fromBufferAttribute(t,e),gr.fromBufferAttribute(t,n),vr.fromBufferAttribute(t,o),r.setScalar(0),r.addScaledVector(mr,s.x),r.addScaledVector(gr,s.y),r.addScaledVector(vr,s.z),r}static isFrontFacing(t,e,n,o){return Dn.subVectors(n,e),Zn.subVectors(t,e),Dn.cross(Zn).dot(o)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,o){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,e,n,o){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Dn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,o,s){return En.getInterpolation(t,this.a,this.b,this.c,e,n,o,s)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,o=this.b,s=this.c;let r,a;Xi.subVectors(o,n),Yi.subVectors(s,n),hr.subVectors(t,n);const c=Xi.dot(hr),d=Yi.dot(hr);if(c<=0&&d<=0)return e.copy(n);fr.subVectors(t,o);const l=Xi.dot(fr),u=Yi.dot(fr);if(l>=0&&u<=l)return e.copy(o);const h=c*u-l*d;if(h<=0&&c>=0&&l<=0)return r=c/(c-l),e.copy(n).addScaledVector(Xi,r);pr.subVectors(t,s);const f=Xi.dot(pr),g=Yi.dot(pr);if(g>=0&&f<=g)return e.copy(s);const v=f*d-c*g;if(v<=0&&d>=0&&g<=0)return a=d/(d-g),e.copy(n).addScaledVector(Yi,a);const m=l*g-f*u;if(m<=0&&u-l>=0&&f-g>=0)return Mc.subVectors(s,o),a=(u-l)/(u-l+(f-g)),e.copy(o).addScaledVector(Mc,a);const p=1/(m+v+h);return r=v*p,a=h*p,e.copy(n).addScaledVector(Xi,r).addScaledVector(Yi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},rs={h:0,s:0,l:0};function _r(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,o=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.toWorkingColorSpace(this,o),this}setHSL(t,e,n,o=_e.workingColorSpace){if(t=ka(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+e):n+e-n*e,r=2*n-s;this.r=_r(r,s,t+1/3),this.g=_r(r,s,t),this.b=_r(r,s,t-1/3)}return _e.toWorkingColorSpace(this,o),this}setStyle(t,e=te){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=o[1],a=o[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=o[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=te){const n=Yl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=te){return _e.fromWorkingColorSpace(Ze.copy(this),t),Math.round(ue(Ze.r*255,0,255))*65536+Math.round(ue(Ze.g*255,0,255))*256+Math.round(ue(Ze.b*255,0,255))}getHexString(t=te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.fromWorkingColorSpace(Ze.copy(this),e);const n=Ze.r,o=Ze.g,s=Ze.b,r=Math.max(n,o,s),a=Math.min(n,o,s);let c,d;const l=(a+r)/2;if(a===r)c=0,d=0;else{const u=r-a;switch(d=l<=.5?u/(r+a):u/(2-r-a),r){case n:c=(o-s)/u+(o<s?6:0);break;case o:c=(s-n)/u+2;break;case s:c=(n-o)/u+4;break}c/=6}return t.h=c,t.s=d,t.l=l,t}getRGB(t,e=_e.workingColorSpace){return _e.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=te){_e.fromWorkingColorSpace(Ze.copy(this),t);const e=Ze.r,n=Ze.g,o=Ze.b;return t!==te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(o*255)})`}offsetHSL(t,e,n){return this.getHSL(ui),this.setHSL(ui.h+t,ui.s+e,ui.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ui),t.getHSL(rs);const n=ko(ui.h,rs.h,e),o=ko(ui.s,rs.s,e),s=ko(ui.l,rs.l,e);return this.setHSL(n,o,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,o=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*o,this.g=s[1]*e+s[4]*n+s[7]*o,this.b=s[2]*e+s[5]*n+s[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ze=new Kt;Kt.NAMES=Yl;let zd=0;class Ui extends _o{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ti(),this.name="",this.type="Material",this.blending=ro,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Or,this.blendDst=zr,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=uo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bi,this.stencilZFail=Bi,this.stencilZPass=Bi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const o=this[e];if(o===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(n):o&&o.isVector3&&n&&n.isVector3?o.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ro&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Or&&(n.blendSrc=this.blendSrc),this.blendDst!==zr&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==uo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Bi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Bi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Bi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function o(s){const r=[];for(const a in s){const c=s[a];delete c.metadata,r.push(c)}return r}if(e){const s=o(t.textures),r=o(t.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const o=e.length;n=new Array(o);for(let s=0;s!==o;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Yo extends Ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const jn=kd();function kd(){const i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),o=new Uint32Array(512);for(let c=0;c<256;++c){const d=c-127;d<-27?(n[c]=0,n[c|256]=32768,o[c]=24,o[c|256]=24):d<-14?(n[c]=1024>>-d-14,n[c|256]=1024>>-d-14|32768,o[c]=-d-1,o[c|256]=-d-1):d<=15?(n[c]=d+15<<10,n[c|256]=d+15<<10|32768,o[c]=13,o[c|256]=13):d<128?(n[c]=31744,n[c|256]=64512,o[c]=24,o[c|256]=24):(n[c]=31744,n[c|256]=64512,o[c]=13,o[c|256]=13)}const s=new Uint32Array(2048),r=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let d=c<<13,l=0;for(;(d&8388608)===0;)d<<=1,l-=8388608;d&=-8388609,l+=947912704,s[c]=d|l}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)r[c]=c<<23;r[31]=1199570944,r[32]=2147483648;for(let c=33;c<63;++c)r[c]=2147483648+(c-32<<23);r[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:o,mantissaTable:s,exponentTable:r,offsetTable:a}}function Hd(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=ue(i,-65504,65504),jn.floatView[0]=i;const t=jn.uint32View[0],e=t>>23&511;return jn.baseTable[e]+((t&8388607)>>jn.shiftTable[e])}function Gd(i){const t=i>>10;return jn.uint32View[0]=jn.mantissaTable[jn.offsetTable[t]+(i&1023)]+jn.exponentTable[t],jn.floatView[0]}class xr{static toHalfFloat(t){return Hd(t)}static fromHalfFloat(t){return Gd(t)}}const Fe=new R,as=new Pt;let Wd=0;class Re{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ya,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[t+o]=e.array[n+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyMatrix3(t),this.setXY(e,as.x,as.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,o){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),o=be(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),n=be(n,this.array),o=be(o,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=o,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ya&&(t.usage=this.usage),t}}class ql extends Re{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class $l extends Re{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ee extends Re{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Vd=0;const yn=new Wt,Mr=new Te,qi=new R,vn=new Ii,Ao=new Ii,Ge=new R;class Me extends _o{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=ti(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gl(t)?$l:ql)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new ce().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Mr.lookAt(t),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let o=0,s=t.length;o<s;o++){const r=t[o];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ee(n,3))}else{const n=Math.min(t.length,e.count);for(let o=0;o<n;o++){const s=t[o];e.setXYZ(o,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,o=e.length;n<o;n++){const s=e[n];vn.setFromBufferAttribute(s),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,vn.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,vn.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(vn.min),this.boundingBox.expandByPoint(vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(vn.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const a=e[s];Ao.setFromBufferAttribute(a),this.morphTargetsRelative?(Ge.addVectors(vn.min,Ao.min),vn.expandByPoint(Ge),Ge.addVectors(vn.max,Ao.max),vn.expandByPoint(Ge)):(vn.expandByPoint(Ao.min),vn.expandByPoint(Ao.max))}vn.getCenter(n);let o=0;for(let s=0,r=t.count;s<r;s++)Ge.fromBufferAttribute(t,s),o=Math.max(o,n.distanceToSquared(Ge));if(e)for(let s=0,r=e.length;s<r;s++){const a=e[s],c=this.morphTargetsRelative;for(let d=0,l=a.count;d<l;d++)Ge.fromBufferAttribute(a,d),c&&(qi.fromBufferAttribute(t,d),Ge.add(qi)),o=Math.max(o,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,o=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Re(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new R,c[C]=new R;const d=new R,l=new R,u=new R,h=new Pt,f=new Pt,g=new Pt,v=new R,m=new R;function p(C,b,x){d.fromBufferAttribute(n,C),l.fromBufferAttribute(n,b),u.fromBufferAttribute(n,x),h.fromBufferAttribute(s,C),f.fromBufferAttribute(s,b),g.fromBufferAttribute(s,x),l.sub(d),u.sub(d),f.sub(h),g.sub(h);const y=1/(f.x*g.y-g.x*f.y);isFinite(y)&&(v.copy(l).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(y),m.copy(u).multiplyScalar(f.x).addScaledVector(l,-g.x).multiplyScalar(y),a[C].add(v),a[b].add(v),a[x].add(v),c[C].add(m),c[b].add(m),c[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let C=0,b=S.length;C<b;++C){const x=S[C],y=x.start,N=x.count;for(let L=y,O=y+N;L<O;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const M=new R,_=new R,T=new R,w=new R;function E(C){T.fromBufferAttribute(o,C),w.copy(T);const b=a[C];M.copy(b),M.sub(T.multiplyScalar(T.dot(b))).normalize(),_.crossVectors(w,b);const y=_.dot(c[C])<0?-1:1;r.setXYZW(C,M.x,M.y,M.z,y)}for(let C=0,b=S.length;C<b;++C){const x=S[C],y=x.start,N=x.count;for(let L=y,O=y+N;L<O;L+=3)E(t.getX(L+0)),E(t.getX(L+1)),E(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const o=new R,s=new R,r=new R,a=new R,c=new R,d=new R,l=new R,u=new R;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);o.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),l.subVectors(r,s),u.subVectors(o,s),l.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),d.fromBufferAttribute(n,m),a.add(l),c.add(l),d.add(l),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,d.x,d.y,d.z)}else for(let h=0,f=e.count;h<f;h+=3)o.fromBufferAttribute(e,h+0),s.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),l.subVectors(r,s),u.subVectors(o,s),l.cross(u),n.setXYZ(h+0,l.x,l.y,l.z),n.setXYZ(h+1,l.x,l.y,l.z),n.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(a,c){const d=a.array,l=a.itemSize,u=a.normalized,h=new d.constructor(c.length*l);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*l;for(let p=0;p<l;p++)h[g++]=d[f++]}return new Re(h,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Me,n=this.index.array,o=this.attributes;for(const a in o){const c=o[a],d=t(c,n);e.setAttribute(a,d)}const s=this.morphAttributes;for(const a in s){const c=[],d=s[a];for(let l=0,u=d.length;l<u;l++){const h=d[l],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const d=r[a];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(t[d]=c[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const d=n[c];t.data.attributes[c]=d.toJSON(t.data)}const o={};let s=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],l=[];for(let u=0,h=d.length;u<h;u++){const f=d[u];l.push(f.toJSON(t.data))}l.length>0&&(o[c]=l,s=!0)}s&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const o=t.attributes;for(const d in o){const l=o[d];this.setAttribute(d,l.clone(e))}const s=t.morphAttributes;for(const d in s){const l=[],u=s[d];for(let h=0,f=u.length;h<f;h++)l.push(u[h].clone(e));this.morphAttributes[d]=l}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let d=0,l=r.length;d<l;d++){const u=r[d];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sc=new Wt,Mi=new Vl,cs=new xo,yc=new R,ls=new R,us=new R,ds=new R,Sr=new R,hs=new R,wc=new R,fs=new R;class it extends Te{constructor(t=new Me,e=new Yo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){const n=this.geometry,o=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(o,t);const a=this.morphTargetInfluences;if(s&&a){hs.set(0,0,0);for(let c=0,d=s.length;c<d;c++){const l=a[c],u=s[c];l!==0&&(Sr.fromBufferAttribute(u,t),r?hs.addScaledVector(Sr,l):hs.addScaledVector(Sr.sub(e),l))}e.add(hs)}return e}raycast(t,e){const n=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),cs.copy(n.boundingSphere),cs.applyMatrix4(s),Mi.copy(t.ray).recast(t.near),!(cs.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(cs,yc)===null||Mi.origin.distanceToSquared(yc)>(t.far-t.near)**2))&&(Sc.copy(s).invert(),Mi.copy(t.ray).applyMatrix4(Sc),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let o;const s=this.geometry,r=this.material,a=s.index,c=s.attributes.position,d=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=r[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,T=M;_<T;_+=3){const w=a.getX(_),E=a.getX(_+1),C=a.getX(_+2);o=ps(this,p,t,n,d,l,u,w,E,C),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const S=a.getX(m),M=a.getX(m+1),_=a.getX(m+2);o=ps(this,r,t,n,d,l,u,S,M,_),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=r[m.materialIndex],S=Math.max(m.start,f.start),M=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let _=S,T=M;_<T;_+=3){const w=_,E=_+1,C=_+2;o=ps(this,p,t,n,d,l,u,w,E,C),o&&(o.faceIndex=Math.floor(_/3),o.face.materialIndex=m.materialIndex,e.push(o))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const S=m,M=m+1,_=m+2;o=ps(this,r,t,n,d,l,u,S,M,_),o&&(o.faceIndex=Math.floor(m/3),e.push(o))}}}}function Xd(i,t,e,n,o,s,r,a){let c;if(t.side===cn?c=n.intersectTriangle(r,s,o,!0,a):c=n.intersectTriangle(o,s,r,t.side===ii,a),c===null)return null;fs.copy(a),fs.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(fs);return d<e.near||d>e.far?null:{distance:d,point:fs.clone(),object:i}}function ps(i,t,e,n,o,s,r,a,c,d){i.getVertexPosition(a,ls),i.getVertexPosition(c,us),i.getVertexPosition(d,ds);const l=Xd(i,t,e,n,ls,us,ds,wc);if(l){const u=new R;En.getBarycoord(wc,ls,us,ds,u),o&&(l.uv=En.getInterpolatedAttribute(o,a,c,d,u,new Pt)),s&&(l.uv1=En.getInterpolatedAttribute(s,a,c,d,u,new Pt)),r&&(l.normal=En.getInterpolatedAttribute(r,a,c,d,u,new R),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const h={a,b:c,c:d,normal:new R,materialIndex:0};En.getNormal(ls,us,ds,h.normal),l.face=h,l.barycoord=u}return l}class Ft extends Me{constructor(t=1,e=1,n=1,o=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:o,heightSegments:s,depthSegments:r};const a=this;o=Math.floor(o),s=Math.floor(s),r=Math.floor(r);const c=[],d=[],l=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,r,s,0),g("z","y","x",1,-1,n,e,-t,r,s,1),g("x","z","y",1,1,t,n,e,o,r,2),g("x","z","y",1,-1,t,n,-e,o,r,3),g("x","y","z",1,-1,t,e,n,o,s,4),g("x","y","z",-1,-1,t,e,-n,o,s,5),this.setIndex(c),this.setAttribute("position",new ee(d,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(u,2));function g(v,m,p,S,M,_,T,w,E,C,b){const x=_/E,y=T/C,N=_/2,L=T/2,O=w/2,X=E+1,B=C+1;let k=0,F=0;const W=new R;for(let Y=0;Y<B;Y++){const et=Y*y-L;for(let J=0;J<X;J++){const V=J*x-N;W[v]=V*S,W[m]=et*M,W[p]=O,d.push(W.x,W.y,W.z),W[v]=0,W[m]=0,W[p]=w>0?1:-1,l.push(W.x,W.y,W.z),u.push(J/E),u.push(1-Y/C),k+=1}}for(let Y=0;Y<C;Y++)for(let et=0;et<E;et++){const J=h+et+X*Y,V=h+et+X*(Y+1),A=h+(et+1)+X*(Y+1),U=h+(et+1)+X*Y;c.push(J,V,U),c.push(V,A,U),F+=6}a.addGroup(f,F,b),f+=F,h+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ft(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const o=i[e][n];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=o.clone():Array.isArray(o)?t[e][n]=o.slice():t[e][n]=o}}return t}function sn(i){const t={};for(let e=0;e<i.length;e++){const n=vo(i[e]);for(const o in n)t[o]=n[o]}return t}function Yd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zl(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}const qd={clone:vo,merge:sn};var $d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vo(t.uniforms),this.uniformsGroups=Yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const o in this.uniforms){const r=this.uniforms[o].value;r&&r.isTexture?e.uniforms[o]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[o]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[o]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[o]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[o]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[o]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[o]={type:"m4",value:r.toArray()}:e.uniforms[o]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const o in this.extensions)this.extensions[o]===!0&&(n[o]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Kl extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=kn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new R,bc=new Pt,Ec=new Pt;class rn extends Kl{constructor(t=50,e=1,n=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=o,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return go*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,bc,Ec),e.subVectors(Ec,bc)}setViewOffset(t,e,n,o,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,o=this.aspect*n,s=-.5*o;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,d=r.fullHeight;s+=r.offsetX*o/c,e-=r.offsetY*n/d,o*=r.width/c,n*=r.height/d}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $i=-90,Zi=1;class Ga extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new rn($i,Zi,t,e);o.layers=this.layers,this.add(o);const s=new rn($i,Zi,t,e);s.layers=this.layers,this.add(s);const r=new rn($i,Zi,t,e);r.layers=this.layers,this.add(r);const a=new rn($i,Zi,t,e);a.layers=this.layers,this.add(a);const c=new rn($i,Zi,t,e);c.layers=this.layers,this.add(c);const d=new rn($i,Zi,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,o,s,r,a,c]=e;for(const d of e)this.remove(d);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,a,c,d,l]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,o),t.render(e,s),t.setRenderTarget(n,1,o),t.render(e,r),t.setRenderTarget(n,2,o),t.render(e,a),t.setRenderTarget(n,3,o),t.render(e,c),t.setRenderTarget(n,4,o),t.render(e,d),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,o),t.render(e,l),t.setRenderTarget(u,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Jl extends tn{constructor(t,e,n,o,s,r,a,c,d,l){t=t!==void 0?t:[],e=e!==void 0?e:ho,super(t,e,n,o,s,r,a,c,d,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wa extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},o=[n,n,n,n,n,n];this.texture=new Jl(o,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ft(5,5,5),s=new an({name:"CubemapFromEquirect",uniforms:vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:pi});s.uniforms.tEquirect.value=e;const r=new it(o,s),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=We),new Ga(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,o){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,o);t.setRenderTarget(s)}}class le extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kd={type:"move"};class yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let o=null,s=null,r=null;const a=this._targetRay,c=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(d,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const l=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],h=l.position.distanceTo(u.position),f=.02,g=.005;d.inputState.pinching&&h>f+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&h<=f-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(o=e.getPose(t.targetRaySpace,n),o===null&&s!==null&&(o=s),o!==null&&(a.matrix.fromArray(o.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,o.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(o.linearVelocity)):a.hasLinearVelocity=!1,o.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(o.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Kd)))}return a!==null&&(a.visible=o!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Va{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new Va(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xa extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ze,this.environmentIntensity=1,this.environmentRotation=new ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Jd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ya,this.updateRanges=[],this.version=0,this.uuid=ti()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let o=0,s=this.stride;o<s;o++)this.array[t+o]=e.array[n+o];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ti()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const on=new R;class Ws{constructor(t,e,n,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=o}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=be(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),o=be(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=o,this}setXYZW(t,e,n,o,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),n=be(n,this.array),o=be(o,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=o,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[o+s])}return new Re(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ws(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const o=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[o+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class jl extends Ui{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ki;const Ro=new R,Ji=new R,ji=new R,Qi=new Pt,Co=new Pt,Ql=new Wt,ms=new R,Po=new R,gs=new R,Tc=new Pt,wr=new Pt,Ac=new Pt;class jd extends Te{constructor(t=new jl){if(super(),this.isSprite=!0,this.type="Sprite",Ki===void 0){Ki=new Me;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Jd(e,5);Ki.setIndex([0,1,2,0,2,3]),Ki.setAttribute("position",new Ws(n,3,0,!1)),Ki.setAttribute("uv",new Ws(n,2,3,!1))}this.geometry=Ki,this.material=t,this.center=new Pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ji.setFromMatrixScale(this.matrixWorld),Ql.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ji.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ji.multiplyScalar(-ji.z);const n=this.material.rotation;let o,s;n!==0&&(s=Math.cos(n),o=Math.sin(n));const r=this.center;vs(ms.set(-.5,-.5,0),ji,r,Ji,o,s),vs(Po.set(.5,-.5,0),ji,r,Ji,o,s),vs(gs.set(.5,.5,0),ji,r,Ji,o,s),Tc.set(0,0),wr.set(1,0),Ac.set(1,1);let a=t.ray.intersectTriangle(ms,Po,gs,!1,Ro);if(a===null&&(vs(Po.set(-.5,.5,0),ji,r,Ji,o,s),wr.set(0,1),a=t.ray.intersectTriangle(ms,gs,Po,!1,Ro),a===null))return;const c=t.ray.origin.distanceTo(Ro);c<t.near||c>t.far||e.push({distance:c,point:Ro.clone(),uv:En.getInterpolation(Ro,ms,Po,gs,Tc,wr,Ac,new Pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function vs(i,t,e,n,o,s){Qi.subVectors(i,e).addScalar(.5).multiply(n),o!==void 0?(Co.x=s*Qi.x-o*Qi.y,Co.y=o*Qi.x+s*Qi.y):Co.copy(Qi),i.copy(t),i.x+=Co.x,i.y+=Co.y,i.applyMatrix4(Ql)}class Qd extends tn{constructor(t=null,e=1,n=1,o,s,r,a,c,d=ln,l=ln,u,h){super(null,r,a,c,d,l,o,s,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rc extends Re{constructor(t,e,n,o=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const to=new Wt,Cc=new Wt,_s=[],Pc=new Ii,th=new Wt,Lo=new it,Do=new xo;class Vs extends it{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<n;o++)this.setMatrixAt(o,th)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,to),Pc.copy(t.boundingBox).applyMatrix4(to),this.boundingBox.union(Pc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new xo),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,to),Do.copy(t.boundingSphere).applyMatrix4(to),this.boundingSphere.union(Do)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,o=this.morphTexture.source.data.data,s=n.length+1,r=t*s+1;for(let a=0;a<n.length;a++)n[a]=o[r+a]}raycast(t,e){const n=this.matrixWorld,o=this.count;if(Lo.geometry=this.geometry,Lo.material=this.material,Lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Do.copy(this.boundingSphere),Do.applyMatrix4(n),t.ray.intersectsSphere(Do)!==!1))for(let s=0;s<o;s++){this.getMatrixAt(s,to),Cc.multiplyMatrices(n,to),Lo.matrixWorld=Cc,Lo.raycast(t,_s);for(let r=0,a=_s.length;r<a;r++){const c=_s[r];c.instanceId=s,c.object=this,e.push(c)}_s.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,o=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qd(new Float32Array(o*this.count),o,this.count,Ua,zn));const s=this.morphTexture.source.data.data;let r=0;for(let d=0;d<n.length;d++)r+=n[d];const a=this.geometry.morphTargetsRelative?1:1-r,c=o*t;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const br=new R,eh=new R,nh=new ce;class fi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,o){return this.normal.set(t,e,n),this.constant=o,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const o=br.subVectors(n,e).cross(eh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(br),o=this.normal.dot(n);if(o===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||nh.getNormalMatrix(t),o=this.coplanarPoint(br).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-o.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new xo,xs=new R;class Ya{constructor(t=new fi,e=new fi,n=new fi,o=new fi,s=new fi,r=new fi){this.planes=[t,e,n,o,s,r]}set(t,e,n,o,s,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(o),a[4].copy(s),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn){const n=this.planes,o=t.elements,s=o[0],r=o[1],a=o[2],c=o[3],d=o[4],l=o[5],u=o[6],h=o[7],f=o[8],g=o[9],v=o[10],m=o[11],p=o[12],S=o[13],M=o[14],_=o[15];if(n[0].setComponents(c-s,h-d,m-f,_-p).normalize(),n[1].setComponents(c+s,h+d,m+f,_+p).normalize(),n[2].setComponents(c+r,h+l,m+g,_+S).normalize(),n[3].setComponents(c-r,h-l,m-g,_-S).normalize(),n[4].setComponents(c-a,h-u,m-v,_-M).normalize(),e===kn)n[5].setComponents(c+a,h+u,m+v,_+M).normalize();else if(e===Hs)n[5].setComponents(a,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){const e=this.planes,n=t.center,o=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<o)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const o=e[n];if(xs.x=o.normal.x>0?t.max.x:t.min.x,xs.y=o.normal.y>0?t.max.y:t.min.y,xs.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(xs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wa extends Ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Xs=new R,Ys=new R,Lc=new Wt,No=new Vl,Ms=new xo,Er=new R,Dc=new R;class Nc extends Te{constructor(t=new Me,e=new wa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let o=1,s=e.count;o<s;o++)Xs.fromBufferAttribute(e,o-1),Ys.fromBufferAttribute(e,o),n[o]=n[o-1],n[o]+=Xs.distanceTo(Ys);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,o=this.matrixWorld,s=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ms.copy(n.boundingSphere),Ms.applyMatrix4(o),Ms.radius+=s,t.ray.intersectsSphere(Ms)===!1)return;Lc.copy(o).invert(),No.copy(t.ray).applyMatrix4(Lc);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=this.isLineSegments?2:1,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,r.start),g=Math.min(l.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=d){const p=l.getX(v),S=l.getX(v+1),M=Ss(this,t,No,c,p,S,v);M&&e.push(M)}if(this.isLineLoop){const v=l.getX(g-1),m=l.getX(f),p=Ss(this,t,No,c,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=d){const p=Ss(this,t,No,c,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Ss(this,t,No,c,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const o=e[n[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=o.length;s<r;s++){const a=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ss(i,t,e,n,o,s,r){const a=i.geometry.attributes.position;if(Xs.fromBufferAttribute(a,o),Ys.fromBufferAttribute(a,s),e.distanceSqToSegment(Xs,Ys,Er,Dc)>n)return;Er.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(Er);if(!(d<t.near||d>t.far))return{distance:d,point:Dc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}class Xe extends tn{constructor(t,e,n,o,s,r,a,c,d){super(t,e,n,o,s,r,a,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tu extends tn{constructor(t,e,n,o,s,r,a,c,d,l=ao){if(l!==ao&&l!==mo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===ao&&(n=Di),n===void 0&&l===mo&&(n=po),super(null,o,s,r,a,c,l,n,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ha(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class si{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,o=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),s+=n.distanceTo(o),e.push(s),o=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let o=0;const s=n.length;let r;e?r=e:r=t*n[s-1];let a=0,c=s-1,d;for(;a<=c;)if(o=Math.floor(a+(c-a)/2),d=n[o]-r,d<0)a=o+1;else if(d>0)c=o-1;else{c=o;break}if(o=c,n[o]===r)return o/(s-1);const l=n[o],h=n[o+1]-l,f=(r-l)/h;return(o+f)/(s-1)}getTangent(t,e){let o=t-1e-4,s=t+1e-4;o<0&&(o=0),s>1&&(s=1);const r=this.getPoint(o),a=this.getPoint(s),c=e||(r.isVector2?new Pt:new R);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new R,o=[],s=[],r=[],a=new R,c=new Wt;for(let f=0;f<=t;f++){const g=f/t;o[f]=this.getTangentAt(g,new R)}s[0]=new R,r[0]=new R;let d=Number.MAX_VALUE;const l=Math.abs(o[0].x),u=Math.abs(o[0].y),h=Math.abs(o[0].z);l<=d&&(d=l,n.set(1,0,0)),u<=d&&(d=u,n.set(0,1,0)),h<=d&&n.set(0,0,1),a.crossVectors(o[0],n).normalize(),s[0].crossVectors(o[0],a),r[0].crossVectors(o[0],s[0]);for(let f=1;f<=t;f++){if(s[f]=s[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(o[f-1],o[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ue(o[f-1].dot(o[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(o[f],s[f])}if(e===!0){let f=Math.acos(ue(s[0].dot(s[t]),-1,1));f/=t,o[0].dot(a.crossVectors(s[0],s[t]))>0&&(f=-f);for(let g=1;g<=t;g++)s[g].applyMatrix4(c.makeRotationAxis(o[g],f*g)),r[g].crossVectors(o[g],s[g])}return{tangents:o,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class eu extends si{constructor(t=0,e=0,n=1,o=1,s=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Pt){const n=e,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(r?s=0:s=o),this.aClockwise===!0&&!r&&(s===o?s=-o:s=s-o);const a=this.aStartAngle+t*s;let c=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,f=d-this.aY;c=h*l-f*u+this.aX,d=h*u+f*l+this.aY}return n.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ih extends eu{constructor(t,e,n,o,s,r){super(t,e,n,n,o,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function qa(){let i=0,t=0,e=0,n=0;function o(s,r,a,c){i=s,t=a,e=-3*s+3*r-2*a-c,n=2*s-2*r+a+c}return{initCatmullRom:function(s,r,a,c,d){o(r,a,d*(a-s),d*(c-r))},initNonuniformCatmullRom:function(s,r,a,c,d,l,u){let h=(r-s)/d-(a-s)/(d+l)+(a-r)/l,f=(a-r)/l-(c-r)/(l+u)+(c-a)/u;h*=l,f*=l,o(r,a,h,f)},calc:function(s){const r=s*s,a=r*s;return i+t*s+e*r+n*a}}}const ys=new R,Tr=new qa,Ar=new qa,Rr=new qa;class hn extends si{constructor(t=[],e=!1,n="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=o}getPoint(t,e=new R){const n=e,o=this.points,s=o.length,r=(s-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let d,l;this.closed||a>0?d=o[(a-1)%s]:(ys.subVectors(o[0],o[1]).add(o[0]),d=ys);const u=o[a%s],h=o[(a+1)%s];if(this.closed||a+2<s?l=o[(a+2)%s]:(ys.subVectors(o[s-1],o[s-2]).add(o[s-1]),l=ys),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(d.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(l),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Tr.initNonuniformCatmullRom(d.x,u.x,h.x,l.x,g,v,m),Ar.initNonuniformCatmullRom(d.y,u.y,h.y,l.y,g,v,m),Rr.initNonuniformCatmullRom(d.z,u.z,h.z,l.z,g,v,m)}else this.curveType==="catmullrom"&&(Tr.initCatmullRom(d.x,u.x,h.x,l.x,this.tension),Ar.initCatmullRom(d.y,u.y,h.y,l.y,this.tension),Rr.initCatmullRom(d.z,u.z,h.z,l.z,this.tension));return n.set(Tr.calc(c),Ar.calc(c),Rr.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new R().fromArray(o))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ic(i,t,e,n,o){const s=(n-t)*.5,r=(o-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+r)*c+(-3*e+3*n-2*s-r)*a+s*i+e}function oh(i,t){const e=1-i;return e*e*t}function sh(i,t){return 2*(1-i)*i*t}function rh(i,t){return i*i*t}function Ho(i,t,e,n){return oh(i,t)+sh(i,e)+rh(i,n)}function ah(i,t){const e=1-i;return e*e*e*t}function ch(i,t){const e=1-i;return 3*e*e*i*t}function lh(i,t){return 3*(1-i)*i*i*t}function uh(i,t){return i*i*i*t}function Go(i,t,e,n,o){return ah(i,t)+ch(i,e)+lh(i,n)+uh(i,o)}class dh extends si{constructor(t=new Pt,e=new Pt,n=new Pt,o=new Pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new Pt){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Go(t,o.x,s.x,r.x,a.x),Go(t,o.y,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hh extends si{constructor(t=new R,e=new R,n=new R,o=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=o}getPoint(t,e=new R){const n=e,o=this.v0,s=this.v1,r=this.v2,a=this.v3;return n.set(Go(t,o.x,s.x,r.x,a.x),Go(t,o.y,s.y,r.y,a.y),Go(t,o.z,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fh extends si{constructor(t=new Pt,e=new Pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ba extends si{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ph extends si{constructor(t=new Pt,e=new Pt,n=new Pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Pt){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Ho(t,o.x,s.x,r.x),Ho(t,o.y,s.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nu extends si{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,o=this.v0,s=this.v1,r=this.v2;return n.set(Ho(t,o.x,s.x,r.x),Ho(t,o.y,s.y,r.y),Ho(t,o.z,s.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mh extends si{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Pt){const n=e,o=this.points,s=(o.length-1)*t,r=Math.floor(s),a=s-r,c=o[r===0?r:r-1],d=o[r],l=o[r>o.length-2?o.length-1:r+1],u=o[r>o.length-3?o.length-1:r+2];return n.set(Ic(a,c.x,d.x,l.x,u.x),Ic(a,c.y,d.y,l.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(o.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const o=this.points[e];t.points.push(o.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const o=t.points[e];this.points.push(new Pt().fromArray(o))}return this}}var gh=Object.freeze({__proto__:null,ArcCurve:ih,CatmullRomCurve3:hn,CubicBezierCurve:dh,CubicBezierCurve3:hh,EllipseCurve:eu,LineCurve:fh,LineCurve3:ba,QuadraticBezierCurve:ph,QuadraticBezierCurve3:nu,SplineCurve:mh});class qo extends Me{constructor(t=[new Pt(0,-.5),new Pt(.5,0),new Pt(0,.5)],e=12,n=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:o},e=Math.floor(e),o=ue(o,0,Math.PI*2);const s=[],r=[],a=[],c=[],d=[],l=1/e,u=new R,h=new Pt,f=new R,g=new R,v=new R;let m=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let S=0;S<=e;S++){const M=n+S*l*o,_=Math.sin(M),T=Math.cos(M);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*_,u.y=t[w].y,u.z=t[w].x*T,r.push(u.x,u.y,u.z),h.x=S/e,h.y=w/(t.length-1),a.push(h.x,h.y);const E=c[3*w+0]*_,C=c[3*w+1],b=c[3*w+0]*T;d.push(E,C,b)}}for(let S=0;S<e;S++)for(let M=0;M<t.length-1;M++){const _=M+S*t.length,T=_,w=_+t.length,E=_+t.length+1,C=_+1;s.push(T,w,C),s.push(E,C,w)}this.setIndex(s),this.setAttribute("position",new ee(r,3)),this.setAttribute("uv",new ee(a,2)),this.setAttribute("normal",new ee(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.points,t.segments,t.phiStart,t.phiLength)}}class Zs extends Me{constructor(t=1,e=32,n=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:o},e=Math.max(3,e);const s=[],r=[],a=[],c=[],d=new R,l=new Pt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const f=n+u/e*o;d.x=t*Math.cos(f),d.y=t*Math.sin(f),r.push(d.x,d.y,d.z),a.push(0,0,1),l.x=(r[h]/t+1)/2,l.y=(r[h+1]/t+1)/2,c.push(l.x,l.y)}for(let u=1;u<=e;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(a,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class re extends Me{constructor(t=1,e=1,n=1,o=32,s=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:o,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c};const d=this;o=Math.floor(o),s=Math.floor(s);const l=[],u=[],h=[],f=[];let g=0;const v=[],m=n/2;let p=0;S(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(l),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function S(){const _=new R,T=new R;let w=0;const E=(e-t)/n;for(let C=0;C<=s;C++){const b=[],x=C/s,y=x*(e-t)+t;for(let N=0;N<=o;N++){const L=N/o,O=L*c+a,X=Math.sin(O),B=Math.cos(O);T.x=y*X,T.y=-x*n+m,T.z=y*B,u.push(T.x,T.y,T.z),_.set(X,E,B).normalize(),h.push(_.x,_.y,_.z),f.push(L,1-x),b.push(g++)}v.push(b)}for(let C=0;C<o;C++)for(let b=0;b<s;b++){const x=v[b][C],y=v[b+1][C],N=v[b+1][C+1],L=v[b][C+1];(t>0||b!==0)&&(l.push(x,y,L),w+=3),(e>0||b!==s-1)&&(l.push(y,N,L),w+=3)}d.addGroup(p,w,0),p+=w}function M(_){const T=g,w=new Pt,E=new R;let C=0;const b=_===!0?t:e,x=_===!0?1:-1;for(let N=1;N<=o;N++)u.push(0,m*x,0),h.push(0,x,0),f.push(.5,.5),g++;const y=g;for(let N=0;N<=o;N++){const O=N/o*c+a,X=Math.cos(O),B=Math.sin(O);E.x=b*B,E.y=m*x,E.z=b*X,u.push(E.x,E.y,E.z),h.push(0,x,0),w.x=X*.5+.5,w.y=B*.5*x+.5,f.push(w.x,w.y),g++}for(let N=0;N<o;N++){const L=T+N,O=y+N;_===!0?l.push(O,O+1,L):l.push(O+1,O,L),C+=3}d.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ks extends re{constructor(t=1,e=1,n=32,o=1,s=!1,r=0,a=Math.PI*2){super(0,t,e,n,o,s,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:o,openEnded:s,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ks(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hn extends Me{constructor(t=1,e=1,n=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:o};const s=t/2,r=e/2,a=Math.floor(n),c=Math.floor(o),d=a+1,l=c+1,u=t/a,h=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<l;p++){const S=p*h-r;for(let M=0;M<d;M++){const _=M*u-s;g.push(_,-S,0),v.push(0,0,1),m.push(M/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){const M=S+d*p,_=S+d*(p+1),T=S+1+d*(p+1),w=S+1+d*p;f.push(M,_,w),f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Js extends Me{constructor(t=.5,e=1,n=32,o=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:o,thetaStart:s,thetaLength:r},n=Math.max(3,n),o=Math.max(1,o);const a=[],c=[],d=[],l=[];let u=t;const h=(e-t)/o,f=new R,g=new Pt;for(let v=0;v<=o;v++){for(let m=0;m<=n;m++){const p=s+m/n*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),d.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,l.push(g.x,g.y)}u+=h}for(let v=0;v<o;v++){const m=v*(n+1);for(let p=0;p<n;p++){const S=p+m,M=S,_=S+n+1,T=S+n+2,w=S+1;a.push(M,_,w),a.push(_,T,w)}}this.setIndex(a),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(d,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Mo extends Me{constructor(t=1,e=32,n=16,o=0,s=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:o,phiLength:s,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let d=0;const l=[],u=new R,h=new R,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const S=[],M=p/n;let _=0;p===0&&r===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){const w=T/e;u.x=-t*Math.cos(o+w*s)*Math.sin(r+M*a),u.y=t*Math.cos(r+M*a),u.z=t*Math.sin(o+w*s)*Math.sin(r+M*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(w+_,1-M),S.push(d++)}l.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const M=l[p][S+1],_=l[p][S],T=l[p+1][S],w=l[p+1][S+1];(p!==0||r>0)&&f.push(M,_,w),(p!==n-1||c<Math.PI)&&f.push(_,T,w)}this.setIndex(f),this.setAttribute("position",new ee(g,3)),this.setAttribute("normal",new ee(v,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class fn extends Me{constructor(t=1,e=.4,n=12,o=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:o,arc:s},n=Math.floor(n),o=Math.floor(o);const r=[],a=[],c=[],d=[],l=new R,u=new R,h=new R;for(let f=0;f<=n;f++)for(let g=0;g<=o;g++){const v=g/o*s,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),l.x=t*Math.cos(v),l.y=t*Math.sin(v),h.subVectors(u,l).normalize(),c.push(h.x,h.y,h.z),d.push(g/o),d.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=o;g++){const v=(o+1)*f+g-1,m=(o+1)*(f-1)+g-1,p=(o+1)*(f-1)+g,S=(o+1)*f+g;r.push(v,m,S),r.push(m,p,S)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class In extends Me{constructor(t=new nu(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:o,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new R,c=new R,d=new Pt;let l=new R;const u=[],h=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(f,2));function v(){for(let M=0;M<e;M++)m(M);m(s===!1?e:0),S(),p()}function m(M){l=t.getPointAt(M/e,l);const _=r.normals[M],T=r.binormals[M];for(let w=0;w<=o;w++){const E=w/o*Math.PI*2,C=Math.sin(E),b=-Math.cos(E);c.x=b*_.x+C*T.x,c.y=b*_.y+C*T.y,c.z=b*_.z+C*T.z,c.normalize(),h.push(c.x,c.y,c.z),a.x=l.x+n*c.x,a.y=l.y+n*c.y,a.z=l.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=e;M++)for(let _=1;_<=o;_++){const T=(o+1)*(M-1)+(_-1),w=(o+1)*M+(_-1),E=(o+1)*M+_,C=(o+1)*(M-1)+_;g.push(T,w,C),g.push(w,E,C)}}function S(){for(let M=0;M<=e;M++)for(let _=0;_<=o;_++)d.x=M/e,d.y=_/o,f.push(d.x,d.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new In(new gh[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Nt extends Ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kl,this.normalScale=new Pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Fs extends Nt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class $a extends Ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vh extends Ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class $o extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class _h extends $o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Cr=new Wt,Uc=new R,Fc=new R;class Za{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ya,this._frameExtents=new Pt(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Uc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Uc),Fc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Fc),e.updateMatrixWorld(),Cr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Cr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xh extends Za{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=go*2*t.angle*this.focus,o=this.mapSize.width/this.mapSize.height,s=t.distance||e.far;(n!==e.fov||o!==e.aspect||s!==e.far)&&(e.fov=n,e.aspect=o,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Mh extends $o{constructor(t,e,n=0,o=Math.PI/3,s=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=o,this.penumbra=s,this.decay=r,this.map=null,this.shadow=new xh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Bc=new Wt,Io=new R,Pr=new R;class Sh extends Za{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pt(4,2),this._viewportCount=6,this._viewports=[new we(2,1,1,1),new we(0,1,1,1),new we(3,1,1,1),new we(1,1,1,1),new we(3,0,1,1),new we(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,o=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Io.setFromMatrixPosition(t.matrixWorld),n.position.copy(Io),Pr.copy(n.position),Pr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pr),n.updateMatrixWorld(),o.makeTranslation(-Io.x,-Io.y,-Io.z),Bc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bc)}}class Oc extends $o{constructor(t,e,n=0,o=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=o,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ka extends Kl{constructor(t=-1,e=1,n=1,o=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=o,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,o,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=o,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=n-t,r=n+t,a=o+e,c=o-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,r=s+d*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(s,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class yh extends Za{constructor(){super(new Ka(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class wh extends $o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new yh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Bo{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new R)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,o=t.y,s=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.282095),e.addScaledVector(r[1],.488603*o),e.addScaledVector(r[2],.488603*s),e.addScaledVector(r[3],.488603*n),e.addScaledVector(r[4],1.092548*(n*o)),e.addScaledVector(r[5],1.092548*(o*s)),e.addScaledVector(r[6],.315392*(3*s*s-1)),e.addScaledVector(r[7],1.092548*(n*s)),e.addScaledVector(r[8],.546274*(n*n-o*o)),e}getIrradianceAt(t,e){const n=t.x,o=t.y,s=t.z,r=this.coefficients;return e.copy(r[0]).multiplyScalar(.886227),e.addScaledVector(r[1],2*.511664*o),e.addScaledVector(r[2],2*.511664*s),e.addScaledVector(r[3],2*.511664*n),e.addScaledVector(r[4],2*.429043*n*o),e.addScaledVector(r[5],2*.429043*o*s),e.addScaledVector(r[6],.743125*s*s-.247708),e.addScaledVector(r[7],2*.429043*n*s),e.addScaledVector(r[8],.429043*(n*n-o*o)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let o=0;o<9;o++)n[o].fromArray(t,e+o*3);return this}toArray(t=[],e=0){const n=this.coefficients;for(let o=0;o<9;o++)n[o].toArray(t,e+o*3);return t}static getBasisAt(t,e){const n=t.x,o=t.y,s=t.z;e[0]=.282095,e[1]=.488603*o,e[2]=.488603*s,e[3]=.488603*n,e[4]=1.092548*n*o,e[5]=1.092548*o*s,e[6]=.315392*(3*s*s-1),e[7]=1.092548*n*s,e[8]=.546274*(n*n-o*o)}}class Ea extends $o{constructor(t=new Bo,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class bh extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class Eh{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=zc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function zc(){return performance.now()}function kc(i,t,e,n){const o=Th(n);switch(e){case Il:return i*t;case Fl:return i*t;case Bl:return i*t*2;case Ua:return i*t/o.components*o.byteLength;case Fa:return i*t/o.components*o.byteLength;case Ol:return i*t*2/o.components*o.byteLength;case Ba:return i*t*2/o.components*o.byteLength;case Ul:return i*t*3/o.components*o.byteLength;case pn:return i*t*4/o.components*o.byteLength;case Oa:return i*t*4/o.components*o.byteLength;case Ls:case Ds:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ns:case Is:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jr:case Qr:return Math.max(i,16)*Math.max(t,8)/4;case Kr:case jr:return Math.max(i,8)*Math.max(t,8)/2;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case sa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case la:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fa:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case pa:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ma:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ga:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Us:case va:case _a:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zl:case xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Sa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Th(i){switch(i){case Gn:case Ll:return{byteLength:1,components:1};case Xo:case Dl:case xn:return{byteLength:2,components:1};case Na:case Ia:return{byteLength:2,components:4};case Di:case Da:case zn:return{byteLength:4,components:1};case Nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pa);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function iu(){let i=null,t=!1,e=null,n=null;function o(s,r){e(s,r),n=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Ah(i){const t=new WeakMap;function e(a,c){const d=a.array,l=a.usage,u=d.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,d,l),a.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,d){const l=c.array,u=c.updateRanges;if(i.bindBuffer(d,a),u.length===0)i.bufferSubData(d,0,l);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(d,v.start*l.BYTES_PER_ELEMENT,l,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function o(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const d=t.get(a);if(d===void 0)t.set(a,e(a,c));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,a,c),d.version=a.version}}return{get:o,remove:s,update:r}}var Rh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ch=`#ifdef USE_ALPHAHASH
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
#endif`,Ph=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Lh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ih=`#ifdef USE_AOMAP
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
#endif`,Uh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fh=`#ifdef USE_BATCHING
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
#endif`,Bh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Hh=`#ifdef USE_IRIDESCENCE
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
#endif`,Gh=`#ifdef USE_BUMPMAP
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
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$h=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jh=`#define PI 3.141592653589793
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
} // validated`,jh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Qh=`vec3 transformedNormal = objectNormal;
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
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,of=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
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
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_f=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mf=`uniform bool receiveShadow;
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
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tf=`PhysicalMaterial material;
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
#endif`,Af=`struct PhysicalMaterial {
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
}`,Rf=`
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Of=`#if defined( USE_POINTS_UV )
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
#endif`,zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vf=`#ifdef USE_MORPHTARGETS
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
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,qf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$f=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,jf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,t0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,e0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,n0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,i0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,s0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,r0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,a0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,c0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,l0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,u0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,d0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,f0=`float getShadowMask() {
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
}`,p0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,v0=`#ifdef USE_SKINNING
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
#endif`,_0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,x0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,M0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,S0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#ifdef USE_TRANSMISSION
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
#endif`,b0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,T0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,A0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const R0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,C0=`uniform sampler2D t2D;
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
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,L0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`#include <common>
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
}`,U0=`#if DEPTH_PACKING == 3200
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
}`,F0=`#define DISTANCE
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
}`,B0=`#define DISTANCE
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
}`,O0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`uniform float scale;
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
}`,H0=`uniform vec3 diffuse;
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
}`,G0=`#include <common>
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
}`,W0=`uniform vec3 diffuse;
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
}`,V0=`#define LAMBERT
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
}`,X0=`#define LAMBERT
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
}`,Y0=`#define MATCAP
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
}`,q0=`#define MATCAP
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
}`,$0=`#define NORMAL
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
}`,Z0=`#define NORMAL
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
}`,K0=`#define PHONG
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
}`,J0=`#define PHONG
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
}`,j0=`#define STANDARD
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
}`,Q0=`#define STANDARD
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
}`,tp=`#define TOON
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
}`,ep=`#define TOON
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
}`,np=`uniform float size;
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
}`,ip=`uniform vec3 diffuse;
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
}`,op=`#include <common>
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
}`,sp=`uniform vec3 color;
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
}`,rp=`uniform float rotation;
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
}`,ap=`uniform vec3 diffuse;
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
}`,he={alphahash_fragment:Rh,alphahash_pars_fragment:Ch,alphamap_fragment:Ph,alphamap_pars_fragment:Lh,alphatest_fragment:Dh,alphatest_pars_fragment:Nh,aomap_fragment:Ih,aomap_pars_fragment:Uh,batching_pars_vertex:Fh,batching_vertex:Bh,begin_vertex:Oh,beginnormal_vertex:zh,bsdfs:kh,iridescence_fragment:Hh,bumpmap_pars_fragment:Gh,clipping_planes_fragment:Wh,clipping_planes_pars_fragment:Vh,clipping_planes_pars_vertex:Xh,clipping_planes_vertex:Yh,color_fragment:qh,color_pars_fragment:$h,color_pars_vertex:Zh,color_vertex:Kh,common:Jh,cube_uv_reflection_fragment:jh,defaultnormal_vertex:Qh,displacementmap_pars_vertex:tf,displacementmap_vertex:ef,emissivemap_fragment:nf,emissivemap_pars_fragment:of,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:cf,envmap_pars_fragment:lf,envmap_pars_vertex:uf,envmap_physical_pars_fragment:Sf,envmap_vertex:df,fog_vertex:hf,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:vf,lights_lambert_fragment:_f,lights_lambert_pars_fragment:xf,lights_pars_begin:Mf,lights_toon_fragment:yf,lights_toon_pars_fragment:wf,lights_phong_fragment:bf,lights_phong_pars_fragment:Ef,lights_physical_fragment:Tf,lights_physical_pars_fragment:Af,lights_fragment_begin:Rf,lights_fragment_maps:Cf,lights_fragment_end:Pf,logdepthbuf_fragment:Lf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:If,map_fragment:Uf,map_pars_fragment:Ff,map_particle_fragment:Bf,map_particle_pars_fragment:Of,metalnessmap_fragment:zf,metalnessmap_pars_fragment:kf,morphinstance_vertex:Hf,morphcolor_vertex:Gf,morphnormal_vertex:Wf,morphtarget_pars_vertex:Vf,morphtarget_vertex:Xf,normal_fragment_begin:Yf,normal_fragment_maps:qf,normal_pars_fragment:$f,normal_pars_vertex:Zf,normal_vertex:Kf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:jf,clearcoat_normal_fragment_maps:Qf,clearcoat_pars_fragment:t0,iridescence_pars_fragment:e0,opaque_fragment:n0,packing:i0,premultiplied_alpha_fragment:o0,project_vertex:s0,dithering_fragment:r0,dithering_pars_fragment:a0,roughnessmap_fragment:c0,roughnessmap_pars_fragment:l0,shadowmap_pars_fragment:u0,shadowmap_pars_vertex:d0,shadowmap_vertex:h0,shadowmask_pars_fragment:f0,skinbase_vertex:p0,skinning_pars_vertex:m0,skinning_vertex:g0,skinnormal_vertex:v0,specularmap_fragment:_0,specularmap_pars_fragment:x0,tonemapping_fragment:M0,tonemapping_pars_fragment:S0,transmission_fragment:y0,transmission_pars_fragment:w0,uv_pars_fragment:b0,uv_pars_vertex:E0,uv_vertex:T0,worldpos_vertex:A0,background_vert:R0,background_frag:C0,backgroundCube_vert:P0,backgroundCube_frag:L0,cube_vert:D0,cube_frag:N0,depth_vert:I0,depth_frag:U0,distanceRGBA_vert:F0,distanceRGBA_frag:B0,equirect_vert:O0,equirect_frag:z0,linedashed_vert:k0,linedashed_frag:H0,meshbasic_vert:G0,meshbasic_frag:W0,meshlambert_vert:V0,meshlambert_frag:X0,meshmatcap_vert:Y0,meshmatcap_frag:q0,meshnormal_vert:$0,meshnormal_frag:Z0,meshphong_vert:K0,meshphong_frag:J0,meshphysical_vert:j0,meshphysical_frag:Q0,meshtoon_vert:tp,meshtoon_frag:ep,points_vert:np,points_frag:ip,shadow_vert:op,shadow_frag:sp,sprite_vert:rp,sprite_frag:ap},kt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},On={basic:{uniforms:sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:sn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:sn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:sn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:sn([kt.points,kt.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:sn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:sn([kt.common,kt.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:sn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:sn([kt.sprite,kt.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distanceRGBA:{uniforms:sn([kt.common,kt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distanceRGBA_vert,fragmentShader:he.distanceRGBA_frag},shadow:{uniforms:sn([kt.lights,kt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};On.physical={uniforms:sn([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};const ws={r:0,b:0,g:0},yi=new ze,cp=new Wt;function lp(i,t,e,n,o,s,r){const a=new Kt(0);let c=s===!0?0:1,d,l,u=null,h=0,f=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function v(M){let _=!1;const T=g(M);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){const T=g(_);T&&(T.isCubeTexture||T.mapping===$s)?(l===void 0&&(l=new it(new Ft(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:vo(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(l)),yi.copy(_.backgroundRotation),yi.x*=-1,yi.y*=-1,yi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),l.material.uniforms.envMap.value=T,l.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cp.makeRotationFromEuler(yi)),l.material.toneMapped=_e.getTransfer(T.colorSpace)!==Ee,(u!==T||h!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,h=T.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):T&&T.isTexture&&(d===void 0&&(d=new it(new Hn(2,2),new an({name:"BackgroundMaterial",uniforms:vo(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=T,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.toneMapped=_e.getTransfer(T.colorSpace)!==Ee,T.matrixAutoUpdate===!0&&T.updateMatrix(),d.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||h!==T.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=T,h=T.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null))}function p(M,_){M.getRGB(ws,Zl(i)),n.buffers.color.setClear(ws.r,ws.g,ws.b,_,r)}function S(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:v,addToRenderList:m,dispose:S}}function up(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},o=h(null);let s=o,r=!1;function a(x,y,N,L,O){let X=!1;const B=u(L,N,y);s!==B&&(s=B,d(s.object)),X=f(x,L,N,O),X&&g(x,L,N,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,_(x,y,N,L),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function d(x){return i.bindVertexArray(x)}function l(x){return i.deleteVertexArray(x)}function u(x,y,N){const L=N.wireframe===!0;let O=n[x.id];O===void 0&&(O={},n[x.id]=O);let X=O[y.id];X===void 0&&(X={},O[y.id]=X);let B=X[L];return B===void 0&&(B=h(c()),X[L]=B),B}function h(x){const y=[],N=[],L=[];for(let O=0;O<e;O++)y[O]=0,N[O]=0,L[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:N,attributeDivisors:L,object:x,attributes:{},index:null}}function f(x,y,N,L){const O=s.attributes,X=y.attributes;let B=0;const k=N.getAttributes();for(const F in k)if(k[F].location>=0){const Y=O[F];let et=X[F];if(et===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(et=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(et=x.instanceColor)),Y===void 0||Y.attribute!==et||et&&Y.data!==et.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function g(x,y,N,L){const O={},X=y.attributes;let B=0;const k=N.getAttributes();for(const F in k)if(k[F].location>=0){let Y=X[F];Y===void 0&&(F==="instanceMatrix"&&x.instanceMatrix&&(Y=x.instanceMatrix),F==="instanceColor"&&x.instanceColor&&(Y=x.instanceColor));const et={};et.attribute=Y,Y&&Y.data&&(et.data=Y.data),O[F]=et,B++}s.attributes=O,s.attributesNum=B,s.index=L}function v(){const x=s.newAttributes;for(let y=0,N=x.length;y<N;y++)x[y]=0}function m(x){p(x,0)}function p(x,y){const N=s.newAttributes,L=s.enabledAttributes,O=s.attributeDivisors;N[x]=1,L[x]===0&&(i.enableVertexAttribArray(x),L[x]=1),O[x]!==y&&(i.vertexAttribDivisor(x,y),O[x]=y)}function S(){const x=s.newAttributes,y=s.enabledAttributes;for(let N=0,L=y.length;N<L;N++)y[N]!==x[N]&&(i.disableVertexAttribArray(N),y[N]=0)}function M(x,y,N,L,O,X,B){B===!0?i.vertexAttribIPointer(x,y,N,O,X):i.vertexAttribPointer(x,y,N,L,O,X)}function _(x,y,N,L){v();const O=L.attributes,X=N.getAttributes(),B=y.defaultAttributeValues;for(const k in X){const F=X[k];if(F.location>=0){let W=O[k];if(W===void 0&&(k==="instanceMatrix"&&x.instanceMatrix&&(W=x.instanceMatrix),k==="instanceColor"&&x.instanceColor&&(W=x.instanceColor)),W!==void 0){const Y=W.normalized,et=W.itemSize,J=t.get(W);if(J===void 0)continue;const V=J.buffer,A=J.type,U=J.bytesPerElement,q=A===i.INT||A===i.UNSIGNED_INT||W.gpuType===Da;if(W.isInterleavedBufferAttribute){const H=W.data,$=H.stride,tt=W.offset;if(H.isInstancedInterleavedBuffer){for(let j=0;j<F.locationSize;j++)p(F.location+j,H.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let j=0;j<F.locationSize;j++)m(F.location+j);i.bindBuffer(i.ARRAY_BUFFER,V);for(let j=0;j<F.locationSize;j++)M(F.location+j,et/F.locationSize,A,Y,$*U,(tt+et/F.locationSize*j)*U,q)}else{if(W.isInstancedBufferAttribute){for(let H=0;H<F.locationSize;H++)p(F.location+H,W.meshPerAttribute);x.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let H=0;H<F.locationSize;H++)m(F.location+H);i.bindBuffer(i.ARRAY_BUFFER,V);for(let H=0;H<F.locationSize;H++)M(F.location+H,et/F.locationSize,A,Y,et*U,et/F.locationSize*H*U,q)}}else if(B!==void 0){const Y=B[k];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(F.location,Y);break;case 3:i.vertexAttrib3fv(F.location,Y);break;case 4:i.vertexAttrib4fv(F.location,Y);break;default:i.vertexAttrib1fv(F.location,Y)}}}}S()}function T(){C();for(const x in n){const y=n[x];for(const N in y){const L=y[N];for(const O in L)l(L[O].object),delete L[O];delete y[N]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const y=n[x.id];for(const N in y){const L=y[N];for(const O in L)l(L[O].object),delete L[O];delete y[N]}delete n[x.id]}function E(x){for(const y in n){const N=n[y];if(N[x.id]===void 0)continue;const L=N[x.id];for(const O in L)l(L[O].object),delete L[O];delete N[x.id]}}function C(){b(),r=!0,s!==o&&(s=o,d(s.object))}function b(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:S}}function dp(i,t,e){let n;function o(d){n=d}function s(d,l){i.drawArrays(n,d,l),e.update(l,n,1)}function r(d,l,u){u!==0&&(i.drawArraysInstanced(n,d,l,u),e.update(l,n,u))}function a(d,l,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,l,0,u);let f=0;for(let g=0;g<u;g++)f+=l[g];e.update(f,n,1)}function c(d,l,u,h){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d.length;g++)r(d[g],l[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,d,0,l,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=l[v]*h[v];e.update(g,n,1)}}this.setMode=o,this.render=s,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function hp(i,t,e,n){let o;function s(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function r(E){return!(E!==pn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===xn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Gn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==zn&&!C)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const l=c(d);l!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",l,"instead."),d=l);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:T,maxSamples:w}}function fp(i){const t=this;let e=null,n=0,o=!1,s=!1;const r=new fi,a=new ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||o;return o=h,n=u.length,f},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,h){e=l(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!o||g===null||g.length===0||s&&!m)s?l(null):d();else{const S=s?0:n,M=S*4;let _=p.clippingState||null;c.value=_,_=l(g,h,M,f);for(let T=0;T!==M;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function d(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(u,h,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,S=h.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,_=f;M!==v;++M,_+=4)r.copy(u[M]).applyMatrix4(S,a),r.normal.toArray(m,_),m[_+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function pp(i){let t=new WeakMap;function e(r,a){return a===qr?r.mapping=ho:a===$r&&(r.mapping=fo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===qr||a===$r)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const d=new Wa(c.height);return d.fromEquirectangularTexture(i,r),t.set(r,d),r.addEventListener("dispose",o),e(d.texture,r.mapping)}else return null}}return r}function o(r){const a=r.target;a.removeEventListener("dispose",o);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}const so=4,Hc=[.125,.215,.35,.446,.526,.582],Ci=20,Lr=new Ka,Gc=new Kt;let Dr=null,Nr=0,Ir=0,Ur=!1;const Ai=(1+Math.sqrt(5))/2,eo=1/Ai,Wc=[new R(-Ai,eo,0),new R(Ai,eo,0),new R(-eo,0,Ai),new R(eo,0,Ai),new R(0,Ai,-eo),new R(0,Ai,eo),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],mp=new R;class Ta{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,o=100,s={}){const{size:r=256,position:a=mp}=s;Dr=this._renderer.getRenderTarget(),Nr=this._renderer.getActiveCubeFace(),Ir=this._renderer.getActiveMipmapLevel(),Ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,o,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dr,Nr,Ir),this._renderer.xr.enabled=Ur,t.scissorTest=!1,bs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ho||t.mapping===fo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dr=this._renderer.getRenderTarget(),Nr=this._renderer.getActiveCubeFace(),Ir=this._renderer.getActiveMipmapLevel(),Ur=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:xn,format:pn,colorSpace:Fn,depthBuffer:!1},o=Vc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vc(t,e,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gp(s)),this._blurMaterial=vp(s,t,e)}return o}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,Lr)}_sceneToCubeUV(t,e,n,o,s){const c=new rn(90,1,e,n),d=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Gc),u.toneMapping=Tn,u.autoClear=!1;const g=new Yo({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),v=new it(new Ft,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Gc),m=!0);for(let S=0;S<6;S++){const M=S%3;M===0?(c.up.set(0,d[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+l[S],s.y,s.z)):M===1?(c.up.set(0,0,d[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+l[S],s.z)):(c.up.set(0,d[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+l[S]));const _=this._cubeSize;bs(o,M*_,S>2?_:0,_,_),u.setRenderTarget(o),m&&u.render(v,c),u.render(t,c)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,o=t.mapping===ho||t.mapping===fo;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const s=o?this._cubemapMaterial:this._equirectMaterial,r=new it(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const c=this._cubeSize;bs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Lr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const o=this._lodPlanes.length;for(let s=1;s<o;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wc[(o-s-1)%Wc.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,o,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,o,"latitudinal",s),this._halfBlur(r,t,n,n,o,"longitudinal",s)}_halfBlur(t,e,n,o,s,r,a){const c=this._renderer,d=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,u=new it(this._lodPlanes[o],d),h=d.uniforms,f=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Ci-1),v=s/g,m=isFinite(s)?1+Math.floor(l*v):Ci;m>Ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);const p=[];let S=0;for(let E=0;E<Ci;++E){const C=E/v,b=Math.exp(-C*C/2);p.push(b),E===0?S+=b:E<m&&(S+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/S;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:M}=this;h.dTheta.value=g,h.mipInt.value=M-n;const _=this._sizeLods[o],T=3*_*(o>M-so?o-M+so:0),w=4*(this._cubeSize-_);bs(e,T,w,3*_,2*_),c.setRenderTarget(e),c.render(u,Lr)}}function gp(i){const t=[],e=[],n=[];let o=i;const s=i-so+1+Hc.length;for(let r=0;r<s;r++){const a=Math.pow(2,o);e.push(a);let c=1/a;r>i-so?c=Hc[r-i+so-1]:r===0&&(c=0),n.push(c);const d=1/(a-2),l=-d,u=1+d,h=[l,l,u,l,u,u,l,l,u,u,l,u],f=6,g=6,v=3,m=2,p=1,S=new Float32Array(v*g*f),M=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){const E=w%3*2/3-1,C=w>2?0:-1,b=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];S.set(b,v*g*w),M.set(h,m*g*w);const x=[w,w,w,w,w,w];_.set(x,p*g*w)}const T=new Me;T.setAttribute("position",new Re(S,v)),T.setAttribute("uv",new Re(M,m)),T.setAttribute("faceIndex",new Re(_,p)),t.push(T),o>so&&o--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Vc(i,t,e){const n=new Wn(i,t,e);return n.texture.mapping=$s,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bs(i,t,e,n,o){i.viewport.set(t,e,n,o),i.scissor.set(t,e,n,o)}function vp(i,t,e){const n=new Float32Array(Ci),o=new R(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Xc(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Yc(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Ja(){return`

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
	`}function _p(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,d=c===qr||c===$r,l=c===ho||c===fo;if(d||l){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Ta(i)),u=d?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return d&&f&&f.height>0||l&&f&&o(f)?(e===null&&(e=new Ta(i)),u=d?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function o(a){let c=0;const d=6;for(let l=0;l<d;l++)a[l]!==void 0&&c++;return c===d}function s(a){const c=a.target;c.removeEventListener("dispose",s);const d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function xp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let o;switch(n){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(n)}return t[n]=o,o}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const o=e(n);return o===null&&Ti("THREE.WebGLRenderer: "+n+" extension not supported."),o}}}function Mp(i,t,e,n){const o={},s=new WeakMap;function r(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);h.removeEventListener("dispose",r),delete o[h.id];const f=s.get(h);f&&(t.remove(f),s.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return o[h.id]===!0||(h.addEventListener("dispose",r),o[h.id]=!0,e.memory.geometries++),h}function c(u){const h=u.attributes;for(const f in h)t.update(h[f],i.ARRAY_BUFFER)}function d(u){const h=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const S=f.array;v=f.version;for(let M=0,_=S.length;M<_;M+=3){const T=S[M+0],w=S[M+1],E=S[M+2];h.push(T,w,w,E,E,T)}}else if(g!==void 0){const S=g.array;v=g.version;for(let M=0,_=S.length/3-1;M<_;M+=3){const T=M+0,w=M+1,E=M+2;h.push(T,w,w,E,E,T)}}else return;const m=new(Gl(h)?$l:ql)(h,1);m.version=v;const p=s.get(u);p&&t.remove(p),s.set(u,m)}function l(u){const h=s.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&d(u)}else d(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:l}}function Sp(i,t,e){let n;function o(h){n=h}let s,r;function a(h){s=h.type,r=h.bytesPerElement}function c(h,f){i.drawElements(n,f,s,h*r),e.update(f,n,1)}function d(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,s,h*r,g),e.update(f,n,g))}function l(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(h,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)d(h[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,s,h,0,v,0,g);let p=0;for(let S=0;S<g;S++)p+=f[S]*v[S];e.update(p,n,1)}}this.setMode=o,this.setIndex=a,this.render=c,this.renderInstances=d,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function yp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function o(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:o,update:n}}function wp(i,t,e){const n=new WeakMap,o=new we;function s(r,a,c){const d=r.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=l!==void 0?l.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let x=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var f=x;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let T=a.attributes.position.count*_,w=1;T>t.maxTextureSize&&(w=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*w*4*u),C=new Wl(E,T,w,u);C.type=zn,C.needsUpdate=!0;const b=_*4;for(let y=0;y<u;y++){const N=p[y],L=S[y],O=M[y],X=T*w*4*y;for(let B=0;B<N.count;B++){const k=B*b;g===!0&&(o.fromBufferAttribute(N,B),E[X+k+0]=o.x,E[X+k+1]=o.y,E[X+k+2]=o.z,E[X+k+3]=0),v===!0&&(o.fromBufferAttribute(L,B),E[X+k+4]=o.x,E[X+k+5]=o.y,E[X+k+6]=o.z,E[X+k+7]=0),m===!0&&(o.fromBufferAttribute(O,B),E[X+k+8]=o.x,E[X+k+9]=o.y,E[X+k+10]=o.z,E[X+k+11]=O.itemSize===4?o.w:1)}}h={count:u,texture:C,size:new Pt(T,w)},n.set(a,h),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<d.length;m++)g+=d[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:s}}function bp(i,t,e,n){let o=new WeakMap;function s(c){const d=n.render.frame,l=c.geometry,u=t.get(c,l);if(o.get(u)!==d&&(t.update(u),o.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),o.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),o.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;o.get(h)!==d&&(h.update(),o.set(h,d))}return u}function r(){o=new WeakMap}function a(c){const d=c.target;d.removeEventListener("dispose",a),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:s,dispose:r}}const ou=new tn,qc=new tu(1,1),su=new Wl,ru=new Ld,au=new Jl,$c=[],Zc=[],Kc=new Float32Array(16),Jc=new Float32Array(9),jc=new Float32Array(4);function So(i,t,e){const n=i[0];if(n<=0||n>0)return i;const o=t*e;let s=$c[o];if(s===void 0&&(s=new Float32Array(o),$c[o]=s),t!==0){n.toArray(s,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(s,a)}return s}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function He(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function js(i,t){let e=Zc[t];e===void 0&&(e=new Int32Array(t),Zc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ep(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),He(e,t)}}function Ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),He(e,t)}}function Rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),He(e,t)}}function Cp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;jc.set(n),i.uniformMatrix2fv(this.addr,!1,jc),He(e,n)}}function Pp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Jc.set(n),i.uniformMatrix3fv(this.addr,!1,Jc),He(e,n)}}function Lp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),He(e,t)}else{if(ke(e,n))return;Kc.set(n),i.uniformMatrix4fv(this.addr,!1,Kc),He(e,n)}}function Dp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),He(e,t)}}function Ip(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),He(e,t)}}function Up(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),He(e,t)}}function Fp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),He(e,t)}}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),He(e,t)}}function zp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),He(e,t)}}function kp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o);let s;this.type===i.SAMPLER_2D_SHADOW?(qc.compareFunction=Hl,s=qc):s=ou,e.setTexture2D(t||s,o)}function Hp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture3D(t||ru,o)}function Gp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTextureCube(t||au,o)}function Wp(i,t,e){const n=this.cache,o=e.allocateTextureUnit();n[0]!==o&&(i.uniform1i(this.addr,o),n[0]=o),e.setTexture2DArray(t||su,o)}function Vp(i){switch(i){case 5126:return Ep;case 35664:return Tp;case 35665:return Ap;case 35666:return Rp;case 35674:return Cp;case 35675:return Pp;case 35676:return Lp;case 5124:case 35670:return Dp;case 35667:case 35671:return Np;case 35668:case 35672:return Ip;case 35669:case 35673:return Up;case 5125:return Fp;case 36294:return Bp;case 36295:return Op;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return kp;case 35679:case 36299:case 36307:return Hp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Wp}}function Xp(i,t){i.uniform1fv(this.addr,t)}function Yp(i,t){const e=So(t,this.size,2);i.uniform2fv(this.addr,e)}function qp(i,t){const e=So(t,this.size,3);i.uniform3fv(this.addr,e)}function $p(i,t){const e=So(t,this.size,4);i.uniform4fv(this.addr,e)}function Zp(i,t){const e=So(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kp(i,t){const e=So(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jp(i,t){const e=So(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jp(i,t){i.uniform1iv(this.addr,t)}function Qp(i,t){i.uniform2iv(this.addr,t)}function tm(i,t){i.uniform3iv(this.addr,t)}function em(i,t){i.uniform4iv(this.addr,t)}function nm(i,t){i.uniform1uiv(this.addr,t)}function im(i,t){i.uniform2uiv(this.addr,t)}function om(i,t){i.uniform3uiv(this.addr,t)}function sm(i,t){i.uniform4uiv(this.addr,t)}function rm(i,t,e){const n=this.cache,o=t.length,s=js(e,o);ke(n,s)||(i.uniform1iv(this.addr,s),He(n,s));for(let r=0;r!==o;++r)e.setTexture2D(t[r]||ou,s[r])}function am(i,t,e){const n=this.cache,o=t.length,s=js(e,o);ke(n,s)||(i.uniform1iv(this.addr,s),He(n,s));for(let r=0;r!==o;++r)e.setTexture3D(t[r]||ru,s[r])}function cm(i,t,e){const n=this.cache,o=t.length,s=js(e,o);ke(n,s)||(i.uniform1iv(this.addr,s),He(n,s));for(let r=0;r!==o;++r)e.setTextureCube(t[r]||au,s[r])}function lm(i,t,e){const n=this.cache,o=t.length,s=js(e,o);ke(n,s)||(i.uniform1iv(this.addr,s),He(n,s));for(let r=0;r!==o;++r)e.setTexture2DArray(t[r]||su,s[r])}function um(i){switch(i){case 5126:return Xp;case 35664:return Yp;case 35665:return qp;case 35666:return $p;case 35674:return Zp;case 35675:return Kp;case 35676:return Jp;case 5124:case 35670:return jp;case 35667:case 35671:return Qp;case 35668:case 35672:return tm;case 35669:case 35673:return em;case 5125:return nm;case 36294:return im;case 36295:return om;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return cm;case 36289:case 36303:case 36311:case 36292:return lm}}class dm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Vp(e.type)}}class hm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=um(e.type)}}class fm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const o=this.seq;for(let s=0,r=o.length;s!==r;++s){const a=o[s];a.setValue(t,e[a.id],n)}}}const Fr=/(\w+)(\])?(\[|\.)?/g;function Qc(i,t){i.seq.push(t),i.map[t.id]=t}function pm(i,t,e){const n=i.name,o=n.length;for(Fr.lastIndex=0;;){const s=Fr.exec(n),r=Fr.lastIndex;let a=s[1];const c=s[2]==="]",d=s[3];if(c&&(a=a|0),d===void 0||d==="["&&r+2===o){Qc(e,d===void 0?new dm(a,i,t):new hm(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new fm(a),Qc(e,u)),e=u}}}class Bs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){const s=t.getActiveUniform(e,o),r=t.getUniformLocation(e,s.name);pm(s,r,this)}}setValue(t,e,n,o){const s=this.map[e];s!==void 0&&s.setValue(t,n,o)}setOptional(t,e,n){const o=e[n];o!==void 0&&this.setValue(t,n,o)}static upload(t,e,n,o){for(let s=0,r=e.length;s!==r;++s){const a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,o)}}static seqWithValue(t,e){const n=[];for(let o=0,s=t.length;o!==s;++o){const r=t[o];r.id in e&&n.push(r)}return n}}function tl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const mm=37297;let gm=0;function vm(i,t){const e=i.split(`
`),n=[],o=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=o;r<s;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const el=new ce;function _m(i){_e._getMatrix(el,_e.workingColorSpace,i);const t=`mat3( ${el.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case ks:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),o=i.getShaderInfoLog(t).trim();if(n&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+o+`

`+vm(i.getShaderSource(t),r)}else return o}function xm(i,t){const e=_m(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Mm(i,t){let e;switch(t){case Vu:e="Linear";break;case Xu:e="Reinhard";break;case Yu:e="Cineon";break;case qu:e="ACESFilmic";break;case Cl:e="AgX";break;case Zu:e="Neutral";break;case $u:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Es=new R;function Sm(){_e.getLuminanceCoefficients(Es);const i=Es.x.toFixed(4),t=Es.y.toFixed(4),e=Es.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ym(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function wm(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<n;o++){const s=i.getActiveAttrib(t,o),r=s.name;let a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[r]={type:s.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Oo(i){return i!==""}function il(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ol(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Em=/^[ \t]*#include +<([\w\d./]+)>/gm;function Aa(i){return i.replace(Em,Am)}const Tm=new Map;function Am(i,t){let e=he[t];if(e===void 0){const n=Tm.get(t);if(n!==void 0)e=he[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Aa(e)}const Rm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(i){return i.replace(Rm,Cm)}function Cm(i,t,e,n){let o="";for(let s=parseInt(t);s<parseInt(e);s++)o+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function rl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Pm(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Al?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===La?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function Lm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ho:case fo:t="ENVMAP_TYPE_CUBE";break;case $s:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fo:t="ENVMAP_MODE_REFRACTION";break}return t}function Nm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rl:t="ENVMAP_BLENDING_MULTIPLY";break;case Gu:t="ENVMAP_BLENDING_MIX";break;case Wu:t="ENVMAP_BLENDING_ADD";break}return t}function Im(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Um(i,t,e,n){const o=i.getContext(),s=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Pm(e),d=Lm(e),l=Dm(e),u=Nm(e),h=Im(e),f=ym(e),g=wm(s),v=o.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Oo).join(`
`),p.length>0&&(p+=`
`)):(m=[rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),p=[rl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?he.tonemapping_pars_fragment:"",e.toneMapping!==Tn?Mm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,xm("linearToOutputTexel",e.outputColorSpace),Sm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),r=Aa(r),r=il(r,e),r=ol(r,e),a=Aa(a),a=il(a,e),a=ol(a,e),r=sl(r),a=sl(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=S+m+r,_=S+p+a,T=tl(o,o.VERTEX_SHADER,M),w=tl(o,o.FRAGMENT_SHADER,_);o.attachShader(v,T),o.attachShader(v,w),e.index0AttributeName!==void 0?o.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&o.bindAttribLocation(v,0,"position"),o.linkProgram(v);function E(y){if(i.debug.checkShaderErrors){const N=o.getProgramInfoLog(v).trim(),L=o.getShaderInfoLog(T).trim(),O=o.getShaderInfoLog(w).trim();let X=!0,B=!0;if(o.getProgramParameter(v,o.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,v,T,w);else{const k=nl(o,T,"vertex"),F=nl(o,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(v,o.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+N+`
`+k+`
`+F)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(L===""||O==="")&&(B=!1);B&&(y.diagnostics={runnable:X,programLog:N,vertexShader:{log:L,prefix:m},fragmentShader:{log:O,prefix:p}})}o.deleteShader(T),o.deleteShader(w),C=new Bs(o,v),b=bm(o,v)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=o.getProgramParameter(v,mm)),x},this.destroy=function(){n.releaseStatesOfProgram(this),o.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=w,this}let Fm=0;class Bm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,o=this._getShaderStage(e),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(o)===!1&&(r.add(o),o.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Om(t),e.set(t,n)),n}}class Om{constructor(t){this.id=Fm++,this.code=t,this.usedTimes=0}}function zm(i,t,e,n,o,s,r){const a=new Xl,c=new Bm,d=new Set,l=[],u=o.logarithmicDepthBuffer,h=o.vertexTextures;let f=o.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return d.add(b),b===0?"uv":`uv${b}`}function m(b,x,y,N,L){const O=N.fog,X=L.geometry,B=b.isMeshStandardMaterial?N.environment:null,k=(b.isMeshStandardMaterial?e:t).get(b.envMap||B),F=k&&k.mapping===$s?k.image.height:null,W=g[b.type];b.precision!==null&&(f=o.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const Y=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,et=Y!==void 0?Y.length:0;let J=0;X.morphAttributes.position!==void 0&&(J=1),X.morphAttributes.normal!==void 0&&(J=2),X.morphAttributes.color!==void 0&&(J=3);let V,A,U,q;if(W){const Zt=On[W];V=Zt.vertexShader,A=Zt.fragmentShader}else V=b.vertexShader,A=b.fragmentShader,c.update(b),U=c.getVertexShaderID(b),q=c.getFragmentShaderID(b);const H=i.getRenderTarget(),$=i.state.buffers.depth.getReversed(),tt=L.isInstancedMesh===!0,j=L.isBatchedMesh===!0,Rt=!!b.map,Ct=!!b.matcap,mt=!!k,z=!!b.aoMap,Ot=!!b.lightMap,St=!!b.bumpMap,Mt=!!b.normalMap,wt=!!b.displacementMap,zt=!!b.emissiveMap,bt=!!b.metalnessMap,D=!!b.roughnessMap,P=b.anisotropy>0,K=b.clearcoat>0,Z=b.dispersion>0,st=b.iridescence>0,nt=b.sheen>0,xt=b.transmission>0,_t=P&&!!b.anisotropyMap,At=K&&!!b.clearcoatMap,Dt=K&&!!b.clearcoatNormalMap,pt=K&&!!b.clearcoatRoughnessMap,It=st&&!!b.iridescenceMap,ct=st&&!!b.iridescenceThicknessMap,ht=nt&&!!b.sheenColorMap,ut=nt&&!!b.sheenRoughnessMap,Et=!!b.specularMap,gt=!!b.specularColorMap,Lt=!!b.specularIntensityMap,G=xt&&!!b.transmissionMap,lt=xt&&!!b.thicknessMap,Q=!!b.gradientMap,at=!!b.alphaMap,vt=b.alphaTest>0,yt=!!b.alphaHash,Bt=!!b.extensions;let qt=Tn;b.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(qt=i.toneMapping);const de={shaderID:W,shaderType:b.type,shaderName:b.name,vertexShader:V,fragmentShader:A,defines:b.defines,customVertexShaderID:U,customFragmentShaderID:q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:j,batchingColor:j&&L._colorsTexture!==null,instancing:tt,instancingColor:tt&&L.instanceColor!==null,instancingMorph:tt&&L.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Fn,alphaToCoverage:!!b.alphaToCoverage,map:Rt,matcap:Ct,envMap:mt,envMapMode:mt&&k.mapping,envMapCubeUVHeight:F,aoMap:z,lightMap:Ot,bumpMap:St,normalMap:Mt,displacementMap:h&&wt,emissiveMap:zt,normalMapObjectSpace:Mt&&b.normalMapType===ju,normalMapTangentSpace:Mt&&b.normalMapType===kl,metalnessMap:bt,roughnessMap:D,anisotropy:P,anisotropyMap:_t,clearcoat:K,clearcoatMap:At,clearcoatNormalMap:Dt,clearcoatRoughnessMap:pt,dispersion:Z,iridescence:st,iridescenceMap:It,iridescenceThicknessMap:ct,sheen:nt,sheenColorMap:ht,sheenRoughnessMap:ut,specularMap:Et,specularColorMap:gt,specularIntensityMap:Lt,transmission:xt,transmissionMap:G,thicknessMap:lt,gradientMap:Q,opaque:b.transparent===!1&&b.blending===ro&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:vt,alphaHash:yt,combine:b.combine,mapUv:Rt&&v(b.map.channel),aoMapUv:z&&v(b.aoMap.channel),lightMapUv:Ot&&v(b.lightMap.channel),bumpMapUv:St&&v(b.bumpMap.channel),normalMapUv:Mt&&v(b.normalMap.channel),displacementMapUv:wt&&v(b.displacementMap.channel),emissiveMapUv:zt&&v(b.emissiveMap.channel),metalnessMapUv:bt&&v(b.metalnessMap.channel),roughnessMapUv:D&&v(b.roughnessMap.channel),anisotropyMapUv:_t&&v(b.anisotropyMap.channel),clearcoatMapUv:At&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Dt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:ut&&v(b.sheenRoughnessMap.channel),specularMapUv:Et&&v(b.specularMap.channel),specularColorMapUv:gt&&v(b.specularColorMap.channel),specularIntensityMapUv:Lt&&v(b.specularIntensityMap.channel),transmissionMapUv:G&&v(b.transmissionMap.channel),thicknessMapUv:lt&&v(b.thicknessMap.channel),alphaMapUv:at&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Mt||P),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!X.attributes.uv&&(Rt||at),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:$,skinning:L.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:J,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,decodeVideoTexture:Rt&&b.map.isVideoTexture===!0&&_e.getTransfer(b.map.colorSpace)===Ee,decodeVideoTextureEmissive:zt&&b.emissiveMap.isVideoTexture===!0&&_e.getTransfer(b.emissiveMap.colorSpace)===Ee,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===je,flipSided:b.side===cn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Bt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&b.extensions.multiDraw===!0||j)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return de.vertexUv1s=d.has(1),de.vertexUv2s=d.has(2),de.vertexUv3s=d.has(3),d.clear(),de}function p(b){const x=[];if(b.shaderID?x.push(b.shaderID):(x.push(b.customVertexShaderID),x.push(b.customFragmentShaderID)),b.defines!==void 0)for(const y in b.defines)x.push(y),x.push(b.defines[y]);return b.isRawShaderMaterial===!1&&(S(x,b),M(x,b),x.push(i.outputColorSpace)),x.push(b.customProgramCacheKey),x.join()}function S(b,x){b.push(x.precision),b.push(x.outputColorSpace),b.push(x.envMapMode),b.push(x.envMapCubeUVHeight),b.push(x.mapUv),b.push(x.alphaMapUv),b.push(x.lightMapUv),b.push(x.aoMapUv),b.push(x.bumpMapUv),b.push(x.normalMapUv),b.push(x.displacementMapUv),b.push(x.emissiveMapUv),b.push(x.metalnessMapUv),b.push(x.roughnessMapUv),b.push(x.anisotropyMapUv),b.push(x.clearcoatMapUv),b.push(x.clearcoatNormalMapUv),b.push(x.clearcoatRoughnessMapUv),b.push(x.iridescenceMapUv),b.push(x.iridescenceThicknessMapUv),b.push(x.sheenColorMapUv),b.push(x.sheenRoughnessMapUv),b.push(x.specularMapUv),b.push(x.specularColorMapUv),b.push(x.specularIntensityMapUv),b.push(x.transmissionMapUv),b.push(x.thicknessMapUv),b.push(x.combine),b.push(x.fogExp2),b.push(x.sizeAttenuation),b.push(x.morphTargetsCount),b.push(x.morphAttributeCount),b.push(x.numDirLights),b.push(x.numPointLights),b.push(x.numSpotLights),b.push(x.numSpotLightMaps),b.push(x.numHemiLights),b.push(x.numRectAreaLights),b.push(x.numDirLightShadows),b.push(x.numPointLightShadows),b.push(x.numSpotLightShadows),b.push(x.numSpotLightShadowsWithMaps),b.push(x.numLightProbes),b.push(x.shadowMapType),b.push(x.toneMapping),b.push(x.numClippingPlanes),b.push(x.numClipIntersection),b.push(x.depthPacking)}function M(b,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),b.push(a.mask)}function _(b){const x=g[b.type];let y;if(x){const N=On[x];y=qd.clone(N.uniforms)}else y=b.uniforms;return y}function T(b,x){let y;for(let N=0,L=l.length;N<L;N++){const O=l[N];if(O.cacheKey===x){y=O,++y.usedTimes;break}}return y===void 0&&(y=new Um(i,x,b,s),l.push(y)),y}function w(b){if(--b.usedTimes===0){const x=l.indexOf(b);l[x]=l[l.length-1],l.pop(),b.destroy()}}function E(b){c.remove(b)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:l,dispose:C}}function km(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function o(r,a,c){i.get(r)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:o,dispose:s}}function Hm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function al(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function cl(){const i=[];let t=0;const e=[],n=[],o=[];function s(){t=0,e.length=0,n.length=0,o.length=0}function r(u,h,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,h,f,g,v,m){const p=r(u,h,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?o.push(p):e.push(p)}function c(u,h,f,g,v,m){const p=r(u,h,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?o.unshift(p):e.unshift(p)}function d(u,h){e.length>1&&e.sort(u||Hm),n.length>1&&n.sort(h||al),o.length>1&&o.sort(h||al)}function l(){for(let u=t,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:o,init:s,push:a,unshift:c,finish:l,sort:d}}function Gm(){let i=new WeakMap;function t(n,o){const s=i.get(n);let r;return s===void 0?(r=new cl,i.set(n,[r])):o>=s.length?(r=new cl,s.push(r)):r=s[o],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Kt};break;case"SpotLight":e={position:new R,direction:new R,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Vm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Xm=0;function Ym(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qm(i){const t=new Wm,e=Vm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new R);const o=new R,s=new Wt,r=new Wt;function a(d){let l=0,u=0,h=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,S=0,M=0,_=0,T=0,w=0,E=0;d.sort(Ym);for(let b=0,x=d.length;b<x;b++){const y=d[b],N=y.color,L=y.intensity,O=y.distance,X=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)l+=N.r*L,u+=N.g*L,h+=N.b*L;else if(y.isLightProbe){for(let B=0;B<9;B++)n.probe[B].addScaledVector(y.sh.coefficients[B],L);E++}else if(y.isDirectionalLight){const B=t.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const k=y.shadow,F=e.get(y);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,n.directionalShadow[f]=F,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=y.shadow.matrix,S++}n.directional[f]=B,f++}else if(y.isSpotLight){const B=t.get(y);B.position.setFromMatrixPosition(y.matrixWorld),B.color.copy(N).multiplyScalar(L),B.distance=O,B.coneCos=Math.cos(y.angle),B.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),B.decay=y.decay,n.spot[v]=B;const k=y.shadow;if(y.map&&(n.spotLightMap[T]=y.map,T++,k.updateMatrices(y),y.castShadow&&w++),n.spotLightMatrix[v]=k.matrix,y.castShadow){const F=e.get(y);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,n.spotShadow[v]=F,n.spotShadowMap[v]=X,_++}v++}else if(y.isRectAreaLight){const B=t.get(y);B.color.copy(N).multiplyScalar(L),B.halfWidth.set(y.width*.5,0,0),B.halfHeight.set(0,y.height*.5,0),n.rectArea[m]=B,m++}else if(y.isPointLight){const B=t.get(y);if(B.color.copy(y.color).multiplyScalar(y.intensity),B.distance=y.distance,B.decay=y.decay,y.castShadow){const k=y.shadow,F=e.get(y);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,F.shadowCameraNear=k.camera.near,F.shadowCameraFar=k.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=y.shadow.matrix,M++}n.point[g]=B,g++}else if(y.isHemisphereLight){const B=t.get(y);B.skyColor.copy(y.color).multiplyScalar(L),B.groundColor.copy(y.groundColor).multiplyScalar(L),n.hemi[p]=B,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=u,n.ambient[2]=h;const C=n.hash;(C.directionalLength!==f||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==M||C.numSpotShadows!==_||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,C.directionalLength=f,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=M,C.numSpotShadows=_,C.numSpotMaps=T,C.numLightProbes=E,n.version=Xm++)}function c(d,l){let u=0,h=0,f=0,g=0,v=0;const m=l.matrixWorldInverse;for(let p=0,S=d.length;p<S;p++){const M=d[p];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(o),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),o.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(o),_.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),r.identity(),s.copy(M.matrixWorld),s.premultiply(m),r.extractRotation(s),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(r),_.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const _=n.point[h];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),h++}else if(M.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function ll(i){const t=new qm(i),e=[],n=[];function o(l){d.camera=l,e.length=0,n.length=0}function s(l){e.push(l)}function r(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}const d={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:r}}function $m(i){let t=new WeakMap;function e(o,s=0){const r=t.get(o);let a;return r===void 0?(a=new ll(i),t.set(o,[a])):s>=r.length?(a=new ll(i),r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Zm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Km=`uniform sampler2D shadow_pass;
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
}`;function Jm(i,t,e){let n=new Ya;const o=new Pt,s=new Pt,r=new we,a=new $a({depthPacking:za}),c=new vh,d={},l=e.maxTextureSize,u={[ii]:cn,[cn]:ii,[je]:je},h=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pt},radius:{value:4}},vertexShader:Zm,fragmentShader:Km}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Me;g.setAttribute("position",new Re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new it(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Al;let p=this.type;this.render=function(w,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const b=i.getRenderTarget(),x=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),N=i.state;N.setBlending(pi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const L=p!==Jn&&this.type===Jn,O=p===Jn&&this.type!==Jn;for(let X=0,B=w.length;X<B;X++){const k=w[X],F=k.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;o.copy(F.mapSize);const W=F.getFrameExtents();if(o.multiply(W),s.copy(F.mapSize),(o.x>l||o.y>l)&&(o.x>l&&(s.x=Math.floor(l/W.x),o.x=s.x*W.x,F.mapSize.x=s.x),o.y>l&&(s.y=Math.floor(l/W.y),o.y=s.y*W.y,F.mapSize.y=s.y)),F.map===null||L===!0||O===!0){const et=this.type!==Jn?{minFilter:ln,magFilter:ln}:{};F.map!==null&&F.map.dispose(),F.map=new Wn(o.x,o.y,et),F.map.texture.name=k.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const Y=F.getViewportCount();for(let et=0;et<Y;et++){const J=F.getViewport(et);r.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),N.viewport(r),F.updateMatrices(k,et),n=F.getFrustum(),_(E,C,F.camera,k,this.type)}F.isPointLightShadow!==!0&&this.type===Jn&&S(F,C),F.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,x,y)};function S(w,E){const C=t.update(v);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Wn(o.x,o.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(E,null,C,h,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(E,null,C,f,v,null)}function M(w,E,C,b){let x=null;const y=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(y!==void 0)x=y;else if(x=C.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=x.uuid,L=E.uuid;let O=d[N];O===void 0&&(O={},d[N]=O);let X=O[L];X===void 0&&(X=x.clone(),O[L]=X,E.addEventListener("dispose",T)),x=X}if(x.visible=E.visible,x.wireframe=E.wireframe,b===Jn?x.side=E.shadowSide!==null?E.shadowSide:E.side:x.side=E.shadowSide!==null?E.shadowSide:u[E.side],x.alphaMap=E.alphaMap,x.alphaTest=E.alphaTest,x.map=E.map,x.clipShadows=E.clipShadows,x.clippingPlanes=E.clippingPlanes,x.clipIntersection=E.clipIntersection,x.displacementMap=E.displacementMap,x.displacementScale=E.displacementScale,x.displacementBias=E.displacementBias,x.wireframeLinewidth=E.wireframeLinewidth,x.linewidth=E.linewidth,C.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=i.properties.get(x);N.light=C}return x}function _(w,E,C,b,x){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===Jn)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const L=t.update(w),O=w.material;if(Array.isArray(O)){const X=L.groups;for(let B=0,k=X.length;B<k;B++){const F=X[B],W=O[F.materialIndex];if(W&&W.visible){const Y=M(w,W,b,x);w.onBeforeShadow(i,w,E,C,L,Y,F),i.renderBufferDirect(C,null,L,Y,w,F),w.onAfterShadow(i,w,E,C,L,Y,F)}}}else if(O.visible){const X=M(w,O,b,x);w.onBeforeShadow(i,w,E,C,L,X,null),i.renderBufferDirect(C,null,L,X,w,null),w.onAfterShadow(i,w,E,C,L,X,null)}}const N=w.children;for(let L=0,O=N.length;L<O;L++)_(N[L],E,C,b,x)}function T(w){w.target.removeEventListener("dispose",T);for(const C in d){const b=d[C],x=w.target.uuid;x in b&&(b[x].dispose(),delete b[x])}}}const jm={[kr]:Hr,[Gr]:Xr,[Wr]:Yr,[uo]:Vr,[Hr]:kr,[Xr]:Gr,[Yr]:Wr,[Vr]:uo};function Qm(i,t){function e(){let G=!1;const lt=new we;let Q=null;const at=new we(0,0,0,0);return{setMask:function(vt){Q!==vt&&!G&&(i.colorMask(vt,vt,vt,vt),Q=vt)},setLocked:function(vt){G=vt},setClear:function(vt,yt,Bt,qt,de){de===!0&&(vt*=qt,yt*=qt,Bt*=qt),lt.set(vt,yt,Bt,qt),at.equals(lt)===!1&&(i.clearColor(vt,yt,Bt,qt),at.copy(lt))},reset:function(){G=!1,Q=null,at.set(-1,0,0,0)}}}function n(){let G=!1,lt=!1,Q=null,at=null,vt=null;return{setReversed:function(yt){if(lt!==yt){const Bt=t.get("EXT_clip_control");lt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const qt=vt;vt=null,this.setClear(qt)}lt=yt},getReversed:function(){return lt},setTest:function(yt){yt?H(i.DEPTH_TEST):$(i.DEPTH_TEST)},setMask:function(yt){Q!==yt&&!G&&(i.depthMask(yt),Q=yt)},setFunc:function(yt){if(lt&&(yt=jm[yt]),at!==yt){switch(yt){case kr:i.depthFunc(i.NEVER);break;case Hr:i.depthFunc(i.ALWAYS);break;case Gr:i.depthFunc(i.LESS);break;case uo:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case Vr:i.depthFunc(i.GEQUAL);break;case Xr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}at=yt}},setLocked:function(yt){G=yt},setClear:function(yt){vt!==yt&&(lt&&(yt=1-yt),i.clearDepth(yt),vt=yt)},reset:function(){G=!1,Q=null,at=null,vt=null,lt=!1}}}function o(){let G=!1,lt=null,Q=null,at=null,vt=null,yt=null,Bt=null,qt=null,de=null;return{setTest:function(Zt){G||(Zt?H(i.STENCIL_TEST):$(i.STENCIL_TEST))},setMask:function(Zt){lt!==Zt&&!G&&(i.stencilMask(Zt),lt=Zt)},setFunc:function(Zt,ge,Ce){(Q!==Zt||at!==ge||vt!==Ce)&&(i.stencilFunc(Zt,ge,Ce),Q=Zt,at=ge,vt=Ce)},setOp:function(Zt,ge,Ce){(yt!==Zt||Bt!==ge||qt!==Ce)&&(i.stencilOp(Zt,ge,Ce),yt=Zt,Bt=ge,qt=Ce)},setLocked:function(Zt){G=Zt},setClear:function(Zt){de!==Zt&&(i.clearStencil(Zt),de=Zt)},reset:function(){G=!1,lt=null,Q=null,at=null,vt=null,yt=null,Bt=null,qt=null,de=null}}}const s=new e,r=new n,a=new o,c=new WeakMap,d=new WeakMap;let l={},u={},h=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,M=null,_=null,T=null,w=null,E=new Kt(0,0,0),C=0,b=!1,x=null,y=null,N=null,L=null,O=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,k=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),B=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),B=k>=2);let W=null,Y={};const et=i.getParameter(i.SCISSOR_BOX),J=i.getParameter(i.VIEWPORT),V=new we().fromArray(et),A=new we().fromArray(J);function U(G,lt,Q,at){const vt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(G,yt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<Q;Bt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,at,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(lt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return yt}const q={};q[i.TEXTURE_2D]=U(i.TEXTURE_2D,i.TEXTURE_2D,1),q[i.TEXTURE_CUBE_MAP]=U(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),q[i.TEXTURE_2D_ARRAY]=U(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),q[i.TEXTURE_3D]=U(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),a.setClear(0),H(i.DEPTH_TEST),r.setFunc(uo),St(!1),Mt(ic),H(i.CULL_FACE),z(pi);function H(G){l[G]!==!0&&(i.enable(G),l[G]=!0)}function $(G){l[G]!==!1&&(i.disable(G),l[G]=!1)}function tt(G,lt){return u[G]!==lt?(i.bindFramebuffer(G,lt),u[G]=lt,G===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),G===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function j(G,lt){let Q=f,at=!1;if(G){Q=h.get(lt),Q===void 0&&(Q=[],h.set(lt,Q));const vt=G.textures;if(Q.length!==vt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Bt=vt.length;yt<Bt;yt++)Q[yt]=i.COLOR_ATTACHMENT0+yt;Q.length=vt.length,at=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,at=!0);at&&i.drawBuffers(Q)}function Rt(G){return g!==G?(i.useProgram(G),g=G,!0):!1}const Ct={[Ri]:i.FUNC_ADD,[Eu]:i.FUNC_SUBTRACT,[Tu]:i.FUNC_REVERSE_SUBTRACT};Ct[Au]=i.MIN,Ct[Ru]=i.MAX;const mt={[Cu]:i.ZERO,[Pu]:i.ONE,[Lu]:i.SRC_COLOR,[Or]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Uu]:i.DST_COLOR,[Nu]:i.DST_ALPHA,[Du]:i.ONE_MINUS_SRC_COLOR,[zr]:i.ONE_MINUS_SRC_ALPHA,[Fu]:i.ONE_MINUS_DST_COLOR,[Iu]:i.ONE_MINUS_DST_ALPHA,[Ou]:i.CONSTANT_COLOR,[zu]:i.ONE_MINUS_CONSTANT_COLOR,[ku]:i.CONSTANT_ALPHA,[Hu]:i.ONE_MINUS_CONSTANT_ALPHA};function z(G,lt,Q,at,vt,yt,Bt,qt,de,Zt){if(G===pi){v===!0&&($(i.BLEND),v=!1);return}if(v===!1&&(H(i.BLEND),v=!0),G!==bu){if(G!==m||Zt!==b){if((p!==Ri||_!==Ri)&&(i.blendEquation(i.FUNC_ADD),p=Ri,_=Ri),Zt)switch(G){case ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFunc(i.ONE,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}S=null,M=null,T=null,w=null,E.set(0,0,0),C=0,m=G,b=Zt}return}vt=vt||lt,yt=yt||Q,Bt=Bt||at,(lt!==p||vt!==_)&&(i.blendEquationSeparate(Ct[lt],Ct[vt]),p=lt,_=vt),(Q!==S||at!==M||yt!==T||Bt!==w)&&(i.blendFuncSeparate(mt[Q],mt[at],mt[yt],mt[Bt]),S=Q,M=at,T=yt,w=Bt),(qt.equals(E)===!1||de!==C)&&(i.blendColor(qt.r,qt.g,qt.b,de),E.copy(qt),C=de),m=G,b=!1}function Ot(G,lt){G.side===je?$(i.CULL_FACE):H(i.CULL_FACE);let Q=G.side===cn;lt&&(Q=!Q),St(Q),G.blending===ro&&G.transparent===!1?z(pi):z(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),r.setFunc(G.depthFunc),r.setTest(G.depthTest),r.setMask(G.depthWrite),s.setMask(G.colorWrite);const at=G.stencilWrite;a.setTest(at),at&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),zt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):$(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(G){x!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),x=G)}function Mt(G){G!==yu?(H(i.CULL_FACE),G!==y&&(G===ic?i.cullFace(i.BACK):G===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):$(i.CULL_FACE),y=G}function wt(G){G!==N&&(B&&i.lineWidth(G),N=G)}function zt(G,lt,Q){G?(H(i.POLYGON_OFFSET_FILL),(L!==lt||O!==Q)&&(i.polygonOffset(lt,Q),L=lt,O=Q)):$(i.POLYGON_OFFSET_FILL)}function bt(G){G?H(i.SCISSOR_TEST):$(i.SCISSOR_TEST)}function D(G){G===void 0&&(G=i.TEXTURE0+X-1),W!==G&&(i.activeTexture(G),W=G)}function P(G,lt,Q){Q===void 0&&(W===null?Q=i.TEXTURE0+X-1:Q=W);let at=Y[Q];at===void 0&&(at={type:void 0,texture:void 0},Y[Q]=at),(at.type!==G||at.texture!==lt)&&(W!==Q&&(i.activeTexture(Q),W=Q),i.bindTexture(G,lt||q[G]),at.type=G,at.texture=lt)}function K(){const G=Y[W];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function Z(){try{i.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function st(){try{i.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function nt(){try{i.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function xt(){try{i.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function _t(){try{i.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Dt(){try{i.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function pt(){try{i.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function It(){try{i.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ct(){try{i.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ht(G){V.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),V.copy(G))}function ut(G){A.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),A.copy(G))}function Et(G,lt){let Q=d.get(lt);Q===void 0&&(Q=new WeakMap,d.set(lt,Q));let at=Q.get(G);at===void 0&&(at=i.getUniformBlockIndex(lt,G.name),Q.set(G,at))}function gt(G,lt){const at=d.get(lt).get(G);c.get(lt)!==at&&(i.uniformBlockBinding(lt,at,G.__bindingPointIndex),c.set(lt,at))}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},W=null,Y={},u={},h=new WeakMap,f=[],g=null,v=!1,m=null,p=null,S=null,M=null,_=null,T=null,w=null,E=new Kt(0,0,0),C=0,b=!1,x=null,y=null,N=null,L=null,O=null,V.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),a.reset()}return{buffers:{color:s,depth:r,stencil:a},enable:H,disable:$,bindFramebuffer:tt,drawBuffers:j,useProgram:Rt,setBlending:z,setMaterial:Ot,setFlipSided:St,setCullFace:Mt,setLineWidth:wt,setPolygonOffset:zt,setScissorTest:bt,activeTexture:D,bindTexture:P,unbindTexture:K,compressedTexImage2D:Z,compressedTexImage3D:st,texImage2D:It,texImage3D:ct,updateUBOMapping:Et,uniformBlockBinding:gt,texStorage2D:Dt,texStorage3D:pt,texSubImage2D:nt,texSubImage3D:xt,compressedTexSubImage2D:_t,compressedTexSubImage3D:At,scissor:ht,viewport:ut,reset:Lt}}function tg(i,t,e,n,o,s,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Pt,l=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,P){return f?new OffscreenCanvas(D,P):Gs("canvas")}function v(D,P,K){let Z=1;const st=bt(D);if((st.width>K||st.height>K)&&(Z=K/Math.max(st.width,st.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const nt=Math.floor(Z*st.width),xt=Math.floor(Z*st.height);u===void 0&&(u=g(nt,xt));const _t=P?g(nt,xt):u;return _t.width=nt,_t.height=xt,_t.getContext("2d").drawImage(D,0,0,nt,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+nt+"x"+xt+")."),_t}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){i.generateMipmap(D)}function S(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,P,K,Z,st=!1){if(D!==null){if(i[D]!==void 0)return i[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let nt=P;if(P===i.RED&&(K===i.FLOAT&&(nt=i.R32F),K===i.HALF_FLOAT&&(nt=i.R16F),K===i.UNSIGNED_BYTE&&(nt=i.R8)),P===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.R8UI),K===i.UNSIGNED_SHORT&&(nt=i.R16UI),K===i.UNSIGNED_INT&&(nt=i.R32UI),K===i.BYTE&&(nt=i.R8I),K===i.SHORT&&(nt=i.R16I),K===i.INT&&(nt=i.R32I)),P===i.RG&&(K===i.FLOAT&&(nt=i.RG32F),K===i.HALF_FLOAT&&(nt=i.RG16F),K===i.UNSIGNED_BYTE&&(nt=i.RG8)),P===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RG8UI),K===i.UNSIGNED_SHORT&&(nt=i.RG16UI),K===i.UNSIGNED_INT&&(nt=i.RG32UI),K===i.BYTE&&(nt=i.RG8I),K===i.SHORT&&(nt=i.RG16I),K===i.INT&&(nt=i.RG32I)),P===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),K===i.UNSIGNED_INT&&(nt=i.RGB32UI),K===i.BYTE&&(nt=i.RGB8I),K===i.SHORT&&(nt=i.RGB16I),K===i.INT&&(nt=i.RGB32I)),P===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),K===i.UNSIGNED_INT&&(nt=i.RGBA32UI),K===i.BYTE&&(nt=i.RGBA8I),K===i.SHORT&&(nt=i.RGBA16I),K===i.INT&&(nt=i.RGBA32I)),P===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),P===i.RGBA){const xt=st?ks:_e.getTransfer(Z);K===i.FLOAT&&(nt=i.RGBA32F),K===i.HALF_FLOAT&&(nt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(nt=xt===Ee?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(D,P){let K;return D?P===null||P===Di||P===po?K=i.DEPTH24_STENCIL8:P===zn?K=i.DEPTH32F_STENCIL8:P===Xo&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Di||P===po?K=i.DEPTH_COMPONENT24:P===zn?K=i.DEPTH_COMPONENT32F:P===Xo&&(K=i.DEPTH_COMPONENT16),K}function T(D,P){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==ln&&D.minFilter!==We?Math.log2(Math.max(P.width,P.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?P.mipmaps.length:1}function w(D){const P=D.target;P.removeEventListener("dispose",w),C(P),P.isVideoTexture&&l.delete(P)}function E(D){const P=D.target;P.removeEventListener("dispose",E),x(P)}function C(D){const P=n.get(D);if(P.__webglInit===void 0)return;const K=D.source,Z=h.get(K);if(Z){const st=Z[P.__cacheKey];st.usedTimes--,st.usedTimes===0&&b(D),Object.keys(Z).length===0&&h.delete(K)}n.remove(D)}function b(D){const P=n.get(D);i.deleteTexture(P.__webglTexture);const K=D.source,Z=h.get(K);delete Z[P.__cacheKey],r.memory.textures--}function x(D){const P=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(P.__webglFramebuffer[Z]))for(let st=0;st<P.__webglFramebuffer[Z].length;st++)i.deleteFramebuffer(P.__webglFramebuffer[Z][st]);else i.deleteFramebuffer(P.__webglFramebuffer[Z]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[Z])}else{if(Array.isArray(P.__webglFramebuffer))for(let Z=0;Z<P.__webglFramebuffer.length;Z++)i.deleteFramebuffer(P.__webglFramebuffer[Z]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Z=0;Z<P.__webglColorRenderbuffer.length;Z++)P.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[Z]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}const K=D.textures;for(let Z=0,st=K.length;Z<st;Z++){const nt=n.get(K[Z]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),r.memory.textures--),n.remove(K[Z])}n.remove(D)}let y=0;function N(){y=0}function L(){const D=y;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),y+=1,D}function O(D){const P=[];return P.push(D.wrapS),P.push(D.wrapT),P.push(D.wrapR||0),P.push(D.magFilter),P.push(D.minFilter),P.push(D.anisotropy),P.push(D.internalFormat),P.push(D.format),P.push(D.type),P.push(D.generateMipmaps),P.push(D.premultiplyAlpha),P.push(D.flipY),P.push(D.unpackAlignment),P.push(D.colorSpace),P.join()}function X(D,P){const K=n.get(D);if(D.isVideoTexture&&wt(D),D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){const Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(K,D,P);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+P)}function B(D,P){const K=n.get(D);if(D.version>0&&K.__version!==D.version){A(K,D,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+P)}function k(D,P){const K=n.get(D);if(D.version>0&&K.__version!==D.version){A(K,D,P);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+P)}function F(D,P){const K=n.get(D);if(D.version>0&&K.__version!==D.version){U(K,D,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+P)}const W={[Oe]:i.REPEAT,[$t]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},Y={[ln]:i.NEAREST,[Ku]:i.NEAREST_MIPMAP_NEAREST,[jo]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[er]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},et={[Qu]:i.NEVER,[sd]:i.ALWAYS,[td]:i.LESS,[Hl]:i.LEQUAL,[ed]:i.EQUAL,[od]:i.GEQUAL,[nd]:i.GREATER,[id]:i.NOTEQUAL};function J(D,P){if(P.type===zn&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===We||P.magFilter===er||P.magFilter===jo||P.magFilter===Qn||P.minFilter===We||P.minFilter===er||P.minFilter===jo||P.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,W[P.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,W[P.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,W[P.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Y[P.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Y[P.minFilter]),P.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,et[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ln||P.minFilter!==jo&&P.minFilter!==Qn||P.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,o.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function V(D,P){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,P.addEventListener("dispose",w));const Z=P.source;let st=h.get(Z);st===void 0&&(st={},h.set(Z,st));const nt=O(P);if(nt!==D.__cacheKey){st[nt]===void 0&&(st[nt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,K=!0),st[nt].usedTimes++;const xt=st[D.__cacheKey];xt!==void 0&&(st[D.__cacheKey].usedTimes--,xt.usedTimes===0&&b(P)),D.__cacheKey=nt,D.__webglTexture=st[nt].texture}return K}function A(D,P,K){let Z=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Z=i.TEXTURE_3D);const st=V(D,P),nt=P.source;e.bindTexture(Z,D.__webglTexture,i.TEXTURE0+K);const xt=n.get(nt);if(nt.version!==xt.__version||st===!0){e.activeTexture(i.TEXTURE0+K);const _t=_e.getPrimaries(_e.workingColorSpace),At=P.colorSpace===xe?null:_e.getPrimaries(P.colorSpace),Dt=P.colorSpace===xe||_t===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);let pt=v(P.image,!1,o.maxTextureSize);pt=zt(P,pt);const It=s.convert(P.format,P.colorSpace),ct=s.convert(P.type);let ht=M(P.internalFormat,It,ct,P.colorSpace,P.isVideoTexture);J(Z,P);let ut;const Et=P.mipmaps,gt=P.isVideoTexture!==!0,Lt=xt.__version===void 0||st===!0,G=nt.dataReady,lt=T(P,pt);if(P.isDepthTexture)ht=_(P.format===mo,P.type),Lt&&(gt?e.texStorage2D(i.TEXTURE_2D,1,ht,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,ht,pt.width,pt.height,0,It,ct,null));else if(P.isDataTexture)if(Et.length>0){gt&&Lt&&e.texStorage2D(i.TEXTURE_2D,lt,ht,Et[0].width,Et[0].height);for(let Q=0,at=Et.length;Q<at;Q++)ut=Et[Q],gt?G&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ut.width,ut.height,It,ct,ut.data):e.texImage2D(i.TEXTURE_2D,Q,ht,ut.width,ut.height,0,It,ct,ut.data);P.generateMipmaps=!1}else gt?(Lt&&e.texStorage2D(i.TEXTURE_2D,lt,ht,pt.width,pt.height),G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,It,ct,pt.data)):e.texImage2D(i.TEXTURE_2D,0,ht,pt.width,pt.height,0,It,ct,pt.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){gt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ht,Et[0].width,Et[0].height,pt.depth);for(let Q=0,at=Et.length;Q<at;Q++)if(ut=Et[Q],P.format!==pn)if(It!==null)if(gt){if(G)if(P.layerUpdates.size>0){const vt=kc(ut.width,ut.height,P.format,P.type);for(const yt of P.layerUpdates){const Bt=ut.data.subarray(yt*vt/ut.data.BYTES_PER_ELEMENT,(yt+1)*vt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,yt,ut.width,ut.height,1,It,Bt)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ut.width,ut.height,pt.depth,It,ut.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,ht,ut.width,ut.height,pt.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?G&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,ut.width,ut.height,pt.depth,It,ct,ut.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,ht,ut.width,ut.height,pt.depth,0,It,ct,ut.data)}else{gt&&Lt&&e.texStorage2D(i.TEXTURE_2D,lt,ht,Et[0].width,Et[0].height);for(let Q=0,at=Et.length;Q<at;Q++)ut=Et[Q],P.format!==pn?It!==null?gt?G&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,ut.width,ut.height,It,ut.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,ht,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?G&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,ut.width,ut.height,It,ct,ut.data):e.texImage2D(i.TEXTURE_2D,Q,ht,ut.width,ut.height,0,It,ct,ut.data)}else if(P.isDataArrayTexture)if(gt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,ht,pt.width,pt.height,pt.depth),G)if(P.layerUpdates.size>0){const Q=kc(pt.width,pt.height,P.format,P.type);for(const at of P.layerUpdates){const vt=pt.data.subarray(at*Q/pt.data.BYTES_PER_ELEMENT,(at+1)*Q/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,at,pt.width,pt.height,1,It,ct,vt)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,It,ct,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ht,pt.width,pt.height,pt.depth,0,It,ct,pt.data);else if(P.isData3DTexture)gt?(Lt&&e.texStorage3D(i.TEXTURE_3D,lt,ht,pt.width,pt.height,pt.depth),G&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,It,ct,pt.data)):e.texImage3D(i.TEXTURE_3D,0,ht,pt.width,pt.height,pt.depth,0,It,ct,pt.data);else if(P.isFramebufferTexture){if(Lt)if(gt)e.texStorage2D(i.TEXTURE_2D,lt,ht,pt.width,pt.height);else{let Q=pt.width,at=pt.height;for(let vt=0;vt<lt;vt++)e.texImage2D(i.TEXTURE_2D,vt,ht,Q,at,0,It,ct,null),Q>>=1,at>>=1}}else if(Et.length>0){if(gt&&Lt){const Q=bt(Et[0]);e.texStorage2D(i.TEXTURE_2D,lt,ht,Q.width,Q.height)}for(let Q=0,at=Et.length;Q<at;Q++)ut=Et[Q],gt?G&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,It,ct,ut):e.texImage2D(i.TEXTURE_2D,Q,ht,It,ct,ut);P.generateMipmaps=!1}else if(gt){if(Lt){const Q=bt(pt);e.texStorage2D(i.TEXTURE_2D,lt,ht,Q.width,Q.height)}G&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,ct,pt)}else e.texImage2D(i.TEXTURE_2D,0,ht,It,ct,pt);m(P)&&p(Z),xt.__version=nt.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function U(D,P,K){if(P.image.length!==6)return;const Z=V(D,P),st=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+K);const nt=n.get(st);if(st.version!==nt.__version||Z===!0){e.activeTexture(i.TEXTURE0+K);const xt=_e.getPrimaries(_e.workingColorSpace),_t=P.colorSpace===xe?null:_e.getPrimaries(P.colorSpace),At=P.colorSpace===xe||xt===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const Dt=P.isCompressedTexture||P.image[0].isCompressedTexture,pt=P.image[0]&&P.image[0].isDataTexture,It=[];for(let at=0;at<6;at++)!Dt&&!pt?It[at]=v(P.image[at],!0,o.maxCubemapSize):It[at]=pt?P.image[at].image:P.image[at],It[at]=zt(P,It[at]);const ct=It[0],ht=s.convert(P.format,P.colorSpace),ut=s.convert(P.type),Et=M(P.internalFormat,ht,ut,P.colorSpace),gt=P.isVideoTexture!==!0,Lt=nt.__version===void 0||Z===!0,G=st.dataReady;let lt=T(P,ct);J(i.TEXTURE_CUBE_MAP,P);let Q;if(Dt){gt&&Lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Et,ct.width,ct.height);for(let at=0;at<6;at++){Q=It[at].mipmaps;for(let vt=0;vt<Q.length;vt++){const yt=Q[vt];P.format!==pn?ht!==null?gt?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,yt.width,yt.height,ht,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,Et,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,0,0,yt.width,yt.height,ht,ut,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt,Et,yt.width,yt.height,0,ht,ut,yt.data)}}}else{if(Q=P.mipmaps,gt&&Lt){Q.length>0&&lt++;const at=bt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Et,at.width,at.height)}for(let at=0;at<6;at++)if(pt){gt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,It[at].width,It[at].height,ht,ut,It[at].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Et,It[at].width,It[at].height,0,ht,ut,It[at].data);for(let vt=0;vt<Q.length;vt++){const Bt=Q[vt].image[at].image;gt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,Bt.width,Bt.height,ht,ut,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,Et,Bt.width,Bt.height,0,ht,ut,Bt.data)}}else{gt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,ht,ut,It[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,Et,ht,ut,It[at]);for(let vt=0;vt<Q.length;vt++){const yt=Q[vt];gt?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,0,0,ht,ut,yt.image[at]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+at,vt+1,Et,ht,ut,yt.image[at])}}}m(P)&&p(i.TEXTURE_CUBE_MAP),nt.__version=st.version,P.onUpdate&&P.onUpdate(P)}D.__version=P.version}function q(D,P,K,Z,st,nt){const xt=s.convert(K.format,K.colorSpace),_t=s.convert(K.type),At=M(K.internalFormat,xt,_t,K.colorSpace),Dt=n.get(P),pt=n.get(K);if(pt.__renderTarget=P,!Dt.__hasExternalTextures){const It=Math.max(1,P.width>>nt),ct=Math.max(1,P.height>>nt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,nt,At,It,ct,P.depth,0,xt,_t,null):e.texImage2D(st,nt,At,It,ct,0,xt,_t,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Mt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,st,pt.__webglTexture,0,St(P)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,st,pt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function H(D,P,K){if(i.bindRenderbuffer(i.RENDERBUFFER,D),P.depthBuffer){const Z=P.depthTexture,st=Z&&Z.isDepthTexture?Z.type:null,nt=_(P.stencilBuffer,st),xt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=St(P);Mt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t,nt,P.width,P.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,nt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,nt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,D)}else{const Z=P.textures;for(let st=0;st<Z.length;st++){const nt=Z[st],xt=s.convert(nt.format,nt.colorSpace),_t=s.convert(nt.type),At=M(nt.internalFormat,xt,_t,nt.colorSpace),Dt=St(P);K&&Mt(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,At,P.width,P.height):Mt(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,At,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,At,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(D,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(P.depthTexture);Z.__renderTarget=P,(!Z.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),X(P.depthTexture,0);const st=Z.__webglTexture,nt=St(P);if(P.depthTexture.format===ao)Mt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,st,0);else if(P.depthTexture.format===mo)Mt(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function tt(D){const P=n.get(D),K=D.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==D.depthTexture){const Z=D.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Z){const st=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Z.removeEventListener("dispose",st)};Z.addEventListener("dispose",st),P.__depthDisposeCallback=st}P.__boundDepthTexture=Z}if(D.depthTexture&&!P.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");$(P.__webglFramebuffer,D)}else if(K){P.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[Z]),P.__webglDepthbuffer[Z]===void 0)P.__webglDepthbuffer[Z]=i.createRenderbuffer(),H(P.__webglDepthbuffer[Z],D,!1);else{const st=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=P.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),H(P.__webglDepthbuffer,D,!1);else{const Z=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,st)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(D,P,K){const Z=n.get(D);P!==void 0&&q(Z.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&tt(D)}function Rt(D){const P=D.texture,K=n.get(D),Z=n.get(P);D.addEventListener("dispose",E);const st=D.textures,nt=D.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=P.version,r.memory.textures++),nt){K.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer[_t]=[];for(let At=0;At<P.mipmaps.length;At++)K.__webglFramebuffer[_t][At]=i.createFramebuffer()}else K.__webglFramebuffer[_t]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){K.__webglFramebuffer=[];for(let _t=0;_t<P.mipmaps.length;_t++)K.__webglFramebuffer[_t]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(xt)for(let _t=0,At=st.length;_t<At;_t++){const Dt=n.get(st[_t]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),r.memory.textures++)}if(D.samples>0&&Mt(D)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let _t=0;_t<st.length;_t++){const At=st[_t];K.__webglColorRenderbuffer[_t]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[_t]);const Dt=s.convert(At.format,At.colorSpace),pt=s.convert(At.type),It=M(At.internalFormat,Dt,pt,At.colorSpace,D.isXRRenderTarget===!0),ct=St(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,It,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,K.__webglColorRenderbuffer[_t])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),H(K.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),J(i.TEXTURE_CUBE_MAP,P);for(let _t=0;_t<6;_t++)if(P.mipmaps&&P.mipmaps.length>0)for(let At=0;At<P.mipmaps.length;At++)q(K.__webglFramebuffer[_t][At],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,At);else q(K.__webglFramebuffer[_t],D,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);m(P)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let _t=0,At=st.length;_t<At;_t++){const Dt=st[_t],pt=n.get(Dt);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),J(i.TEXTURE_2D,Dt),q(K.__webglFramebuffer,D,Dt,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,0),m(Dt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let _t=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(_t=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(_t,Z.__webglTexture),J(_t,P),P.mipmaps&&P.mipmaps.length>0)for(let At=0;At<P.mipmaps.length;At++)q(K.__webglFramebuffer[At],D,P,i.COLOR_ATTACHMENT0,_t,At);else q(K.__webglFramebuffer,D,P,i.COLOR_ATTACHMENT0,_t,0);m(P)&&p(_t),e.unbindTexture()}D.depthBuffer&&tt(D)}function Ct(D){const P=D.textures;for(let K=0,Z=P.length;K<Z;K++){const st=P[K];if(m(st)){const nt=S(D),xt=n.get(st).__webglTexture;e.bindTexture(nt,xt),p(nt),e.unbindTexture()}}}const mt=[],z=[];function Ot(D){if(D.samples>0){if(Mt(D)===!1){const P=D.textures,K=D.width,Z=D.height;let st=i.COLOR_BUFFER_BIT;const nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(D),_t=P.length>1;if(_t)for(let At=0;At<P.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let At=0;At<P.length;At++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),_t){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[At]);const Dt=n.get(P[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,K,Z,0,0,K,Z,st,i.NEAREST),c===!0&&(mt.length=0,z.length=0,mt.push(i.COLOR_ATTACHMENT0+At),D.depthBuffer&&D.resolveDepthBuffer===!1&&(mt.push(nt),z.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,z)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),_t)for(let At=0;At<P.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,xt.__webglColorRenderbuffer[At]);const Dt=n.get(P[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const P=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function St(D){return Math.min(o.maxSamples,D.samples)}function Mt(D){const P=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function wt(D){const P=r.render.frame;l.get(D)!==P&&(l.set(D,P),D.update())}function zt(D,P){const K=D.colorSpace,Z=D.format,st=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Fn&&K!==xe&&(_e.getTransfer(K)===Ee?(Z!==pn||st!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),P}function bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(d.width=D.naturalWidth||D.width,d.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(d.width=D.displayWidth,d.height=D.displayHeight):(d.width=D.width,d.height=D.height),d}this.allocateTextureUnit=L,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=B,this.setTexture3D=k,this.setTextureCube=F,this.rebindTextures=j,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Ct,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=tt,this.setupFrameBufferTexture=q,this.useMultisampledRTT=Mt}function eg(i,t){function e(n,o=xe){let s;const r=_e.getTransfer(o);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Na)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ll)return i.BYTE;if(n===Dl)return i.SHORT;if(n===Xo)return i.UNSIGNED_SHORT;if(n===Da)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===xn)return i.HALF_FLOAT;if(n===Il)return i.ALPHA;if(n===Ul)return i.RGB;if(n===pn)return i.RGBA;if(n===Fl)return i.LUMINANCE;if(n===Bl)return i.LUMINANCE_ALPHA;if(n===ao)return i.DEPTH_COMPONENT;if(n===mo)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===Fa)return i.RED_INTEGER;if(n===Ol)return i.RG;if(n===Ba)return i.RG_INTEGER;if(n===Oa)return i.RGBA_INTEGER;if(n===Ls||n===Ds||n===Ns||n===Is)if(r===Ee)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ls)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Is)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ls)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ds)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ns)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Is)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===Jr||n===jr||n===Qr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Kr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ta||n===ea||n===na)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ta||n===ea)return r===Ee?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===na)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ia||n===oa||n===sa||n===ra||n===aa||n===ca||n===la||n===ua||n===da||n===ha||n===fa||n===pa||n===ma||n===ga)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ia)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===oa)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===sa)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ra)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===aa)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ca)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===la)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ua)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===da)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fa)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pa)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ma)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ga)return r===Ee?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Us||n===va||n===_a)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Us)return r===Ee?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===va)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_a)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zl||n===xa||n===Ma||n===Sa)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Us)return s.COMPRESSED_RED_RGTC1_EXT;if(n===xa)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sa)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===po?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const ng=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ig=`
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

}`;class og{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const o=new tn,s=t.properties.get(o);s.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=o}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new an({vertexShader:ng,fragmentShader:ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new Hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sg extends _o{constructor(t,e){super();const n=this;let o=null,s=1,r=null,a="local-floor",c=1,d=null,l=null,u=null,h=null,f=null,g=null;const v=new og,m=e.getContextAttributes();let p=null,S=null;const M=[],_=[],T=new Pt;let w=null;const E=new rn;E.viewport=new we;const C=new rn;C.viewport=new we;const b=[E,C],x=new bh;let y=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let U=M[A];return U===void 0&&(U=new yr,M[A]=U),U.getTargetRaySpace()},this.getControllerGrip=function(A){let U=M[A];return U===void 0&&(U=new yr,M[A]=U),U.getGripSpace()},this.getHand=function(A){let U=M[A];return U===void 0&&(U=new yr,M[A]=U),U.getHandSpace()};function L(A){const U=_.indexOf(A.inputSource);if(U===-1)return;const q=M[U];q!==void 0&&(q.update(A.inputSource,A.frame,d||r),q.dispatchEvent({type:A.type,data:A.inputSource}))}function O(){o.removeEventListener("select",L),o.removeEventListener("selectstart",L),o.removeEventListener("selectend",L),o.removeEventListener("squeeze",L),o.removeEventListener("squeezestart",L),o.removeEventListener("squeezeend",L),o.removeEventListener("end",O),o.removeEventListener("inputsourceschange",X);for(let A=0;A<M.length;A++){const U=_[A];U!==null&&(_[A]=null,M[A].disconnect(U))}y=null,N=null,v.reset(),t.setRenderTarget(p),f=null,h=null,u=null,o=null,S=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){s=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){a=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||r},this.setReferenceSpace=function(A){d=A},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return o},this.setSession=async function(A){if(o=A,o!==null){if(p=t.getRenderTarget(),o.addEventListener("select",L),o.addEventListener("selectstart",L),o.addEventListener("selectend",L),o.addEventListener("squeeze",L),o.addEventListener("squeezestart",L),o.addEventListener("squeezeend",L),o.addEventListener("end",O),o.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,H=null,$=null;m.depth&&($=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=m.stencil?mo:ao,H=m.stencil?po:Di);const tt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:s};u=new XRWebGLBinding(o,e),h=u.createProjectionLayer(tt),o.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Wn(h.textureWidth,h.textureHeight,{format:pn,type:Gn,depthTexture:new tu(h.textureWidth,h.textureHeight,H,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(o,e,q),o.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Wn(f.framebufferWidth,f.framebufferHeight,{format:pn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),d=null,r=await o.requestReferenceSpace(a),V.setContext(o),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(A){for(let U=0;U<A.removed.length;U++){const q=A.removed[U],H=_.indexOf(q);H>=0&&(_[H]=null,M[H].disconnect(q))}for(let U=0;U<A.added.length;U++){const q=A.added[U];let H=_.indexOf(q);if(H===-1){for(let tt=0;tt<M.length;tt++)if(tt>=_.length){_.push(q),H=tt;break}else if(_[tt]===null){_[tt]=q,H=tt;break}if(H===-1)break}const $=M[H];$&&$.connect(q)}}const B=new R,k=new R;function F(A,U,q){B.setFromMatrixPosition(U.matrixWorld),k.setFromMatrixPosition(q.matrixWorld);const H=B.distanceTo(k),$=U.projectionMatrix.elements,tt=q.projectionMatrix.elements,j=$[14]/($[10]-1),Rt=$[14]/($[10]+1),Ct=($[9]+1)/$[5],mt=($[9]-1)/$[5],z=($[8]-1)/$[0],Ot=(tt[8]+1)/tt[0],St=j*z,Mt=j*Ot,wt=H/(-z+Ot),zt=wt*-z;if(U.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(zt),A.translateZ(wt),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),$[10]===-1)A.projectionMatrix.copy(U.projectionMatrix),A.projectionMatrixInverse.copy(U.projectionMatrixInverse);else{const bt=j+wt,D=Rt+wt,P=St-zt,K=Mt+(H-zt),Z=Ct*Rt/D*bt,st=mt*Rt/D*bt;A.projectionMatrix.makePerspective(P,K,Z,st,bt,D),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function W(A,U){U===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(U.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(o===null)return;let U=A.near,q=A.far;v.texture!==null&&(v.depthNear>0&&(U=v.depthNear),v.depthFar>0&&(q=v.depthFar)),x.near=C.near=E.near=U,x.far=C.far=E.far=q,(y!==x.near||N!==x.far)&&(o.updateRenderState({depthNear:x.near,depthFar:x.far}),y=x.near,N=x.far),E.layers.mask=A.layers.mask|2,C.layers.mask=A.layers.mask|4,x.layers.mask=E.layers.mask|C.layers.mask;const H=A.parent,$=x.cameras;W(x,H);for(let tt=0;tt<$.length;tt++)W($[tt],H);$.length===2?F(x,E,C):x.projectionMatrix.copy(E.projectionMatrix),Y(A,x,H)};function Y(A,U,q){q===null?A.matrix.copy(U.matrixWorld):(A.matrix.copy(q.matrixWorld),A.matrix.invert(),A.matrix.multiply(U.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(U.projectionMatrix),A.projectionMatrixInverse.copy(U.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=go*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(A){c=A,h!==null&&(h.fixedFoveation=A),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=A)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let et=null;function J(A,U){if(l=U.getViewerPose(d||r),g=U,l!==null){const q=l.views;f!==null&&(t.setRenderTargetFramebuffer(S,f.framebuffer),t.setRenderTarget(S));let H=!1;q.length!==x.cameras.length&&(x.cameras.length=0,H=!0);for(let j=0;j<q.length;j++){const Rt=q[j];let Ct=null;if(f!==null)Ct=f.getViewport(Rt);else{const z=u.getViewSubImage(h,Rt);Ct=z.viewport,j===0&&(t.setRenderTargetTextures(S,z.colorTexture,h.ignoreDepthValues?void 0:z.depthStencilTexture),t.setRenderTarget(S))}let mt=b[j];mt===void 0&&(mt=new rn,mt.layers.enable(j),mt.viewport=new we,b[j]=mt),mt.matrix.fromArray(Rt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Rt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),j===0&&(x.matrix.copy(mt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),H===!0&&x.cameras.push(mt)}const $=o.enabledFeatures;if($&&$.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&u){const j=u.getDepthInformation(q[0]);j&&j.isValid&&j.texture&&v.init(t,j,o.renderState)}}for(let q=0;q<M.length;q++){const H=_[q],$=M[q];H!==null&&$!==void 0&&$.update(H,U,d||r)}et&&et(A,U),U.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:U}),g=null}const V=new iu;V.setAnimationLoop(J),this.setAnimationLoop=function(A){et=A},this.dispose=function(){}}}const wi=new ze,rg=new Wt;function ag(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Zl(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function o(m,p,S,M,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),l(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,M):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===cn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===cn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),M=S.envMap,_=S.envMapRotation;M&&(m.envMap.value=M,wi.copy(_),wi.x*=-1,wi.y*=-1,wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(rg.makeRotationFromEuler(wi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===cn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:o}}function cg(i,t,e,n){let o={},s={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,M){const _=M.program;n.uniformBlockBinding(S,_)}function d(S,M){let _=o[S.id];_===void 0&&(g(S),_=l(S),o[S.id]=_,S.addEventListener("dispose",m));const T=M.program;n.updateUBOMapping(S,T);const w=t.render.frame;s[S.id]!==w&&(h(S),s[S.id]=w)}function l(S){const M=u();S.__bindingPointIndex=M;const _=i.createBuffer(),T=S.__size,w=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(S){const M=o[S.id],_=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,E=_.length;w<E;w++){const C=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,x=C.length;b<x;b++){const y=C[b];if(f(y,w,b,T)===!0){const N=y.__offset,L=Array.isArray(y.value)?y.value:[y.value];let O=0;for(let X=0;X<L.length;X++){const B=L[X],k=v(B);typeof B=="number"||typeof B=="boolean"?(y.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,N+O,y.__data)):B.isMatrix3?(y.__data[0]=B.elements[0],y.__data[1]=B.elements[1],y.__data[2]=B.elements[2],y.__data[3]=0,y.__data[4]=B.elements[3],y.__data[5]=B.elements[4],y.__data[6]=B.elements[5],y.__data[7]=0,y.__data[8]=B.elements[6],y.__data[9]=B.elements[7],y.__data[10]=B.elements[8],y.__data[11]=0):(B.toArray(y.__data,O),O+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(S,M,_,T){const w=S.value,E=M+"_"+_;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{const C=T[E];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return T[E]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function g(S){const M=S.uniforms;let _=0;const T=16;for(let E=0,C=M.length;E<C;E++){const b=Array.isArray(M[E])?M[E]:[M[E]];for(let x=0,y=b.length;x<y;x++){const N=b[x],L=Array.isArray(N.value)?N.value:[N.value];for(let O=0,X=L.length;O<X;O++){const B=L[O],k=v(B),F=_%T,W=F%k.boundary,Y=F+W;_+=W,Y!==0&&T-Y<k.storage&&(_+=T-Y),N.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=_,_+=k.storage}}}const w=_%T;return w>0&&(_+=T-w),S.__size=_,S.__cache={},this}function v(S){const M={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(M.boundary=4,M.storage=4):S.isVector2?(M.boundary=8,M.storage=8):S.isVector3||S.isColor?(M.boundary=16,M.storage=12):S.isVector4?(M.boundary=16,M.storage=16):S.isMatrix3?(M.boundary=48,M.storage=48):S.isMatrix4?(M.boundary=64,M.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),M}function m(S){const M=S.target;M.removeEventListener("dispose",m);const _=r.indexOf(M.__bindingPointIndex);r.splice(_,1),i.deleteBuffer(o[M.id]),delete o[M.id],delete s[M.id]}function p(){for(const S in o)i.deleteBuffer(o[S]);r=[],o={},s={}}return{bind:c,update:d,dispose:p}}class lg{constructor(t={}){const{canvas:e=yd(),context:n=null,depth:o=!0,stencil:s=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const S=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=te,this.toneMapping=Tn,this.toneMappingExposure=1;const _=this;let T=!1,w=0,E=0,C=null,b=-1,x=null;const y=new we,N=new we;let L=null;const O=new Kt(0);let X=0,B=e.width,k=e.height,F=1,W=null,Y=null;const et=new we(0,0,B,k),J=new we(0,0,B,k);let V=!1;const A=new Ya;let U=!1,q=!1;this.transmissionResolutionScale=1;const H=new Wt,$=new Wt,tt=new R,j=new we,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function mt(){return C===null?F:1}let z=n;function Ot(I,ot){return e.getContext(I,ot)}try{const I={alpha:!0,depth:o,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pa}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),z===null){const ot="webgl2";if(z=Ot(ot,I),z===null)throw Ot(ot)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let St,Mt,wt,zt,bt,D,P,K,Z,st,nt,xt,_t,At,Dt,pt,It,ct,ht,ut,Et,gt,Lt,G;function lt(){St=new xp(z),St.init(),gt=new eg(z,St),Mt=new hp(z,St,t,gt),wt=new Qm(z,St),Mt.reverseDepthBuffer&&h&&wt.buffers.depth.setReversed(!0),zt=new yp(z),bt=new km,D=new tg(z,St,wt,bt,Mt,gt,zt),P=new pp(_),K=new _p(_),Z=new Ah(z),Lt=new up(z,Z),st=new Mp(z,Z,zt,Lt),nt=new bp(z,st,Z,zt),ht=new wp(z,Mt,D),pt=new fp(bt),xt=new zm(_,P,K,St,Mt,Lt,pt),_t=new ag(_,bt),At=new Gm,Dt=new $m(St),ct=new lp(_,P,K,wt,nt,f,c),It=new Jm(_,nt,Mt),G=new cg(z,zt,Mt,wt),ut=new dp(z,St,zt),Et=new Sp(z,St,zt),zt.programs=xt.programs,_.capabilities=Mt,_.extensions=St,_.properties=bt,_.renderLists=At,_.shadowMap=It,_.state=wt,_.info=zt}lt();const Q=new sg(_,z);this.xr=Q,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const I=St.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=St.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(I){I!==void 0&&(F=I,this.setSize(B,k,!1))},this.getSize=function(I){return I.set(B,k)},this.setSize=function(I,ot,dt=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=I,k=ot,e.width=Math.floor(I*F),e.height=Math.floor(ot*F),dt===!0&&(e.style.width=I+"px",e.style.height=ot+"px"),this.setViewport(0,0,I,ot)},this.getDrawingBufferSize=function(I){return I.set(B*F,k*F).floor()},this.setDrawingBufferSize=function(I,ot,dt){B=I,k=ot,F=dt,e.width=Math.floor(I*dt),e.height=Math.floor(ot*dt),this.setViewport(0,0,I,ot)},this.getCurrentViewport=function(I){return I.copy(y)},this.getViewport=function(I){return I.copy(et)},this.setViewport=function(I,ot,dt,ft){I.isVector4?et.set(I.x,I.y,I.z,I.w):et.set(I,ot,dt,ft),wt.viewport(y.copy(et).multiplyScalar(F).round())},this.getScissor=function(I){return I.copy(J)},this.setScissor=function(I,ot,dt,ft){I.isVector4?J.set(I.x,I.y,I.z,I.w):J.set(I,ot,dt,ft),wt.scissor(N.copy(J).multiplyScalar(F).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(I){wt.setScissorTest(V=I)},this.setOpaqueSort=function(I){W=I},this.setTransparentSort=function(I){Y=I},this.getClearColor=function(I){return I.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor(...arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha(...arguments)},this.clear=function(I=!0,ot=!0,dt=!0){let ft=0;if(I){let rt=!1;if(C!==null){const Ut=C.texture.format;rt=Ut===Oa||Ut===Ba||Ut===Fa}if(rt){const Ut=C.texture.type,Ht=Ut===Gn||Ut===Di||Ut===Xo||Ut===po||Ut===Na||Ut===Ia,Gt=ct.getClearColor(),Vt=ct.getClearAlpha(),oe=Gt.r,se=Gt.g,Jt=Gt.b;Ht?(g[0]=oe,g[1]=se,g[2]=Jt,g[3]=Vt,z.clearBufferuiv(z.COLOR,0,g)):(v[0]=oe,v[1]=se,v[2]=Jt,v[3]=Vt,z.clearBufferiv(z.COLOR,0,v))}else ft|=z.COLOR_BUFFER_BIT}ot&&(ft|=z.DEPTH_BUFFER_BIT),dt&&(ft|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),ct.dispose(),At.dispose(),Dt.dispose(),bt.dispose(),P.dispose(),K.dispose(),nt.dispose(),Lt.dispose(),G.dispose(),xt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ye),Q.removeEventListener("sessionend",Xn),Rn.stop()};function at(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const I=zt.autoReset,ot=It.enabled,dt=It.autoUpdate,ft=It.needsUpdate,rt=It.type;lt(),zt.autoReset=I,It.enabled=ot,It.autoUpdate=dt,It.needsUpdate=ft,It.type=rt}function yt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Bt(I){const ot=I.target;ot.removeEventListener("dispose",Bt),qt(ot)}function qt(I){de(I),bt.remove(I)}function de(I){const ot=bt.get(I).programs;ot!==void 0&&(ot.forEach(function(dt){xt.releaseProgram(dt)}),I.isShaderMaterial&&xt.releaseShaderCache(I))}this.renderBufferDirect=function(I,ot,dt,ft,rt,Ut){ot===null&&(ot=Rt);const Ht=rt.isMesh&&rt.matrixWorld.determinant()<0,Gt=gu(I,ot,dt,ft,rt);wt.setMaterial(ft,Ht);let Vt=dt.index,oe=1;if(ft.wireframe===!0){if(Vt=st.getWireframeAttribute(dt),Vt===void 0)return;oe=2}const se=dt.drawRange,Jt=dt.attributes.position;let pe=se.start*oe,Se=(se.start+se.count)*oe;Ut!==null&&(pe=Math.max(pe,Ut.start*oe),Se=Math.min(Se,(Ut.start+Ut.count)*oe)),Vt!==null?(pe=Math.max(pe,0),Se=Math.min(Se,Vt.count)):Jt!=null&&(pe=Math.max(pe,0),Se=Math.min(Se,Jt.count));const Ue=Se-pe;if(Ue<0||Ue===1/0)return;Lt.setup(rt,ft,Gt,dt,Vt);let Ne,ve=ut;if(Vt!==null&&(Ne=Z.get(Vt),ve=Et,ve.setIndex(Ne)),rt.isMesh)ft.wireframe===!0?(wt.setLineWidth(ft.wireframeLinewidth*mt()),ve.setMode(z.LINES)):ve.setMode(z.TRIANGLES);else if(rt.isLine){let jt=ft.linewidth;jt===void 0&&(jt=1),wt.setLineWidth(jt*mt()),rt.isLineSegments?ve.setMode(z.LINES):rt.isLineLoop?ve.setMode(z.LINE_LOOP):ve.setMode(z.LINE_STRIP)}else rt.isPoints?ve.setMode(z.POINTS):rt.isSprite&&ve.setMode(z.TRIANGLES);if(rt.isBatchedMesh)if(rt._multiDrawInstances!==null)Ti("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ve.renderMultiDrawInstances(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount,rt._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))ve.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{const jt=rt._multiDrawStarts,qe=rt._multiDrawCounts,ye=rt._multiDrawCount,Cn=Vt?Z.get(Vt).bytesPerElement:1,Fi=bt.get(ft).currentProgram.getUniforms();for(let mn=0;mn<ye;mn++)Fi.setValue(z,"_gl_DrawID",mn),ve.render(jt[mn]/Cn,qe[mn])}else if(rt.isInstancedMesh)ve.renderInstances(pe,Ue,rt.count);else if(dt.isInstancedBufferGeometry){const jt=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,qe=Math.min(dt.instanceCount,jt);ve.renderInstances(pe,Ue,qe)}else ve.render(pe,Ue)};function Zt(I,ot,dt){I.transparent===!0&&I.side===je&&I.forceSinglePass===!1?(I.side=cn,I.needsUpdate=!0,Jo(I,ot,dt),I.side=ii,I.needsUpdate=!0,Jo(I,ot,dt),I.side=je):Jo(I,ot,dt)}this.compile=function(I,ot,dt=null){dt===null&&(dt=I),p=Dt.get(dt),p.init(ot),M.push(p),dt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(ot.layers)&&(p.pushLight(rt),rt.castShadow&&p.pushShadow(rt))}),I!==dt&&I.traverseVisible(function(rt){rt.isLight&&rt.layers.test(ot.layers)&&(p.pushLight(rt),rt.castShadow&&p.pushShadow(rt))}),p.setupLights();const ft=new Set;return I.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;const Ut=rt.material;if(Ut)if(Array.isArray(Ut))for(let Ht=0;Ht<Ut.length;Ht++){const Gt=Ut[Ht];Zt(Gt,dt,rt),ft.add(Gt)}else Zt(Ut,dt,rt),ft.add(Ut)}),p=M.pop(),ft},this.compileAsync=function(I,ot,dt=null){const ft=this.compile(I,ot,dt);return new Promise(rt=>{function Ut(){if(ft.forEach(function(Ht){bt.get(Ht).currentProgram.isReady()&&ft.delete(Ht)}),ft.size===0){rt(I);return}setTimeout(Ut,10)}St.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let ge=null;function Ce(I){ge&&ge(I)}function Ye(){Rn.stop()}function Xn(){Rn.start()}const Rn=new iu;Rn.setAnimationLoop(Ce),typeof self<"u"&&Rn.setContext(self),this.setAnimationLoop=function(I){ge=I,Q.setAnimationLoop(I),I===null?Rn.stop():Rn.start()},Q.addEventListener("sessionstart",Ye),Q.addEventListener("sessionend",Xn),this.render=function(I,ot){if(ot!==void 0&&ot.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ot.parent===null&&ot.matrixWorldAutoUpdate===!0&&ot.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(ot),ot=Q.getCamera()),I.isScene===!0&&I.onBeforeRender(_,I,ot,C),p=Dt.get(I,M.length),p.init(ot),M.push(p),$.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),A.setFromProjectionMatrix($),q=this.localClippingEnabled,U=pt.init(this.clippingPlanes,q),m=At.get(I,S.length),m.init(),S.push(m),Q.enabled===!0&&Q.isPresenting===!0){const Ut=_.xr.getDepthSensingMesh();Ut!==null&&gi(Ut,ot,-1/0,_.sortObjects)}gi(I,ot,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(W,Y),Ct=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ct&&ct.addToRenderList(m,I),this.info.render.frame++,U===!0&&pt.beginShadows();const dt=p.state.shadowsArray;It.render(dt,I,ot),U===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ft=m.opaque,rt=m.transmissive;if(p.setupLights(),ot.isArrayCamera){const Ut=ot.cameras;if(rt.length>0)for(let Ht=0,Gt=Ut.length;Ht<Gt;Ht++){const Vt=Ut[Ht];yo(ft,rt,I,Vt)}Ct&&ct.render(I);for(let Ht=0,Gt=Ut.length;Ht<Gt;Ht++){const Vt=Ut[Ht];Zo(m,I,Vt,Vt.viewport)}}else rt.length>0&&yo(ft,rt,I,ot),Ct&&ct.render(I),Zo(m,I,ot);C!==null&&E===0&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(_,I,ot),Lt.resetDefaultState(),b=-1,x=null,M.pop(),M.length>0?(p=M[M.length-1],U===!0&&pt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function gi(I,ot,dt,ft){if(I.visible===!1)return;if(I.layers.test(ot.layers)){if(I.isGroup)dt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(ot);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||A.intersectsSprite(I)){ft&&j.setFromMatrixPosition(I.matrixWorld).applyMatrix4($);const Ht=nt.update(I),Gt=I.material;Gt.visible&&m.push(I,Ht,Gt,dt,j.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||A.intersectsObject(I))){const Ht=nt.update(I),Gt=I.material;if(ft&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),j.copy(I.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),j.copy(Ht.boundingSphere.center)),j.applyMatrix4(I.matrixWorld).applyMatrix4($)),Array.isArray(Gt)){const Vt=Ht.groups;for(let oe=0,se=Vt.length;oe<se;oe++){const Jt=Vt[oe],pe=Gt[Jt.materialIndex];pe&&pe.visible&&m.push(I,Ht,pe,dt,j.z,Jt)}}else Gt.visible&&m.push(I,Ht,Gt,dt,j.z,null)}}const Ut=I.children;for(let Ht=0,Gt=Ut.length;Ht<Gt;Ht++)gi(Ut[Ht],ot,dt,ft)}function Zo(I,ot,dt,ft){const rt=I.opaque,Ut=I.transmissive,Ht=I.transparent;p.setupLightsView(dt),U===!0&&pt.setGlobalState(_.clippingPlanes,dt),ft&&wt.viewport(y.copy(ft)),rt.length>0&&Ko(rt,ot,dt),Ut.length>0&&Ko(Ut,ot,dt),Ht.length>0&&Ko(Ht,ot,dt),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function yo(I,ot,dt,ft){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ft.id]===void 0&&(p.state.transmissionRenderTarget[ft.id]=new Wn(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?xn:Gn,minFilter:Qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_e.workingColorSpace}));const Ut=p.state.transmissionRenderTarget[ft.id],Ht=ft.viewport||y;Ut.setSize(Ht.z*_.transmissionResolutionScale,Ht.w*_.transmissionResolutionScale);const Gt=_.getRenderTarget();_.setRenderTarget(Ut),_.getClearColor(O),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),Ct&&ct.render(dt);const Vt=_.toneMapping;_.toneMapping=Tn;const oe=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),p.setupLightsView(ft),U===!0&&pt.setGlobalState(_.clippingPlanes,ft),Ko(I,dt,ft),D.updateMultisampleRenderTarget(Ut),D.updateRenderTargetMipmap(Ut),St.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Jt=0,pe=ot.length;Jt<pe;Jt++){const Se=ot[Jt],Ue=Se.object,Ne=Se.geometry,ve=Se.material,jt=Se.group;if(ve.side===je&&Ue.layers.test(ft.layers)){const qe=ve.side;ve.side=cn,ve.needsUpdate=!0,tc(Ue,dt,ft,Ne,ve,jt),ve.side=qe,ve.needsUpdate=!0,se=!0}}se===!0&&(D.updateMultisampleRenderTarget(Ut),D.updateRenderTargetMipmap(Ut))}_.setRenderTarget(Gt),_.setClearColor(O,X),oe!==void 0&&(ft.viewport=oe),_.toneMapping=Vt}function Ko(I,ot,dt){const ft=ot.isScene===!0?ot.overrideMaterial:null;for(let rt=0,Ut=I.length;rt<Ut;rt++){const Ht=I[rt],Gt=Ht.object,Vt=Ht.geometry,oe=ft===null?Ht.material:ft,se=Ht.group;Gt.layers.test(dt.layers)&&tc(Gt,ot,dt,Vt,oe,se)}}function tc(I,ot,dt,ft,rt,Ut){I.onBeforeRender(_,ot,dt,ft,rt,Ut),I.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),rt.onBeforeRender(_,ot,dt,ft,I,Ut),rt.transparent===!0&&rt.side===je&&rt.forceSinglePass===!1?(rt.side=cn,rt.needsUpdate=!0,_.renderBufferDirect(dt,ot,ft,rt,I,Ut),rt.side=ii,rt.needsUpdate=!0,_.renderBufferDirect(dt,ot,ft,rt,I,Ut),rt.side=je):_.renderBufferDirect(dt,ot,ft,rt,I,Ut),I.onAfterRender(_,ot,dt,ft,rt,Ut)}function Jo(I,ot,dt){ot.isScene!==!0&&(ot=Rt);const ft=bt.get(I),rt=p.state.lights,Ut=p.state.shadowsArray,Ht=rt.state.version,Gt=xt.getParameters(I,rt.state,Ut,ot,dt),Vt=xt.getProgramCacheKey(Gt);let oe=ft.programs;ft.environment=I.isMeshStandardMaterial?ot.environment:null,ft.fog=ot.fog,ft.envMap=(I.isMeshStandardMaterial?K:P).get(I.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&I.envMap===null?ot.environmentRotation:I.envMapRotation,oe===void 0&&(I.addEventListener("dispose",Bt),oe=new Map,ft.programs=oe);let se=oe.get(Vt);if(se!==void 0){if(ft.currentProgram===se&&ft.lightsStateVersion===Ht)return nc(I,Gt),se}else Gt.uniforms=xt.getUniforms(I),I.onBeforeCompile(Gt,_),se=xt.acquireProgram(Gt,Vt),oe.set(Vt,se),ft.uniforms=Gt.uniforms;const Jt=ft.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Jt.clippingPlanes=pt.uniform),nc(I,Gt),ft.needsLights=_u(I),ft.lightsStateVersion=Ht,ft.needsLights&&(Jt.ambientLightColor.value=rt.state.ambient,Jt.lightProbe.value=rt.state.probe,Jt.directionalLights.value=rt.state.directional,Jt.directionalLightShadows.value=rt.state.directionalShadow,Jt.spotLights.value=rt.state.spot,Jt.spotLightShadows.value=rt.state.spotShadow,Jt.rectAreaLights.value=rt.state.rectArea,Jt.ltc_1.value=rt.state.rectAreaLTC1,Jt.ltc_2.value=rt.state.rectAreaLTC2,Jt.pointLights.value=rt.state.point,Jt.pointLightShadows.value=rt.state.pointShadow,Jt.hemisphereLights.value=rt.state.hemi,Jt.directionalShadowMap.value=rt.state.directionalShadowMap,Jt.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,Jt.spotShadowMap.value=rt.state.spotShadowMap,Jt.spotLightMatrix.value=rt.state.spotLightMatrix,Jt.spotLightMap.value=rt.state.spotLightMap,Jt.pointShadowMap.value=rt.state.pointShadowMap,Jt.pointShadowMatrix.value=rt.state.pointShadowMatrix),ft.currentProgram=se,ft.uniformsList=null,se}function ec(I){if(I.uniformsList===null){const ot=I.currentProgram.getUniforms();I.uniformsList=Bs.seqWithValue(ot.seq,I.uniforms)}return I.uniformsList}function nc(I,ot){const dt=bt.get(I);dt.outputColorSpace=ot.outputColorSpace,dt.batching=ot.batching,dt.batchingColor=ot.batchingColor,dt.instancing=ot.instancing,dt.instancingColor=ot.instancingColor,dt.instancingMorph=ot.instancingMorph,dt.skinning=ot.skinning,dt.morphTargets=ot.morphTargets,dt.morphNormals=ot.morphNormals,dt.morphColors=ot.morphColors,dt.morphTargetsCount=ot.morphTargetsCount,dt.numClippingPlanes=ot.numClippingPlanes,dt.numIntersection=ot.numClipIntersection,dt.vertexAlphas=ot.vertexAlphas,dt.vertexTangents=ot.vertexTangents,dt.toneMapping=ot.toneMapping}function gu(I,ot,dt,ft,rt){ot.isScene!==!0&&(ot=Rt),D.resetTextureUnits();const Ut=ot.fog,Ht=ft.isMeshStandardMaterial?ot.environment:null,Gt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Fn,Vt=(ft.isMeshStandardMaterial?K:P).get(ft.envMap||Ht),oe=ft.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,se=!!dt.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),Jt=!!dt.morphAttributes.position,pe=!!dt.morphAttributes.normal,Se=!!dt.morphAttributes.color;let Ue=Tn;ft.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Ue=_.toneMapping);const Ne=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,ve=Ne!==void 0?Ne.length:0,jt=bt.get(ft),qe=p.state.lights;if(U===!0&&(q===!0||I!==x)){const nn=I===x&&ft.id===b;pt.setState(ft,I,nn)}let ye=!1;ft.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==qe.state.version||jt.outputColorSpace!==Gt||rt.isBatchedMesh&&jt.batching===!1||!rt.isBatchedMesh&&jt.batching===!0||rt.isBatchedMesh&&jt.batchingColor===!0&&rt.colorTexture===null||rt.isBatchedMesh&&jt.batchingColor===!1&&rt.colorTexture!==null||rt.isInstancedMesh&&jt.instancing===!1||!rt.isInstancedMesh&&jt.instancing===!0||rt.isSkinnedMesh&&jt.skinning===!1||!rt.isSkinnedMesh&&jt.skinning===!0||rt.isInstancedMesh&&jt.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&jt.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&jt.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&jt.instancingMorph===!1&&rt.morphTexture!==null||jt.envMap!==Vt||ft.fog===!0&&jt.fog!==Ut||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==pt.numPlanes||jt.numIntersection!==pt.numIntersection)||jt.vertexAlphas!==oe||jt.vertexTangents!==se||jt.morphTargets!==Jt||jt.morphNormals!==pe||jt.morphColors!==Se||jt.toneMapping!==Ue||jt.morphTargetsCount!==ve)&&(ye=!0):(ye=!0,jt.__version=ft.version);let Cn=jt.currentProgram;ye===!0&&(Cn=Jo(ft,ot,rt));let Fi=!1,mn=!1,wo=!1;const Pe=Cn.getUniforms(),Mn=jt.uniforms;if(wt.useProgram(Cn.program)&&(Fi=!0,mn=!0,wo=!0),ft.id!==b&&(b=ft.id,mn=!0),Fi||x!==I){wt.buffers.depth.getReversed()?(H.copy(I.projectionMatrix),bd(H),Ed(H),Pe.setValue(z,"projectionMatrix",H)):Pe.setValue(z,"projectionMatrix",I.projectionMatrix),Pe.setValue(z,"viewMatrix",I.matrixWorldInverse);const un=Pe.map.cameraPosition;un!==void 0&&un.setValue(z,tt.setFromMatrixPosition(I.matrixWorld)),Mt.logarithmicDepthBuffer&&Pe.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Pe.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),x!==I&&(x=I,mn=!0,wo=!0)}if(rt.isSkinnedMesh){Pe.setOptional(z,rt,"bindMatrix"),Pe.setOptional(z,rt,"bindMatrixInverse");const nn=rt.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Pe.setValue(z,"boneTexture",nn.boneTexture,D))}rt.isBatchedMesh&&(Pe.setOptional(z,rt,"batchingTexture"),Pe.setValue(z,"batchingTexture",rt._matricesTexture,D),Pe.setOptional(z,rt,"batchingIdTexture"),Pe.setValue(z,"batchingIdTexture",rt._indirectTexture,D),Pe.setOptional(z,rt,"batchingColorTexture"),rt._colorsTexture!==null&&Pe.setValue(z,"batchingColorTexture",rt._colorsTexture,D));const Sn=dt.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&ht.update(rt,dt,Cn),(mn||jt.receiveShadow!==rt.receiveShadow)&&(jt.receiveShadow=rt.receiveShadow,Pe.setValue(z,"receiveShadow",rt.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(Mn.envMap.value=Vt,Mn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&ot.environment!==null&&(Mn.envMapIntensity.value=ot.environmentIntensity),mn&&(Pe.setValue(z,"toneMappingExposure",_.toneMappingExposure),jt.needsLights&&vu(Mn,wo),Ut&&ft.fog===!0&&_t.refreshFogUniforms(Mn,Ut),_t.refreshMaterialUniforms(Mn,ft,F,k,p.state.transmissionRenderTarget[I.id]),Bs.upload(z,ec(jt),Mn,D)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Bs.upload(z,ec(jt),Mn,D),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Pe.setValue(z,"center",rt.center),Pe.setValue(z,"modelViewMatrix",rt.modelViewMatrix),Pe.setValue(z,"normalMatrix",rt.normalMatrix),Pe.setValue(z,"modelMatrix",rt.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){const nn=ft.uniformsGroups;for(let un=0,tr=nn.length;un<tr;un++){const vi=nn[un];G.update(vi,Cn),G.bind(vi,Cn)}}return Cn}function vu(I,ot){I.ambientLightColor.needsUpdate=ot,I.lightProbe.needsUpdate=ot,I.directionalLights.needsUpdate=ot,I.directionalLightShadows.needsUpdate=ot,I.pointLights.needsUpdate=ot,I.pointLightShadows.needsUpdate=ot,I.spotLights.needsUpdate=ot,I.spotLightShadows.needsUpdate=ot,I.rectAreaLights.needsUpdate=ot,I.hemisphereLights.needsUpdate=ot}function _u(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,ot,dt){bt.get(I.texture).__webglTexture=ot,bt.get(I.depthTexture).__webglTexture=dt;const ft=bt.get(I);ft.__hasExternalTextures=!0,ft.__autoAllocateDepthBuffer=dt===void 0,ft.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,ot){const dt=bt.get(I);dt.__webglFramebuffer=ot,dt.__useDefaultFramebuffer=ot===void 0};const xu=z.createFramebuffer();this.setRenderTarget=function(I,ot=0,dt=0){C=I,w=ot,E=dt;let ft=!0,rt=null,Ut=!1,Ht=!1;if(I){const Vt=bt.get(I);if(Vt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(z.FRAMEBUFFER,null),ft=!1;else if(Vt.__webglFramebuffer===void 0)D.setupRenderTarget(I);else if(Vt.__hasExternalTextures)D.rebindTextures(I,bt.get(I.texture).__webglTexture,bt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Jt=I.depthTexture;if(Vt.__boundDepthTexture!==Jt){if(Jt!==null&&bt.has(Jt)&&(I.width!==Jt.image.width||I.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(I)}}const oe=I.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ht=!0);const se=bt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(se[ot])?rt=se[ot][dt]:rt=se[ot],Ut=!0):I.samples>0&&D.useMultisampledRTT(I)===!1?rt=bt.get(I).__webglMultisampledFramebuffer:Array.isArray(se)?rt=se[dt]:rt=se,y.copy(I.viewport),N.copy(I.scissor),L=I.scissorTest}else y.copy(et).multiplyScalar(F).floor(),N.copy(J).multiplyScalar(F).floor(),L=V;if(dt!==0&&(rt=xu),wt.bindFramebuffer(z.FRAMEBUFFER,rt)&&ft&&wt.drawBuffers(I,rt),wt.viewport(y),wt.scissor(N),wt.setScissorTest(L),Ut){const Vt=bt.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Vt.__webglTexture,dt)}else if(Ht){const Vt=bt.get(I.texture),oe=ot;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.__webglTexture,dt,oe)}else if(I!==null&&dt!==0){const Vt=bt.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Vt.__webglTexture,dt)}b=-1},this.readRenderTargetPixels=function(I,ot,dt,ft,rt,Ut,Ht){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ht!==void 0&&(Gt=Gt[Ht]),Gt){wt.bindFramebuffer(z.FRAMEBUFFER,Gt);try{const Vt=I.texture,oe=Vt.format,se=Vt.type;if(!Mt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ot>=0&&ot<=I.width-ft&&dt>=0&&dt<=I.height-rt&&z.readPixels(ot,dt,ft,rt,gt.convert(oe),gt.convert(se),Ut)}finally{const Vt=C!==null?bt.get(C).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(I,ot,dt,ft,rt,Ut,Ht){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=bt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ht!==void 0&&(Gt=Gt[Ht]),Gt){const Vt=I.texture,oe=Vt.format,se=Vt.type;if(!Mt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ot>=0&&ot<=I.width-ft&&dt>=0&&dt<=I.height-rt){wt.bindFramebuffer(z.FRAMEBUFFER,Gt);const Jt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Jt),z.bufferData(z.PIXEL_PACK_BUFFER,Ut.byteLength,z.STREAM_READ),z.readPixels(ot,dt,ft,rt,gt.convert(oe),gt.convert(se),0);const pe=C!==null?bt.get(C).__webglFramebuffer:null;wt.bindFramebuffer(z.FRAMEBUFFER,pe);const Se=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await wd(z,Se,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Jt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ut),z.deleteBuffer(Jt),z.deleteSync(Se),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,ot=null,dt=0){I.isTexture!==!0&&(Ti("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ot=arguments[0]||null,I=arguments[1]);const ft=Math.pow(2,-dt),rt=Math.floor(I.image.width*ft),Ut=Math.floor(I.image.height*ft),Ht=ot!==null?ot.x:0,Gt=ot!==null?ot.y:0;D.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,dt,0,0,Ht,Gt,rt,Ut),wt.unbindTexture()};const Mu=z.createFramebuffer(),Su=z.createFramebuffer();this.copyTextureToTexture=function(I,ot,dt=null,ft=null,rt=0,Ut=null){I.isTexture!==!0&&(Ti("WebGLRenderer: copyTextureToTexture function signature has changed."),ft=arguments[0]||null,I=arguments[1],ot=arguments[2],Ut=arguments[3]||0,dt=null),Ut===null&&(rt!==0?(Ti("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ut=rt,rt=0):Ut=0);let Ht,Gt,Vt,oe,se,Jt,pe,Se,Ue;const Ne=I.isCompressedTexture?I.mipmaps[Ut]:I.image;if(dt!==null)Ht=dt.max.x-dt.min.x,Gt=dt.max.y-dt.min.y,Vt=dt.isBox3?dt.max.z-dt.min.z:1,oe=dt.min.x,se=dt.min.y,Jt=dt.isBox3?dt.min.z:0;else{const Sn=Math.pow(2,-rt);Ht=Math.floor(Ne.width*Sn),Gt=Math.floor(Ne.height*Sn),I.isDataArrayTexture?Vt=Ne.depth:I.isData3DTexture?Vt=Math.floor(Ne.depth*Sn):Vt=1,oe=0,se=0,Jt=0}ft!==null?(pe=ft.x,Se=ft.y,Ue=ft.z):(pe=0,Se=0,Ue=0);const ve=gt.convert(ot.format),jt=gt.convert(ot.type);let qe;ot.isData3DTexture?(D.setTexture3D(ot,0),qe=z.TEXTURE_3D):ot.isDataArrayTexture||ot.isCompressedArrayTexture?(D.setTexture2DArray(ot,0),qe=z.TEXTURE_2D_ARRAY):(D.setTexture2D(ot,0),qe=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,ot.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ot.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,ot.unpackAlignment);const ye=z.getParameter(z.UNPACK_ROW_LENGTH),Cn=z.getParameter(z.UNPACK_IMAGE_HEIGHT),Fi=z.getParameter(z.UNPACK_SKIP_PIXELS),mn=z.getParameter(z.UNPACK_SKIP_ROWS),wo=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,Ne.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ne.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,oe),z.pixelStorei(z.UNPACK_SKIP_ROWS,se),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Jt);const Pe=I.isDataArrayTexture||I.isData3DTexture,Mn=ot.isDataArrayTexture||ot.isData3DTexture;if(I.isDepthTexture){const Sn=bt.get(I),nn=bt.get(ot),un=bt.get(Sn.__renderTarget),tr=bt.get(nn.__renderTarget);wt.bindFramebuffer(z.READ_FRAMEBUFFER,un.__webglFramebuffer),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,tr.__webglFramebuffer);for(let vi=0;vi<Vt;vi++)Pe&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.get(I).__webglTexture,rt,Jt+vi),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,bt.get(ot).__webglTexture,Ut,Ue+vi)),z.blitFramebuffer(oe,se,Ht,Gt,pe,Se,Ht,Gt,z.DEPTH_BUFFER_BIT,z.NEAREST);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(rt!==0||I.isRenderTargetTexture||bt.has(I)){const Sn=bt.get(I),nn=bt.get(ot);wt.bindFramebuffer(z.READ_FRAMEBUFFER,Mu),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Su);for(let un=0;un<Vt;un++)Pe?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Sn.__webglTexture,rt,Jt+un):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Sn.__webglTexture,rt),Mn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,Ut,Ue+un):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,Ut),rt!==0?z.blitFramebuffer(oe,se,Ht,Gt,pe,Se,Ht,Gt,z.COLOR_BUFFER_BIT,z.NEAREST):Mn?z.copyTexSubImage3D(qe,Ut,pe,Se,Ue+un,oe,se,Ht,Gt):z.copyTexSubImage2D(qe,Ut,pe,Se,oe,se,Ht,Gt);wt.bindFramebuffer(z.READ_FRAMEBUFFER,null),wt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Mn?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(qe,Ut,pe,Se,Ue,Ht,Gt,Vt,ve,jt,Ne.data):ot.isCompressedArrayTexture?z.compressedTexSubImage3D(qe,Ut,pe,Se,Ue,Ht,Gt,Vt,ve,Ne.data):z.texSubImage3D(qe,Ut,pe,Se,Ue,Ht,Gt,Vt,ve,jt,Ne):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ut,pe,Se,Ht,Gt,ve,jt,Ne.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ut,pe,Se,Ne.width,Ne.height,ve,Ne.data):z.texSubImage2D(z.TEXTURE_2D,Ut,pe,Se,Ht,Gt,ve,jt,Ne);z.pixelStorei(z.UNPACK_ROW_LENGTH,ye),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Cn),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Fi),z.pixelStorei(z.UNPACK_SKIP_ROWS,mn),z.pixelStorei(z.UNPACK_SKIP_IMAGES,wo),Ut===0&&ot.generateMipmaps&&z.generateMipmap(qe),wt.unbindTexture()},this.copyTextureToTexture3D=function(I,ot,dt=null,ft=null,rt=0){return I.isTexture!==!0&&(Ti("WebGLRenderer: copyTextureToTexture3D function signature has changed."),dt=arguments[0]||null,ft=arguments[1]||null,I=arguments[2],ot=arguments[3],rt=arguments[4]||0),Ti('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,ot,dt,ft,rt)},this.initRenderTarget=function(I){bt.get(I).__webglFramebuffer===void 0&&D.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?D.setTextureCube(I,0):I.isData3DTexture?D.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?D.setTexture2DArray(I,0):D.setTexture2D(I,0),wt.unbindTexture()},this.resetState=function(){w=0,E=0,C=null,wt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}function fe(i=1337){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function ae(i,t,e){return t+i()*(e-t)}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function Qe(i,t,e){const n=Yt((e-i)/(t-i),0,1);return n*n*(3-2*n)}const en={REFLECTION_PLANE_Y:.016,EYE_HEIGHT:1.56,SUN_DIR:new R(-.24,.145,-.96).normalize(),LAMP_WARM_HEX:16757596,WINDOW_WARM_HEX:16754253,PORCH_WARM_HEX:16759662,HEADLIGHT_HEX:16773332,FOG_COLOR_HEX:2765132,FOG_DENSITY:.0105};function ug(){return{lightAnchors:[],wireAnchors:[],wallZones:[],colliders:[],updateCallbacks:[]}}let Qs=8;function mi(i){return i<0?0:i>1?1:i}function Tt(i,t,e){const n=(e-i)/(t-i);return n<=0?0:n>=1?1:n*n*(3-2*n)}function Be(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d",{willReadFrequently:!0});return{canvas:e,ctx:n}}function Ve(i,{colorSpace:t=xe,wrapS:e=Oe,wrapT:n=Oe,anisotropy:o=Qs}={}){const s=new Xe(i);return s.colorSpace=t,s.wrapS=e,s.wrapT=n,s.anisotropy=o,s.generateMipmaps=!0,s.minFilter=Qn,s.magFilter=We,s.needsUpdate=!0,s}function Le(i,t){const{canvas:e,ctx:n}=Be(i,t),o=n.createImageData(i,t);return{canvas:e,ctx:n,img:o,data:o.data}}function De(i,t){return i.ctx.putImageData(i.img,0,0),Ve(i.canvas,t)}function cu(i,t,e,n){const o=Le(t,e),s=o.data,r=t*e;for(let a=0;a<r;a++){const c=i[a]*255,d=a*4;s[d]=c,s[d+1]=c,s[d+2]=c,s[d+3]=255}return De(o,{...n,colorSpace:xe})}function An(i,t,e,n,o,s){const{canvas:r,ctx:a}=Be(t,e),c=a.createImageData(t,e),d=c.data,l=t-1,u=e-1,h=(t&l)===0&&(e&u)===0;for(let f=0;f<e;f++){const g=o?h?f-1&u:(f-1+e)%e:Math.max(0,f-1),v=o?h?f+1&u:(f+1)%e:Math.min(e-1,f+1),m=g*t,p=f*t,S=v*t;for(let M=0;M<t;M++){const _=o?h?M-1&l:(M-1+t)%t:Math.max(0,M-1),T=o?h?M+1&l:(M+1)%t:Math.min(t-1,M+1),w=i[m+_],E=i[m+M],C=i[m+T],b=i[p+_],x=i[p+T],y=i[S+_],N=i[S+M],L=i[S+T],O=C+2*x+L-(w+2*b+y),X=y+2*N+L-(w+2*E+C),B=-O*n,k=X*n,F=1/Math.sqrt(B*B+k*k+1),W=(p+M)*4;d[W]=(B*F*.5+.5)*255,d[W+1]=(k*F*.5+.5)*255,d[W+2]=(F*.5+.5)*255,d[W+3]=255}}return a.putImageData(c,0,0),Ve(r,{...s,colorSpace:xe})}function dg(i,t,e,n,o,s,r){const a=new Float32Array(n*o),c=new Float32Array(n*o);for(let M=0;M<a.length;M++){const _=r()*Math.PI*2;a[M]=Math.cos(_),c[M]=Math.sin(_)}const d=new Int32Array(t),l=new Int32Array(t),u=new Float32Array(t),h=new Float32Array(t),f=new Float32Array(t);for(let M=0;M<t;M++){const _=M*n/t,T=Math.floor(_),w=T%n,E=_-T;d[M]=w,l[M]=(w+1)%n,u[M]=E,h[M]=E-1,f[M]=E*E*E*(E*(E*6-15)+10)}const g=new Int32Array(e),v=new Int32Array(e),m=new Float32Array(e),p=new Float32Array(e),S=new Float32Array(e);for(let M=0;M<e;M++){const _=M*o/e,T=Math.floor(_),w=T%o,E=_-T;g[M]=w,v[M]=(w+1)%o,m[M]=E,p[M]=E-1,S[M]=E*E*E*(E*(E*6-15)+10)}for(let M=0;M<e;M++){const _=g[M]*n,T=v[M]*n,w=m[M],E=p[M],C=S[M],b=M*t;for(let x=0;x<t;x++){const y=d[x],N=l[x],L=u[x],O=h[x],X=f[x],B=_+y,k=_+N,F=T+y,W=T+N,Y=a[B]*L+c[B]*w,et=a[k]*O+c[k]*w,J=a[F]*L+c[F]*E,V=a[W]*O+c[W]*E,A=Y+(et-Y)*X,U=J+(V-J)*X;i[b+x]+=s*(A+(U-A)*C)}}}function Ra(i,t,e){if(t===e)return i;const n=new Float32Array(e*e),o=t/e,s=t-1,r=(t&s)===0,a=new Int32Array(e),c=new Int32Array(e),d=new Float32Array(e);for(let l=0;l<e;l++){const u=l*o,h=u|0;a[l]=r?h&s:h%t,c[l]=r?h+1&s:(h+1)%t,d[l]=u-h}for(let l=0;l<e;l++){const u=l*o,h=u|0,f=r?h&s:h%t,g=r?h+1&s:(h+1)%t,v=u-h,m=f*t,p=g*t,S=l*e;for(let M=0;M<e;M++){const _=a[M],T=c[M],w=d[M],E=i[m+_],C=i[m+T],b=i[p+_],x=i[p+T],y=E+(C-E)*w,N=b+(x-b)*w;n[S+M]=y+(N-y)*v}}return n}function me(i,t,e,n=0){let o=1;for(let d=0;d<t.length;d++){const l=Math.max(t[d].px??t[d].p,t[d].py??t[d].p);l>o&&(o=l)}let s=i;n>0&&n<i?s=n:i>=512&&(o<=16?s=128:o<=64?s=256:i===1024&&o<=160&&(s=512));const r=new Float32Array(s*s);let a=0;for(let d=0;d<t.length;d++){const l=t[d],u=l.px??l.p,h=l.py??l.p;dg(r,s,s,u,h,l.amp,e),a+=l.amp*.62}const c=1/(a*2);for(let d=0;d<r.length;d++){const l=r[d]*c+.5;r[d]=l<0?0:l>1?1:l}return s===i?r:Ra(r,s,i)}function hg(i){const t=new Float32Array(65536);for(let e=0;e<t.length;e++)t[e]=i();return t}function ul(i,t,e,n,o,s){const r=t*t,a=new Float32Array(r),c=new Float32Array(r),d=new Float32Array(r);for(let h=0;h<t;h++)for(let f=0;f<t;f++){const g=h*t+f;a[g]=f+.14+s()*.72,c[g]=h+.14+s()*.72,d[g]=s()}const l=new Float32Array(i*i),u=t/i;for(let h=0;h<i;h++){const f=h*u,g=h*i;for(let v=0;v<i;v++){const m=g+v;let p=v*u+(e?(e[m]-.5)*o:0),S=f+(n?(n[m]-.5)*o:0);p<0?p+=t:p>=t&&(p-=t),S<0?S+=t:S>=t&&(S-=t);const M=p|0,_=S|0;let T=999,w=999;for(let E=-1;E<=1;E++){let C=_+E,b=0;C<0?(C+=t,b=-t):C>=t&&(C-=t,b=t);const x=C*t;for(let y=-1;y<=1;y++){let N=M+y,L=0;N<0?(N+=t,L=-t):N>=t&&(N-=t,L=t);const O=x+N,X=a[O]+L-p,B=c[O]+b-S,k=X*X+B*B;k<T?(w=T,T=k):k<w&&(w=k)}}l[m]=Math.sqrt(w)-Math.sqrt(T)}}return l}function fg(i,t,e,n,o,s){const r=t*t,a=new Float32Array(r),c=new Float32Array(r),d=new Float32Array(r);for(let h=0;h<t;h++)for(let f=0;f<t;f++){const g=h*t+f;a[g]=f+.14+s()*.72,c[g]=h+.14+s()*.72,d[g]=s()}const l=new Float32Array(i*i),u=t/i;for(let h=0;h<i;h++){const f=h*u,g=h*i;for(let v=0;v<i;v++){const m=g+v;let p=v*u+(e?(e[m]-.5)*o:0),S=f+(n?(n[m]-.5)*o:0);p<0?p+=t:p>=t&&(p-=t),S<0?S+=t:S>=t&&(S-=t);const M=p|0,_=S|0;let T=999,w=0;for(let E=-1;E<=1;E++){let C=_+E,b=0;C<0?(C+=t,b=-t):C>=t&&(C-=t,b=t);const x=C*t;for(let y=-1;y<=1;y++){let N=M+y,L=0;N<0?(N+=t,L=-t):N>=t&&(N-=t,L=t);const O=x+N,X=a[O]+L-p,B=c[O]+b-S,k=X*X+B*B;k<T&&(T=k,w=O)}}l[m]=d[w]}}return l}function lu(i,t,e,n,o,s){const r=i.getImageData(0,0,t,e),a=r.data,c=t*e,d=new Float32Array(c);for(let S=0;S<c;S++)d[S]=a[S*4+3]/255;const l=new Uint8Array(c*3),u=new Uint8Array(c*3),h=new Uint8Array(c),f=new Uint8Array(c);for(let S=0;S<c;S++){const M=S*4,_=S*3;a[M+3]>=24?(l[_]=a[M],l[_+1]=a[M+1],l[_+2]=a[M+2],h[S]=1):(l[_]=n,l[_+1]=o,l[_+2]=s,h[S]=0)}let g=l,v=u,m=h,p=f;for(let S=0;S<6;S++){v.set(g),p.set(m);for(let T=1;T<e-1;T++){const w=T*t;for(let E=1;E<t-1;E++){const C=w+E;if(m[C])continue;let b=0,x=0,y=0,N=0;if(m[C-1]){const L=(C-1)*3;b+=g[L],x+=g[L+1],y+=g[L+2],N++}if(m[C+1]){const L=(C+1)*3;b+=g[L],x+=g[L+1],y+=g[L+2],N++}if(m[C-t]){const L=(C-t)*3;b+=g[L],x+=g[L+1],y+=g[L+2],N++}if(m[C+t]){const L=(C+t)*3;b+=g[L],x+=g[L+1],y+=g[L+2],N++}if(N>0){const L=C*3;v[L]=Math.round(b/N),v[L+1]=Math.round(x/N),v[L+2]=Math.round(y/N),p[C]=1}}}const M=g;g=v,v=M;const _=m;m=p,p=_}for(let S=0;S<c;S++){const M=S*4,_=S*3;a[M]=g[_],a[M+1]=g[_+1],a[M+2]=g[_+2],a[M+3]=255}return i.putImageData(r,0,0),d}function pg(i,t){const o=fe(41021),s=me(512,[{p:3,amp:.55},{p:7,amp:.3},{p:13,amp:.15}],o),r=me(512,[{p:4,amp:.5},{p:9,amp:.3},{p:19,amp:.2}],o),a=me(512,[{p:5,amp:.55},{p:13,amp:.3},{p:29,amp:.15}],o,128),c=me(512,[{p:5,amp:.55},{p:13,amp:.3},{p:29,amp:.15}],o,128),d=me(512,[{px:3,py:1,amp:.7},{px:7,py:3,amp:.3}],o),l=me(1024,[{p:47,amp:.5},{p:97,amp:.35},{p:151,amp:.25}],o,512),u=Ra(ul(512,7,a,c,1.35,o),512,1024),h=Ra(ul(512,19,a,c,1.85,o),512,1024),f=me(1024,[{p:2,amp:.58},{p:5,amp:.28},{p:11,amp:.14}],o),g=Le(1024,1024),v=Le(1024,1024),m=Le(1024,1024),p=g.data,S=v.data,M=m.data,_=new Float32Array(1048576);for(let T=0;T<1024;T++){const w=T*1024,E=(T>>1)*512,C=(T&255)<<8,b=(T>>1&255)<<8;for(let x=0;x<1024;x++){const y=w+x,N=E+(x>>1),L=x/1024,O=t[C|x&255],X=t[b|(x>>1)+73&255],B=t[(T*2+19&255)<<8|x*2+113&255],k=L+(d[N]-.5)*.08,F=Math.abs(k-.27),W=Math.abs(k-.73),Y=Math.max(Tt(.18,.02,F),Tt(.18,.02,W)),et=Tt(.36,.72,r[N]),J=u[y]*7,V=h[y]*19,A=Tt(.105,.015,J),U=Tt(.24,.06,J)*Tt(.42,.65,s[N]),q=Tt(.15,.02,V)*et,H=mi(Math.max(A,q*.92)),$=(X-.5)*.055+(l[y]-.5)*.08,tt=f[y]*.78+Y*.14+(1-Tt(0,.28,J))*.1+$,j=Tt(.525,.585,tt),Rt=Tt(.41,.55,tt),Ct=(O-.5)*.34+(X-.5)*.24+(B-.5)*.16,mt=O>.9?(O-.9)*3.8:0,z=O<.14?(.14-O)*1.9:0;let Ot=60+(s[N]-.5)*16+Ct*34+mt*36-z*24,St=Ot+(B-.5)*7+mt*8,Mt=Ot+(X-.5)*4,wt=Ot+3+(.5-B)*6;const zt=1-Y*.14;if(St*=zt,Mt*=zt,wt*=zt,U>.01){const xt=U*(1-A*.5);St=St*(1-xt)+21*xt,Mt=Mt*(1-xt)+22*xt,wt=wt*(1-xt)+25*xt}if(H>.01){const xt=H*.85;St=St*(1-xt)+14*xt,Mt=Mt*(1-xt)+15*xt,wt=wt*(1-xt)+18*xt}const bt=1-Rt*.34-j*.18;St*=bt,Mt*=bt,wt*=bt+j*.02;const D=y*4;p[D]=St,p[D+1]=Mt,p[D+2]=wt,p[D+3]=255;const P=.55+(l[y]-.5)*.16+Ct*.18+U*.055-H*.42-Y*.04,K=.51+(s[N]-.5)*.008;_[y]=P*(1-j)+K*j;let Z=.8+(X-.5)*.15-Y*.24+H*.1-U*.44;Z=Z*(1-Rt*.62)+.18*Rt,Z=Z*(1-j)+(.04+(B-.5)*.02)*j;const st=(Z<.03?.03:Z>.94?.94:Z)*255;S[D]=st,S[D+1]=st,S[D+2]=st,S[D+3]=255;const nt=j*255;M[D]=nt,M[D+1]=nt,M[D+2]=nt,M[D+3]=255}}return{map:De(g,{colorSpace:te,anisotropy:i}),normalMap:An(_,1024,1024,1.35,!0,{anisotropy:i}),roughnessMap:De(v,{colorSpace:xe,anisotropy:i}),puddleMap:De(m,{colorSpace:xe,anisotropy:i})}}function mg(i,t){const o=fe(88317),s=me(512,[{p:4,amp:.5},{p:11,amp:.3},{p:23,amp:.2}],o),r=me(512,[{p:7,amp:.45},{p:19,amp:.35},{p:41,amp:.2}],o),a=me(512,[{p:6,amp:.5},{p:15,amp:.35},{p:31,amp:.15}],o),c=me(512,[{px:28,py:2,amp:.52},{px:64,py:5,amp:.32},{px:120,py:9,amp:.16}],o,256),d=4,l=8,u=1024/d,h=1024/l,f=new Float32Array(d*l),g=new Float32Array(d*l);for(let _=0;_<f.length;_++)f[_]=(o()-.5)*20,g[_]=(o()-.5)*8;const v=Le(1024,1024),m=Le(1024,1024),p=v.data,S=m.data,M=new Float32Array(1048576);for(let _=0;_<1024;_++){const T=_/1024,w=_*1024,E=(_&255)<<8,C=(_>>1&255)<<8,b=Math.min(l-1,Math.floor(_/h)),x=_-b*h,y=(b&1)*(u*.5),N=1-Tt(16,62,_),L=(_>>1)*512,O=Tt(.72,.99,T),X=Tt(.77,.96,T+(r[L]-.5)*.08),B=Math.exp(-T*2.6),k=1-O*.34;for(let F=0;F<1024;F++){const W=w+F,Y=L+(F>>1),et=t[E|F&255],J=t[C|(F>>1)+37&255],V=F+y&1023,A=V>>8&3,U=V&255,q=Math.min(U,u-U),H=Math.min(x,h-x),$=Math.min(q,H),tt=1-Tt(3.2,5.2,$),j=Tt(3.5,9.5,$),Rt=(s[Y]-.5)*4.5+(et-.5)*2.5,Ct=tt>.1?1:Tt(3.2,6.2,$+Rt*.4),mt=b*d+A,z=f[mt],Ot=g[mt],St=t[(_*3+11&255)<<8|F*3+53&255],Mt=St<.07?(.07-St)*8.5:0,wt=(et-.5)*22+(J-.5)*14+(s[Y]-.5)*20;let zt=113+z+wt-Mt*28,bt=zt+Ot*.6,D=zt+Ot*.2,P=zt-Ot*.5;if(tt>.01){const gt=96+(J-.5)*16;bt=bt*(1-tt)+(gt+3)*tt,D=D*(1-tt)+(gt+1)*tt,P=P*(1-tt)+(gt-4)*tt}const K=Tt(.48,.78,c[Y])*(.35+.65*B),Z=Tt(.2,.8,1-Math.min(1,q/16))*.28,st=K*.55+Z*B+N*.42,nt=st>.72?.72:st;bt=bt*(1-nt)+46*nt,D=D*(1-nt)+48*nt,P=P*(1-nt)+44*nt;const xt=Tt(.6,.8,a[Y])*Tt(.28,.55,T)*(1-Tt(.8,.96,T));if(xt>.01){const gt=xt*.48;bt=bt*(1-gt)+168*gt,D=D*(1-gt)+170*gt,P=P*(1-gt)+164*gt}bt*=k,D*=k,P*=k;const _t=Tt(.76,.96,T+(r[Y]-.5)*.12+tt*.06)*Tt(.32,.68,r[Y]+tt*.22),At=mi(Math.max(_t,X*.14));if(At>.01){const gt=42+(et-.5)*16+r[Y]*22,Lt=58+(J-.5)*18+r[Y]*28,G=22+(et-.5)*10;bt=bt*(1-At)+gt*At,D=D*(1-At)+Lt*At,P=P*(1-At)+G*At}const Dt=W*4;p[Dt]=bt,p[Dt+1]=D,p[Dt+2]=P,p[Dt+3]=255;const pt=.72+(s[Y]-.5)*.09+(et-.5)*.08-Mt*.22,It=.28+(J-.5)*.05,ct=It+(pt-It)*j*Ct;M[W]=ct+At*(.14+(et-.5)*.12);const ut=(.84+(J-.5)*.14+Mt*.08+tt*.04)*(1-O*.16)+At*.05,Et=(ut<.7?.7:ut>.96?.96:ut)*255;S[Dt]=Et,S[Dt+1]=Et,S[Dt+2]=Et,S[Dt+3]=255}}return{map:De(v,{colorSpace:te,wrapS:Oe,wrapT:Oe,anisotropy:i}),normalMap:An(M,1024,1024,1.45,!0,{wrapS:Oe,wrapT:Oe,anisotropy:i}),roughnessMap:De(m,{colorSpace:xe,wrapS:Oe,wrapT:Oe,anisotropy:i})}}function Ts(i,t,e,n){const r=fe(t),a=me(512,[{p:3,amp:.55},{p:7,amp:.3},{p:17,amp:.15}],r),c=me(512,[{p:43,amp:.55},{p:89,amp:.35},{p:149,amp:.25}],r,256),d=me(512,[{px:19,py:2,amp:.48},{px:43,py:4,amp:.34},{px:83,py:7,amp:.18}],r,256),l=me(512,[{px:5,py:2,amp:.65},{px:11,py:3,amp:.35}],r),u=new Float32Array(262144),h=3;for(let S=0;S<h;S++){let M=r()*512,_=r()*512;const T=(r()>.5?.55:2.55)+(r()-.5)*.35,w=150+Math.floor(r()*140);let E=Math.cos(T),C=Math.sin(T);for(let b=0;b<w;b++){E+=(r()-.5)*.22,C+=(r()-.5)*.22;const x=Math.hypot(E,C)||1;E/=x,C/=x,M=(M+E*1.4+512)%512,_=(_+C*1.4+512)%512;const y=Math.sin(b/w*Math.PI),N=Math.floor(M),L=Math.floor(_);for(let O=-1;O<=1;O++){const X=(L+O+512)%512;for(let B=-1;B<=1;B++){const k=(N+B+512)%512,F=Math.hypot(B,O);if(F<=1.35){const W=(1-F/1.45)*y,Y=X*512+k;W>u[Y]&&(u[Y]=W)}}}}}const f=Le(512,512),g=Le(512,512),v=f.data,m=g.data,p=new Float32Array(262144);for(let S=0;S<512;S++){const M=S/512,_=S*512,T=(S&255)<<8,w=(S>>1&255)<<8,E=.5+.5*Math.cos(M*Math.PI*2),C=Math.max(Tt(0,.14,M)*(1-Tt(.14,.65,M)),Tt(.45,.54,M)*(1-Tt(.54,.94,M))*.8);for(let b=0;b<512;b++){const x=_+b,y=n[T|b&255],N=n[w|(b>>1)+t&255],L=(c[x]-.5)*26+(y-.5)*20+(N-.5)*12,O=(a[x]-.5)*14;let X=i[0]+L+O,B=i[1]+L+O,k=i[2]+L+O;const F=Tt(.48,.78,d[x])*(.28+.72*C)*Tt(.28,.72,l[x]),W=F*.58+E*.14,Y=W>.64?.64:W;X=X*(1-Y)+52*Y,B=B*(1-Y)+50*Y,k=k*(1-Y)+46*Y;const et=u[x];if(et>.01){const U=et*.68;X=X*(1-U)+44*U,B=B*(1-U)+43*U,k=k*(1-U)+41*U}const J=x*4;v[J]=X,v[J+1]=B,v[J+2]=k,v[J+3]=255,p[x]=.55+(a[x]-.5)*.08+(c[x]-.5)*.24+(y-.5)*.1-et*.24;const V=.87+(N-.5)*.1-F*.05+et*.04,A=(V<.8?.8:V>.95?.95:V)*255;m[J]=A,m[J+1]=A,m[J+2]=A,m[J+3]=255}}return{map:De(f,{colorSpace:te,anisotropy:e}),normalMap:An(p,512,512,1.25,!0,{anisotropy:e}),roughnessMap:De(g,{colorSpace:xe,anisotropy:e})}}function dl(i,t,e,n){const r=fe(t),a=8,c=512/a,d=me(512,[{px:48,py:4,amp:.45},{px:96,py:8,amp:.35},{px:192,py:14,amp:.2}],r,256),l=me(512,[{px:12,py:2,amp:.55},{px:28,py:5,amp:.3},{px:56,py:11,amp:.15}],r),u=i?me(512,[{p:9,amp:.5},{p:21,amp:.35},{p:43,amp:.15}],r):null,h=new Float32Array(a),f=new Float32Array(a);for(let M=0;M<a;M++)h[M]=(r()-.5)*18,f[M]=r();const g=Le(512,512),v=Le(512,512),m=g.data,p=v.data,S=new Float32Array(262144);for(let M=0;M<512;M++){const _=M/512,T=M*512,w=(M&255)<<8,E=Tt(.62,.94,_)*(1-Tt(.96,1,_)*.5)+(1-Tt(0,.04,_))*.5,C=i?Tt(.75,.93,_+(u[T]-.5)*.08)*(1-Tt(.965,1,_)):0;for(let b=0;b<512;b++){const x=T+b,y=n[w|b&255],N=Math.floor(b/c),L=b-N*c,O=Math.min(L,c-L),X=1-Tt(1.4,3.2,O),B=Tt(1.8,5,O),k=(L/c*3.5+f[N]*6+l[x]*2.2)*Math.PI*2,F=.5+.5*Math.sin(k),W=d[x];let Y,et,J;if(i){const tt=74+h[N]+(W-.5)*24+(F-.5)*14+(y-.5)*10;Y=tt+12,et=tt*.84+4,J=tt*.68+1;const j=Tt(.56,.82,l[x])*(1-E*.7);Y=Y*(1-j*.45)+112*(j*.45),et=et*(1-j*.45)+105*(j*.45),J=J*(1-j*.45)+96*(j*.45)}else{const tt=44+h[N]+(W-.5)*26+(F-.5)*14+(y-.5)*8;Y=tt+14,et=tt*.72+4,J=tt*.52+1;const j=Tt(.54,.78,l[x])*Tt(.45,.75,W)*(1-E*.85);Y=Y*(1-j*.55)+96*(j*.55),et=et*(1-j*.55)+89*(j*.55),J=J*(1-j*.55)+82*(j*.55)}Y=Y*(1-X*.75)+14*(X*.75),et=et*(1-X*.75)+11*(X*.75),J=J*(1-X*.75)+9*(X*.75);const V=1-E*.42;if(Y*=V,et*=V,J*=V,C>.01){const tt=C*Tt(.36,.7,u[x]);Y=Y*(1-tt)+(44+(y-.5)*14)*tt,et=et*(1-tt)+(62+(y-.5)*18)*tt,J=J*(1-tt)+24*tt}const A=x*4;m[A]=Y,m[A+1]=et,m[A+2]=J,m[A+3]=255;const U=.66+(W-.5)*.16+(F-.5)*.08+(y-.5)*.04;S[x]=.18+(U-.18)*B;const H=(i?.8:.78)+(W-.5)*.16-E*.14+X*.08,$=(H<.65?.65:H>.92?.92:H)*255;p[A]=$,p[A+1]=$,p[A+2]=$,p[A+3]=255}}return{map:De(g,{colorSpace:te,anisotropy:e}),normalMap:An(S,512,512,1.35,!0,{anisotropy:e}),roughnessMap:De(v,{colorSpace:xe,anisotropy:e})}}function gg(i,t){const o=fe(55901),s=me(512,[{p:8,amp:.5},{p:21,amp:.32},{p:47,amp:.18}],o),r=me(512,[{p:11,amp:.5},{p:29,amp:.35},{p:61,amp:.15}],o),a=4,c=4,d=512/a,l=512/c,u=new Float32Array(a*c);for(let p=0;p<u.length;p++)u[p]=(o()-.5)*14;const h=Le(512,512),f=Le(512,512),g=h.data,v=f.data,m=new Float32Array(262144);for(let p=0;p<512;p++){const S=p*512,M=(p&255)<<8,_=Math.floor(p/l),T=(p-_*l)/l,w=T<.91?T/.91*.34:.34*(1-Tt(.91,.99,T)),E=Tt(0,.14,T),C=Tt(.84,.91,T)*(1-Tt(.91,.96,T));for(let b=0;b<512;b++){const x=S+b,y=t[M|b&255],N=Math.floor(b/d),L=(b-N*d)/d;let O,X=0,B=0;if(L<.56){const $=L/.56;O=.2-.19*Math.sin($*Math.PI),B=Math.sin($*Math.PI)}else if(L<.93){const $=(L-.56)/.37;O=.2+.44*Math.sin($*Math.PI*.88),X=Math.sin($*Math.PI*.88)}else O=.2+.16*(1-Tt(.93,.99,L));const k=Tt(.92,.99,L)*.5+(1-Tt(0,.06,L))*.4,F=u[_*a+N],W=(s[x]-.5)*14+(y-.5)*8;let Y=54+F+W+X*24-B*10+C*16;Y*=.38+.62*E,Y*=1-k*.55;let et=Y-1,J=Y+1,V=Y+6;const A=(B*.55+(1-E)*.75)*Tt(.45,.78,r[x]);if(A>.01){const $=A>1?.45:A*.45;et=et*(1-$)+52*$,J=J*(1-$)+56*$,V=V*(1-$)+42*$}const U=x*4;g[U]=et,g[U+1]=J,g[U+2]=V,g[U+3]=255,m[x]=O+w+(s[x]-.5)*.025;const q=.5-X*.22+B*.16+(1-E)*.22+(s[x]-.5)*.08+A*.12,H=(q<.24?.24:q>.78?.78:q)*255;v[U]=H,v[U+1]=H,v[U+2]=H,v[U+3]=255}}return{map:De(h,{colorSpace:te,anisotropy:i}),normalMap:An(m,512,512,2.35,!0,{anisotropy:i}),roughnessMap:De(f,{colorSpace:xe,anisotropy:i})}}function vg(i,t){const o=fe(77123),s=me(512,[{p:9,amp:.5},{p:23,amp:.3},{p:47,amp:.2}],o),r=fg(512,26,s,s,.6,o),a=me(512,[{px:24,py:3,amp:.5},{px:48,py:6,amp:.32},{px:96,py:12,amp:.18}],o,256),c=me(512,[{p:6,amp:.5},{p:15,amp:.35},{p:31,amp:.15}],o),d=16,l=512/d,u=128,h=384,f=Le(512,512),g=Le(512,512),v=f.data,m=g.data,p=new Float32Array(262144),S=new Float32Array(512),M=new Float32Array(512),_=new Float32Array(512);for(let T=0;T<512;T++){S[T]=Math.sin(T/512*d*Math.PI*2);const w=Math.abs(T%l-l*.25);_[T]=w,M[T]=1-Tt(2,5.5,w)}for(let T=0;T<512;T++){const w=T/512,E=T*512,C=(T&255)<<8,b=Math.min(Math.abs(T-u),Math.abs(T-h)),x=1-Tt(1.5,4.5,b),y=(T>u&&T<u+95?Math.exp(-(T-u)/36):0)+(T>h&&T<h+95?Math.exp(-(T-h)/36):0),N=Tt(.76,.94,w)*(1-Tt(.96,1,w)*.6),L=Math.min(Math.abs(T-(u-7)),Math.abs(T-(h-7))),O=L*L,X=(T>=u-6&&T<u+78?Math.exp(-(T-u+6)/28):0)+(T>=h-6&&T<h+78?Math.exp(-(T-h+6)/28):0),B=T>u&&T<h?-.04:.04;for(let k=0;k<512;k++){const F=E+k,W=t[C|k&255],Y=S[k],et=_[k],J=Math.sqrt(et*et+O),V=J<3.8?1-Tt(2.2,3.8,J):0,A=M[k],U=(r[F]-.5)*14+(s[F]-.5)*12;let q=97+U+Y*8+(W-.5)*8,H=108+U+Y*9+(W-.5)*8,$=117+U+Y*10+(W-.5)*8;const tt=mi(A*X*.85+y*Tt(.45,.72,a[F])*.75+N*Tt(.36,.68,c[F])+Tt(.68,.86,c[F])*.7);if(tt>.01){const mt=104+(W-.5)*28-c[F]*22,z=54+(W-.5)*16-c[F]*12,Ot=31+(W-.5)*10;q=q*(1-tt)+mt*tt,H=H*(1-tt)+z*tt,$=$*(1-tt)+Ot*tt}q*=1-x*.55,H*=1-x*.55,$*=1-x*.55,V>.01&&(q=q*(1-V)+128*V,H=H*(1-V)+124*V,$=$*(1-V)+118*V);const j=F*4;v[j]=q,v[j+1]=H,v[j+2]=$,v[j+3]=255,p[F]=.5+Y*.34+B-x*.14+V*.14-tt*.05+(W-.5)*.02;const Rt=.46+(r[F]-.5)*.12+tt*.4-V*.16,Ct=(Rt<.3?.3:Rt>.93?.93:Rt)*255;m[j]=Ct,m[j+1]=Ct,m[j+2]=Ct,m[j+3]=255}}return{map:De(f,{colorSpace:te,anisotropy:i}),normalMap:An(p,512,512,1.55,!0,{anisotropy:i}),roughnessMap:De(g,{colorSpace:xe,anisotropy:i})}}function _g(i,t){const o=fe(62044),s=me(512,[{p:4,amp:.5},{p:11,amp:.3},{p:25,amp:.2}],o),r=me(512,[{p:3,amp:.55},{p:7,amp:.3},{p:17,amp:.15}],o),a=me(512,[{p:13,amp:.5},{p:31,amp:.35},{p:59,amp:.15}],o),c=256,d=Le(512,512),l=Le(512,512),u=d.data,h=l.data,f=new Float32Array(262144);for(let g=0;g<512;g++){const v=g*512,m=(g&255)<<8,p=(g>>1&255)<<8,S=g%c,M=Math.min(S,c-S),_=1-Tt(2.5,5.5,M),T=Tt(3,9.5,M),w=Math.min(S,c-S);for(let E=0;E<512;E++){const C=v+E,b=t[m|E&255],x=t[p|(E>>1)+91&255],y=Math.min(E,511-E),N=1-Tt(4,10,y),L=Tt(5,15,y),O=(E-512*.5)*.45,X=Math.sqrt(O*O+w*w),B=1-Tt(10,14,X),k=mi(Math.max(_,N,B)),F=Tt(.42,.68,r[C]);let Y=88+((b-.5)*20+(x-.5)*14+(s[C]-.5)*18),et=Y+2,J=Y+1,V=Y-3;const A=1-F*.34;et*=A,J*=A,V*=A,et=et*(1-k*.72)+22*(k*.72),J=J*(1-k*.72)+22*(k*.72),V=V*(1-k*.72)+20*(k*.72);const U=(1-Tt(4,48,y))*Tt(.4,.7,a[C])+_*Tt(.45,.75,a[C])*.65,q=U>.92?.92:U<0?0:U;q>.01&&(et=et*(1-q)+(45+(b-.5)*14)*q,J=J*(1-q)+(62+(x-.5)*16)*q,V=V*(1-q)+25*q);const H=C*4;u[H]=et,u[H+1]=J,u[H+2]=V,u[H+3]=255;const $=.72+(s[C]-.5)*.08+(b-.5)*.06;f[C]=.14+($-.14)*Math.min(T,L)*(1-B*.85)+q*.06;const tt=.76-F*.24+(x-.5)*.1+k*.1+q*.08,j=(tt<.52?.52:tt>.86?.86:tt)*255;h[H]=j,h[H+1]=j,h[H+2]=j,h[H+3]=255}}return{map:De(d,{colorSpace:te,anisotropy:i}),normalMap:An(f,512,512,1.45,!0,{anisotropy:i}),roughnessMap:De(l,{colorSpace:xe,anisotropy:i})}}function xg(i,t){const o=fe(91204),s=me(512,[{p:7,amp:.5},{p:17,amp:.35},{p:37,amp:.15}],o),a=512/16,c=5.5,l=512/4,u=4.5,h=Le(512,512),f=Le(512,512),g=Le(512,512),v=h.data,m=f.data,p=g.data,S=new Float32Array(262144);for(let M=0;M<512;M++){const _=M*512,T=(M&255)<<8,w=M%l,E=Math.min(w,l-w),C=1-Tt(u-1,u+1,E);for(let b=0;b<512;b++){const x=_+b,y=t[T|b&255],N=Math.min(b,511-b),L=1-Tt(14,17,N),O=b%a,X=Math.min(O,a-O),B=1-Tt(c-.8,c+.9,X),k=1-Tt(0,c*.72,X),F=mi(Math.max(B,C,L)),W=mi(Tt(.36,.72,s[x])*.85+(1-k)*.35+C*.25-k*.35);let Y=46+(y-.5)*10,et=48+(y-.5)*10,J=52+(y-.5)*10;Y=Y*(1-W)+(98+(y-.5)*22)*W,et=et*(1-W)+(53+(y-.5)*12)*W,J=J*(1-W)+32*W;const V=Math.max(k*B,L*.55)*(1-W*.55);Y=Y*(1-V)+128*V,et=et*(1-V)+133*V,J=J*(1-V)+140*V;const A=Tt(.05,.85,F);Y*=.22+.78*A,et*=.22+.78*A,J*=.22+.78*A;const U=x*4;v[U]=Y,v[U+1]=et,v[U+2]=J,v[U+3]=255,S[x]=.05+B*(.68+k*.14)+C*.52+L*.76+(y-.5)*.03*F;const q=.55-V*.3+W*.34,H=(q<.24?.24:q>.9?.9:q)*255;m[U]=H,m[U+1]=H,m[U+2]=H,m[U+3]=255;const $=F*255;p[U]=$,p[U+1]=$,p[U+2]=$,p[U+3]=255}}return{map:De(h,{colorSpace:te,anisotropy:i}),normalMap:An(S,512,512,1.8,!0,{anisotropy:i}),roughnessMap:De(f,{colorSpace:xe,anisotropy:i}),alphaMap:De(g,{colorSpace:xe,anisotropy:i})}}function Mg(i,t){const o=fe(33409),s=me(512,[{p:5,amp:.5},{p:13,amp:.3},{p:29,amp:.2}],o),r=me(512,[{px:17,py:2,amp:.52},{px:39,py:4,amp:.32},{px:79,py:8,amp:.16}],o,256),a=me(512,[{p:11,amp:.5},{p:27,amp:.35},{p:55,amp:.15}],o),c=Le(512,512),d=Le(512,512),l=c.data,u=d.data,h=new Float32Array(262144);for(let f=0;f<512;f++){const g=f/512,v=f*512,m=(f&255)<<8,p=Math.min(f%256,256-f%256),S=1-Tt(1,3,p),M=Tt(.75,.94,g)*(1-Tt(.97,1,g)*.5);for(let _=0;_<512;_++){const T=v+_,w=t[m|_&255],E=Math.min(_%256,256-_%256),C=1-Tt(1.2,3.2,E),b=(w-.5)*18+(s[T]-.5)*18;let x=107+b,y=108+b,N=103+b;const L=Tt(.46,.78,r[T])*.48+M*.34;x=x*(1-L)+56*L,y=y*(1-L)+58*L,N=N*(1-L)+54*L;const O=Tt(.66,.84,a[T])*.55;O>.01&&(x=x*(1-O)+108*O,y=y*(1-O)+120*O,N=N*(1-O)+96*O);const X=Math.max(C,S*.65);x*=1-X*.24,y*=1-X*.24,N*=1-X*.24;const B=T*4;l[B]=x,l[B+1]=y,l[B+2]=N,l[B+3]=255,h[T]=.55+(s[T]-.5)*.1+(w-.5)*.08+C*.12-S*.08;const k=.86+(w-.5)*.1-L*.08,F=(k<.76?.76:k>.94?.94:k)*255;u[B]=F,u[B+1]=F,u[B+2]=F,u[B+3]=255}}return{map:De(c,{colorSpace:te,anisotropy:i}),normalMap:An(h,512,512,1.15,!0,{anisotropy:i}),roughnessMap:De(d,{colorSpace:xe,anisotropy:i})}}function Sg(i,t){const o=fe(19842),s=me(512,[{p:9,amp:.5},{p:25,amp:.35},{p:57,amp:.15}],o),r=Le(512,512),a=Le(512,512),c=r.data,d=a.data,l=new Float32Array(262144),u=512*.5,h=1/(512*.475);for(let f=0;f<512;f++){const g=f-u,v=g*g,m=f*512,p=(f&255)<<8;for(let S=0;S<512;S++){const M=m+S,_=t[p|S&255],T=S-u,w=Math.sqrt(T*T+v)*h;let E=0,C=0;if(w<=1.04){const k=Math.atan2(g,T),F=(k+Math.PI)*.15915494309189535,W=w>.91?Tt(.91,.94,w)*(1-Tt(1.01,1.04,w)):0,Y=w>.84&&w<.91?Tt(.84,.87,w)*(1-Tt(.89,.91,w)):0,et=w>.67&&w<.73?Tt(.67,.69,w)*(1-Tt(.71,.73,w)):0,J=w>.46&&w<.52?Tt(.46,.48,w)*(1-Tt(.5,.52,w)):0,V=w>.24&&w<.3?Tt(.24,.26,w)*(1-Tt(.28,.3,w)):0,A=w<.14?1-Tt(.11,.14,w):0;let U=0;if(w>.24&&w<.88){const j=Math.abs(Math.sin(k*4));U=(1-Tt(.04,.11,j))*Tt(.24,.28,w)*(1-Tt(.85,.88,w))}let q=0;if(w>.73&&w<.85){const j=Tt(.73,.75,w)*(1-Tt(.83,.85,w));q=Math.max(0,Math.sin(k*32))*j}let H=0;if(w>.52&&w<.68){const j=Tt(.52,.54,w)*(1-Tt(.66,.68,w));H=Math.max(0,Math.sin(k*24+Math.sin(w*68)*1.1))*Math.max(0,Math.cos(w*95))*j}let $=0;if(w>.3&&w<.47){const j=Tt(.3,.32,w)*(1-Tt(.45,.47,w));$=Math.max(0,Math.sin(k*16))*Math.max(0,Math.sin(w*82))*j}let tt=0;if(w>.14&&w<.24&&(tt=(1-Tt(.05,.08,Math.abs(Math.sin(k*2))))*Tt(.14,.16,w)*(1-Tt(.22,.24,w))),w>.86&&w<.97){const j=Math.min(Math.abs(F-.25),Math.abs(F-.75));C=(1-Tt(.015,.025,j))*Tt(.86,.88,w)*(1-Tt(.95,.97,w))}E=Math.max(W,Y,et,J,V,A,U,q,H,$,tt),E>1&&(E=1),E*=1-C}const b=Tt(.35,.8,E),x=mi(Tt(.38,.72,s[M])*(1-b*.78));let y=38+(s[M]-.5)*14+(_-.5)*10,N=37+(s[M]-.5)*14+(_-.5)*10,L=38+(s[M]-.5)*14+(_-.5)*10;y=y*(1-x*.65)+74*(x*.65),N=N*(1-x*.65)+42*(x*.65),L=L*(1-x*.65)+28*(x*.65),y=y*(1-b*.78)+(98+(_-.5)*14)*(b*.78),N=N*(1-b*.78)+(103+(_-.5)*14)*(b*.78),L=L*(1-b*.78)+(110+(_-.5)*14)*(b*.78),y*=1-C*.75,N*=1-C*.75,L*=1-C*.75;const O=M*4;c[O]=y,c[O+1]=N,c[O+2]=L,c[O+3]=255,l[M]=.25+E*.52-C*.22+(_-.5)*.04;const X=.76-b*.44+x*.14+C*.16,B=(X<.26?.26:X>.9?.9:X)*255;d[O]=B,d[O+1]=B,d[O+2]=B,d[O+3]=255}}return{map:De(r,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:i}),normalMap:An(l,512,512,1.9,!1,{wrapS:$t,wrapT:$t,anisotropy:i}),roughnessMap:De(a,{colorSpace:xe,wrapS:$t,wrapT:$t,anisotropy:i})}}function uu(i,t,e){i.fillStyle="#1f1d1b",i.fillRect(0,0,t,18),i.fillRect(0,t-20,t,20),i.fillRect(0,0,18,t),i.fillRect(t-18,0,18,t),i.strokeStyle="rgba(130, 124, 118, 0.22)",i.lineWidth=2,i.strokeRect(18,18,t-36,t-38);{i.save(),i.beginPath(),i.rect(t*.5,18,t*.5-18,t-38),i.clip(),i.fillStyle="rgba(12, 14, 18, 0.22)",i.fillRect(t*.5,18,t*.5-18,t-38),i.strokeStyle="rgba(15, 16, 18, 0.28)",i.lineWidth=1;for(let n=t*.5;n<t-18;n+=4)i.beginPath(),i.moveTo(n,18),i.lineTo(n,t-20),i.stroke();for(let n=18;n<t-20;n+=4)i.beginPath(),i.moveTo(t*.5,n),i.lineTo(t-18,n),i.stroke();i.restore()}i.fillStyle="#252220",i.fillRect(18,Math.round(t*.24),t-36,9),i.fillStyle="#191716",i.fillRect(t*.5-11,16,22,t-34),i.fillStyle="#2e2a27",i.fillRect(t*.5-7,16,6,t-34)}function yg(i,t){const n=fe(11402),{canvas:o,ctx:s}=Be(512,512),{canvas:r,ctx:a}=Be(512,512),c=(u,h)=>{const f=u.createRadialGradient(225.28,317.44,24,256,266.24,337.92);h?(f.addColorStop(0,"#ffd48a"),f.addColorStop(.45,"#ffaa47"),f.addColorStop(.85,"#c86a20"),f.addColorStop(1,"#783b14")):(f.addColorStop(0,"#ffe0a8"),f.addColorStop(.45,"#f2a44c"),f.addColorStop(.85,"#a85b22"),f.addColorStop(1,"#623519")),u.fillStyle=f,u.fillRect(0,0,512,512);for(let m=20;m<492;m+=26){const p=.06+n()*.08;u.fillStyle=`rgba(62, 26, 8, ${p.toFixed(3)})`,u.fillRect(m,18,12+n()*8,474)}u.fillStyle="rgba(42, 18, 6, 0.24)",u.fillRect(18,512*.78,476,512*.22);const g=u.getImageData(0,0,512,512),v=g.data;for(let m=0;m<512;m++){const p=(m>>1&255)<<8,S=m*512;for(let M=0;M<512;M++){const T=.9+t[p|M>>1&255]*.2,w=(S+M)*4;v[w]=v[w]*T,v[w+1]=v[w+1]*T,v[w+2]=v[w+2]*T}}u.putImageData(g,0,0)};c(s,!1),c(a,!0),uu(s,512),a.fillStyle="rgba(0, 0, 0, 0.26)",a.fillRect(512*.5,18,512*.5-18,474),a.fillStyle="#000000",a.fillRect(0,0,512,18),a.fillRect(0,492,512,20),a.fillRect(0,0,18,512),a.fillRect(494,0,18,512),a.fillRect(18,Math.round(512*.24),476,9),a.fillRect(512*.5-11,16,22,478);const{canvas:d,ctx:l}=Be(512,512);return l.fillStyle="rgb(42, 42, 42)",l.fillRect(0,0,512,512),l.fillStyle="rgb(74, 74, 74)",l.fillRect(512*.5,18,512*.5-18,474),l.fillStyle="rgb(158, 158, 158)",l.fillRect(0,0,512,18),l.fillRect(0,492,512,20),l.fillRect(0,0,18,512),l.fillRect(494,0,18,512),l.fillRect(18,Math.round(512*.24),476,9),l.fillRect(512*.5-11,16,22,478),{map:Ve(o,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:i}),emissiveMap:Ve(r,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:i}),roughnessMap:Ve(d,{colorSpace:xe,wrapS:$t,wrapT:$t,anisotropy:i})}}function wg(i){const{canvas:e,ctx:n}=Be(512,512),o=n.createLinearGradient(0,0,0,512);o.addColorStop(0,"#161b25"),o.addColorStop(.55,"#1d2431"),o.addColorStop(1,"#12151d"),n.fillStyle=o,n.fillRect(0,0,512,512),n.fillStyle="rgba(10, 12, 16, 0.35)";for(let a=24;a<512*.46;a+=28)n.fillRect(a,18,13,474);uu(n,512);const{canvas:s,ctx:r}=Be(512,512);return r.fillStyle="rgb(20, 20, 20)",r.fillRect(0,0,512,512),r.fillStyle="rgb(52, 52, 52)",r.fillRect(512*.5,18,512*.5-18,474),r.fillStyle="rgb(166, 166, 166)",r.fillRect(0,0,512,18),r.fillRect(0,492,512,20),r.fillRect(0,0,18,512),r.fillRect(494,0,18,512),r.fillRect(18,Math.round(512*.24),476,9),r.fillRect(512*.5-11,16,22,478),{map:Ve(e,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:i}),roughnessMap:Ve(s,{colorSpace:xe,wrapS:$t,wrapT:$t,anisotropy:i})}}function bg(i,t){const{canvas:n,ctx:o}=Be(512,512),{canvas:s,ctx:r}=Be(512,512),{ctx:a}=Be(512,512),{canvas:c,ctx:d}=Be(512,512),l=Math.round(512*.69),u=(E,C)=>{const b=E.createRadialGradient(256,143.36,30,256,194.56,286.72);C?(b.addColorStop(0,"#ffd894"),b.addColorStop(.45,"#ffb154"),b.addColorStop(.85,"#d17023"),b.addColorStop(1,"#823f15")):(b.addColorStop(0,"#ffe2ad"),b.addColorStop(.45,"#f2a44c"),b.addColorStop(.85,"#b86222"),b.addColorStop(1,"#723c18")),E.fillStyle=b,E.fillRect(0,0,512,l+6),E.fillStyle="rgba(65, 28, 8, 0.22)",E.fillRect(512*.34,42,16,l-42),E.fillRect(512*.66,65,22,l-65)};u(o,!1),u(r,!0),r.fillStyle="#000000",r.fillRect(0,l,512,512-l),a.fillStyle="rgb(42, 42, 42)",a.fillRect(0,0,512,l),d.fillStyle="rgb(44, 44, 44)",d.fillRect(0,0,512,l);const h=(E,C,b,x,y,N,L)=>{o.fillStyle=y,o.fillRect(E,C,b,x),r.fillStyle="#000000",r.fillRect(E,C,b,x),a.fillStyle=`rgb(${N},${N},${N})`,a.fillRect(E,C,b,x),d.fillStyle=`rgb(${L},${L},${L})`,d.fillRect(E,C,b,x)};h(0,l,512,512-l,"#2e2016",148,168);const f=36,g=512*.5-f-18,v=l+26,m=512-l-46;for(let E=0;E<2;E++){const C=E===0?f:274;h(C-5,v-5,g+10,m+10,"#1f150e",175,174),h(C,v,g,m,"#36251a",96,160),h(C+14,v+12,g-28,m-24,"#291c13",124,166),h(C+20,v+18,g-40,m-36,"#3d2a1d",112,158),o.strokeStyle="#241810",o.lineWidth=4,o.beginPath(),o.ellipse(C+g*.5,v+m*.5,g*.24,m*.26,0,0,Math.PI*2),o.stroke(),a.strokeStyle="rgb(155, 155, 155)",a.lineWidth=4,a.beginPath(),a.ellipse(C+g*.5,v+m*.5,g*.24,m*.26,0,0,Math.PI*2),a.stroke()}const p=9;for(let E=0;E<2;E++){const C=E===0?22:264,x=(E===0?512*.5-8:490)-C;for(let y=1;y<=p;y++){const N=Math.round(C+y/(p+1)*x-4);h(N,14,8,l-12,"#3d2a1d",194,158),o.fillStyle="rgba(255, 180, 95, 0.12)",o.fillRect(N,14,2,l-12)}}h(12,Math.round(512*.14),488,10,"#362418",206,162),h(12,Math.round(512*.36),488,10,"#362418",206,162),h(12,Math.round(512*.54),488,10,"#362418",206,162),h(10,l-8,492,20,"#302016",220,164),h(0,0,18,512,"#2a1c13",240,172),h(494,0,18,512,"#2a1c13",240,172),h(0,0,512,16,"#281a12",242,172),h(0,498,512,14,"#241810",238,178),h(18,16,12,482,"#3b281c",222,164),h(482,16,12,482,"#3b281c",222,164),h(512*.5-12,16,24,482,"#342318",228,164);const S=o.getImageData(0,0,512,512),M=a.getImageData(0,0,512,512),_=S.data,T=M.data,w=new Float32Array(512*512);for(let E=0;E<512;E++){const C=(E&255)<<8,b=E*512,x=Qe(512*.88,512,E);for(let y=0;y<512;y++){const N=b+y,L=N*4,O=t[C|y&255],X=t[(E>>3&255)<<8|y*2&255],B=T[L]/255;if(B>.3){const k=.88+X*.24-x*.14;_[L]=_[L]*k,_[L+1]=_[L+1]*k,_[L+2]=_[L+2]*k,w[N]=B+(X-.5)*.04}else{const k=.92+O*.16;_[L]=_[L]*k,_[L+1]=_[L+1]*k,_[L+2]=_[L+2]*k,w[N]=B+(O-.5)*.02}}}return o.putImageData(S,0,0),{map:Ve(n,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:i}),emissiveMap:Ve(s,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:i}),normalMap:An(w,512,512,1.5,!1,{wrapS:$t,wrapT:$t,anisotropy:i}),roughnessMap:Ve(c,{colorSpace:xe,wrapS:$t,wrapT:$t,anisotropy:i})}}function Eg(i,t){const n=fe(66510),{canvas:o,ctx:s}=Be(512,512),{ctx:r}=Be(512,512),{canvas:a,ctx:c}=Be(512,512),d=me(512,[{p:8,amp:.5},{p:19,amp:.35},{p:41,amp:.15}],n),l=me(512,[{px:16,py:3,amp:.55},{px:38,py:7,amp:.3},{px:76,py:13,amp:.15}],n,256);s.fillStyle="rgb(166, 164, 156)",s.fillRect(0,0,512,512),r.fillStyle="rgb(176, 176, 176)",r.fillRect(0,0,512,512),c.fillStyle="rgb(168, 168, 168)",c.fillRect(0,0,512,512),s.fillStyle="#7e7c74",s.fillRect(0,0,512,20),s.fillStyle="#54514a",s.fillRect(0,20,512,5),r.fillStyle="rgb(206, 206, 206)",r.fillRect(0,0,512,20),r.fillStyle="rgb(98, 98, 98)",r.fillRect(0,20,512,5);const u=172,h=266,f=136,g=26,v=48,m=292,p=426;s.fillStyle="#85837b",s.beginPath(),s.roundRect(g,v,m,p,26),s.fill(),r.fillStyle="rgb(142, 142, 142)",r.beginPath(),r.roundRect(g,v,m,p,26),r.fill(),s.save(),s.beginPath(),s.arc(u,h,f,0,Math.PI*2),s.fillStyle="#0d0f12",s.fill(),s.clip(),s.fillStyle="#1b1f26";for(let y=0;y<3;y++)s.save(),s.translate(u,h),s.rotate(.45+y*Math.PI*2/3),s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(42,-55,115,-45,128,12),s.bezierCurveTo(105,42,48,36,0,12),s.closePath(),s.fill(),s.restore();s.fillStyle="#252930",s.beginPath(),s.arc(u,h,28,0,Math.PI*2),s.fill(),s.restore(),r.fillStyle="rgb(20, 20, 20)",r.beginPath(),r.arc(u,h,f,0,Math.PI*2),r.fill(),c.fillStyle="rgb(208, 208, 208)",c.beginPath(),c.arc(u,h,f,0,Math.PI*2),c.fill(),s.save(),r.save(),c.save(),s.beginPath(),s.roundRect(g+6,v+6,m-12,p-12,22),s.clip(),r.beginPath(),r.roundRect(g+6,v+6,m-12,p-12,22),r.clip(),c.beginPath(),c.roundRect(g+6,v+6,m-12,p-12,22),c.clip();for(let y=v+12;y<v+p-8;y+=11)s.fillStyle="#aeaba1",s.fillRect(g,y,m,2),s.fillStyle="#8c8980",s.fillRect(g,y+2,m,3),s.fillStyle="#44413c",s.fillRect(g,y+5,m,1),r.fillStyle="rgb(198, 198, 198)",r.fillRect(g,y,m,5),c.fillStyle="rgb(172, 172, 172)",c.fillRect(g,y,m,5);for(const y of[g+84,g+206])s.fillStyle="#969389",s.fillRect(y,v,7,p),r.fillStyle="rgb(208, 208, 208)",r.fillRect(y,v,7,p),c.fillStyle="rgb(166, 166, 166)",c.fillRect(y,v,7,p);s.restore(),r.restore(),c.restore();const S=338;s.fillStyle="#45423c",s.fillRect(S,24,4,488),r.fillStyle="rgb(88, 88, 88)",r.fillRect(S,24,4,488),s.fillStyle="#b4b1a6",s.fillRect(386,114,78,24),s.strokeStyle="#6f6c64",s.lineWidth=2,s.strokeRect(386,114,78,24),s.fillStyle="#4e555e",s.fillRect(396,122,58,7),r.fillStyle="rgb(196, 196, 196)",r.fillRect(386,114,78,24),s.fillStyle="#7c7870",s.beginPath(),s.roundRect(392,312,66,26,6),s.fill(),r.fillStyle="rgb(112, 112, 112)",r.beginPath(),r.roundRect(392,312,66,26,6),r.fill();const M=[[354,42],[492,42],[354,480],[492,480],[16,480]];for(const[y,N]of M)s.fillStyle="#68594c",s.beginPath(),s.arc(y,N,5,0,Math.PI*2),s.fill(),r.fillStyle="rgb(196, 196, 196)",r.beginPath(),r.arc(y,N,5,0,Math.PI*2),r.fill();const _=s.getImageData(0,0,512,512),T=r.getImageData(0,0,512,512),w=c.getImageData(0,0,512,512),E=_.data,C=T.data,b=w.data,x=new Float32Array(512*512);for(let y=0;y<512;y++){const N=y/512,L=y*512,O=(y&255)<<8,X=1-Tt(.01,.24,N),B=Tt(.76,.99,N);for(let k=0;k<512;k++){const F=L+k,W=F*4,Y=t[O|k&255],et=C[W]/255;let J=E[W],V=E[W+1],A=E[W+2],U=b[W]/255;const q=et>.35?1:.15,$=(Tt(.4,.74,l[F])*(.34+.66*(1-N*.85))*.54+B*.48)*q,tt=$>.72?.72:$;J=J*(1-tt)+64*tt,V=V*(1-tt)+61*tt,A=A*(1-tt)+55*tt;const j=Math.max(1-Tt(0,.08,k/512),Tt(.92,1,k/512)),Rt=1-Tt(0,14,Math.abs(k-S)),Ct=X*1.15+B*.5+j*.34+Rt*.32,mt=mi(Tt(.36,.68,d[F]+Ct*.46)*Ct*q);if(mt>.01){const St=112+(Y-.5)*36-d[F]*26,Mt=55+(Y-.5)*20-d[F]*14,wt=28+(Y-.5)*10;J=J*(1-mt)+St*mt,V=V*(1-mt)+Mt*mt,A=A*(1-mt)+wt*mt,.8+mt*.14>U&&(U=.8+mt*.14)}const z=(Y-.5)*10;E[W]=J+z,E[W+1]=V+z,E[W+2]=A+z;const Ot=(U+(Y-.5)*.06)*255;b[W]=Ot,b[W+1]=Ot,b[W+2]=Ot,x[F]=et-mt*.08+(Y-.5)*.012}}return s.putImageData(_,0,0),c.putImageData(w,0,0),{map:Ve(o,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:i}),normalMap:An(x,512,512,1.55,!1,{wrapS:$t,wrapT:$t,anisotropy:i}),roughnessMap:Ve(a,{colorSpace:xe,wrapS:$t,wrapT:$t,anisotropy:i})}}function Tg(i){const e=fe(99210),{canvas:n,ctx:o}=Be(512,512),{canvas:s,ctx:r}=Be(512,512);o.clearRect(0,0,512,512),o.fillStyle="rgba(18, 34, 16, 0)",o.fillRect(0,0,512,512),r.fillStyle="rgb(174, 174, 174)",r.fillRect(0,0,512,512);const a=[[256,360,-Math.PI*.5,1.04],[186,336,-Math.PI*.66,.96],[326,334,-Math.PI*.34,.96],[122,286,-Math.PI*.78,.9],[390,282,-Math.PI*.22,.9],[256,272,-Math.PI*.5,1.04],[174,240,-Math.PI*.62,.96],[338,238,-Math.PI*.38,.96],[124,198,-Math.PI*.72,.86],[388,196,-Math.PI*.28,.86],[214,170,-Math.PI*.58,.92],[298,168,-Math.PI*.42,.92],[256,134,-Math.PI*.5,.88],[256,208,-Math.PI*.5,.96]];o.lineCap="round";for(let u=0;u<a.length;u++){const[h,f]=a[u];o.strokeStyle=u%2===0?"#2b1f16":"#211710",o.lineWidth=u===0?12:7,o.beginPath(),o.moveTo(256,432),o.quadraticCurveTo((256+h)*.5+(e()-.5)*24,(432+f)*.5,h,f),o.stroke(),r.strokeStyle="rgb(212, 212, 212)",r.lineWidth=u===0?12:7,r.beginPath(),r.moveTo(256,432),r.quadraticCurveTo((256+h)*.5,(432+f)*.5,h,f),r.stroke()}const c=["#142917","#172e19","#1b351b","#142615"],d=["#1f3e20","#244422","#2a4a24","#1d391e"];for(let u=0;u<a.length;u++){const[h,f,g,v]=a[u],m=34,p=f<255;for(let S=0;S<m;S++){const M=(S/(m-1)-.5)*Math.PI*1.62+(e()-.5)*.16,_=g+M,T=(54+e()*38)*v,w=h+(e()-.5)*18,E=f+(e()-.5)*14;for(let C=-1;C<=1;C+=2){const b=_+C*(.045+e()*.055),x=(e()-.5)*11,y=w+Math.cos(b)*T,N=E+Math.sin(b)*T,L=Yt(y,18,494),O=Yt(N,18,494),X=(w+L)*.5-Math.sin(b)*x,B=(E+O)*.5+Math.cos(b)*x,k=p&&e()>.32?d:c;o.strokeStyle=k[Math.floor(e()*k.length)],o.lineWidth=2.6+e()*1.3,o.beginPath(),o.moveTo(w,E),o.quadraticCurveTo(X,B,L,O),o.stroke();const F=Math.round((.6+e()*.16)*255);r.strokeStyle=`rgb(${F},${F},${F})`,r.lineWidth=3,r.beginPath(),r.moveTo(w,E),r.quadraticCurveTo(X,B,L,O),r.stroke()}o.fillStyle="#36291b",o.beginPath(),o.arc(w,E,2.4,0,Math.PI*2),o.fill()}}const l=lu(o,512,512,18,34,16);for(let u=0;u<l.length;u++)l[u]=Tt(.14,.48,l[u]);return{map:Ve(n,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:i}),alphaMap:cu(l,512,512,{wrapS:$t,wrapT:$t,anisotropy:i}),roughnessMap:Ve(s,{colorSpace:xe,wrapS:$t,wrapT:$t,anisotropy:i})}}function Ag(i){const e=fe(48105),{canvas:n,ctx:o}=Be(512,512),{canvas:s,ctx:r}=Be(512,512);o.clearRect(0,0,512,512),o.fillStyle="rgba(18, 34, 16, 0)",o.fillRect(0,0,512,512),r.fillStyle="rgb(164, 164, 164)",r.fillRect(0,0,512,512);const a=[["#142612","#1c3419"],["#172d14","#223d1d"],["#1c3419","#264421"],["#203b1c","#2b4d25"],["#264421","#32562a"]],c=[[256,445,256,115],[256,410,130,185],[256,410,382,185],[256,330,155,135],[256,330,355,135],[256,260,110,265],[256,260,400,265]];o.lineCap="round";for(const[u,h,f,g]of c)o.strokeStyle="#292017",o.lineWidth=5,o.beginPath(),o.moveTo(u,h),o.quadraticCurveTo((u+f)*.5,(h+g)*.5+18,f,g),o.stroke(),r.strokeStyle="rgb(208, 208, 208)",r.lineWidth=5,r.beginPath(),r.moveTo(u,h),r.quadraticCurveTo((u+f)*.5,(h+g)*.5+18,f,g),r.stroke();const d=(u,h,f,g,v,m,p)=>{const S=Yt(u,108,404),M=Yt(h,108,404),_=w=>{w.save(),w.translate(S,M),w.rotate(f),w.beginPath(),w.moveTo(0,0),w.bezierCurveTo(g*.25,-v,g*.72,-v*.78,g,0),w.bezierCurveTo(g*.72,v*.78,g*.25,v,0,0),w.closePath()};_(o);const T=o.createLinearGradient(0,-v,g,v);T.addColorStop(0,m[0]),T.addColorStop(.55,m[1]),T.addColorStop(1,m[0]),o.fillStyle=T,o.fill(),o.strokeStyle="#101f0e",o.lineWidth=1.4,o.stroke(),o.strokeStyle="rgba(18, 36, 15, 0.68)",o.lineWidth=1.6,o.beginPath(),o.moveTo(3,0),o.lineTo(g*.9,0),o.stroke(),o.strokeStyle="rgba(20, 40, 17, 0.52)",o.lineWidth=1;for(let w=.22;w<=.75;w+=.18){const E=g*w,C=v*(1-Math.abs(w-.45)*1.1)*.65;o.beginPath(),o.moveTo(E,0),o.quadraticCurveTo(E+g*.08,-C*.5,E+g*.14,-C),o.moveTo(E,0),o.quadraticCurveTo(E+g*.08,C*.5,E+g*.14,C),o.stroke()}o.restore(),_(r),r.fillStyle=`rgb(${p},${p},${p})`,r.fill(),r.strokeStyle="rgb(176, 176, 176)",r.lineWidth=2,r.beginPath(),r.moveTo(3,0),r.lineTo(g*.88,0),r.stroke(),r.restore()};for(let u=0;u<2;u++){const h=u===0?20:24;for(let f=0;f<h;f++){const g=f/h,v=26+e()*118,m=-Math.PI*.96+g*Math.PI*.92+(e()-.5)*.38,p=256+Math.cos(m)*v*1.1,S=285+Math.sin(m)*v*1.05,M=m+(e()-.5)*.68,_=54+e()*46,T=_*(.29+e()*.1),w=a[u===0?Math.floor(e()*2):2+Math.floor(e()*3)],E=Math.round((.54+e()*.2)*255);d(p,S,M,_,T,w,E)}}const l=lu(o,512,512,18,34,16);for(let u=0;u<l.length;u++)l[u]=Tt(.18,.52,l[u]);return{map:Ve(n,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:i}),alphaMap:cu(l,512,512,{wrapS:$t,wrapT:$t,anisotropy:i}),roughnessMap:Ve(s,{colorSpace:xe,wrapS:$t,wrapT:$t,anisotropy:i})}}function Rg(i){const t=i&&i.capabilities&&typeof i.capabilities.getMaxAnisotropy=="function"?Math.min(8,i.capabilities.getMaxAnisotropy()):8;Qs=t;const e=hg(fe(104729));return{asphalt:pg(t,e),blockWall:mg(t,e),mortar_warm:Ts([144,136,124],21001,t,e),mortar_gray:Ts([120,123,128],21002,t,e),mortar_ochre:Ts([140,126,103],21003,t,e),mortar_sage:Ts([113,121,114],21004,t,e),wood_dark:dl(!1,31001,t,e),wood_fence:dl(!0,31002,t,e),kawara:gg(t,e),galvanized:vg(t,e),concrete_gutter:_g(t,e),metal_grate:xg(t,e),concrete_pole:Mg(t,e),manhole:Sg(t,e),window_lit:yg(t,e),window_dark:wg(t),lattice_door_lit:bg(t,e),ac_grille:Eg(t,e),pine_needles:Tg(t),broadleaf:Ag(t)}}function Cg(i="三丁目 14-8"){const{canvas:n,ctx:o}=Be(256,512);let s=5381;for(let v=0;v<i.length;v++)s=(s<<5)+s+i.charCodeAt(v)|0;const r=fe(s>>>0),a=(s&1)===0,c=o.createLinearGradient(0,0,256,512);a?(c.addColorStop(0,"#185942"),c.addColorStop(.55,"#144c38"),c.addColorStop(1,"#0f3c2c")):(c.addColorStop(0,"#184b7a"),c.addColorStop(.55,"#143f69"),c.addColorStop(1,"#0f3154")),o.fillStyle=c,o.fillRect(0,0,256,512),o.strokeStyle="#ece9df",o.lineWidth=7,o.beginPath(),o.roundRect(16,16,224,480,12),o.stroke();const d=String(i).trim().split(/\s+/),l=d[0]||"",u=d.slice(1).join(" ");o.fillStyle="#f2efe6",o.textAlign="center",o.textBaseline="middle";const h='"Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", "Noto Sans JP", sans-serif';if(u){const v=Array.from(l),m=64,p=290,S=Yt(Math.floor((p-m)/Math.max(1,v.length)*.82),34,62);o.font=`700 ${S}px ${h}`;const M=(p-m)/Math.max(1,v.length);for(let T=0;T<v.length;T++){const w=m+M*(T+.5);o.fillStyle="rgba(0,0,0,0.28)",o.fillText(v[T],256*.5+2,w+2),o.fillStyle="#f2efe6",o.fillText(v[T],256*.5,w)}o.fillStyle="rgba(236, 233, 223, 0.72)",o.fillRect(48,308,160,4);const _=u.split(/[-ー−]/);_.length===2?(o.font=`800 64px ${h}`,o.fillText(_[0],256*.5,360),o.fillRect(256*.5-24,396,48,6),o.fillText(_[1],256*.5,438)):(o.font=`800 54px ${h}`,o.fillText(u,256*.5,396))}else{const v=Array.from(l),m=Yt(Math.floor(380/Math.max(1,v.length)*.8),32,60);o.font=`700 ${m}px ${h}`;const p=360/Math.max(1,v.length);for(let S=0;S<v.length;S++)o.fillText(v[S],256*.5,76+p*(S+.5))}const f=o.createLinearGradient(0,0,0,512);f.addColorStop(0,"rgba(30, 26, 20, 0.28)"),f.addColorStop(.22,"rgba(30, 26, 20, 0.05)"),f.addColorStop(.85,"rgba(24, 22, 18, 0.04)"),f.addColorStop(1,"rgba(24, 22, 18, 0.34)"),o.fillStyle=f,o.fillRect(0,0,256,512);const g=[[10,10,22],[246,14,18],[12,502,26],[244,500,24],[256*.5,28,12],[256*.5,484,13]];for(const[v,m,p]of g)for(let S=0;S<6;S++){const M=v+(r()-.5)*p,_=m+(r()-.5)*p,T=3+r()*(p*.45);o.fillStyle=S%2===0?"rgba(92, 43, 21, 0.82)":"rgba(54, 26, 15, 0.88)",o.beginPath(),o.ellipse(M,_,T,T*(.6+r()*.7),r()*Math.PI,0,Math.PI*2),o.fill()}for(const[v,m]of[[256*.5,34],[256*.5,478]])o.fillStyle="#291c14",o.beginPath(),o.arc(v,m,8.5,0,Math.PI*2),o.fill(),o.fillStyle="#6c5a4b",o.beginPath(),o.arc(v,m,6,0,Math.PI*2),o.fill(),o.strokeStyle="#1f1610",o.lineWidth=2,o.beginPath(),o.moveTo(v-4,m-1),o.lineTo(v+4,m+1),o.stroke();return Ve(n,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:Qs})}function Pg(i="佐藤"){const{canvas:n,ctx:o}=Be(128,256);let s=2166136261;for(let v=0;v<i.length;v++)s^=i.charCodeAt(v),s=Math.imul(s,16777619);const r=fe(s>>>0),a=o.createLinearGradient(0,0,128,256);a.addColorStop(0,"#a6804f"),a.addColorStop(.45,"#b68f5c"),a.addColorStop(1,"#8f6b3e"),o.fillStyle=a,o.fillRect(0,0,128,256);for(let v=2;v<126;v+=2){const m=.04+r()*.09;o.strokeStyle=r()>.45?`rgba(74, 48, 22, ${m.toFixed(3)})`:`rgba(218, 186, 138, ${m.toFixed(3)})`,o.lineWidth=1+r()*1.2,o.beginPath(),o.moveTo(v,0),o.bezierCurveTo(v+(r()-.5)*4,256*.33,v+(r()-.5)*4,256*.66,v+(r()-.5)*3,256),o.stroke()}o.strokeStyle="rgba(42, 26, 12, 0.55)",o.lineWidth=6,o.strokeRect(3,3,122,250),o.strokeStyle="rgba(232, 206, 168, 0.25)",o.lineWidth=2,o.strokeRect(7,7,114,242);const c=o.createLinearGradient(0,0,0,256);c.addColorStop(0,"rgba(35, 22, 10, 0.30)"),c.addColorStop(.25,"rgba(35, 22, 10, 0.0)"),c.addColorStop(.85,"rgba(35, 22, 10, 0.0)"),c.addColorStop(1,"rgba(35, 22, 10, 0.22)"),o.fillStyle=c,o.fillRect(0,0,128,256);const d=Array.from(String(i).trim()||"佐藤"),l=34,h=256-l-30,f=Yt(Math.floor(h/Math.max(1,d.length)*.78),26,54);o.fillStyle="#18130f",o.textAlign="center",o.textBaseline="middle",o.font=`700 ${f}px "Yu Mincho", "Hiragino Mincho ProN", "MS PMincho", "Noto Serif JP", serif`;const g=h/Math.max(1,d.length);for(let v=0;v<d.length;v++)o.fillText(d[v],128*.5,l+g*(v+.5));for(const v of[15,241])o.fillStyle="#4a3a26",o.beginPath(),o.arc(128*.5,v,3,0,Math.PI*2),o.fill();return Ve(n,{colorSpace:te,wrapS:$t,wrapT:$t,anisotropy:Qs})}const Lg=`
varying vec3 vLocalDir;

void main() {
  vLocalDir = position;
  vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 );
  gl_Position = projectionMatrix * mvPosition;
}
`,Dg=`
uniform float uTime;
uniform vec3 uSunDir;

varying vec3 vLocalDir;

const float R_EARTH = 220.0;
const float CLOUD_MIN_H = 1.25;
const float CLOUD_MAX_H = 4.95;

float hash31( vec3 p ) {
  p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) );
  p += dot( p, p.yxz + 33.33 );
  return fract( ( p.x + p.y ) * p.z );
}

float noise3( vec3 x ) {
  vec3 i = floor( x );
  vec3 f = fract( x );
  f = f * f * ( 3.0 - 2.0 * f );

  float n000 = hash31( i + vec3( 0.0, 0.0, 0.0 ) );
  float n100 = hash31( i + vec3( 1.0, 0.0, 0.0 ) );
  float n010 = hash31( i + vec3( 0.0, 1.0, 0.0 ) );
  float n110 = hash31( i + vec3( 1.0, 1.0, 0.0 ) );
  float n001 = hash31( i + vec3( 0.0, 0.0, 1.0 ) );
  float n101 = hash31( i + vec3( 1.0, 0.0, 1.0 ) );
  float n011 = hash31( i + vec3( 0.0, 1.0, 1.0 ) );
  float n111 = hash31( i + vec3( 1.0, 1.0, 1.0 ) );

  float nx00 = mix( n000, n100, f.x );
  float nx10 = mix( n010, n110, f.x );
  float nx01 = mix( n001, n101, f.x );
  float nx11 = mix( n011, n111, f.x );

  return mix( mix( nx00, nx10, f.y ), mix( nx01, nx11, f.y ), f.z );
}

// 5-octave 3D billow/cauliflower fBm (curled ridges with sharp valleys)
float billowFbm5( vec3 p ) {
  float sum = 0.0;
  float amp = 0.50;
  float norm = 0.0;
  vec3 q = p;
  for ( int i = 0; i < 5; i ++ ) {
    float n = noise3( q );
    float b = 1.0 - abs( n * 2.0 - 1.0 );
    b = b * sqrt( b );
    sum += amp * b;
    norm += amp;
    q = vec3(
      q.x * 1.60 - q.z * 1.22 + 11.3,
      q.y * 2.03 + q.x * 0.39 + 7.1,
      q.z * 1.60 + q.x * 1.22 + 19.7
    );
    amp *= 0.50;
  }
  return sum / norm;
}

float billowFbm2( vec3 p ) {
  float n0 = noise3( p );
  float b0 = 1.0 - abs( n0 * 2.0 - 1.0 );
  vec3 q = vec3(
    p.x * 1.60 - p.z * 1.22 + 11.3,
    p.y * 2.03 + p.x * 0.39 + 7.1,
    p.z * 1.60 + p.x * 1.22 + 19.7
  );
  float n1 = noise3( q );
  float b1 = 1.0 - abs( n1 * 2.0 - 1.0 );
  return 0.66 * ( b0 * sqrt( b0 ) ) + 0.34 * ( b1 * sqrt( b1 ) );
}

float hgPhase( float cosTheta, float g ) {
  float g2 = g * g;
  float denom = max( 1.0 + g2 - 2.0 * g * cosTheta, 0.05 );
  return ( 1.0 - g2 ) / ( 4.0 * 3.14159265 * denom * sqrt( denom ) );
}

// Analytical spherical-shell intersection distance t(h) in km from ground origin
float rayShellDist( float rdY, float h ) {
  float b = R_EARTH * rdY;
  float c = 2.0 * R_EARTH * h + h * h;
  return -b + sqrt( max( b * b + c, 0.0 ) );
}

// Domain-warped volumetric anvil/tower envelope (zero spherical SDF circles!)
float cloudEnvelope( vec3 worldPosKm, float hNorm, out vec3 warpedPos, out float isHeroMask ) {
  vec3 dir = normalize( worldPosKm );

  // Fast coarse gate so empty side/upper sky skips noise evaluations cleanly
  if ( dir.z > 0.16 && ( hNorm < 0.14 || hNorm > 0.52 ) ) {
    warpedPos = worldPosKm;
    isHeroMask = 0.0;
    return 0.0;
  }

  // Heavy 3D domain warp breaks any macro boundary into organic convective lobes
  float distKm = length( worldPosKm );
  float warpScale = 0.65 + 0.12 * distKm;
  vec3 drift = vec3( uTime * 0.014, uTime * 0.0018, uTime * 0.005 );
  vec3 pMacro = ( worldPosKm + drift * 0.6 ) * 0.38 + vec3( 1.7, 0.4, 2.9 );
  vec3 warpMacro = vec3(
    noise3( pMacro ) - 0.5,
    noise3( pMacro + vec3( 5.2, 1.3, 2.8 ) ) - 0.5,
    noise3( pMacro + vec3( 1.9, 6.7, 4.1 ) ) - 0.5
  );
  vec3 pCurl = ( worldPosKm + drift ) * 0.92 + warpMacro * 1.15;
  vec3 warpCurl = vec3(
    noise3( pCurl + vec3( 3.1, 7.4, 0.8 ) ) - 0.5,
    noise3( pCurl + vec3( 8.3, 2.1, 5.5 ) ) - 0.5,
    noise3( pCurl + vec3( 2.4, 4.9, 9.2 ) ) - 0.5
  );
  warpedPos = worldPosKm + ( warpMacro * 1.45 + warpCurl * 0.60 ) * warpScale + drift;

  vec3 wDir = normalize( warpedPos );
  float az = wDir.x / max( -wDir.z, 0.24 );
  float el = wDir.y;

  // Sweeping billowing cumulonimbus towers framing the alley sky window (-Z)
  float forwardMask = smoothstep( 0.12, -0.32, dir.z );
  // Main towering right-center cauliflower turret (like ref_alley_wide)
  float azSpine = mix( 0.04, 0.16, smoothstep( 0.08, 0.85, hNorm ) );
  float sigmaAz = mix( 0.25, 0.22, hNorm ) + 0.14 * smoothstep( 0.48, 0.86, hNorm );
  float dTowerAz = ( az - azSpine ) / sigmaAz;
  float towerColumn = exp( -dTowerAz * dTowerAz * 1.35 );

  // Secondary billowing cumulus dome on upper-left behind the utility pole
  float dLeftAz = ( az + 0.24 ) / 0.28;
  float dLeftEl = ( el - 0.28 ) / 0.19;
  float leftBank = 0.92 * exp( -( dLeftAz * dLeftAz + dLeftEl * dLeftEl ) * 1.25 );

  // Lower warm horizon cumulus shelf
  float dHorizonAz = ( az - 0.02 ) / 0.58;
  float dHorizonEl = ( el - 0.14 ) / 0.11;
  float horizonShelf = 0.76 * exp( -( dHorizonAz * dHorizonAz + dHorizonEl * dHorizonEl ) * 1.35 );

  float heroShape = max( towerColumn, max( leftBank, horizonShelf ) ) * forwardMask;
  float heroHeightGate = smoothstep( 0.03, 0.16, hNorm ) * ( 1.0 - smoothstep( 0.64, 0.96, hNorm ) );
  float heroEnv = heroShape * heroHeightGate;

  // Sparse broken twilight cumulus patches across wider hemisphere (keeps ~70% sky clean blue)
  float stratoHeight = smoothstep( 0.16, 0.28, hNorm ) * ( 1.0 - smoothstep( 0.38, 0.52, hNorm ) );
  float stratoHorizon = smoothstep( 0.04, 0.16, dir.y ) * ( 1.0 - smoothstep( 0.42, 0.82, dir.y ) );
  float stratoEnv = 0.32 * stratoHeight * stratoHorizon;

  isHeroMask = clamp( heroEnv * 1.45, 0.0, 1.0 );
  return max( heroEnv, stratoEnv );
}

float sampleCloud( vec3 worldPosKm, float hNorm, bool highDetail ) {
  vec3 warpedPos;
  float isHero = 0.0;
  float env = cloudEnvelope( worldPosKm, hNorm, warpedPos, isHero );
  if ( env <= 0.004 ) return 0.0;

  vec3 pHero = warpedPos * 0.92;
  vec3 pStrato = warpedPos * 0.48 + vec3( 6.4, 2.1, 3.8 );

  float fbm = 0.0;
  float erode = 0.0;
  if ( highDetail ) {
    float nHero = billowFbm5( pHero );
    float nStrato = billowFbm2( pStrato );
    fbm = mix( nStrato, nHero, isHero );
    erode = noise3( warpedPos * 3.45 + vec3( 4.2, 1.7, 8.9 ) );
  } else {
    fbm = mix( billowFbm2( pStrato ), billowFbm2( pHero ), isHero );
    erode = 0.48;
  }

  float baseField = fbm * ( 0.62 + 0.58 * env );
  float edgeMask = 1.0 - smoothstep( 0.22, 0.76, env );
  float sculpted = baseField - erode * mix( 0.10, 0.22 + 0.24 * edgeMask, isHero );
  float threshold = mix( 0.55, 0.37, isHero );
  float density = smoothstep( threshold, threshold + 0.36, sculpted );
  density *= smoothstep( 0.015, 0.24, env );
  return density * mix( 0.52, 1.22, isHero );
}

vec3 computeTwilightSky( vec3 rd, vec3 sunDir ) {
  float sunDot = clamp( dot( rd, sunDir ), -1.0, 1.0 );
  float mu = max( sunDot, 0.0 );

  // Below horizon: dark wet-ground & twilight bounce for CubeCamera / EnvMap integrity
  if ( rd.y < 0.0 ) {
    float groundFade = smoothstep( 0.0, -0.28, rd.y );
    vec3 horizonRim = mix( vec3( 0.14, 0.13, 0.22 ), vec3( 0.42, 0.21, 0.16 ), pow( max( mu, 1e-4 ), 3.0 ) );
    vec3 darkGround = vec3( 0.020, 0.023, 0.036 );
    return mix( horizonRim * 0.62, darkGround, groundFade );
  }

  // Photographic magic-hour twilight gradient:
  // Zenith deep slate-indigo -> mid-sky dusky cobalt-periwinkle -> dusty twilight violet
  vec3 zenithCol = vec3( 0.045, 0.098, 0.245 );
  vec3 midSkyCol = vec3( 0.135, 0.215, 0.44 );
  vec3 coolHorizonCol = vec3( 0.30, 0.26, 0.43 );
  vec3 warmHorizonCol = vec3( 0.98, 0.44, 0.24 );

  float tMid = smoothstep( 0.0, 0.34, rd.y );
  float tZenith = smoothstep( 0.36, 0.88, rd.y );

  vec3 sky = mix( coolHorizonCol, midSkyCol, tMid );
  sky = mix( sky, zenithCol, tZenith );

  // Warm sunset coral-apricot glow diffused low on the -Z horizon near SUN_DIR
  float horizonBand = exp( -rd.y * 8.2 );
  float horizLen = length( rd.xz );
  vec2 rdHoriz = horizLen > 1e-4 ? rd.xz / horizLen : vec2( 0.0, -1.0 );
  float sunHorizLen = length( sunDir.xz );
  vec2 sunHoriz = sunHorizLen > 1e-4 ? sunDir.xz / sunHorizLen : vec2( 0.0, -1.0 );
  float sunAzMask = pow( max( dot( rdHoriz, sunHoriz ), 1e-4 ), 2.4 );
  sky += warmHorizonCol * horizonBand * ( 0.16 + 0.72 * sunAzMask );

  // Subtle Mie scattering aureole around setting sun behind clouds
  float mieWide = hgPhase( sunDot, 0.56 ) * 0.24;
  float mieCore = hgPhase( sunDot, 0.80 ) * 0.13;
  float aboveHoriz = smoothstep( -0.02, 0.15, rd.y );
  sky += vec3( 1.65, 0.74, 0.38 ) * ( mieWide + mieCore ) * aboveHoriz;

  return sky;
}

void main() {
  vec3 rd = normalize( vLocalDir );
  vec3 sunDir = normalize( uSunDir );

  vec3 skyCol = computeTwilightSky( rd, sunDir );

  if ( rd.y <= -0.015 ) {
    gl_FragColor = vec4( skyCol, 1.0 );
    return;
  }

  // Smooth 28-step volumetric raymarch with fine sub-step jitter (zero stipple crosshatch!)
  float tNear = rayShellDist( max( rd.y, 0.002 ), CLOUD_MIN_H );
  float tFar  = rayShellDist( max( rd.y, 0.002 ), CLOUD_MAX_H );
  float marchLen = min( tFar - tNear, 15.0 );

  const int STEPS = 28;
  float stepLen = marchLen / float( STEPS );

  // Subtle sub-step jitter (0.28x stepLen) removes slicing without introducing visible dither grid
  float jitter = ( fract( 52.9829189 * fract( dot( gl_FragCoord.xy, vec2( 0.06711056, 0.00583715 ) ) ) ) - 0.5 ) * 0.28 + 0.5;

  float cosTheta = dot( rd, sunDir );
  float phase = mix( hgPhase( cosTheta, 0.62 ), hgPhase( cosTheta, -0.22 ), 0.36 );
  float phaseGain = clamp( 0.58 + 1.35 * clamp( phase, 0.0, 1.4 ), 0.58, 1.18 );

  // Cloud lighting palette matching ref_alley_wide
  vec3 litPeachCol  = vec3( 3.45, 1.48, 0.74 );
  vec3 midRoseCol   = vec3( 1.24, 0.56, 0.70 );
  vec3 shadowViolet = vec3( 0.15, 0.18, 0.35 );
  vec3 skyAmbZenith = vec3( 0.14, 0.22, 0.45 );

  float transmittance = 1.0;
  vec3 cloudRadiance = vec3( 0.0 );

  for ( int i = 0; i < STEPS; i ++ ) {
    if ( transmittance < 0.015 ) break;

    float t = tNear + ( float( i ) + jitter ) * stepLen;
    vec3 pos = rd * t;
    float h = length( pos + vec3( 0.0, R_EARTH, 0.0 ) ) - R_EARTH;
    float hNorm = clamp( ( h - CLOUD_MIN_H ) / ( CLOUD_MAX_H - CLOUD_MIN_H ), 0.0, 1.0 );

    float density = sampleCloud( pos, hNorm, true );
    if ( density > 0.005 ) {
      // Fast 2-tap directional-derivative + height-gradient self-shadowing
      vec3 sPos1 = pos + sunDir * 0.45;
      float sH1 = length( sPos1 + vec3( 0.0, R_EARTH, 0.0 ) ) - R_EARTH;
      float sHNorm1 = clamp( ( sH1 - CLOUD_MIN_H ) / ( CLOUD_MAX_H - CLOUD_MIN_H ), 0.0, 1.0 );
      float dSun1 = sampleCloud( sPos1, sHNorm1, false );

      vec3 sPos2 = pos + sunDir * 1.45;
      float sH2 = length( sPos2 + vec3( 0.0, R_EARTH, 0.0 ) ) - R_EARTH;
      float sHNorm2 = clamp( ( sH2 - CLOUD_MIN_H ) / ( CLOUD_MAX_H - CLOUD_MIN_H ), 0.0, 1.0 );
      float dSun2 = sampleCloud( sPos2, sHNorm2, false );

      float dirDeriv = clamp( ( density - dSun1 ) * 2.2, -0.35, 1.0 );
      float sunOD = ( dSun1 * 0.58 + dSun2 * 1.18 ) * 1.32;
      float beer = exp( -sunOD * 1.75 ) * 0.72 + exp( -sunOD * 0.42 ) * 0.28;

      float stepOD = density * stepLen * 1.15;
      float powder = 1.0 - exp( -stepOD * 2.8 );
      float heightShade = mix( 0.45, 1.16, smoothstep( 0.06, 0.68, hNorm ) );

      float lightEnergy = clamp( beer * ( 0.74 + 0.44 * powder + 0.36 * max( dirDeriv, 0.0 ) ) * heightShade, 0.0, 1.35 );

      // Three-tone magic-hour scatter ramp: cool slate-violet belly -> dusty rose flank -> warm peach crest
      vec3 scatterCol = mix( shadowViolet, midRoseCol, smoothstep( 0.12, 0.50, lightEnergy ) );
      scatterCol = mix( scatterCol, litPeachCol * phaseGain, smoothstep( 0.42, 0.94, lightEnergy ) );

      // Height-dependent twilight sky wrap on upper cloud crowns
      vec3 ambientCloud = mix( shadowViolet * 0.85, skyAmbZenith * 0.68, hNorm );
      vec3 stepLight = scatterCol * ( 0.34 + 0.88 * lightEnergy ) + ambientCloud * 0.38;

      float stepTrans = exp( -stepOD );
      vec3 integ = stepLight * ( 1.0 - stepTrans );
      cloudRadiance += transmittance * integ;
      transmittance *= stepTrans;
    }
  }

  // Soft horizon atmospheric aerial perspective blend
  float horizonBlend = smoothstep( 0.0, 0.075, rd.y );
  vec3 finalSky = mix( skyCol, skyCol * transmittance + cloudRadiance, horizonBlend );

  finalSky = min( finalSky, vec3( 6.5 ) );
  gl_FragColor = vec4( finalSky, 1.0 );
}
`;function Ng(){const i=new Mo(280,48,32),t={uTime:{value:0},uSunDir:{value:en.SUN_DIR.clone().normalize()}},e=new an({name:"TwilightVolumetricSky",uniforms:t,vertexShader:Lg,fragmentShader:Dg,side:cn,depthWrite:!1,fog:!1,toneMapped:!1}),n=new it(i,e);n.name="SkyDome",n.frustumCulled=!1,n.renderOrder=-10;function o(r){t.uTime.value=r}function s(r,a){const c=new Wa(128,{type:xn,generateMipmaps:!0,minFilter:Qn,magFilter:We,colorSpace:Fn}),d=new Xa,l=new it(i,e);l.frustumCulled=!1,d.add(l),new Ga(.5,400,c).update(r,d),a.compileCubemapShader();const f=a.fromCubemap(c.texture).texture;return d.remove(l),{envMap:f,cubeRenderTarget:c}}return{mesh:n,uniforms:t,update:o,buildEnvMap:s}}class hl{static fromCubeTexture(t){let e=0;const n=new R,o=new R,s=new Kt,r=[0,0,0,0,0,0,0,0,0],a=new Bo,c=a.coefficients;for(let l=0;l<6;l++){const u=t.image[l],h=u.width,f=u.height,g=document.createElement("canvas");g.width=h,g.height=f;const v=g.getContext("2d");v.drawImage(u,0,0,h,f);const m=v.getImageData(0,0,h,f),p=m.data,S=m.width,M=2/S;for(let _=0,T=p.length;_<T;_+=4){s.setRGB(p[_]/255,p[_+1]/255,p[_+2]/255),fl(s,t.colorSpace);const w=_/4,E=-1+(w%S+.5)*M,C=1-(Math.floor(w/S)+.5)*M;switch(l){case 0:n.set(-1,C,-E);break;case 1:n.set(1,C,E);break;case 2:n.set(-E,1,-C);break;case 3:n.set(-E,-1,C);break;case 4:n.set(-E,C,1);break;case 5:n.set(E,C,-1);break}const b=n.lengthSq(),x=4/(Math.sqrt(b)*b);e+=x,o.copy(n).normalize(),Bo.getBasisAt(o,r);for(let y=0;y<9;y++)c[y].x+=r[y]*s.r*x,c[y].y+=r[y]*s.g*x,c[y].z+=r[y]*s.b*x}}const d=4*Math.PI/e;for(let l=0;l<9;l++)c[l].x*=d,c[l].y*=d,c[l].z*=d;return new Ea(a)}static async fromCubeRenderTarget(t,e){const n=t.coordinateSystem===kn?-1:1;let o=0;const s=new R,r=new R,a=new Kt,c=[0,0,0,0,0,0,0,0,0],d=new Bo,l=d.coefficients,u=e.texture.type,h=e.width;let f;t.isWebGLRenderer&&(u===xn?f=new Uint16Array(h*h*4):f=new Uint8Array(h*h*4));for(let v=0;v<6;v++){t.isWebGLRenderer?await t.readRenderTargetPixelsAsync(e,0,0,h,h,f,v):f=await t.readRenderTargetPixelsAsync(e,0,0,h,h,0,v);const m=2/h;for(let p=0,S=f.length;p<S;p+=4){let M,_,T;u===xn?(M=xr.fromHalfFloat(f[p]),_=xr.fromHalfFloat(f[p+1]),T=xr.fromHalfFloat(f[p+2])):(M=f[p]/255,_=f[p+1]/255,T=f[p+2]/255),a.setRGB(M,_,T),fl(a,e.texture.colorSpace);const w=p/4,E=(1-(w%h+.5)*m)*n,C=1-(Math.floor(w/h)+.5)*m;switch(v){case 0:s.set(-1*n,C,E*n);break;case 1:s.set(1*n,C,-E*n);break;case 2:s.set(E,1,-C);break;case 3:s.set(E,-1,C);break;case 4:s.set(E,C,1);break;case 5:s.set(-E,C,-1);break}const b=s.lengthSq(),x=4/(Math.sqrt(b)*b);o+=x,r.copy(s).normalize(),Bo.getBasisAt(r,c);for(let y=0;y<9;y++)l[y].x+=c[y]*a.r*x,l[y].y+=c[y]*a.g*x,l[y].z+=c[y]*a.b*x}}const g=4*Math.PI/o;for(let v=0;v<9;v++)l[v].x*=g,l[v].y*=g,l[v].z*=g;return new Ea(d)}}function fl(i,t){switch(t){case te:i.convertSRGBToLinear();break;case Fn:case xe:break;default:console.warn("WARNING: LightProbeGenerator convertColorToLinear() encountered an unsupported color space.");break}return i}const Qt={S_MIN:-10,S_MAX:84,WALK_S_MIN:1.5,WALK_S_MAX:48,ASPHALT_HALF_WIDTH:1.75,GUTTER_INNER:1.75,GUTTER_OUTER:2.17,WALL_LINE:2.22,WALK_HALF_WIDTH:1.88,CROWN_HEIGHT:.032,GUTTER_TOP_Y:.012,LOT_GROUND_Y:.055,CAR_S:41.5,CAR_U:.12};function Ig(i){if(i<=8)return 0;const t=i-8;return .00142*Math.pow(t,2.14)}function Ug(i){if(i<=8)return 0;const t=i-8;return .00142*2.14*Math.pow(t,1.14)}function _n(i,t){const e=Math.abs(t),n=.006*Math.sin(i*.17);if(e<=Qt.ASPHALT_HALF_WIDTH){const s=e/Qt.ASPHALT_HALF_WIDTH,r=Qt.CROWN_HEIGHT*(1-s*s);return Math.max(0,r+n*(1-s*.6))}if(e<=Qt.GUTTER_OUTER)return Qe(Qt.GUTTER_INNER,Qt.GUTTER_INNER+.04,e)*Qt.GUTTER_TOP_Y;const o=Qe(Qt.GUTTER_OUTER,Qt.WALL_LINE+.08,e);return Qt.GUTTER_TOP_Y+o*(Qt.LOT_GROUND_Y-Qt.GUTTER_TOP_Y)}function Ae(i){const t=Ig(i),e=-i,n=Ug(i),o=-1,s=Math.hypot(n,o),r=n/s,a=o/s,c=-a,d=r,l=Math.atan2(r,a);return{s:i,center:new R(t,_n(i,0),e),tangent:new R(r,0,a),right:new R(c,0,d),yaw:l}}function ie(i,t,e=0,n=!0){const o=Ae(i),s=n?_n(i,t):0;return new R(o.center.x+o.right.x*t,s+e,o.center.z+o.right.z*t)}function lo(i,t){const e=-t,n=Ae(e),o=i-n.center.x,s=t-n.center.z,r=o*n.right.x+s*n.right.z;return{s:e,u:r,frame:n}}function Os(i,t=[],e=.34){const{s:n,u:o,frame:s}=lo(i.x,i.z),r=Yt(n,Qt.WALK_S_MIN,Qt.WALK_S_MAX),a=Qt.WALK_HALF_WIDTH-e*.5,c=Yt(o,-a,a),d=ie(r,c,0,!0);i.x=d.x,i.z=d.z;for(let l=0;l<t.length;l++){const u=t[l],h=u.minX-e,f=u.maxX+e,g=u.minZ-e,v=u.maxZ+e;if(i.x>h&&i.x<f&&i.z>g&&i.z<v){const m=i.x-h,p=f-i.x,S=i.z-g,M=v-i.z,_=Math.min(m,p,S,M);_===m?i.x=h:_===p?i.x=f:_===S?i.z=g:i.z=v}}return{s:r,u:c,frame:s}}const Un=[{id:"L0",side:-1,sStart:-8,sEnd:1.2,setback:.7,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.48,gateS:-2,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:null},{id:"L1",side:-1,sStart:2,sEnd:10.6,setback:.85,stories:2,wallStyle:"mortar_gray",lowerStyle:"mortar_gray",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.52,gateS:7.4,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!1,hasACEave:!0,treePocket:{s:10.2,kind:"shrub"}},{id:"L2",side:-1,sStart:11.4,sEnd:20.8,setback:1.65,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.46,gateS:12.6,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:15.8,kind:"hero_pine",leanOver:1.35}},{id:"L3",side:-1,sStart:21.8,sEnd:30.2,setback:1.15,stories:2,wallStyle:"mortar_ochre",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"wood_tiled",fenceHeight:1.58,gateS:24.4,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:22.8,kind:"broadleaf",leanOver:1.15}},{id:"L4",side:-1,sStart:31.1,sEnd:39.8,setback:.78,stories:2,wallStyle:"mortar_sage",lowerStyle:"mortar_sage",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.42,gateS:35.8,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!0,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"L5",side:-1,sStart:40.7,sEnd:49.5,setback:1,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.38,gateS:44.5,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:{s:47.6,kind:"broadleaf",leanOver:1.1}},{id:"L6",side:-1,sStart:50.4,sEnd:59.8,setback:.85,stories:2,wallStyle:"mortar_gray",lowerStyle:"galvanized",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.45,gateS:54,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!1,hasACEave:!1,treePocket:null},{id:"L7",side:-1,sStart:60.6,sEnd:71,setback:.9,stories:2,wallStyle:"mortar_ochre",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"wood_tiled",fenceHeight:1.5,gateS:65,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:{s:62.5,kind:"hero_pine",leanOver:1}},{id:"R0",side:1,sStart:-8,sEnd:1.4,setback:.65,stories:2,wallStyle:"mortar_gray",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.42,gateS:-3.2,hasLitGenkan:!1,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!1,treePocket:null},{id:"R1",side:1,sStart:2.3,sEnd:11.2,setback:.72,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.32,gateS:8.6,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"R2",side:1,sStart:12.1,sEnd:21.6,setback:1.75,stories:2,wallStyle:"mortar_warm",lowerStyle:"mortar_warm",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.44,gateS:19.6,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:15.2,kind:"hero_pine",leanOver:1.45}},{id:"R3",side:1,sStart:22.5,sEnd:31.4,setback:.92,stories:2,wallStyle:"mortar_sage",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"wood_tiled",fenceHeight:1.54,gateS:26.2,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:29.8,kind:"broadleaf",leanOver:1.2}},{id:"R4",side:1,sStart:32.3,sEnd:41,setback:.88,stories:2,wallStyle:"mortar_gray",lowerStyle:"mortar_gray",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.4,gateS:36.4,hasLitGenkan:!0,litUpperWindow:!1,hasBalcony:!1,hasACGround:!0,hasACEave:!0,treePocket:null},{id:"R5",side:1,sStart:41.9,sEnd:51,setback:1.05,stories:2,wallStyle:"wood_dark",lowerStyle:"wood_dark",roofStyle:"gable_parallel",fenceStyle:"block",fenceHeight:1.48,gateS:46.2,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!0,hasACGround:!0,hasACEave:!1,treePocket:{s:43.4,kind:"broadleaf",leanOver:1.05}},{id:"R6",side:1,sStart:51.9,sEnd:61.5,setback:.9,stories:2,wallStyle:"mortar_ochre",lowerStyle:"mortar_ochre",roofStyle:"gable_front",fenceStyle:"block",fenceHeight:1.44,gateS:56.5,hasLitGenkan:!0,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:null},{id:"R7",side:1,sStart:62.3,sEnd:73,setback:.85,stories:2,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"hip",fenceStyle:"block",fenceHeight:1.45,gateS:67.5,hasLitGenkan:!1,litUpperWindow:!0,hasBalcony:!1,hasACGround:!1,hasACEave:!1,treePocket:null}],du=[{s:-4.5,side:1,u:2.02,hasLamp:!1,hasTransformer:!1,hasGuyWire:!1},{s:16.8,side:-1,u:-2,hasLamp:!0,hasTransformer:!0,hasGuyWire:!1},{s:33.8,side:-1,u:-2.02,hasLamp:!0,hasTransformer:!1,hasGuyWire:!1},{s:49.5,side:1,u:2.02,hasLamp:!0,hasTransformer:!0,hasGuyWire:!0},{s:66.5,side:-1,u:-2.02,hasLamp:!0,hasTransformer:!1,hasGuyWire:!1}],As=10,pl=new WeakSet;function no(i,t,e={}){if(!i||!i.isMeshStandardMaterial&&!i.isMeshPhysicalMaterial||pl.has(i))return i;pl.add(i);const n=e.capillaryWet===!1?0:1,o=e.skyOcclusion===!1?0:1,s=e.bounceStrength??1,r=e.wetHeight??.3,c=Object.prototype.hasOwnProperty.call(i,"customProgramCacheKey")&&typeof i.customProgramCacheKey=="function"?i.customProgramCacheKey.bind(i):null;i.customProgramCacheKey=()=>{const u=c?c():"";return u?`${u}|alley_gi_v1`:"alley_gi_v1"};const l=Object.prototype.hasOwnProperty.call(i,"onBeforeCompile")&&typeof i.onBeforeCompile=="function"?i.onBeforeCompile.bind(i):null;return i.onBeforeCompile=(u,h)=>{l&&l(u,h),u.uniforms.uGiBouncePos=t.uGiBouncePos,u.uniforms.uGiBounceCol=t.uGiBounceCol,u.uniforms.uGiSkyBounce=t.uGiSkyBounce,u.uniforms.uGiTime=t.uGiTime,u.uniforms.uGiCapillaryWet={value:n},u.uniforms.uGiSkyOcclusion={value:o},u.uniforms.uGiBounceStrength={value:s},u.uniforms.uGiWetHeight={value:r};const f=`varying vec3 vGiWorldPos;
`;u.vertexShader.includes("#include <clipping_planes_pars_vertex>")?u.vertexShader=u.vertexShader.replace("#include <clipping_planes_pars_vertex>",`#include <clipping_planes_pars_vertex>
${f}`):u.vertexShader=u.vertexShader.replace("void main()",`${f}void main()`);const g=`
vec4 giLocalPos = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
  giLocalPos = batchingMatrix * giLocalPos;
#endif
#ifdef USE_INSTANCING
  giLocalPos = instanceMatrix * giLocalPos;
#endif
vec4 giWorldPos4 = modelMatrix * giLocalPos;
vGiWorldPos = giWorldPos4.xyz;
`;u.vertexShader.includes("#include <worldpos_vertex>")?u.vertexShader=u.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
${g}`):u.vertexShader=u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
${g}`);const v=`
varying vec3 vGiWorldPos;
uniform vec4 uGiBouncePos[ 10 ];
uniform vec4 uGiBounceCol[ 10 ];
uniform vec3 uGiSkyBounce;
uniform float uGiTime;
uniform float uGiCapillaryWet;
uniform float uGiSkyOcclusion;
uniform float uGiBounceStrength;
uniform float uGiWetHeight;
`;u.fragmentShader.includes("#include <clipping_planes_pars_fragment>")?u.fragmentShader=u.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>
${v}`):u.fragmentShader=u.fragmentShader.replace("void main()",`${v}
void main()`);const m=`
if ( uGiCapillaryWet > 0.5 && vGiWorldPos.y < 0.38 && vGiWorldPos.y > -0.15 ) {
  float wickingWave = 0.04 * sin( vGiWorldPos.z * 1.9 + vGiWorldPos.x * 1.3 )
                    + 0.02 * sin( vGiWorldPos.z * 5.7 - vGiWorldPos.x * 4.1 );
  float capTop = uGiWetHeight + wickingWave;
  float capMask = ( 1.0 - smoothstep( 0.01, capTop, vGiWorldPos.y ) ) * step( -0.12, vGiWorldPos.y );
  diffuseColor.rgb *= mix( 1.0, 0.70, capMask );
  float roughMask = ( 1.0 - smoothstep( 0.0, max( 0.08, capTop - 0.04 ), vGiWorldPos.y ) ) * step( -0.12, vGiWorldPos.y );
  roughnessFactor = mix( roughnessFactor, max( 0.18, roughnessFactor * 0.58 ), roughMask );
}
`;u.fragmentShader.includes("#include <roughnessmap_fragment>")?u.fragmentShader=u.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${m}`):u.fragmentShader=u.fragmentShader.replace("#include <lights_physical_fragment>",`${m}
#include <lights_physical_fragment>`);const p=`
{
  // Alley Canyon Sky Visibility: lower corridor grounded & moody, upper eaves soak in cool twilight sky
  float skyVis = mix( 1.0, mix( 0.62, 1.0, smoothstep( -0.3, 4.5, vGiWorldPos.y ) ), uGiSkyOcclusion );
  reflectedLight.indirectDiffuse *= skyVis;
  reflectedLight.indirectSpecular *= mix( 1.0, mix( 0.74, 1.0, smoothstep( -0.3, 4.5, vGiWorldPos.y ) ), uGiSkyOcclusion );

  // World-space normal recovered from view-space geometryNormal via orthonormal viewMatrix^T
  vec3 giWorldN = normalize( ( vec4( geometryNormal, 0.0 ) * viewMatrix ).xyz );
  float bounceDirWeight = max( 0.0, -giWorldN.y * 0.6 + 0.45 );

  vec3 warmBounceIrradiance = vec3( 0.0 );
  for ( int i = 0; i < 10; i ++ ) {
    vec4 bPosRad = uGiBouncePos[ i ];
    vec4 bColInt = uGiBounceCol[ i ];
    float radius = bPosRad.w;
    if ( radius > 0.01 ) {
      vec3 toBounce = bPosRad.xyz - vGiWorldPos;
      float distSq = dot( toBounce, toBounce ) + 0.42;
      float dist = sqrt( distSq );
      vec3 L = toBounce / dist;
      float ndl = max( 0.0, dot( giWorldN, L ) * 0.65 + 0.35 );
      float rangeFade = clamp( 1.0 - dist / radius, 0.0, 1.0 );
      rangeFade *= rangeFade;
      warmBounceIrradiance += ( bColInt.rgb * bColInt.a ) * ( ( rangeFade * ndl ) / distSq );
    }
  }

  float upFacingFloorBounce = clamp( -giWorldN.y * 0.5 + 0.5, 0.0, 1.0 );
  warmBounceIrradiance += uGiSkyBounce * ( 0.12 * upFacingFloorBounce );

  reflectedLight.indirectDiffuse += warmBounceIrradiance * bounceDirWeight * uGiBounceStrength * material.diffuseColor * RECIPROCAL_PI;
}
`;u.fragmentShader=u.fragmentShader.replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
${p}`)},i.needsUpdate=!0,i}function Fg(i){const t=i.sh;t.coefficients[0].set(.19,.24,.4),t.coefficients[1].set(.14,.19,.36),t.coefficients[2].set(-.14,-.07,-.04),t.coefficients[3].set(-.03,-.02,.01),t.coefficients[4].set(0,0,0),t.coefficients[5].set(-.015,-.01,.01),t.coefficients[6].set(.025,.035,.075),t.coefficients[7].set(.03,.015,.01),t.coefficients[8].set(-.015,-.01,.02)}function Bg(){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=128*.5,o=e.createRadialGradient(n,n,0,n,n,n);o.addColorStop(0,"rgba(255, 255, 255, 1.0)"),o.addColorStop(.16,"rgba(255, 240, 220, 0.68)"),o.addColorStop(.42,"rgba(255, 210, 175, 0.20)"),o.addColorStop(.72,"rgba(255, 185, 145, 0.04)"),o.addColorStop(1,"rgba(255, 180, 140, 0.0)"),e.fillStyle=o,e.fillRect(0,0,128,128);const s=new Xe(t);return s.colorSpace=te,s.needsUpdate=!0,s}function Og(i,t,e,n){t.shadowMap.enabled=!0,t.shadowMap.type=La,t.extensions.get("EXT_color_buffer_float"),t.extensions.get("EXT_color_buffer_half_float");const o={uGiBouncePos:{value:Array.from({length:As},()=>new we(0,-100,0,0))},uGiBounceCol:{value:Array.from({length:As},()=>new we(0,0,0,0))},uGiSkyBounce:{value:new Kt(2833768)},uGiTime:{value:0}},s=new Ta(t),{envMap:r,cubeRenderTarget:a}=e.buildEnvMap(t,s);s.dispose(),i.environment=r,i.environmentIntensity=.72;const c=new Ea;c.name="AlleyTwilightLightProbe",c.intensity=.62,Fg(c),i.add(c);let d=!1;t.capabilities.textureTypeReadable(xn)&&hl.fromCubeRenderTarget(t,a).then(w=>{if(!d)c.sh.copy(w.sh);else for(let E=0;E<9;E++)c.sh.coefficients[E].lerp(w.sh.coefficients[E],.35)}).catch(()=>{});const l=new R(en.SUN_DIR.x,.36,en.SUN_DIR.z).normalize(),u=new wh(16754294,.52);u.name="TwilightSunRimLight",u.target.position.set(2.2,0,-28),u.position.copy(u.target.position).addScaledVector(l,68),u.castShadow=!0,u.shadow.mapSize.set(2048,2048),u.shadow.bias=-4e-4,u.shadow.normalBias=.025,u.shadow.camera.near=6,u.shadow.camera.far=135,u.shadow.camera.left=-24,u.shadow.camera.right=24,u.shadow.camera.top=20,u.shadow.camera.bottom=-16,u.shadow.camera.updateProjectionMatrix(),i.add(u),i.add(u.target);const h=new _h(5403832,2499368,.42);h.name="TwilightHemisphereFill",i.add(h);const f=Bg(),g=new le;g.name="AlleyAnchorLights",i.add(g);const v=[],m=new Kt;function p(){for(v.length=0;g.children.length>0;){const w=g.children[0];g.remove(w),w.material&&w.material.dispose()}for(let w=0;w<As;w++)o.uGiBouncePos.value[w].set(0,-100,0,0),o.uGiBounceCol.value[w].set(0,0,0,0)}function S(w,E,C,b){const x=new jl({map:f,color:E,transparent:!0,opacity:b,blending:zs,depthWrite:!1,fog:!1,toneMapped:!1}),y=new jd(x);y.position.copy(w),y.scale.set(C,C,1),g.add(y),v.push({sprite:y,baseScale:C,baseOpacity:b,phase:w.z*.73+w.x*1.1})}function M(){p();const w=n?.lightAnchors??[];if(w.length===0)return;const E=[],C=[],b=[];for(let F=0;F<w.length;F++){const W=w[F];!W||!W.position||(W.type==="streetlamp"?E.push(W):W.type==="headlight"?C.push(W):b.push(W))}E.sort((F,W)=>W.position.z-F.position.z);const x=16756306,y=16751938,N=16773330,L=3;for(let F=0;F<E.length;F++){const W=E[F],Y=x,et=(W.intensity??12)*1.48,J=Math.max(W.distance??16.5,18);if(F<L){const V=new Oc(Y,et,J,1.65);V.position.copy(W.position),F===0&&W.castShadow!==!1&&(V.castShadow=!0,V.shadow.mapSize.set(512,512),V.shadow.bias=-.0015,V.shadow.normalBias=.03,V.shadow.camera.near=.25,V.shadow.camera.far=J),g.add(V)}S(W.position,Y,1.55,.42)}for(let F=0;F<C.length;F++){const W=C[F],Y=N,et=(W.intensity??36)*1.45,J=Math.max(W.distance??38,42),V=(W.direction?W.direction.clone():new R(-.08,-.09,1)).normalize(),A=new Mh(Y,et,J,W.angle??Math.PI*.21,.62,1.35);A.position.copy(W.position),A.target.position.copy(W.position).addScaledVector(V,14),F===0&&W.castShadow!==!1&&(A.castShadow=!0,A.shadow.mapSize.set(512,512),A.shadow.bias=-8e-4,A.shadow.normalBias=.02,A.shadow.camera.near=.5,A.shadow.camera.far=J),g.add(A),g.add(A.target),S(W.position,Y,1.55,.5)}const O=new R(0,1.56,-12);b.sort((F,W)=>{const Y=(F.type==="porch"?-14:0)+(F.position.y<3?-8:6)+F.position.distanceTo(O),et=(W.type==="porch"?-14:0)+(W.position.y<3?-8:6)+W.position.distanceTo(O);return Y-et});const X=6;for(let F=0;F<b.length;F++){const W=b[F],Y=W.type==="porch",et=y;if(F<X){const J=Y?(W.intensity??3.2)*2.05:(W.intensity??2)*1.6,V=Y?Math.max(W.distance??7.2,8):Math.max(W.distance??6.6,7.2),A=new Oc(et,J,V,Y?1.85:1.9);A.position.copy(W.position),g.add(A)}Y&&S(W.position,et,.78,.3)}const B=[...E.map(F=>({a:F,weight:100-Math.abs(F.position.z+20)*.5,isHeadlight:!1})),...C.map(F=>({a:F,weight:85,isHeadlight:!0})),...b.map(F=>({a:F,weight:(F.type==="porch"?58:34)-Math.abs(F.position.z+18)*.6-Math.max(0,F.position.y-2.2)*4,isHeadlight:!1}))];B.sort((F,W)=>W.weight-F.weight);const k=Math.min(As,B.length);for(let F=0;F<k;F++){const{a:W,isHeadlight:Y}=B[F],et=Y?N:W.type==="streetlamp"?x:y;m.setHex(et);let J=W.position.x,V=W.position.z,A=7.5,U=.38;if(Y){const q=W.direction?W.direction:new R(-.08,-.1,1);J+=q.x*5,V+=q.z*5,A=12.5,U=.5}else W.type==="streetlamp"?(A=10.5,U=.48):W.type==="porch"?(J*=.88,A=6.8,U=.38):(A=6.2,U=.35);o.uGiBouncePos.value[F].set(J,.05,V,A),o.uGiBounceCol.value[F].set(m.r,m.g,m.b,U)}}function _(){const w=new Wa(64,{type:xn,generateMipmaps:!1,minFilter:We,magFilter:We,colorSpace:Fn}),E=new Ga(.15,240,w),C=ie(14,0,1.6,!0);return E.position.copy(C),E.update(t,i),t.capabilities.textureTypeReadable(xn)?hl.fromCubeRenderTarget(t,w).then(b=>{d=!0;for(let x=0;x<9;x++)c.sh.coefficients[x].lerp(b.sh.coefficients[x],.45);return c}).catch(()=>c).finally(()=>{w.dispose()}):(w.dispose(),Promise.resolve(c))}function T(w){o.uGiTime.value=w;for(let E=0;E<v.length;E++){const C=v[E],b=1+.025*Math.sin(w*2.1+C.phase);C.sprite.scale.setScalar(C.baseScale*b),C.sprite.material.opacity=C.baseOpacity*(.96+.04*Math.cos(w*1.7+C.phase))}}return{envMap:r,giUniforms:o,lightProbe:c,populateAnchorLights:M,captureSceneGIProbe:_,update:T}}function zg(i,t={}){const e=t.planeY??en.REFLECTION_PLANE_Y,n=t.scale??.55,o=t.vrResolution??384,s=new Pt;i.getDrawingBufferSize(s);const r=Math.max(2,Math.floor(s.x*n)),a=Math.max(2,Math.floor(s.y*n)),c=new Wn(r,a,{type:xn,format:pn,minFilter:We,magFilter:We,depthBuffer:!0,generateMipmaps:!1,colorSpace:Fn}),d=new rn,l=new Wt,u=new R,h=new R,f=new R,g=new R,v=new R,m=new R,p=new Wt,S=new fi(new R(0,1,0),-e+.02);let M=!1,_=!1;function T(C,b){if(_)return;const x=i.getPixelRatio(),y=Math.max(2,Math.floor(C*x*n)),N=Math.max(2,Math.floor(b*x*n));(y!==c.width||N!==c.height)&&c.setSize(y,N)}function w(C,b=window.innerWidth,x=window.innerHeight){_=!!C,_?(c.width!==o||c.height!==o)&&c.setSize(o,o):T(b,x)}function E(C,b,x=[]){if(!b)return;const y=!!(i.xr&&i.xr.isPresenting);let N=b;if(y){const V=i.xr.getCamera();V.updateMatrixWorld(),N=V,V.cameras&&V.cameras.length>=2?(h.setFromMatrixPosition(V.cameras[0].matrixWorld),f.setFromMatrixPosition(V.cameras[1].matrixWorld),u.copy(h).add(f).multiplyScalar(.5)):u.setFromMatrixPosition(V.matrixWorld)}else b.updateMatrixWorld(),u.setFromMatrixPosition(b.matrixWorld);if(u.y<=e)return;d.position.set(u.x,2*e-u.y,u.z),p.extractRotation(N.matrixWorld),g.set(0,0,-1).applyMatrix4(p).add(u),v.set(g.x,2*e-g.y,g.z),m.set(0,1,0).applyMatrix4(p),m.y=-m.y,d.up.copy(m),d.lookAt(v),y?(d.fov=104,d.aspect=1,d.near=.08,d.far=360,d.zoom=1,d.updateProjectionMatrix()):(d.fov=b.fov,d.aspect=b.aspect,d.near=b.near,d.far=b.far,d.zoom=b.zoom,d.projectionMatrix.copy(b.projectionMatrix),d.projectionMatrixInverse.copy(b.projectionMatrixInverse)),d.updateMatrixWorld(),l.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),l.multiply(d.projectionMatrix),l.multiply(d.matrixWorldInverse);const L=Array.isArray(x)?x:[x],O=new Array(L.length);for(let V=0;V<L.length;V++){const A=L[V];A&&(O[V]=A.visible,A.visible=!1)}const X=i.getRenderTarget(),B=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),F=i.xr.enabled,W=i.shadowMap.autoUpdate,Y=i.clippingPlanes,et=i.autoClear,J=i.toneMapping;try{i.xr.enabled=!1,i.toneMapping=Tn,M&&(i.shadowMap.autoUpdate=!1),i.clippingPlanes=[S],i.setRenderTarget(c),i.state.buffers.depth.setMask(!0),i.autoClear=!0,i.clear(),i.render(C,d),M=!0}finally{for(let V=0;V<L.length;V++){const A=L[V];A&&(A.visible=O[V])}i.toneMapping=J,i.clippingPlanes=Y,i.shadowMap.autoUpdate=W,i.xr.enabled=F,i.autoClear=et,i.setRenderTarget(X,B,k)}}return{renderTarget:c,texture:c.texture,textureMatrix:l,planeY:e,update:E,setSize:T,setVRMode:w}}const Uo=`
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4( position.xy, 0.0, 1.0 );
}
`,kg=`
uniform sampler2D tDiffuse;
uniform vec2 uTexelSize;
uniform float uThreshold;
uniform float uKnee;

varying vec2 vUv;

float calcLuma( vec3 c ) {
  return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
}

float karisWeight( vec3 c ) {
  return 1.0 / ( 1.0 + calcLuma( c ) );
}

vec3 softThreshold( vec3 col ) {
  float br = max( col.r, max( col.g, col.b ) );
  float soft = br - uThreshold + uKnee;
  soft = clamp( soft, 0.0, 2.0 * uKnee );
  soft = soft * soft / max( 4.0 * uKnee, 1e-4 );
  float contrib = max( soft, br - uThreshold ) / max( br, 1e-4 );
  return col * max( contrib, 0.0 );
}

void main() {
  vec2 d = uTexelSize;
  vec3 c0 = texture2D( tDiffuse, vUv + vec2( -d.x, -d.y ) ).rgb;
  vec3 c1 = texture2D( tDiffuse, vUv + vec2(  d.x, -d.y ) ).rgb;
  vec3 c2 = texture2D( tDiffuse, vUv + vec2( -d.x,  d.y ) ).rgb;
  vec3 c3 = texture2D( tDiffuse, vUv + vec2(  d.x,  d.y ) ).rgb;
  vec3 cc = texture2D( tDiffuse, vUv ).rgb;

  // Clamp NaNs/Infs defensively
  c0 = min( max( c0, vec3( 0.0 ) ), vec3( 64.0 ) );
  c1 = min( max( c1, vec3( 0.0 ) ), vec3( 64.0 ) );
  c2 = min( max( c2, vec3( 0.0 ) ), vec3( 64.0 ) );
  c3 = min( max( c3, vec3( 0.0 ) ), vec3( 64.0 ) );
  cc = min( max( cc, vec3( 0.0 ) ), vec3( 64.0 ) );

  float w0 = karisWeight( c0 );
  float w1 = karisWeight( c1 );
  float w2 = karisWeight( c2 );
  float w3 = karisWeight( c3 );
  float wc = karisWeight( cc );

  vec3 avg = ( c0 * w0 + c1 * w1 + c2 * w2 + c3 * w3 + cc * wc ) / max( w0 + w1 + w2 + w3 + wc, 1e-4 );
  gl_FragColor = vec4( softThreshold( avg ), 1.0 );
}
`,Hg=`
uniform sampler2D tDiffuse;
uniform vec2 uTexelSize;

varying vec2 vUv;

void main() {
  vec2 d = uTexelSize;

  vec3 a = texture2D( tDiffuse, vUv + vec2( -2.0 * d.x,  2.0 * d.y ) ).rgb;
  vec3 b = texture2D( tDiffuse, vUv + vec2(  0.0,        2.0 * d.y ) ).rgb;
  vec3 c = texture2D( tDiffuse, vUv + vec2(  2.0 * d.x,  2.0 * d.y ) ).rgb;

  vec3 d0 = texture2D( tDiffuse, vUv + vec2( -1.0 * d.x,  1.0 * d.y ) ).rgb;
  vec3 e0 = texture2D( tDiffuse, vUv + vec2(  1.0 * d.x,  1.0 * d.y ) ).rgb;

  vec3 f = texture2D( tDiffuse, vUv + vec2( -2.0 * d.x,  0.0 ) ).rgb;
  vec3 g = texture2D( tDiffuse, vUv ).rgb;
  vec3 h = texture2D( tDiffuse, vUv + vec2(  2.0 * d.x,  0.0 ) ).rgb;

  vec3 i = texture2D( tDiffuse, vUv + vec2( -1.0 * d.x, -1.0 * d.y ) ).rgb;
  vec3 j = texture2D( tDiffuse, vUv + vec2(  1.0 * d.x, -1.0 * d.y ) ).rgb;

  vec3 k = texture2D( tDiffuse, vUv + vec2( -2.0 * d.x, -2.0 * d.y ) ).rgb;
  vec3 l = texture2D( tDiffuse, vUv + vec2(  0.0,       -2.0 * d.y ) ).rgb;
  vec3 m = texture2D( tDiffuse, vUv + vec2(  2.0 * d.x, -2.0 * d.y ) ).rgb;

  vec3 res = g * 0.125;
  res += ( a + c + k + m ) * 0.03125;
  res += ( b + f + h + l ) * 0.0625;
  res += ( d0 + e0 + i + j ) * 0.125;

  gl_FragColor = vec4( max( res, vec3( 0.0 ) ), 1.0 );
}
`,Gg=`
uniform sampler2D tLowMip;
uniform sampler2D tCurrMip;
uniform vec2 uTexelSize;
uniform float uSpread;

varying vec2 vUv;

void main() {
  vec2 d = uTexelSize * uSpread;

  vec3 s0 = texture2D( tLowMip, vUv + vec2( -d.x,  d.y ) ).rgb;
  vec3 s1 = texture2D( tLowMip, vUv + vec2(  0.0,  d.y ) ).rgb * 2.0;
  vec3 s2 = texture2D( tLowMip, vUv + vec2(  d.x,  d.y ) ).rgb;

  vec3 s3 = texture2D( tLowMip, vUv + vec2( -d.x,  0.0 ) ).rgb * 2.0;
  vec3 s4 = texture2D( tLowMip, vUv ).rgb * 4.0;
  vec3 s5 = texture2D( tLowMip, vUv + vec2(  d.x,  0.0 ) ).rgb * 2.0;

  vec3 s6 = texture2D( tLowMip, vUv + vec2( -d.x, -d.y ) ).rgb;
  vec3 s7 = texture2D( tLowMip, vUv + vec2(  0.0, -d.y ) ).rgb * 2.0;
  vec3 s8 = texture2D( tLowMip, vUv + vec2(  d.x, -d.y ) ).rgb;

  vec3 upsampled = ( s0 + s1 + s2 + s3 + s4 + s5 + s6 + s7 + s8 ) * ( 1.0 / 16.0 );
  vec3 curr = texture2D( tCurrMip, vUv ).rgb;

  gl_FragColor = vec4( curr * 0.45 + upsampled * 0.58, 1.0 );
}
`,Wg=`
uniform sampler2D tScene;

varying vec2 vUv;

float calcLuma( vec3 c ) {
  return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) );
}

void main() {
  vec2 cellSize = vec2( 1.0 / 16.0 );
  vec2 cellOrigin = floor( vUv * 16.0 ) * cellSize;

  float logSum = 0.0;
  float sqrtSum = 0.0;
  float wSum = 0.0;

  for ( int y = 0; y < 4; y ++ ) {
    for ( int x = 0; x < 4; x ++ ) {
      vec2 subUv = cellOrigin + ( vec2( float( x ), float( y ) ) + 0.5 ) * ( cellSize * 0.25 );
      vec3 col = texture2D( tScene, subUv ).rgb;
      if ( !( col.r >= 0.0 && col.g >= 0.0 && col.b >= 0.0 ) ) {
        col = vec3( 0.0 );
      }
      col = clamp( col, vec3( 0.0 ), vec3( 32.0 ) );
      float lum = clamp( calcLuma( col ), 0.012, 16.0 );
      vec2 d = subUv - 0.5;
      float dist2 = dot( d, d );
      float w = mix( 0.25, 1.60, exp( -dist2 * 5.2 ) );
      logSum += log2( lum ) * w;
      sqrtSum += sqrt( lum ) * w;
      wSum += w;
    }
  }

  float invW = 1.0 / max( wSum, 1e-4 );
  float avgLogLum = logSum * invW;
  float avgSqrtLum = sqrtSum * invW;

  // Encode log2 luminance in [-7.0, +4.0] across 16 bits (R, G)
  float normLog = clamp( ( avgLogLum + 7.0 ) / 11.0, 0.0, 1.0 );
  float q = normLog * 65535.0;
  float hi = min( floor( q / 256.0 ), 255.0 );
  float lo = clamp( floor( q - hi * 256.0 ), 0.0, 255.0 );

  // Encode average sqrt(luminance) in [0.0, 4.0] into B
  float normSqrt = clamp( avgSqrtLum * 0.25, 0.0, 1.0 );

  gl_FragColor = vec4( hi / 255.0, lo / 255.0, normSqrt, 1.0 );
}
`,Vg=`
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uExposure;
uniform float uBloomIntensity;
uniform float uDistortion;
uniform float uChroma;
uniform float uGrain;
uniform float uVignette;
uniform float uTime;

varying vec2 vUv;

const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
  vec3( 0.6274, 0.0691, 0.0164 ),
  vec3( 0.3293, 0.9195, 0.0880 ),
  vec3( 0.0433, 0.0113, 0.8956 )
);

const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
  vec3( 1.6605, -0.1246, -0.0182 ),
  vec3( -0.5876, 1.1329, -0.1006 ),
  vec3( -0.0728, -0.0083, 1.1187 )
);

const mat3 AGX_INSET_MATRIX = mat3(
  vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
  vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
  vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
);

const mat3 AGX_OUTSET_MATRIX = mat3(
  vec3( 1.1271005818144368, -0.1413297634984383, -0.14132976349843826 ),
  vec3( -0.11060664309660323, 1.157823702216272, -0.11060664309660294 ),
  vec3( -0.016493938717834573, -0.016493938717834257, 1.2519364065950405 )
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

vec3 agxLook( vec3 val ) {
  // Subtle photographic punchy look before AgX outset
  val = pow( max( val, vec3( 0.0001 ) ), vec3( 1.10 ) );
  float luma = dot( val, vec3( 0.2126, 0.7152, 0.0722 ) );
  val = vec3( luma ) + 1.12 * ( val - vec3( luma ) );
  return clamp( val, 0.0, 1.0 );
}

vec3 agxToneMap( vec3 color ) {
  const float AgxMinEv = -12.47393;
  const float AgxMaxEv = 4.026069;

  color = max( color, vec3( 0.0 ) );
  color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
  color = AGX_INSET_MATRIX * color;

  color = max( color, vec3( 1e-10 ) );
  color = log2( color );
  color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
  color = clamp( color, 0.0, 1.0 );

  color = agxDefaultContrastApprox( color );
  color = agxLook( color );
  color = AGX_OUTSET_MATRIX * color;

  color = pow( max( vec3( 1e-5 ), color ), vec3( 2.2 ) );
  color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
  return clamp( color, 0.0, 1.0 );
}

vec3 linearToSRGB( vec3 c ) {
  vec3 lo = c * 12.92;
  vec3 hi = 1.055 * pow( max( c, vec3( 0.0031308 ) ), vec3( 1.0 / 2.4 ) ) - 0.055;
  return mix( lo, hi, step( vec3( 0.0031308 ), c ) );
}

float hash12( vec2 p ) {
  vec3 p3 = fract( vec3( p.xyx ) * 0.1031 );
  p3 += dot( p3, p3.yzx + 33.33 );
  return fract( ( p3.x + p3.y ) * p3.z );
}

void main() {
  // Subtle 24mm barrel lens distortion with edge-safe zoom compensation (zero black corners)
  vec2 centered = vUv * 2.0 - 1.0;
  float r2 = dot( centered, centered );
  float zoomComp = 1.0 / ( 1.0 + uDistortion * 2.0 );
  vec2 distortedCentered = centered * ( 1.0 + uDistortion * r2 ) * zoomComp;
  vec2 uvDist = distortedCentered * 0.5 + 0.5;

  // Optical radial chromatic aberration strongest near frame corners
  float edgeWeight = smoothstep( 0.18, 1.35, length( distortedCentered ) );
  vec2 caOffset = distortedCentered * ( uChroma * edgeWeight );

  vec3 hdrScene;
  hdrScene.r = texture2D( tScene, clamp( uvDist + caOffset, 0.001, 0.999 ) ).r;
  hdrScene.g = texture2D( tScene, clamp( uvDist, 0.001, 0.999 ) ).g;
  hdrScene.b = texture2D( tScene, clamp( uvDist - caOffset, 0.001, 0.999 ) ).b;

  vec3 hdrBloom = texture2D( tBloom, clamp( uvDist, 0.001, 0.999 ) ).rgb;

  // Apply HDR bloom + dynamic eye-adapted exposure
  vec3 hdrColor = ( hdrScene + hdrBloom * uBloomIntensity ) * uExposure;

  // AgX Filmic Tone Mapping
  vec3 ldrLinear = agxToneMap( hdrColor );

  // Gentle natural 24mm optical vignette
  float vig = 1.0 - uVignette * smoothstep( 0.30, 1.48, r2 );
  ldrLinear *= clamp( vig, 0.35, 1.0 );

  // Linear-to-sRGB output encoding
  vec3 srgb = linearToSRGB( ldrLinear );

  // Luminance-weighted triangular-PDF high-ISO sensor grain (stronger in shadows, clean in highlights)
  vec2 seedOffsetA = vec2( fract( uTime * 17.31 ) * 431.7, fract( uTime * 29.13 ) * 287.3 );
  vec2 seedOffsetB = vec2( fract( uTime * 11.71 ) * 193.1, fract( uTime * 23.89 ) * 359.7 );
  float n1 = hash12( gl_FragCoord.xy + seedOffsetA );
  float n2 = hash12( gl_FragCoord.xy * 0.87 + seedOffsetB );
  float triNoise = ( n1 + n2 ) - 1.0;

  float srgbLum = dot( srgb, vec3( 0.2126, 0.7152, 0.0722 ) );
  float grainWeight = mix( 1.35, 0.24, smoothstep( 0.08, 0.85, srgbLum ) );
  srgb = clamp( srgb + triNoise * ( uGrain * grainWeight ), 0.0, 1.0 );

  gl_FragColor = vec4( srgb, 1.0 );
}
`;function Xg(){const i=new Me,t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]);return i.setAttribute("position",new Re(t,3)),i.setAttribute("uv",new Re(e,2)),i}function Br(i,t,e=0,n=!1){return new Wn(Math.max(1,i),Math.max(1,t),{type:xn,format:pn,minFilter:We,magFilter:We,depthBuffer:n,resolveDepthBuffer:!1,generateMipmaps:!1,samples:e,colorSpace:Fn})}function Yg(i,t,e){i.extensions.get("EXT_color_buffer_float"),i.extensions.get("EXT_color_buffer_half_float"),i.toneMapping=Tn,i.outputColorSpace=te;const n=i.capabilities.maxSamples||0,o=n>=4?4:n>=2?2:0,s=new Pt;i.getDrawingBufferSize(s);let r=Math.max(2,s.x),a=Math.max(2,s.y);const c=Br(r,a,o,!0),d=5,l=[],u=[];for(let W=0;W<d;W++){const Y=1<<W+1,et=Math.max(1,Math.floor(r/Y)),J=Math.max(1,Math.floor(a/Y));l.push(Br(et,J,0,!1)),W<d-1&&u.push(Br(et,J,0,!1))}const h=new Wn(16,16,{type:Gn,format:pn,minFilter:ln,magFilter:ln,depthBuffer:!1,generateMipmaps:!1}),f=new Uint8Array(256*4),g=Xg(),v=new Ka(-1,1,1,-1,0,1),m=new Xa,p=new it(g,null);p.frustumCulled=!1,m.add(p);const S={uExposure:{value:1.08},uBloomIntensity:{value:.24},uThreshold:{value:1.35},uKnee:{value:.65},uSpread:{value:1.05},uDistortion:{value:.032},uChroma:{value:.0014},uGrain:{value:.022},uVignette:{value:.24},uTime:{value:0}},M=new an({name:"BloomPrefilter",vertexShader:Uo,fragmentShader:kg,uniforms:{tDiffuse:{value:c.texture},uTexelSize:{value:new Pt(1/r,1/a)},uThreshold:S.uThreshold,uKnee:S.uKnee},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),_=new an({name:"BloomDownsample",vertexShader:Uo,fragmentShader:Hg,uniforms:{tDiffuse:{value:null},uTexelSize:{value:new Pt}},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),T=new an({name:"BloomUpsample",vertexShader:Uo,fragmentShader:Gg,uniforms:{tLowMip:{value:null},tCurrMip:{value:null},uTexelSize:{value:new Pt},uSpread:S.uSpread},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),w=new an({name:"AutoExposureLogLum",vertexShader:Uo,fragmentShader:Wg,uniforms:{tScene:{value:c.texture}},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1}),E=new an({name:"BodyCamAgXComposite",vertexShader:Uo,fragmentShader:Vg,uniforms:{tScene:{value:c.texture},tBloom:{value:u[0].texture},uExposure:S.uExposure,uBloomIntensity:S.uBloomIntensity,uDistortion:S.uDistortion,uChroma:S.uChroma,uGrain:S.uGrain,uVignette:S.uVignette,uTime:S.uTime},depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1});let C=1.08,b=1.08,x=1,y=0,N=0;function L(W,Y){p.material=W,i.setRenderTarget(Y),i.render(m,v)}function O(W){L(w,h),i.readRenderTargetPixels(h,0,0,16,16,f);let Y=0,et=0,J=0;for(let V=0;V<16;V++){const A=(V+.5)/16-.5;for(let U=0;U<16;U++){const q=(U+.5)/16-.5,H=.25+1.35*Math.exp(-(q*q+A*A)*5.2),$=(V*16+U)*4,Rt=(f[$]*256+f[$+1])/65535*11-7,Ct=f[$+2]/255*4;Y+=Rt*H,et+=Ct*H,J+=H}}if(J>.001){const V=Y/J,A=et/J,U=Math.pow(2,V),q=A*A,H=Math.max(.5*U+.5*q,.015),j=1.08*Math.pow(.09/H,.33)*x;b=Math.min(1.55,Math.max(.65,j)),W&&(C=b)}}function X(W,Y){const et=i.getPixelRatio();r=Math.max(2,Math.floor(W*et)),a=Math.max(2,Math.floor(Y*et)),c.setSize(r,a);for(let J=0;J<d;J++){const V=1<<J+1,A=Math.max(1,Math.floor(r/V)),U=Math.max(1,Math.floor(a/V));l[J].setSize(A,U),J<d-1&&u[J].setSize(A,U)}}function B(W=.016,Y){const et=Math.min(Math.max(Number.isFinite(W)?W:.016,0),.1);Y!==void 0&&Number.isFinite(Y)?N=Y:N+=et,S.uTime.value=N;const J=i.autoClear,V=i.getRenderTarget();try{i.autoClear=!0,i.setRenderTarget(c),i.clear(),i.render(t,e),(y===0||y%4===0)&&O(y===0);const A=1-Math.exp(-1.8*et);C+=(b-C)*A,S.uExposure.value=C,M.uniforms.uTexelSize.value.set(1/r,1/a),L(M,l[0]);for(let U=1;U<d;U++){const q=l[U-1];_.uniforms.tDiffuse.value=q.texture,_.uniforms.uTexelSize.value.set(1/q.width,1/q.height),L(_,l[U])}for(let U=d-2;U>=0;U--){const q=U===d-2?l[U+1]:u[U+1],H=l[U];T.uniforms.tLowMip.value=q.texture,T.uniforms.tCurrMip.value=H.texture,T.uniforms.uTexelSize.value.set(1/q.width,1/q.height),L(T,u[U])}L(E,null)}finally{i.autoClear=J,V!==null&&i.setRenderTarget(V)}y++}function k(){return C}function F(W){x=Math.max(.1,Number(W)||1)}return{render:B,setSize:X,getExposure:k,setExposureBias:F,uniforms:S}}function oi(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),o=new Set(Object.keys(i[0].morphAttributes)),s={},r={},a=i[0].morphTargetsRelative,c=new Me;let d=0;for(let l=0;l<i.length;++l){const u=i[l];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!o.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(d,f,l),d+=f}}if(e){let l=0;const u=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+l);l+=i[h].attributes.position.count}c.setIndex(u)}for(const l in s){const u=ml(s[l]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,u)}for(const l in r){const u=r[l][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let h=0;h<u;++h){const f=[];for(let v=0;v<r[l].length;++v)f.push(r[l][v][h]);const g=ml(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}return c}function ml(i){let t,e,n,o=-1,s=0;for(let d=0;d<i.length;++d){const l=i[d];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(o===-1&&(o=l.gpuType),o!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=l.count*e}const r=new t(s),a=new Re(r,e,n);let c=0;for(let d=0;d<i.length;++d){const l=i[d];if(l.isInterleavedBufferAttribute){const u=c/e;for(let h=0,f=l.count;h<f;h++)for(let g=0;g<e;g++){const v=l.getComponent(h,g);a.setComponent(h+u,g,v)}}else r.set(l.array,c);c+=l.count*e}return o!==void 0&&(a.gpuType=o),a}function Fo(i){return i?i.isTexture?{map:i,normalMap:null,roughnessMap:null,puddleMap:null}:{map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,bumpMap:i.bumpMap||null,puddleMap:i.puddleMap||null}:{map:null,normalMap:null,roughnessMap:null,puddleMap:null}}function Ni(i,t,e,{srgb:n=!0,repeat:o=[1,1]}={}){const s=document.createElement("canvas");s.width=i,s.height=t;const r=s.getContext("2d");e(r,i,t);const a=new Xe(s);return a.wrapS=Oe,a.wrapT=Oe,a.repeat.set(o[0],o[1]),a.colorSpace=n?te:xe,a.anisotropy=8,a.needsUpdate=!0,a}function qg(){const i=fe(9101),t=Ni(512,512,(n,o,s)=>{n.fillStyle="#36383d",n.fillRect(0,0,o,s);for(let r=0;r<16e3;r++){const a=i()*o,c=i()*s,d=Math.floor(38+i()*48);n.fillStyle=`rgb(${d},${d+1},${d+3})`,n.fillRect(a,c,1+i()*2,1+i()*2)}n.strokeStyle="rgba(12,13,16,0.72)",n.lineWidth=1.4;for(let r=0;r<18;r++){n.beginPath();let a=i()*o,c=i()*s;n.moveTo(a,c);for(let d=0;d<10;d++)a+=(i()-.5)*34,c+=(i()-.5)*34,n.lineTo(a,c);n.stroke()}}),e=Ni(256,256,(n,o,s)=>{n.fillStyle="#d4d4d4",n.fillRect(0,0,o,s);for(let r=0;r<4e3;r++){const a=Math.floor(175+i()*70);n.fillStyle=`rgb(${a},${a},${a})`,n.fillRect(i()*o,i()*s,2,2)}},{srgb:!1});return{map:t,normalMap:null,roughnessMap:e,puddleMap:null}}function $g(){const i=fe(4012);return{map:Ni(256,256,(e,n,o)=>{e.fillStyle="#6c6b66",e.fillRect(0,0,n,o);for(let s=0;s<5500;s++){const r=Math.floor(86+i()*52);e.fillStyle=`rgba(${r},${r-1},${r-3},0.35)`,e.fillRect(i()*n,i()*o,1+i()*3,1+i()*3)}for(let s=0;s<40;s++){const r=Math.floor(45+i()*30);e.fillStyle=`rgba(${r},${r+2},${r-4},0.16)`,e.beginPath(),e.arc(i()*n,i()*o,8+i()*20,0,Math.PI*2),e.fill()}})}}function Zg(){const i=fe(7711),t=Ni(256,256,(n,o,s)=>{n.fillStyle="#3f2e24",n.fillRect(0,0,o,s);for(let a=0;a<1800;a++)n.fillStyle=i()>.5?"rgba(92,54,32,0.28)":"rgba(28,24,22,0.3)",n.fillRect(i()*o,i()*s,3+i()*7,2+i()*5);n.strokeStyle="rgba(130,115,105,0.45)",n.lineWidth=2.2;const r=16;for(let a=0;a<s;a+=r)for(let c=0;c<o;c+=r){const d=(c/r+a/r|0)%2===0;n.beginPath(),d?(n.moveTo(c+4,a+4),n.lineTo(c+12,a+12)):(n.moveTo(c+12,a+4),n.lineTo(c+4,a+12)),n.stroke()}}),e=Ni(256,256,(n,o,s)=>{n.fillStyle="#606060",n.fillRect(0,0,o,s),n.strokeStyle="#ececec",n.lineWidth=3;const r=16;for(let a=0;a<s;a+=r)for(let c=0;c<o;c+=r){const d=(c/r+a/r|0)%2===0;n.beginPath(),d?(n.moveTo(c+4,a+4),n.lineTo(c+12,a+12)):(n.moveTo(c+12,a+4),n.lineTo(c+4,a+12)),n.stroke()}},{srgb:!1});return{map:t,bumpMap:e}}function Kg(){return{map:Ni(256,256,(t,e,n)=>{const o=e*.5,s=n*.5;t.fillStyle="#2d2f33",t.fillRect(0,0,e,n),t.strokeStyle="#52565c",t.lineWidth=4;for(let r=24;r<=112;r+=22)t.beginPath(),t.arc(o,s,r,0,Math.PI*2),t.stroke();for(let r=0;r<16;r++){const a=r/16*Math.PI*2;t.beginPath(),t.moveTo(o+Math.cos(a)*26,s+Math.sin(a)*26),t.lineTo(o+Math.cos(a)*114,s+Math.sin(a)*114),t.stroke()}}),normalMap:null,roughnessMap:null}}function Jg(){return Ni(128,160,(i,t,e)=>{i.fillStyle="#2a2d31",i.fillRect(0,0,t,e),i.strokeStyle="#4e545c",i.lineWidth=6,i.strokeRect(8,8,t-16,e-16),i.fillStyle="#60666e",i.font="bold 26px sans-serif",i.textAlign="center",i.textBaseline="middle",i.fillText("仕切弁",t/2,e/2)})}function jg(i,t){const e=Qt.S_MIN,n=Qt.S_MAX,o=Qt.ASPHALT_HALF_WIDTH+.035,s=240,r=28,a=r+1,c=s+1,d=a*c,l=new Float32Array(d*3),u=new Float32Array(d*2),h=new Float32Array(d*2),f=t>8||i>8;let g=0,v=0;for(let S=0;S<=s;S++){const M=S/s,_=e+M*(n-e),T=Ae(_);for(let w=0;w<=r;w++){const E=w/r,C=-o+E*(o*2),b=Math.abs(C);let x;if(b<=Qt.ASPHALT_HALF_WIDTH)x=_n(_,C);else{const y=b-Qt.ASPHALT_HALF_WIDTH;x=Math.max(-.012,_n(_,Qt.ASPHALT_HALF_WIDTH)-y*.25)}l[g]=T.center.x+T.right.x*C,l[g+1]=x,l[g+2]=T.center.z+T.right.z*C,f?(u[v]=E,u[v+1]=M):(u[v]=(C+o)/(2.5*Math.max(i,.5)),u[v+1]=(_-e)/(2.5*Math.max(t,.5))),h[v]=_,h[v+1]=C,g+=3,v+=2}}const m=[];for(let S=0;S<s;S++)for(let M=0;M<r;M++){const _=S*a+M,T=_+1,w=(S+1)*a+M,E=w+1;m.push(_,T,E),m.push(_,E,w)}const p=new Me;return p.setAttribute("position",new Re(l,3)),p.setAttribute("uv",new Re(u,2)),p.setAttribute("aAlleyCoord",new Re(h,2)),p.setIndex(m),p.computeVertexNormals(),p}function Qg(i,t,e,n){const o=new Nt({map:i.map||null,normalMap:i.normalMap||null,normalScale:new Pt(1.15,1.15),roughnessMap:i.roughnessMap||null,roughness:1,metalness:.04,envMapIntensity:1});typeof n=="function"&&n(o,e);const s=o.onBeforeCompile,r=o.customProgramCacheKey?o.customProgramCacheKey.bind(o):null,a=i.puddleMap||null,c=t?.texture||null,d=t?.textureMatrix?.value||t?.textureMatrix,l={uPuddleMap:{value:a},uHasPuddleMap:{value:a?1:0},uReflectionMap:{value:c},uHasReflection:{value:c?1:0},uReflectionMatrix:{value:d&&d.isMatrix4?d.clone():new Wt},uTime:{value:0}};return o.customProgramCacheKey=()=>(r?r():"")+"|alley_wet_asphalt_v2",o.onBeforeCompile=(u,h)=>{typeof s=="function"&&s(u,h),Object.assign(u.uniforms,l),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aAlleyCoord;
uniform mat4 uReflectionMatrix;
varying vec2 vAlleyCoord;
varying vec3 vRoadWorldPos;
varying vec4 vRoadReflectCoord;
`),u.vertexShader=u.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 roadWorldPos4 = modelMatrix * vec4( transformed, 1.0 );
vRoadWorldPos = roadWorldPos4.xyz;
vAlleyCoord = aAlleyCoord;
vRoadReflectCoord = uReflectionMatrix * roadWorldPos4;
`);const g=`
uniform sampler2D uPuddleMap;
uniform float uHasPuddleMap;
uniform sampler2D uReflectionMap;
uniform float uHasReflection;
${!u.fragmentShader.includes("uniform float uTime")?"uniform float uTime;":""}
varying vec2 vAlleyCoord;
varying vec3 vRoadWorldPos;
varying vec4 vRoadReflectCoord;

float roadHash21( vec2 p ) {
  p = fract( p * vec2( 123.34, 456.21 ) );
  p += dot( p, p + 45.32 );
  return fract( p.x * p.y );
}

float roadNoise2D( vec2 p ) {
  vec2 i = floor( p );
  vec2 f = fract( p );
  vec2 u = f * f * ( 3.0 - 2.0 * f );
  float a = roadHash21( i );
  float b = roadHash21( i + vec2( 1.0, 0.0 ) );
  float c = roadHash21( i + vec2( 0.0, 1.0 ) );
  float d = roadHash21( i + vec2( 1.0, 1.0 ) );
  return mix( mix( a, b, u.x ), mix( c, d, u.x ), u.y );
}

float roadFbm( vec2 p ) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2( 0.80, -0.60, 0.60, 0.80 );
  for ( int i = 0; i < 4; i ++ ) {
    v += a * roadNoise2D( p );
    p = rot * p * 2.04 + vec2( 17.1, 31.7 );
    a *= 0.5;
  }
  return v;
}

float computeAlleyWetness( vec2 worldXZ, vec2 alleySU ) {
  float s = alleySU.x;
  float u = alleySU.y;

  float pMapA = uHasPuddleMap > 0.5
    ? texture2D( uPuddleMap, vec2( u * 0.23 + 0.5, s * 0.082 ) ).r
    : 0.5;
  float pMapB = uHasPuddleMap > 0.5
    ? texture2D( uPuddleMap, vec2( u * 0.14 - 0.19, s * 0.041 + 0.37 ) ).r
    : 0.5;
  float puddleTex = mix( pMapA, pMapB, 0.42 );

  float macroN = roadFbm( worldXZ * 0.58 + vec2( 3.1, -1.7 ) );
  float midN = roadFbm( worldXZ * 1.45 + vec2( -5.4, 8.2 ) );
  float fineN = roadNoise2D( worldXZ * 6.5 );

  // Base post-rain wetness profile: damp gutter edges + right-center tire wear, drier left-center crown
  float gutterBias = smoothstep( 1.12, 1.72, abs( u ) ) * 0.22;
  float trackU = 0.42 + 0.14 * sin( s * 0.38 ) + ( macroN - 0.5 ) * 0.22;
  float tireTrack = exp( -pow( ( u - trackU ) / 0.46, 2.0 ) ) * 0.26 * smoothstep( 3.2, 6.8, s ) * ( 1.0 - smoothstep( 39.5, 44.5, s ) );
  float crownDry = ( 1.0 - smoothstep( 0.05, 0.68, abs( u + 0.30 ) ) ) * 0.24;

  float w = 0.26 + puddleTex * 0.26 + ( macroN - 0.5 ) * 0.44 + ( midN - 0.5 ) * 0.22 + ( fineN - 0.5 ) * 0.08;
  w += gutterBias + tireTrack - crownDry;

  // Curated hero puddle 1A: right gutter edge pool s = 7..9.8 reflecting glowing wooden lattice genkan doorway (R1)
  float dGenkan = length( vec2( ( s - 8.5 ) / 1.90, ( u - 1.12 ) / 0.64 ) );
  float heroGenkan = ( 1.0 - smoothstep( 0.42, 1.18, dGenkan + ( midN - 0.5 ) * 0.48 ) ) * 0.62;

  // Curated hero puddle 1B: mid-near alley s = 7..13 connecting into right-center wet track
  float dNear = length( vec2( ( s - 10.0 ) / 2.6, ( u - 0.18 ) / 0.72 ) );
  float heroNear = ( 1.0 - smoothstep( 0.42, 1.15, dNear + ( macroN - 0.5 ) * 0.50 ) ) * 0.56;

  // Curated hero puddle 2: s = 14..22 reflecting hero streetlamp & pine trees
  float dLamp = length( vec2( ( s - 17.8 ) / 3.8, ( u - 0.48 ) / 0.84 ) );
  float heroLamp = ( 1.0 - smoothstep( 0.44, 1.16, dLamp + ( midN - 0.5 ) * 0.50 ) ) * 0.62;
  float dLampLeft = length( vec2( ( s - 16.9 ) / 2.2, ( u + 1.32 ) / 0.48 ) );
  float heroLampL = ( 1.0 - smoothstep( 0.40, 1.10, dLampLeft + ( fineN - 0.5 ) * 0.35 ) ) * 0.54;

  // Curated hero puddle 3: s = 25..39 carrying the continuous shimmering car headlight reflection ribbon
  float trackCenterU = 0.42 + 0.14 * sin( s * 0.45 );
  float dCarTrack = length( vec2( ( s - 31.8 ) / 6.6, ( u - trackCenterU ) / 0.74 ) );
  float carBridge = smoothstep( 0.20, 0.62, roadNoise2D( vec2( s * 0.36, u * 0.9 ) ) );
  float heroCar = ( 1.0 - smoothstep( 0.44, 1.14, dCarTrack + ( midN - 0.5 ) * 0.42 ) ) * ( 0.45 + 0.28 * carBridge );

  // Explicit stark matte-dry cracked asphalt islands on left-center crown for wet/dry contrast
  // (kept clear of u = +0.05..+0.85 so golden reflection ribbon remains continuous)
  float dDry1 = length( vec2( ( s - 3.6 ) / 2.3, ( u + 0.38 ) / 0.82 ) );
  float dry1 = ( 1.0 - smoothstep( 0.35, 1.10, dDry1 + ( macroN - 0.5 ) * 0.4 ) ) * 0.42;
  float dDry2 = length( vec2( ( s - 13.0 ) / 2.1, ( u + 0.52 ) / 0.72 ) );
  float dry2 = ( 1.0 - smoothstep( 0.35, 1.08, dDry2 + ( midN - 0.5 ) * 0.4 ) ) * 0.44;
  float dDry3 = length( vec2( ( s - 23.8 ) / 2.3, ( u + 0.55 ) / 0.74 ) );
  float dry3 = ( 1.0 - smoothstep( 0.35, 1.10, dDry3 + ( macroN - 0.5 ) * 0.4 ) ) * 0.44;
  float dDry4 = length( vec2( ( s - 41.5 ) / 2.8, ( u + 0.35 ) / 0.85 ) );
  float dry4 = ( 1.0 - smoothstep( 0.35, 1.10, dDry4 + ( macroN - 0.5 ) * 0.4 ) ) * 0.40;

  w = w + heroGenkan + heroNear + heroLamp + heroLampL + heroCar - dry1 - dry2 - dry3 - dry4;
  return clamp( w, 0.0, 1.0 );
}
`;u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
${g}`);const v=u.fragmentShader.includes("#include <normal_fragment_maps>")?"#include <normal_fragment_maps>":"#include <lights_physical_fragment>",m=v==="#include <normal_fragment_maps>"?`#include <normal_fragment_maps>
`:"",p=v==="#include <normal_fragment_maps>"?"":`
#include <lights_physical_fragment>`;u.fragmentShader=u.fragmentShader.replace(v,`${m}float roadWetness = computeAlleyWetness( vRoadWorldPos.xz, vAlleyCoord );
float roadDampZone = smoothstep( 0.18, 0.42, roadWetness );
float roadPuddleZone = smoothstep( 0.42, 0.72, roadWetness );

// 3-zone albedo darkening: dusty cracked dry asphalt -> glossy damp rim -> dark wet puddle substrate
float dryDustFactor = mix( 1.16, 0.56, roadDampZone );
float wetAlbedoMul = mix( dryDustFactor, 0.42, roadPuddleZone );
diffuseColor.rgb *= wetAlbedoMul;

// 3-zone PBR roughness: matte dry (0.85-0.95) -> damp sheen (0.20-0.35) -> mirror puddle (0.025-0.05)
float baseTexR = clamp( roughnessFactor, 0.0, 1.0 );
float dryRough = mix( 0.85, 0.95, baseTexR );
float dampRough = mix( 0.20, 0.35, baseTexR );
float puddleRough = mix( 0.025, 0.05, baseTexR );
roughnessFactor = mix( mix( dryRough, dampRough, roadDampZone ), puddleRough, roadPuddleZone );

// Normal handling: preserve crisp aggregate/cracks in dry, soften gently in damp, flatten with breeze micro-ripples in puddles
vec3 roadAsphaltPerturb = normal - nonPerturbedNormal;
float rip1 = sin( vRoadWorldPos.x * 36.0 + vRoadWorldPos.z * 23.0 + uTime * 1.4 );
float rip2 = cos( vRoadWorldPos.x * 27.0 - vRoadWorldPos.z * 35.0 - uTime * 1.1 );
float rip3 = sin( ( vRoadWorldPos.x + vRoadWorldPos.z ) * 51.0 + uTime * 2.0 );
vec2 roadMicroRipple = vec2( rip1 * 0.55 + rip3 * 0.45, rip2 * 0.6 + rip3 * 0.4 ) * 0.0026;
vec3 puddleWorldN = normalize( vec3( roadMicroRipple.x, 1.0, roadMicroRipple.y ) );
vec3 puddleViewN = normalize( ( viewMatrix * vec4( puddleWorldN, 0.0 ) ).xyz );

vec3 dampSoftNormal = normalize( mix( normal, nonPerturbedNormal, 0.35 * roadDampZone ) );
normal = normalize( mix( dampSoftNormal, puddleViewN, roadPuddleZone ) );${p}
`);const S=u.fragmentShader.includes("#include <lights_fragment_end>")?"#include <lights_fragment_end>":"#include <aomap_fragment>",M=S==="#include <lights_fragment_end>"?`#include <lights_fragment_end>
`:"",_=S==="#include <lights_fragment_end>"?"":`
#include <aomap_fragment>`;u.fragmentShader=u.fragmentShader.replace(S,`${M}if ( uHasReflection > 0.5 && roadDampZone > 0.004 && vRoadReflectCoord.w > 0.001 ) {
  vec2 baseUv = vRoadReflectCoord.xy / max( vRoadReflectCoord.w, 0.001 );
  float wFade = smoothstep( 0.001, 0.08, vRoadReflectCoord.w );
  float edgeFade = smoothstep( 0.0, 0.03, baseUv.x ) * smoothstep( 1.0, 0.97, baseUv.x )
                 * smoothstep( 0.0, 0.03, baseUv.y ) * smoothstep( 1.0, 0.97, baseUv.y );

  mat3 invViewRot = transpose( mat3( viewMatrix ) );
  vec3 nPerturbWorld = invViewRot * roadAsphaltPerturb;

  vec2 dampDistort = vec2( nPerturbWorld.x * 0.045, nPerturbWorld.z * 0.14 );
  vec2 puddleDistort = roadMicroRipple * vec2( 1.35, 2.6 );
  vec2 dampUvBase = baseUv + dampDistort;

  float stretchStep = ( 1.0 - roadPuddleZone ) * 0.028;
  vec3 dampRefl = vec3( 0.0 );
  dampRefl += texture2D( uReflectionMap, clamp( dampUvBase + vec2( 0.0, -1.0 * stretchStep ), vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.13;
  dampRefl += texture2D( uReflectionMap, clamp( dampUvBase + vec2( 0.0, -0.45 * stretchStep ), vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.22;
  dampRefl += texture2D( uReflectionMap, clamp( dampUvBase, vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.30;
  dampRefl += texture2D( uReflectionMap, clamp( dampUvBase + vec2( 0.0, 0.45 * stretchStep ), vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.22;
  dampRefl += texture2D( uReflectionMap, clamp( dampUvBase + vec2( 0.0, 1.0 * stretchStep ), vec2( 0.002 ), vec2( 0.998 ) ) ).rgb * 0.13;

  vec2 mirrorUv = clamp( baseUv + puddleDistort, vec2( 0.002 ), vec2( 0.998 ) );
  vec3 mirrorRefl = texture2D( uReflectionMap, mirrorUv ).rgb;

  vec3 planarSample = mix( dampRefl, mirrorRefl, roadPuddleZone );

  float ndotv = max( dot( geometryNormal, geometryViewDir ), 0.0 );
  float fresnelPow = pow( 1.0 - ndotv, 5.0 );
  float dampFresnel = 0.04 + 0.96 * fresnelPow;
  float puddleFresnel = 0.12 + 0.88 * fresnelPow;
  float waterFresnel = mix( dampFresnel, puddleFresnel, roadPuddleZone );

  float reflWeight = roadDampZone * mix( 0.68, 1.0, roadPuddleZone ) * edgeFade * wFade;
  vec3 planarSpec = planarSample * waterFresnel * mix( 0.96, 1.12, roadPuddleZone );

  reflectedLight.indirectSpecular = mix( reflectedLight.indirectSpecular, planarSpec, reflWeight );
  reflectedLight.indirectDiffuse *= ( 1.0 - 0.36 * waterFresnel * roadPuddleZone * edgeFade * wFade );
}${_}
`)},{mat:o,customUniforms:l}}function t1(i,t,e){const n=Qt.S_MIN-2,o=Qt.S_MAX+12,s=140,r=[2.14,2.26,2.95,4.4,9.5,18.5],a=r.length,c=[];for(const h of[-1,1]){const f=[],g=[],v=[],m=[];for(let S=0;S<=s;S++){const M=n+S/s*(o-n),_=Ae(M);for(let T=0;T<a;T++){const w=r[T],E=h*w,C=_n(M,w);f.push(_.center.x+_.right.x*E,C,_.center.z+_.right.z*E),g.push(w*.55,M*.55),w<2.35?v.push(.24,.25,.23):w<4?v.push(.32,.31,.29):v.push(.14,.145,.135)}}for(let S=0;S<s;S++)for(let M=0;M<a-1;M++){const _=S*a+M,T=_+1,w=(S+1)*a+M,E=w+1;h===1?m.push(_,T,E,_,E,w):m.push(_,E,T,_,w,E)}const p=new Me;p.setAttribute("position",new ee(f,3)),p.setAttribute("uv",new ee(g,2)),p.setAttribute("color",new ee(v,3)),p.setIndex(m),p.computeVertexNormals(),c.push(p)}{const g=[],v=[],m=[],p=[];for(let _=0;_<=24;_++){const T=72+_/24*24,w=Ae(T);for(let E=0;E<=16;E++){const C=-18+E/16*36,b=_n(T,C);g.push(w.center.x+w.right.x*C,b-.005,w.center.z+w.right.z*C),v.push(C*.4,T*.4),m.push(.2,.2,.21)}}const S=17;for(let _=0;_<24;_++)for(let T=0;T<16;T++){const w=_*S+T,E=w+1,C=(_+1)*S+T,b=C+1;p.push(w,E,b,w,b,C)}const M=new Me;M.setAttribute("position",new ee(g,3)),M.setAttribute("uv",new ee(v,2)),M.setAttribute("color",new ee(m,3)),M.setIndex(p),M.computeVertexNormals(),c.push(M)}const d=oi(c.map(h=>h.toNonIndexed()),!1),l=new Nt({map:i.map||null,vertexColors:!0,roughness:.78,metalness:.02});typeof e=="function"&&e(l,t);const u=new it(d,l);return u.name="LotGroundPads",u.receiveShadow=!0,u}function e1(){const s=[],d=new Ft(.378,.062,.508);d.translate(0,-.062*.5,0),s.push(d);for(const f of[-1,1]){for(const v of[-1,1]){const m=new Ft(.153,.062,.036);m.translate(v*(.072*.5+.153*.5),-.062*.5,f*(.29-.036*.5)),s.push(m)}const g=new Ft(.072,.062*.42,.036);g.translate(0,-.062+.062*.21,f*(.29-.036*.5)),s.push(g)}for(const f of[-1,1]){const g=new Ft(.016,.008,.57);g.translate(f*(.189-.012),.001,0),s.push(g)}const l=oi(s.map(f=>f.toNonIndexed()),!1);l.computeVertexNormals();const u=l.attributes.position,h=l.attributes.uv;for(let f=0;f<u.count;f++){const g=u.getX(f),v=u.getZ(f),m=Yt(g/.378+.5,.01,.99),p=.04+Yt(v/.58+.5,0,1)*.42;h.setXY(f,m,p)}return h.needsUpdate=!0,l}function n1(){const n=[],o=new Ft(.018,.032,.576);o.translate(-.376*.5+.009,-.032*.5,0),n.push(o);const s=new Ft(.018,.032,.576);s.translate(.376*.5-.009,-.032*.5,0),n.push(s);const r=new Ft(.376,.032,.018);r.translate(0,-.032*.5,.576*.5-.009),n.push(r);const a=new Ft(.376,.032,.018);a.translate(0,-.032*.5,-.576*.5+.009),n.push(a);const c=.376-.044,d=10;for(let f=0;f<d;f++){const g=f/(d-1),v=-c*.5+g*c,m=new Ft(.0085,.032*.92,.576-.036);m.translate(v,-.032*.46,0),n.push(m)}for(const f of[-.19,-.064,.064,.19]){const g=new Ft(c+.01,.009,.01);g.translate(0,-.007,f),n.push(g)}const l=oi(n.map(f=>f.toNonIndexed()),!1);l.computeVertexNormals();const u=l.attributes.position,h=l.attributes.uv;for(let f=0;f<u.count;f++){const g=u.getX(f),v=u.getZ(f),m=Yt(g/.376+.5,.01,.99),p=.04+Yt(v/.576+.5,0,1)*.42;h.setXY(f,m,p)}return h.needsUpdate=!0,l}function i1(i,t,e,n){const o=new le;o.name="DrainageGutters";const s=Qt.S_MIN,r=Qt.S_MAX,a=180,c=6,d=[],l=[];for(const y of[-1,1]){const N=[],L=[],O=[],X=[],B=[[1.745,-.004,.45],[1.77,.011,.65],[1.785,-.145,.1],[2.135,-.145,.1],[2.15,.011,.62],[2.185,.016,.52]];for(let V=0;V<=a;V++){const A=s+V/a*(r-s),U=Ae(A);for(let q=0;q<c;q++){const[H,$,tt]=B[q],j=y*H;N.push(U.center.x+U.right.x*j,$,U.center.z+U.right.z*j),L.push(H*1.5,A*.8),O.push(tt,tt*.99,tt*.96)}}for(let V=0;V<a;V++)for(let A=0;A<c-1;A++){const U=V*c+A,q=U+1,H=(V+1)*c+A,$=H+1;y===1?X.push(U,q,$,U,$,H):X.push(U,$,q,U,H,$)}const k=new Me;k.setAttribute("position",new ee(N,3)),k.setAttribute("uv",new ee(L,2)),k.setAttribute("color",new ee(O,3)),k.setIndex(X),k.computeVertexNormals(),d.push(k);const F=[],W=[],Y=[],et=200;for(let V=0;V<=et;V++){const A=s+V/et*(r-s),U=Ae(A),q=.014+.012*Math.sin(A*.85+y*1.4)+.008*Math.cos(A*2.3),H=.055+.025*Math.sin(A*1.15);for(let $=0;$<2;$++){const tt=$===0?2.155:2.165+H,j=$===0?.014:.022+q,Rt=y*tt;F.push(U.center.x+U.right.x*Rt,j,U.center.z+U.right.z*Rt),W.push($,A*1.2)}}for(let V=0;V<et;V++){const A=V*2,U=A+1,q=A+2,H=A+3;y===1?Y.push(A,U,H,A,H,q):Y.push(A,H,U,A,q,H)}const J=new Me;J.setAttribute("position",new ee(F,3)),J.setAttribute("uv",new ee(W,2)),J.setIndex(Y),J.computeVertexNormals(),l.push(J)}const u=new Nt({map:i.map||null,vertexColors:!0,roughness:.72,metalness:.05});typeof n=="function"&&n(u,e);const h=new it(oi(d.map(y=>y.toNonIndexed()),!1),u);h.name="DrainageTroughBase",h.receiveShadow=!0,o.add(h);const f=new Nt({color:3164704,roughness:.86,metalness:0});typeof n=="function"&&n(f,e);const g=new it(oi(l.map(y=>y.toNonIndexed()),!1),f);g.name="GutterJointMoss",g.receiveShadow=!0,o.add(g);const v=.6,m=Math.floor((r-s)/v),p={"-1":Un.filter(y=>y.side===-1).map(y=>y.gateS),1:Un.filter(y=>y.side===1).map(y=>y.gateS)},S=[],M=[],_=[],T=[],w=new Te,E=fe(2026);for(const y of[-1,1]){const N=p[String(y)],L=du.filter(O=>O.side===y);for(let O=0;O<m;O++){const X=s+(O+.5)*v,B=Ae(X),k=y*1.96,F=L.some(J=>Math.abs(J.s-X)<.72),W=N.some(J=>Math.abs(J-X)<.31||Math.abs(J+1.6-X)<.3),Y=O%7===3,et=!F&&(Y||W);if(w.position.set(B.center.x+B.right.x*k,Qt.GUTTER_TOP_Y,B.center.z+B.right.z*k),w.rotation.set(0,B.yaw,0),w.scale.set(1,1,1),w.updateMatrix(),et){_.push(w.matrix.clone());const J=.85+E()*.25;T.push(new Kt(.56*J,.45*J,.38*J))}else{S.push(w.matrix.clone());const J=.64+E()*.24,V=(E()-.5)*.04;M.push(new Kt(J+V,J,J-V*.7))}}}const C=e1(),b=new Nt({map:t.map||i.map||null,normalMap:t.normalMap||null,roughnessMap:t.roughnessMap||null,color:8158848,roughness:t.roughnessMap?.82:.48,metalness:.04});typeof n=="function"&&n(b,e);const x=new Vs(C,b,S.length);x.name="ConcreteGutterLids",x.receiveShadow=!0,x.castShadow=!1;for(let y=0;y<S.length;y++)x.setMatrixAt(y,S[y]),x.setColorAt(y,M[y]);if(x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0),o.add(x),_.length>0){const y=n1(),N=new Nt({color:8158848,roughness:.54,metalness:.48});typeof n=="function"&&n(N,e);const L=new Vs(y,N,_.length);L.name="DrainageSteelGrates",L.receiveShadow=!0,L.castShadow=!0;for(let O=0;O<_.length;O++)L.setMatrixAt(O,_[O]),L.setColorAt(O,T[O]);L.instanceMatrix.needsUpdate=!0,L.instanceColor&&(L.instanceColor.needsUpdate=!0),o.add(L)}return o}function o1(i,t,e,n){const o=new le;o.name="RoadSurfaceDetails";function s(p,S,M,_=.003){const T=Ae(S),w=ie(S,M,_,!0),E=ie(S,M+.15,_,!0),C=ie(S+.15,M,_,!0),b=E.clone().sub(w).normalize(),x=C.clone().sub(w).normalize(),y=new R().crossVectors(x,b).normalize();x.crossVectors(b,y).normalize();const N=new Wt().makeBasis(b,y,x);return p.position.copy(w),p.quaternion.setFromRotationMatrix(N),T}const r=new Nt({map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,color:7106678,roughness:.34,metalness:.72});typeof n=="function"&&n(r,e);const a=new Nt({color:2763824,roughness:.45,metalness:.65});typeof n=="function"&&n(a,e);const c=new re(.325,.335,.012,28),d=new Js(.32,.355,28);d.rotateX(-Math.PI/2);const l=[{s:5.6,u:-.36},{s:19.6,u:.28},{s:31.8,u:-.24},{s:52.4,u:.18}];for(const p of l){const S=new le,M=new it(c,r);M.position.y=-.002,M.receiveShadow=!0;const _=new it(d,a);_.position.y=.002,_.receiveShadow=!0,S.add(M,_),s(S,p.s,p.u,.004),o.add(S)}const u=Jg(),h=new Nt({map:u,roughness:.38,metalness:.68});typeof n=="function"&&n(h,e);const f=new Ft(.24,.012,.32),g=[{s:11.4,u:-1.42},{s:23.6,u:1.44},{s:37.5,u:-1.4}];for(const p of g){const S=new it(f,h);S.receiveShadow=!0,s(S,p.s,p.u,.003),o.add(S)}const v=new Nt({map:t.map||null,bumpMap:t.bumpMap||null,bumpScale:.015,color:9074024,roughness:.44,metalness:.76});typeof n=="function"&&n(v,e);const m=[{s:7.4,side:-1,len:1.15},{s:24.4,side:-1,len:1.05},{s:36.4,side:1,len:1.05}];for(const p of m){const S=Ae(p.s),M=.34,_=new Ft(M,.014,p.len),T=new it(_,v),w=p.side*1.62,E=ie(p.s,w,.006,!0);T.position.copy(E),T.rotation.y=S.yaw,T.rotateZ(-p.side*.055),T.castShadow=!0,T.receiveShadow=!0,o.add(T)}return o}function s1(i={},t=null,e={},n=null){const o=new le;o.name="AlleyRoadSystem";const s=Fo(i?.asphalt),r=s.map?null:qg(),a={map:s.map||r.map,normalMap:s.normalMap||r?.normalMap||null,roughnessMap:s.roughnessMap||r?.roughnessMap||null,puddleMap:s.puddleMap||i?.puddleMap||null},c=Fo(i?.concrete),d=c.map?c:$g(),l=Fo(i?.concrete_gutter||i?.concrete),u=l.map?l:d,h=Fo(i?.manhole),f=h.map?h:Kg(),g=Fo(i?.diamondPlate),v=g.map?g:Zg(),m=a.map?.repeat?.x??1,p=a.map?.repeat?.y??1,S=jg(m,p),{mat:M,customUniforms:_}=Qg(a,t,e,n),T=new it(S,M);T.name="CurvedAlleyRoad",T.receiveShadow=!0;function w(){if(!t)return;const y=t.texture||null;_.uReflectionMap.value!==y&&(_.uReflectionMap.value=y,_.uHasReflection.value=y?1:0);const N=t.textureMatrix?.value||t.textureMatrix;N&&N.isMatrix4&&_.uReflectionMatrix.value.copy(N)}T.onBeforeRender=()=>{w()},o.add(T);const E=t1(d,e,n);o.add(E);const C=i1(d,u,e,n);o.add(C);const b=o1(f,v,e,n);o.add(b);function x(y=0){_.uTime.value=y,w()}return{group:o,roadMesh:T,update:x}}const gl=["佐藤","鈴木","高橋","田中","渡辺","伊藤","山本","中村","小林","加藤","吉田","山田","佐々木","山口","松本","井上"];function wn(i){return i?i.isTexture?{map:i,normalMap:null,roughnessMap:null,bumpMap:null,emissiveMap:i}:{map:i.map||null,normalMap:i.normalMap||null,roughnessMap:i.roughnessMap||null,bumpMap:i.bumpMap||null,emissiveMap:i.emissiveMap||i.map||null}:{map:null,normalMap:null,roughnessMap:null,bumpMap:null,emissiveMap:null}}function Vn(i,t,e,{srgb:n=!0,repeat:o=[1,1]}={}){const s=document.createElement("canvas");s.width=i,s.height=t;const r=s.getContext("2d");e(r,i,t);const a=new Xe(s);return a.wrapS=Oe,a.wrapT=Oe,a.repeat.set(o[0],o[1]),a.colorSpace=n?te:xe,a.anisotropy=8,a.needsUpdate=!0,a}function Rs(i,t){const e=fe(t),n=new Kt(i),o=Math.round(n.r*255),s=Math.round(n.g*255),r=Math.round(n.b*255),a=Vn(256,256,(d,l,u)=>{d.fillStyle=`rgb(${o},${s},${r})`,d.fillRect(0,0,l,u);for(let h=0;h<6500;h++){const f=Math.floor((e()-.5)*32);d.fillStyle=`rgba(${Yt(o+f,0,255)},${Yt(s+f,0,255)},${Yt(r+f,0,255)},0.45)`,d.fillRect(e()*l,e()*u,1+e()*2,1+e()*2)}for(let h=0;h<28;h++){const f=e()*l,g=e()*u*.45,v=30+e()*140,m=d.createLinearGradient(f,g,f,g+v);m.addColorStop(0,"rgba(20,22,18,0.16)"),m.addColorStop(1,"rgba(20,22,18,0)"),d.fillStyle=m,d.fillRect(f,g,2+e()*4,v)}}),c=Vn(256,256,(d,l,u)=>{d.fillStyle="#808080",d.fillRect(0,0,l,u);for(let h=0;h<7e3;h++){const f=Math.floor(95+e()*65);d.fillStyle=`rgb(${f},${f},${f})`,d.fillRect(e()*l,e()*u,1.5,1.5)}},{srgb:!1});return{map:a,bumpMap:c}}function r1(i=3102){const t=fe(i),e=Vn(256,256,(o,s,r)=>{o.fillStyle="#2d2119",o.fillRect(0,0,s,r);const a=8,c=s/a;for(let d=0;d<a;d++){const l=d*c,u=.8+t()*.35;o.fillStyle=`rgb(${Math.round(48*u)},${Math.round(35*u)},${Math.round(25*u)})`,o.fillRect(l,0,c-2,r);for(let h=0;h<18;h++)o.fillStyle=t()>.5?"rgba(18,12,8,0.28)":"rgba(72,54,38,0.16)",o.fillRect(l+2+t()*(c-5),0,1+t()*1.5,r);o.fillStyle="rgba(10,8,6,0.85)",o.fillRect(l+c-2,0,2,r)}}),n=Vn(256,256,(o,s,r)=>{o.fillStyle="#909090",o.fillRect(0,0,s,r);const a=8,c=s/a;for(let d=0;d<a;d++)o.fillStyle="#282828",o.fillRect((d+1)*c-2,0,2,r)},{srgb:!1});return{map:e,bumpMap:n}}function a1(i=5109){const t=fe(i),e=Vn(256,256,(o,s,r)=>{o.fillStyle="#53585e",o.fillRect(0,0,s,r);const a=16,c=s/a;for(let d=0;d<a;d++){const l=d*c,u=o.createLinearGradient(l,0,l+c,0);u.addColorStop(0,"#3e4348"),u.addColorStop(.5,"#686e75"),u.addColorStop(1,"#393e43"),o.fillStyle=u,o.fillRect(l,0,c,r)}for(let d=0;d<45;d++)o.fillStyle=`rgba(92,56,34,${.08+t()*.16})`,o.fillRect(t()*s,t()*r,4+t()*16,8+t()*35)}),n=Vn(256,256,(o,s,r)=>{const c=s/16;for(let d=0;d<16;d++){const l=d*c,u=o.createLinearGradient(l,0,l+c,0);u.addColorStop(0,"#303030"),u.addColorStop(.5,"#e8e8e8"),u.addColorStop(1,"#303030"),o.fillStyle=u,o.fillRect(l,0,c,r)}},{srgb:!1});return{map:e,bumpMap:n}}function c1(){return Vn(128,128,(i,t,e)=>{i.fillStyle="#36322d",i.fillRect(0,0,t,e);const n=14,o=e/n;for(let s=0;s<n;s++){const r=s*o;i.fillStyle="#4c4640",i.fillRect(4,r+1,t-8,o*.52),i.fillStyle="#201d1a",i.fillRect(4,r+o*.58,t-8,o*.35)}i.strokeStyle="#24211e",i.lineWidth=4,i.strokeRect(2,2,t-4,e-4)})}function l1(){const i=fe(9941),t=Vn(256,64,(e,n,o)=>{const s=e.createLinearGradient(0,o,0,0);s.addColorStop(0,"#fff2cf"),s.addColorStop(.55,"#ffd796"),s.addColorStop(1,"#e39e52"),e.fillStyle=s,e.fillRect(0,0,n,o);for(let r=0;r<n;r+=4)e.fillStyle=r%8===0?"rgba(255,248,224,0.14)":"rgba(130,68,20,0.08)",e.fillRect(r,0,2,o);for(let r=0;r<650;r++){const a=.05+i()*.09;e.fillStyle=i()>.5?`rgba(255,244,210,${a})`:`rgba(120,62,18,${a})`,e.fillRect(i()*n,i()*o,1+i()*2,1+i()*2)}});return t.wrapS=$t,t.wrapT=$t,t}function u1(i){return Vn(96,224,(t,e,n)=>{t.fillStyle="#1c4f91",t.fillRect(0,0,e,n),t.strokeStyle="#eef3fa",t.lineWidth=4,t.strokeRect(4,4,e-8,n-8),t.fillStyle="#f4f7fc",t.font="bold 26px sans-serif",t.textAlign="center",t.textBaseline="middle",String(i).split("-").forEach((s,r)=>{t.fillText(s,e/2,46+r*54)})})}function d1(i){return Vn(96,224,(t,e,n)=>{t.fillStyle="#8b633c",t.fillRect(0,0,e,n),t.strokeStyle="#4e341c",t.lineWidth=4,t.strokeRect(3,3,e-6,n-6),t.fillStyle="#18120c",t.font="bold 34px serif",t.textAlign="center",t.textBaseline="middle",String(i).split("").forEach((s,r)=>{t.fillText(s,e/2,66+r*72)})})}function h1(i,t){const e=i?.createAddressPlateTexture,n="2-14",o=String(t+1);if(typeof e=="function")try{const s=e.length>=2?e(n,o):e(`${n}-${o}`);if(s&&s.isTexture)return s}catch{}return u1(`${n}-${o}`)}function f1(i,t){const e=i?.createNameplateTexture;if(typeof e=="function")try{const n=e(t);if(n&&n.isTexture)return n}catch{}return d1(t)}function p1(i,t,e){const n=tt=>(typeof e=="function"&&e(tt,t),tt),o=wn(i?.kawara),s=wn(i?.blockWall),r=wn(i?.wood_fence),a=wn(i?.window_lit),c=wn(i?.window_dark),d=wn(i?.lattice_door_lit),l=wn(i?.mortar_warm||i?.mortar),u=wn(i?.mortar_gray||i?.mortar_warm||i?.mortar),h=wn(i?.mortar_ochre||i?.mortar_warm||i?.mortar),f=wn(i?.mortar_sage||i?.mortar_warm||i?.mortar),g=l.map?null:Rs(8946813,101),v=u.map?null:Rs(7896194,202),m=h.map?null:Rs(8879467,303),p=f.map?null:Rs(7239793,404),S=wn(i?.wood_dark||i?.woodSiding),M=S.map?null:r1(505),_=wn(i?.galvanized),T=_.map?null:a1(606),w={mortar_warm:n(new Nt({map:l.map||g.map,normalMap:l.normalMap||null,roughnessMap:l.roughnessMap||null,bumpMap:l.normalMap?null:l.bumpMap||g.bumpMap,bumpScale:.015,color:l.map?13289150:16777215,roughness:l.roughnessMap?1:.88,metalness:.02})),mortar_gray:n(new Nt({map:u.map||v.map,normalMap:u.normalMap||null,roughnessMap:u.roughnessMap||null,bumpMap:u.normalMap?null:u.bumpMap||v.bumpMap,bumpScale:.015,color:u.map?12896720:16777215,roughness:u.roughnessMap?1:.88,metalness:.02})),mortar_ochre:n(new Nt({map:h.map||m.map,normalMap:h.normalMap||null,roughnessMap:h.roughnessMap||null,bumpMap:h.normalMap?null:h.bumpMap||m.bumpMap,bumpScale:.015,color:h.map?12761776:16777215,roughness:h.roughnessMap?1:.88,metalness:.02})),mortar_sage:n(new Nt({map:f.map||p.map,normalMap:f.normalMap||null,roughnessMap:f.roughnessMap||null,bumpMap:f.normalMap?null:f.bumpMap||p.bumpMap,bumpScale:.015,color:f.map?12239548:16777215,roughness:f.roughnessMap?1:.88,metalness:.02})),wood_dark:n(new Nt({map:S.map||M.map,normalMap:S.normalMap||null,roughnessMap:S.roughnessMap||null,bumpMap:S.normalMap?null:S.bumpMap||M.bumpMap,bumpScale:.018,color:S.map?10788762:13683910,roughness:S.roughnessMap?1:.8,metalness:.03})),galvanized:n(new Nt({map:_.map||T.map,normalMap:_.normalMap||null,roughnessMap:_.roughnessMap||null,bumpMap:_.normalMap?null:_.bumpMap||T.bumpMap,bumpScale:.018,color:13685978,roughness:_.roughnessMap?1:.58,metalness:.36}))},E=n(new Nt({color:4540234,roughness:.86,metalness:.04})),C=n(new Nt({color:2499620,roughness:.65,metalness:.15,envMapIntensity:.65})),b=n(new Nt({map:o.map||null,normalMap:o.normalMap||null,roughnessMap:o.roughnessMap||null,color:o.map?12107462:2895927,roughness:o.roughnessMap?.92:.45,metalness:.03,envMapIntensity:.68})),x=n(new Nt({map:o.map||null,normalMap:o.normalMap||null,roughnessMap:o.roughnessMap||null,color:o.map?9475742:2237997,roughness:o.roughnessMap?.9:.42,metalness:.04,envMapIntensity:.68})),y=n(new Nt({color:2499620,roughness:.74,metalness:.05,envMapIntensity:.65})),N=n(new Nt({color:4078392,roughness:.86,metalness:.02})),L=n(new Nt({color:2500651,roughness:.5,metalness:.36,envMapIntensity:.75})),O=n(new Nt({color:8817810,roughness:.34,metalness:.78})),X=n(new Nt({map:c1(),roughness:.64,metalness:.22})),B=n(new Nt({map:c.map||null,roughnessMap:c.roughnessMap||null,color:c.map?14213872:2239032,roughness:c.roughnessMap?1:.08,metalness:.15,envMapIntensity:1.6})),k=new Nt({map:a.map||null,emissiveMap:a.emissiveMap||null,roughnessMap:a.roughnessMap||null,color:16770238,emissive:new Kt(16754253),emissiveIntensity:3.1,roughness:a.roughnessMap?1:.22,metalness:.05}),F=new Nt({map:a.map||null,emissiveMap:a.emissiveMap||null,roughnessMap:a.roughnessMap||null,color:16771528,emissive:new Kt(16754253),emissiveIntensity:3.7,roughness:a.roughnessMap?1:.2,metalness:.05}),W=new Nt({map:d.map||null,emissiveMap:d.emissiveMap||null,normalMap:d.normalMap||null,roughnessMap:d.roughnessMap||null,color:16768432,emissive:new Kt(16753736),emissiveIntensity:3,roughness:d.roughnessMap?1:.35,metalness:.05}),Y=l1(),et=new Nt({map:Y,emissiveMap:Y,color:16770236,emissive:new Kt(16754764),emissiveIntensity:3.2,roughness:.22,metalness:.04}),J=n(new Nt({map:d.map||null,normalMap:d.normalMap||null,roughnessMap:d.roughnessMap||null,color:2892829,roughness:d.roughnessMap?1:.55,metalness:.12})),V=new Nt({color:16773332,emissive:new Kt(en.PORCH_WARM_HEX),emissiveIntensity:3.6,roughness:.2}),A=n(new Nt({map:s.map||null,normalMap:s.normalMap||null,roughnessMap:s.roughnessMap||null,color:s.map?12238008:7302762,roughness:s.roughnessMap?.96:.88,metalness:.02})),U=n(new Nt({color:5658706,roughness:.86,metalness:.03})),q=n(new Nt({map:r.map||M?.map||null,normalMap:r.normalMap||null,roughnessMap:r.roughnessMap||null,color:r.map?6050634:3878178,roughness:r.roughnessMap?1:.84,metalness:.03})),H=n(new Nt({color:6711920,roughness:.38,metalness:.68})),$=new Nt({color:15001836,roughness:.22,metalness:.05});return{wallMats:w,plinthMat:E,flashingMat:C,kawaraMat:b,ridgeMat:x,darkWoodMat:y,soffitMat:N,aluFrameMat:L,stainlessMat:O,shutterMat:X,windowDarkMat:B,windowLitWarmMat:k,windowLitBrightMat:F,latticeLitMat:W,transomLitMat:et,latticeDarkMat:J,lanternGlowMat:V,blockWallMat:A,copingMat:U,woodFenceMat:q,mailboxMat:H,insulatorMat:$,texMeta:{kawaraRepeat:o.map?.repeat||new Pt(1,1),blockRepeat:s.map?.repeat||new Pt(1,1),woodFenceRepeat:r.map?.repeat||new Pt(1,1)}}}function Je(i,t,e,n=1.6,o=1.6,s=null,r=!1){const a=new Ft(i,t,e);if(!r){const c=s?Math.min(s.x,6):1,d=s?Math.min(s.y,6):1,l=a.attributes.position,u=a.attributes.normal,h=a.attributes.uv;for(let f=0;f<l.count;f++){const g=Math.abs(u.getX(f)),v=Math.abs(u.getY(f));let m,p;g>.5?(m=e/(n*c),p=t/(o*d)):v>.5?(m=i/(n*c),p=e/(o*d)):(m=i/(n*c),p=t/(o*d)),h.setXY(f,h.getX(f)*m,h.getY(f)*p)}h.needsUpdate=!0}return a.toNonIndexed()}function Ca(i,t,e,n=1.56){const o=new Ft(i,t,e),s=o.attributes.position,r=o.attributes.normal,a=o.attributes.uv;for(let c=0;c<s.count;c++){const d=Math.abs(r.getX(c)),l=Math.abs(r.getY(c)),u=a.getX(c),h=a.getY(c);d>.5?a.setXY(c,u*(e/n),Yt(h,0,1)):l>.5?a.setXY(c,u*(i/n),Yt(h*(e/n),0,1)):a.setXY(c,u*(i/n),Yt(h,0,1))}return a.needsUpdate=!0,o.toNonIndexed()}function ja(){const i=new Map;function t(s,r,a=null){let c=r.index?r.toNonIndexed():r;a&&(c=c.clone(),c.applyMatrix4(a)),c.attributes.normal||c.computeVertexNormals(),i.has(s)||i.set(s,[]),i.get(s).push(c)}function e(s,r,a,c,d,l,u,h=0,f=0,g=0,v=1.8,m=1.8,p=null,S=!1){const M=Je(r,a,c,v,m,p,S),_=new Wt,T=new Ie().setFromEuler(new ze(h,f,g,"YXZ"));_.compose(new R(d,l,u),T,new R(1,1,1)),t(s,M,_)}function n(s,r,a,c,d,l,u,h,f=0,g=0,v=0){const m=new re(r,a,c,d).toNonIndexed(),p=new Wt,S=new Ie().setFromEuler(new ze(f,g,v,"YXZ"));p.compose(new R(l,u,h),S,new R(1,1,1)),t(s,m,p)}function o(s,r=new Set,a=new Set){const c=new le;c.name=s;for(const[d,l]of i.entries()){if(l.length===0)continue;const u=oi(l,!1);if(!u)continue;const h=new it(u,d);h.castShadow=r.has(d),h.receiveShadow=a.has(d),c.add(h)}return c}return{add:t,addBox:e,addCylinder:n,buildGroup:o}}function vl(i,t,e,n=1.8){const o=i*.5,s=e*.5,r=[[-o,0,s],[o,0,s],[0,t,s],[o,0,-s],[-o,0,-s],[0,t,-s],[-o,0,-s],[-o,0,s],[0,t,s],[-o,0,-s],[0,t,s],[0,t,-s],[o,0,s],[o,0,-s],[0,t,-s],[o,0,s],[0,t,-s],[0,t,s]],a=new Float32Array(r.length*3),c=new Float32Array(r.length*2);for(let l=0;l<r.length;l++){const[u,h,f]=r[l];a[l*3]=u,a[l*3+1]=h,a[l*3+2]=f,c[l*2]=(u+o)/n,c[l*2+1]=h/n}const d=new Me;return d.setAttribute("position",new Re(a,3)),d.setAttribute("uv",new Re(c,2)),d.computeVertexNormals(),d}function m1(i,t,e,n,o=1.45,s=null){const r=i*.5,a=t*.5,c=Math.max(.25,e*.5),d=s?Math.min(s.x,6):1,l=s?Math.min(s.y,6):1,u=[-r,0,a],h=[r,0,a],f=[r,0,-a],g=[-r,0,-a],v=[-c,n,0],m=[c,n,0],p=[[u,h,m],[u,m,v],[f,g,v],[f,v,m],[g,u,v],[h,f,m],[u,g,f],[u,f,h]],S=new Float32Array(p.length*9),M=new Float32Array(p.length*6);let _=0,T=0;for(const E of p)for(const[C,b,x]of E){S[_++]=C,S[_++]=b,S[_++]=x;const y=Math.hypot(b,Math.abs(x)>Math.abs(C)?a-Math.abs(x):r-Math.abs(C));M[T++]=(C+r+x*.15)/(o*d),M[T++]=(y+b)/(o*l)}const w=new Me;return w.setAttribute("position",new Re(S,3)),w.setAttribute("uv",new Re(M,2)),w.computeVertexNormals(),w}function Wo(i,t,{x:e,y:n,zFront:o,w:s,h:r,isLit:a,litMat:c,hasShutter:d=!1,shutterSide:l=1,hasGrille:u=!1}){const f=o+.055-.0325,g=.045;i.addBox(t.aluFrameMat,s,g,.065,e,n+r*.5-g*.5,f),i.addBox(t.aluFrameMat,s+.07,g*1.2,.09,e,n-r*.5+g*.4,o+.08-.045),i.addBox(t.aluFrameMat,g,r,.065,e-s*.5+g*.5,n,f),i.addBox(t.aluFrameMat,g,r,.065,e+s*.5-g*.5,n,f),i.addBox(t.aluFrameMat,.036,r-g*1.6,.024,e,n,o+.032),r>1.25&&i.addBox(t.aluFrameMat,s-g*1.6,.028,.022,e,n+r*.25,o+.032);const v=a?c:t.windowDarkMat;if(i.addBox(v,s-g*1.4,r-g*1.4,.008,e,n,o+.022,0,0,0,1,1,null,!0),d){const m=Yt(s*.46,.62,.86),p=r+.06,S=e+l*(s*.5+m*.5+.04);i.addBox(t.aluFrameMat,m+.04,p+.04,.075,S,n,o+.032),i.addBox(t.shutterMat,m-.02,p-.02,.016,S,n,o+.066,0,0,0,1,1,null,!0)}if(u){const m=s+.06,p=r+.04,S=o+.07;i.addBox(t.darkWoodMat,m,.035,.032,e,n+p*.46,S),i.addBox(t.darkWoodMat,m,.035,.032,e,n-p*.46,S);const M=Math.max(6,Math.round(m/.105));for(let _=0;_<M;_++){const T=e-m*.46+_/(M-1)*(m*.92);i.addBox(t.darkWoodMat,.022,p,.024,T,n,S)}}}function hu(i,t,{x:e,zFront:n,isLit:o}){const l=2.3950000000000005,u=1.84+.055+.28;i.addBox(t.plinthMat,1.48+.38,.18,.56,e,.06,n+.28),i.addBox(t.plinthMat,1.48+.24,.18,.34,e,.24,n+.17);const h=.07,f=.09,g=n+.07-f*.5;i.addBox(t.darkWoodMat,1.48+h*2,h,f,e,.36+u+h*.5,g),i.addBox(t.darkWoodMat,h,u+h,f,e-1.48*.5-h*.5,.36+(u+h)*.5,g),i.addBox(t.darkWoodMat,h,u+h,f,e+1.48*.5+h*.5,.36+(u+h)*.5,g),i.addBox(t.darkWoodMat,1.48+h*2,.055,f,e,.36+1.84+.055*.5,g),i.addBox(t.aluFrameMat,1.48,.04,.085,e,.36+.02,n+.03);const v=o?t.latticeLitMat:t.latticeDarkMat;i.addBox(v,1.48,1.84-.02,.016,e,.36+1.84*.5,n+.025,0,0,0,1,1,null,!0),i.addBox(o?t.transomLitMat:t.windowDarkMat,1.48,.28,.016,e,l,n+.025,0,0,0,1,1,null,!0),i.addBox(t.darkWoodMat,.032,.28,.024,e,l,n+.038),i.addBox(t.darkWoodMat,1.48-.02,.052,.024,e,.36+1.84*.31,n+.038),i.addBox(t.darkWoodMat,.052,1.84-.02,.028,e,.36+1.84*.5,n+.04);for(let w=0;w<2;w++){const E=w===0?.04296875:.515625,b=(w===0?248/512:490/512)-E;for(let x=1;x<=9;x++){const y=E+x/10*b,N=e+(y-.5)*1.48;i.addBox(t.darkWoodMat,.018,1.84*.66,.014,N,.36+1.84*.65,n+.037)}}const m=1.48+.62,p=.56,S=.36+u+.16;i.addBox(t.darkWoodMat,m,.05,p,e,S,n+p*.5-.01,.22,0,0),i.addBox(t.kawaraMat,m+.06,.045,p+.06,e,S+.045,n+p*.5,.22,0,0,1.3,1.3,t.texMeta.kawaraRepeat);for(const w of[-1,1])i.addBox(t.darkWoodMat,.055,.055,.48,e+w*(m*.43),S-.14,n+.17,-.52,0,0);const M=e+(e>0?-1.48*.5-.24:1.48*.5+.24),_=.36+1.62;i.addBox(t.aluFrameMat,.06,.12,.04,M,_,n+.02),i.addBox(t.aluFrameMat,.15,.04,.15,M,_+.09,n+.09),i.addBox(o?t.lanternGlowMat:t.windowDarkMat,.11,.14,.11,M,_+.01,n+.09,0,0,0,1,1,null,!0),i.addBox(t.aluFrameMat,.13,.03,.13,M,_-.065,n+.09);const T=e+(e>0?1.48*.5+.24:-1.48*.5-.24);return i.addBox(t.mailboxMat,.24,.28,.1,T,.36+1.15,n+.05),i.addBox(t.aluFrameMat,.2,.035,.02,T,.36+1.24,n+.105),{lanternLocal:new R(M,_,n+.24),doorLocal:new R(e,.36+1.25,n+.32)}}function g1(i,t,{x:e,y:n,zFront:o,w:s}){const a=o+.34;i.addBox(t.flashingMat,s,.11,.68,e,n,a);for(const l of[-s*.42,0,s*.42])i.addBox(t.aluFrameMat,.06,.08,.68*.85,e+l,n-.1,a-.04,.18,0,0);const c=1.02;i.addBox(t.aluFrameMat,s,.045,.045,e,n+c,o+.68-.03),i.addBox(t.aluFrameMat,s,.03,.03,e,n+.18,o+.68-.03),i.addBox(t.aluFrameMat,.045,.045,.68,e-s*.5+.025,n+c,a),i.addBox(t.aluFrameMat,.045,.045,.68,e+s*.5-.025,n+c,a);const d=Math.max(8,Math.round(s/.14));for(let l=0;l<d;l++){const u=e-s*.48+l/(d-1)*(s*.96);i.addBox(t.aluFrameMat,.02,c-.06,.02,u,n+c*.5,o+.68-.03)}for(const l of[-s*.5+.025,s*.5-.025])for(let u=1;u<=3;u++)i.addBox(t.aluFrameMat,.02,c-.06,.02,e+l,n+c*.5,o+u*(.68*.24));i.addCylinder(t.stainlessMat,.015,.015,s+.28,8,e,n+c+.44,o+.68*.65,0,0,Math.PI*.5);for(const l of[-1,1])i.addBox(t.aluFrameMat,.025,.5,.025,e+l*(s*.44),n+c+.24,o+.68*.85,-.35,0,0)}function v1(i,t,{width:e,eaveY:n,eaveZ:o,wallZ:s,cornerX:r}){i.addBox(t.flashingMat,e,.065,.07,0,n-.03,o+.035);const a=r;i.addBox(t.flashingMat,.12,.14,.11,a,n-.09,o+.02);const c=Math.hypot(o-s,.25);i.addCylinder(t.flashingMat,.03,.03,c,8,a,n-.24,.5*(o+s)+.03,-Math.atan2(o-s,.25),0,0);const d=n-.34;i.addCylinder(t.flashingMat,.03,.03,d,8,a,d*.5,s+.045);for(const l of[.85,2.25,3.85])l<d&&i.addBox(t.aluFrameMat,.08,.025,.075,a,l,s+.03)}function fu(i,t,{roofStyle:e,width:n,depth:o,wallYTop:s,frontZ:r=0,rng:a}){const l=n+.84,u=o+.54+.44,h=r-o*.5+(.54-.44)*.5,f=r+.54,g=.42+a()*.07;if(e==="gable_parallel"){const _=u*.5,T=_*g,w=Math.atan2(T,_),E=Math.hypot(_,T)+.06;i.addBox(t.kawaraMat,l,.11,E,0,s+T*.5,h+_*.5,w,0,0,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.kawaraMat,l,.11,E,0,s+T*.5,h-_*.5,-w,0,0,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.soffitMat,l-.08,.04,E-.1,0,s+T*.5-.06,h+_*.5,w,0,0),i.addBox(t.darkWoodMat,l,.12,.055,0,s-.03,f-.02);const C=Math.max(8,Math.round(l/.48));for(let N=0;N<C;N++){const L=-l*.48+N/(C-1)*(l*.96);i.addBox(t.darkWoodMat,.048,.052,.7,L,s+.015,r+.54*.42,w,0,0)}const b=vl(o,o*.5*g,n-.04),x=new Wt().compose(new R(0,s,h),new Ie().setFromAxisAngle(new R(0,1,0),Math.PI*.5),new R(1,1,1));i.add(t.darkWoodMat,b,x);const y=s+T+.08;i.addBox(t.ridgeMat,l+.06,.16,.24,0,y,h),i.addBox(t.ridgeMat,l+.08,.09,.3,0,y-.05,h);for(const N of[-l*.5,l*.5])i.addBox(t.ridgeMat,.12,.24,.28,N,y+.05,h);return{eaveY:s-.05,eaveZ:f,ridgeY:y}}if(e==="gable_front"){const _=l*.5,T=_*(g*.88),w=Math.atan2(T,_),E=Math.hypot(_,T)+.06;i.addBox(t.kawaraMat,E,.11,u,-_*.5,s+T*.5,h,0,0,w,1.45,1.45,t.texMeta.kawaraRepeat),i.addBox(t.kawaraMat,E,.11,u,_*.5,s+T*.5,h,0,0,-w,1.45,1.45,t.texMeta.kawaraRepeat);const C=vl(n,n*.5*(g*.88),o);i.add(t.wallMats.wood_dark,C,new Wt().makeTranslation(0,s,r-o*.5));for(const y of[-1,1]){i.addBox(t.darkWoodMat,E,.13,.075,y*_*.5,s+T*.5-.04,f-.04,0,0,-y*w);const N=6;for(let L=0;L<N;L++){const O=(L+.5)/N,X=y*O*_*.92,B=s+(1-O)*T-.04;i.addBox(t.darkWoodMat,.055,.075,.54+.14,X,B,r+.54*.45)}}i.addBox(t.shutterMat,.56,.34,.06,0,s+T*.42,r+.032,0,0,0,1,1,null,!0);const b=s+T+.08;i.addBox(t.ridgeMat,.24,.16,u+.06,0,b,h),i.addBox(t.ridgeMat,.28,.25,.14,0,b+.05,f),i.addBox(t.ridgeMat,.28,.25,.14,0,b+.05,h-u*.5);const x=r+.22;return i.addBox(t.darkWoodMat,n+.3,.05,.44,0,s-.015,x-.01,.24,0,0),i.addBox(t.kawaraMat,n+.36,.06,.48,0,s+.042,x,.24,0,0,1.45,1.45,t.texMeta.kawaraRepeat),{eaveY:s-.04,eaveZ:r+.42,ridgeY:b}}const v=Math.min(u,l)*.46*g,m=Math.max(1.2,l-u*.72),p=m1(l,u,m,v,1.45,t.texMeta.kawaraRepeat);i.add(t.kawaraMat,p,new Wt().makeTranslation(0,s,h)),i.addBox(t.darkWoodMat,l,.11,.055,0,s-.03,f-.02);const S=Math.max(8,Math.round(l/.48));for(let _=0;_<S;_++){const T=-l*.47+_/(S-1)*(l*.94);i.addBox(t.darkWoodMat,.048,.06,.62,T,s-.01,r+.54*.45,.25,0,0)}const M=s+v+.06;i.addBox(t.ridgeMat,m+.12,.15,.22,0,M,h);for(const _ of[-1,1]){i.addBox(t.ridgeMat,.12,.2,.24,_*(m*.5+.05),M+.03,h);for(const T of[-1,1]){const w=new R(_*(m*.5),s+v+.04,h),E=new R(_*(l*.5-.04),s+.05,h+T*(u*.5-.04)),C=w.clone().add(E).multiplyScalar(.5),b=E.clone().sub(w),x=b.length(),y=new Ie().setFromUnitVectors(new R(0,0,1),b.normalize()),N=new Wt().compose(C,y,new R(1,1,1));i.add(t.ridgeMat,Je(.14,.11,x,1,1,null,!0),N)}}return{eaveY:s-.05,eaveZ:f,ridgeY:M}}function _1(i,t,e,n,o){const s=fe(10007+t*919),r=.5*(i.sStart+i.sEnd),c=Ae(r).right.clone().multiplyScalar(-i.side),d=new R(0,1,0),l=new R().crossVectors(d,c).normalize(),u=new Wt().makeBasis(l,d,c),h=ie(r,i.side*(Qt.WALL_LINE+i.setback),0,!0),f=new le;f.name=`HouseLot_${i.id}`;const g=ja(),v=i.sEnd-i.sStart,m=Math.max(4.6,v-.58),p=6.2+s()*1.1,S=.44,M=.38,_=2.72,T=M+_,w=2.52+s()*.14,E=T+w,C=s()>.45?.18:0;g.addBox(e.plinthMat,m+.04,S,p+.04,0,M-S*.5,-p*.5),g.addBox(e.flashingMat,m+.07,.036,p+.07,0,M+.015,-p*.5);const b=-i.side*(i.gateS-r),x=Yt(b,-m*.5+1.15,m*.5-1.15),y=x>=0?-1:1,N=y*Yt(m*.25,1.4,2.5),L=r-i.side*N,X=!(i.treePocket&&Math.abs(L-i.treePocket.s)<1.15)&&Math.abs(N-x)>2,B=-y*(m*.14),k=i.hasBalcony?1.85:1.65,F=y*(m*.3),W=Math.abs(F-B)>2.15,Y=e.wallMats[i.lowerStyle]||e.wallMats.mortar_gray;if(g.addBox(Y,m,_,p,0,M+_*.5,-p*.5,0,0,0,1.8,1.8),i.lowerStyle==="wood_dark"){const Dt=Math.round(m/.48);for(let pt=0;pt<=Dt;pt++){const It=-m*.48+pt/Dt*(m*.96);Math.abs(It-x)<.84||X&&Math.abs(It-N)<.8||g.addBox(e.darkWoodMat,.022,_-.04,.018,It,M+_*.5,.008)}}const et=e.wallMats[i.wallStyle]||e.wallMats.mortar_warm,J=p-C,V=-C-J*.5,A=-C;if(g.addBox(et,m,w,J,0,T+w*.5,V,0,0,0,1.8,1.8),g.addBox(e.darkWoodMat,m+.08,.09,.08,0,T,A+.02),i.wallStyle==="wood_dark"){const Dt=Math.round(m/.52);for(let pt=0;pt<=Dt;pt++){const It=-m*.48+pt/Dt*(m*.96);Math.abs(It-B)<k*.52||W&&Math.abs(It-F)<.56||g.addBox(e.darkWoodMat,.02,w-.06,.018,It,T+w*.5,A+.008)}}let U=m-.4,q=0;i.treePocket&&i.treePocket.kind==="hero_pine"&&(U=m*.56,q=(Math.sign(-i.side*(i.gateS-r))||1)*(m*.2));const H=Math.min(.56,i.setback*.62)+C,$=T-.06,tt=.26,j=A+H*.5,Rt=Math.max(5,Math.round(U/.52));for(let Dt=0;Dt<Rt;Dt++){const pt=q-U*.46+Dt/(Rt-1)*(U*.92);g.addBox(e.darkWoodMat,.042,.044,H*.92,pt,$-.045,j-.03,tt,0,0)}g.addBox(e.soffitMat,U-.04,.025,H,q,$-.012,j-.02,tt,0,0),g.addBox(e.kawaraMat,U,.062,H+.06,q,$+.032,j,tt,0,0,1.35,1.35,e.texMeta.kawaraRepeat);const Ct=H*.5+.03,mt=j+Ct*Math.cos(tt),z=$+.01-Ct*Math.sin(tt);g.addBox(e.flashingMat,U+.04,.055,.055,q,z-.018,mt+.03);const Ot=fu(g,e,{roofStyle:i.roofStyle,width:m,depth:J,wallYTop:E,frontZ:A,rng:s}),St=t%2===0?1:-1;v1(g,e,{width:m+.84,eaveY:Ot.eaveY,eaveZ:Ot.eaveZ,wallZ:A,cornerX:St*(m*.48)});const Mt=hu(g,e,{x,zFront:0,isLit:i.hasLitGenkan}),wt=i.id==="L4"||i.id==="R4"||i.id==="R6";X&&Wo(g,e,{x:N,y:1.78,zFront:0,w:1.48,h:1.06,isLit:wt,litMat:e.windowLitWarmMat,hasShutter:s()>.55,shutterSide:y,hasGrille:s()>.22});const zt=t%2===0?e.windowLitWarmMat:e.windowLitBrightMat;Wo(g,e,{x:B,y:T+1.32,zFront:A,w:k,h:i.hasBalcony?1.56:1.24,isLit:!!i.litUpperWindow,litMat:zt,hasShutter:!0,shutterSide:-y,hasGrille:!1}),W&&Wo(g,e,{x:F,y:T+1.38,zFront:A,w:1.04,h:.98,isLit:!!i.litUpperWindow&&s()>.58,litMat:e.windowLitWarmMat,hasShutter:!1,hasGrille:s()>.65}),i.hasBalcony&&g1(g,e,{x:B,y:T+.08,zFront:A,w:Math.min(m*.48,3.2)});const bt=Yt(x*.4,-m*.35,m*.35),D=r-i.side*bt,P=i.side*(Qt.WALL_LINE+i.setback-.35),K=.35,Z=Yt(Ot.eaveY+.02,5.4,5.9);g.addBox(e.aluFrameMat,.14,.03,.14,bt,Z,K-.05),g.addCylinder(e.insulatorMat,.025,.025,.055,8,bt-.04,Z+.03,K),g.addCylinder(e.insulatorMat,.025,.025,.055,8,bt+.04,Z+.03,K);const st=new Set([Y,et,e.plinthMat,e.kawaraMat,e.ridgeMat,e.darkWoodMat,e.aluFrameMat]),nt=new Set([Y,et,e.plinthMat,e.kawaraMat,e.ridgeMat,e.darkWoodMat,e.soffitMat,e.shutterMat,e.windowDarkMat]),xt=g.buildGroup(`House_${i.id}`,st,nt),_t=new Wt().compose(h,new Ie().setFromRotationMatrix(u),new R(1,1,1));xt.position.copy(h),xt.quaternion.setFromRotationMatrix(u),f.add(xt);const At=x1(i,t,e);if(f.add(At.fenceGroup),M1(f,At,t,o),n){const Dt=pt=>pt.clone().applyMatrix4(_t);if(i.hasLitGenkan&&n.lightAnchors&&n.lightAnchors.push({type:"porch",position:Dt(Mt.lanternLocal),color:en.PORCH_WARM_HEX,intensity:2.8,distance:6.4,castShadow:!1}),i.litUpperWindow&&n.lightAnchors){const pt=Dt(new R(B,T+1.32,A+.35));n.lightAnchors.push({type:"window",position:pt,color:en.WINDOW_WARM_HEX,intensity:1.65,distance:6.6,castShadow:!1})}if(n.wireAnchors){const pt=ie(D,P,Z,!0);n.wireAnchors.push({side:i.side,s:D,position:pt,lotId:i.id})}n.wallZones&&n.wallZones.push({side:i.side,sStart:i.sStart,sEnd:i.sEnd,gateS:i.gateS,setback:i.setback,houseFaceU:i.side*(Qt.WALL_LINE+i.setback),fenceHeight:i.fenceHeight,hasACGround:!!i.hasACGround,hasACEave:!!i.hasACEave,lotId:i.id})}return f}function x1(i,t,e){const n=ja(),o=Qt.WALL_LINE,s=.16,r=i.side*(o+s*.5),a=i.fenceHeight||1.44,c=.06,d=.575,l=[[i.sStart,Math.max(i.sStart,i.gateS-d-.26)],[Math.min(i.sEnd,i.gateS+d+.26),i.sEnd]];for(const[L,O]of l){const X=O-L;if(X<.18)continue;const B=Math.max(1,Math.ceil(X/2.1));for(let k=0;k<B;k++){const F=L+k/B*X,W=L+(k+1)/B*X,Y=.5*(F+W),et=ie(F,r,0,!0),J=ie(W,r,0,!0),V=et.clone().add(J).multiplyScalar(.5),A=J.clone().sub(et),U=A.length()+.015;A.y=0,A.normalize();const q=new R(0,1,0),H=new R().crossVectors(A,q).normalize();H.dot(Ae(Y).right.clone().multiplyScalar(i.side))<0&&H.negate();const $=new Wt().makeBasis(A,q,H),tt=new Ie().setFromRotationMatrix($);if(i.fenceStyle==="wood_tiled"){const j=.38+c,Rt=a-.38,Ct=new Wt().compose(new R(V.x,V.y-c+j*.5,V.z),tt,new R(1,1,1));n.add(e.plinthMat,Je(U,j,s,1.5,1),Ct);const mt=new Wt().compose(new R(V.x,V.y+.38+Rt*.5,V.z),tt,new R(1,1,1));n.add(e.woodFenceMat,Je(U,Rt,.065,1.5,Rt,e.texMeta.woodFenceRepeat),mt);const z=et.clone(),Ot=new Wt().compose(new R(z.x,V.y+.38+Rt*.5,z.z),tt,new R(1,1,1));n.add(e.darkWoodMat,Je(.11,Rt+.04,.11,1,1),Ot);const St=V.y+a+.045,Mt=tt.clone().multiply(new Ie().setFromAxisAngle(new R(1,0,0),.32)),wt=tt.clone().multiply(new Ie().setFromAxisAngle(new R(1,0,0),-.32)),zt=H.clone().multiplyScalar(.085);n.add(e.kawaraMat,Je(U+.03,.045,.19,1.2,1.2,e.texMeta.kawaraRepeat),new Wt().compose(new R(V.x+zt.x,St,V.z+zt.z),Mt,new R(1,1,1))),n.add(e.kawaraMat,Je(U+.03,.045,.19,1.2,1.2,e.texMeta.kawaraRepeat),new Wt().compose(new R(V.x-zt.x,St,V.z-zt.z),wt,new R(1,1,1))),n.add(e.ridgeMat,Je(U+.03,.055,.075,1,1),new Wt().compose(new R(V.x,St+.035,V.z),tt,new R(1,1,1)))}else{const j=a+c,Rt=new Wt().compose(new R(V.x,V.y-c+j*.5,V.z),tt,new R(1,1,1));n.add(e.blockWallMat,Ca(U,j,s,1.56),Rt);const Ct=new Wt().compose(new R(V.x,V.y+a+.03,V.z),tt,new R(1,1,1));n.add(e.copingMat,Je(U+.02,.065,.215,1.5,.5),Ct)}}}const h=Ae(i.gateS).right.clone().multiplyScalar(-i.side),f=new R(0,1,0),g=new R().crossVectors(f,h).normalize(),v=new Ie().setFromRotationMatrix(new Wt().makeBasis(g,f,h)),m=a+.14+c,p=a+.14,S=i.side*(o+.12),M=i.gateS-d-.13,_=i.gateS+d+.13;for(const L of[M,_]){const O=ie(L,S,0,!0),B=Ae(L).right.clone().multiplyScalar(-i.side),k=new R().crossVectors(f,B).normalize(),F=new Ie().setFromRotationMatrix(new Wt().makeBasis(k,f,B));n.add(e.blockWallMat,Ca(.26,m,.26,1.56),new Wt().compose(new R(O.x,O.y-c+m*.5,O.z),F,new R(1,1,1))),n.add(e.copingMat,Je(.31,.065,.31,1,1),new Wt().compose(new R(O.x,O.y+p+.03,O.z),F,new R(1,1,1)))}const T=ie(i.gateS,S,0,!0),w=Math.min(1.08,a-.22),E=T.y+.05+w*.5;n.add(e.aluFrameMat,Je(1.06,.045,.04,1,1),new Wt().compose(new R(T.x,T.y+.05+w,T.z),v,new R(1,1,1))),n.add(e.aluFrameMat,Je(1.06,.045,.04,1,1),new Wt().compose(new R(T.x,T.y+.07,T.z),v,new R(1,1,1)));const C=10;for(let L=0;L<C;L++){const O=L/(C-1)-.5,X=T.clone().addScaledVector(g,O*.96);n.add(e.darkWoodMat,Je(.038,w-.03,.032,1,1),new Wt().compose(new R(X.x,E,X.z),v,new R(1,1,1)))}const b=T.clone().addScaledVector(g,.4);n.add(e.stainlessMat,Je(.06,.14,.06,1,1),new Wt().compose(new R(b.x,T.y+.78,b.z),v,new R(1,1,1)));const x=ie(M,S,0,!0),y=x.clone().addScaledVector(h,.135);return n.add(e.mailboxMat,Je(.18,.1,.04,1,1),new Wt().compose(new R(y.x,x.y+a*.62,y.z),v,new R(1,1,1))),n.add(e.aluFrameMat,Je(.07,.11,.025,1,1),new Wt().compose(new R(y.x,x.y+a*.76,y.z),v,new R(1,1,1))),{fenceGroup:n.buildGroup(`Fence_${i.id}`,new Set([e.blockWallMat,e.copingMat,e.woodFenceMat,e.kawaraMat,e.darkWoodMat,e.aluFrameMat]),new Set([e.blockWallMat,e.copingMat,e.woodFenceMat,e.kawaraMat,e.plinthMat])),pLeftS:M,pRightS:_,pillarU:S,fenceH:a,gStreetward:h,gQuat:v}}function M1(i,t,e,n){const{pLeftS:o,pRightS:s,pillarU:r,fenceH:a,gStreetward:c,gQuat:d}=t,l=ie(o,r,0,!0),u=l.clone().addScaledVector(c,.136),h=h1(n,e),f=new Nt({map:h,roughness:.42,metalness:.15}),g=new it(new Hn(.085,.21),f);g.position.set(u.x,l.y+a*.88,u.z),g.quaternion.copy(d),i.add(g);const v=ie(s,r,0,!0),m=v.clone().addScaledVector(c,.136),p=gl[e%gl.length],S=f1(n,p),M=new Nt({map:S,roughness:.68,metalness:.04}),_=new it(new Hn(.075,.175),M);_.position.set(m.x,v.y+a*.86,m.z),_.quaternion.copy(d),i.add(_)}function S1(i){const t=new le;return t.name="ClosingVistaHouses",[{id:"C0",s:76.2,u:3.3,yawOffset:Math.PI*.5+.18,w:8.4,d:6.4,wallStyle:"mortar_warm",lowerStyle:"wood_dark",roofStyle:"gable_front",litUpper:!0,litGenkan:!0},{id:"C1",s:81.2,u:-.4,yawOffset:Math.PI-.22,w:9.2,d:6.6,wallStyle:"mortar_ochre",lowerStyle:"mortar_ochre",roofStyle:"gable_parallel",litUpper:!0,litGenkan:!1},{id:"C2",s:79.4,u:-4.4,yawOffset:-Math.PI*.5-.12,w:8.6,d:6.2,wallStyle:"mortar_gray",lowerStyle:"wood_dark",roofStyle:"hip",litUpper:!1,litGenkan:!0}].forEach((n,o)=>{const s=ja(),r=.44,a=2.75,c=2.6,d=.38+a,l=d+c;s.addBox(i.plinthMat,n.w+.04,r,n.d+.04,0,.38-r*.5,-n.d*.5),s.addBox(i.wallMats[n.lowerStyle]||i.wallMats.mortar_gray,n.w,a,n.d,0,.38+a*.5,-n.d*.5,0,0,0,1.8,1.8),s.addBox(i.wallMats[n.wallStyle]||i.wallMats.mortar_warm,n.w,c,n.d,0,d+c*.5,-n.d*.5,0,0,0,1.8,1.8),fu(s,i,{roofStyle:n.roofStyle,width:n.w,depth:n.d,wallYTop:l,rng:fe(8800+o)}),Wo(s,i,{x:-1.4,y:d+1.32,zFront:0,w:1.7,h:1.25,isLit:n.litUpper,litMat:i.windowLitWarmMat,hasShutter:!0,shutterSide:-1}),Wo(s,i,{x:1.8,y:d+1.32,zFront:0,w:1.2,h:1.05,isLit:o===1,litMat:i.windowLitBrightMat}),hu(s,i,{x:1.5,zFront:0,isLit:n.litGenkan}),s.add(i.blockWallMat,Ca(n.w+.8,1.48,.16,1.56),new Wt().makeTranslation(0,.7,.75)),s.addBox(i.copingMat,n.w+.84,.065,.21,0,1.46,.75);const u=s.buildGroup(`VistaHouse_${n.id}`,new Set([i.kawaraMat,i.ridgeMat,i.blockWallMat]),new Set([i.kawaraMat,i.blockWallMat])),h=Ae(n.s),f=ie(n.s,n.u,0,!0);u.position.copy(f),u.rotation.y=h.yaw+n.yawOffset,t.add(u)}),t}function y1(i={},t=null,e={},n=null){const o=new le;o.name="JapaneseResidentialArchitecture";const s=p1(i,e,n);Un.forEach((a,c)=>{const d=_1(a,c,s,t,i);o.add(d)});const r=S1(s);return o.add(r),Object.defineProperty(o,"group",{value:o,enumerable:!1}),o}function w1(i){return i?i.isTexture?{map:i}:i:{}}function b1(i){const t=new R(0,1,0),e=i.tangent.clone().negate(),n=new Wt().makeBasis(i.right,t,e);return new Ie().setFromRotationMatrix(n)}function E1(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d");t.fillStyle="#f2be1a",t.fillRect(0,0,i.width,i.height);const e=8,n=i.width/e;t.fillStyle="#15171a";for(let r=0;r<e;r+=2)t.fillRect(r*n,0,n,i.height);t.fillStyle="rgba(20, 22, 24, 0.35)",t.fillRect(0,0,i.width,8),t.fillRect(0,i.height-14,i.width,14);const o=t.createLinearGradient(0,i.height*.55,0,i.height);o.addColorStop(0,"rgba(30, 32, 28, 0)"),o.addColorStop(1,"rgba(28, 30, 25, 0.36)"),t.fillStyle=o,t.fillRect(0,0,i.width,i.height);const s=new Xe(i);return s.wrapS=Oe,s.wrapT=$t,s.colorSpace=te,s.anisotropy=8,s}function T1(i){const t=document.createElement("canvas");t.width=128,t.height=256;const e=t.getContext("2d");e.fillStyle="#eceee8",e.fillRect(0,0,128,256),e.strokeStyle="#1d3258",e.lineWidth=6,e.strokeRect(8,8,112,240),e.fillStyle="#1b2c4e",e.font="bold 26px sans-serif",e.textAlign="center",i.split("").forEach((s,r)=>{e.fillText(s,64,48+r*32)}),e.fillStyle="rgba(40, 42, 36, 0.16)",e.fillRect(10,212,108,32);const o=new Xe(t);return o.colorSpace=te,o}function A1(){const i=document.createElement("canvas");i.width=256,i.height=512;const t=i.getContext("2d"),e=fe(9012);t.fillStyle="#8b8d88",t.fillRect(0,0,256,512);for(let s=0;s<2400;s++){const r=e()*256,a=e()*512,c=Math.floor(110+e()*52);t.fillStyle=`rgba(${c},${c},${c-3},0.22)`,t.fillRect(r,a,2+e()*5,2+e()*8)}const n=t.createLinearGradient(0,360,0,512);n.addColorStop(0,"rgba(35, 40, 32, 0)"),n.addColorStop(1,"rgba(34, 42, 30, 0.45)"),t.fillStyle=n,t.fillRect(0,360,256,152);const o=new Xe(i);return o.wrapS=Oe,o.wrapT=$t,o.colorSpace=te,o}function R1(){const i=[new Pt(0,0),new Pt(.014,0),new Pt(.014,.032),new Pt(.046,.044),new Pt(.046,.062),new Pt(.028,.072),new Pt(.042,.088),new Pt(.042,.106),new Pt(.025,.118),new Pt(.022,.142),new Pt(0,.146)];return new qo(i,12)}function C1(i,t,e,n,o=22,s=5,r=0){const a=[],d=new R().subVectors(t,i),l=new R(-d.z,0,d.x).normalize();for(let h=0;h<=8;h++){const f=h/8,g=new R().lerpVectors(i,t,f),v=4*f*(1-f);g.y-=e*v,r!==0&&g.addScaledVector(l,r*v),a.push(g)}const u=new hn(a);return new In(u,o,n,s,!1)}function P1(i,t,e,n,o){const s=new le,r=-t*.24,a=new it(new Ft(i,.068,.062),e);a.position.set(r,0,0),a.castShadow=!0,s.add(a);const c=new it(new re(.125,.128,.075,14),e);s.add(c);const d=new Ft(.028,.58,.012);for(const h of[-1,1]){const f=new it(d,e),g=r+h*(i*.34);f.position.set(g*.5,-.22,h*.025),f.rotation.z=Math.atan2(g,.44),s.add(f)}const l=[r-i*.42,r-i*.14,r+i*.14,r+i*.42],u=[];for(const h of l){const f=new it(n,o);f.position.set(h,.034,0),f.castShadow=!0,s.add(f);const g=new Te;g.position.set(h,.17,0),s.add(g),u.push(g)}return{armGroup:s,pinTips:u}}function L1(i,t,e,n,o){const s=new le,r=-i*.34;for(const h of[.16,-.18]){const f=new it(new re(.124,.126,.042,16),e);f.position.y=h,s.add(f);const g=new it(new Ft(.28,.036,.045),e);g.position.set(r*.5,h,0),s.add(g)}const a=new it(new re(.215,.21,.68,20),t);a.position.set(r,0,0),a.castShadow=!0,a.receiveShadow=!0,s.add(a);const c=new Ft(.016,.52,.045);for(let h=0;h<8;h++){const f=h/8*Math.PI*2,g=new it(c,t);g.position.set(r+Math.cos(f)*.218,-.02,Math.sin(f)*.218),g.rotation.y=-f,s.add(g)}const d=new it(new re(.232,.232,.045,20),t);d.position.set(r,.345,0),s.add(d);const l=new it(new re(.19,.228,.045,20),t);l.position.set(r,.385,0),s.add(l);const u=new re(.02,.028,.16,10);for(const[h,f,g]of[[-.08,.06,.15],[.08,.06,-.15],[-.06,-.1,.1],[.06,-.1,-.1]]){const v=new it(u,n);v.position.set(r+h,.47,f),v.rotation.z=g,s.add(v);const m=new hn([new R(r+h,.54,f),new R(r+h*1.4,.72,f*.6),new R(r*.5+h*1.8,.85,f*.2)]),p=new it(new In(m,10,.009,5,!1),o);s.add(p)}return s}function D1(i,t,e,n){const o=new le,s=-i,r=new it(new re(.145,.148,.11,16),t);o.add(r);const a=new it(new Ft(.42,.025,.025),t);a.position.set(s*.22,-.09,0),a.rotation.z=s*.42,o.add(a);const c=new hn([new R(s*.11,0,0),new R(s*.46,.18,0),new R(s*.78,.27,0),new R(s*.95,.25,0)]),d=new it(new In(c,14,.021,8,!1),t);d.castShadow=!0,o.add(d);const l=new le;l.position.set(s*.96,.24,0),l.rotation.z=-s*.18;const u=new it(new Ft(.38,.065,.16),e);u.position.set(s*.1,.015,0),u.castShadow=!0,l.add(u);const h=new it(new Mo(.082,12,8,0,Math.PI*2,0,Math.PI*.55),e);h.scale.set(1.2,.65,.98),h.position.set(s*.27,-.005,0),l.add(h);const f=new it(new Ft(.28,.042,.11),n);f.position.set(s*.12,-.018,0),l.add(f);const g=new Te;return g.position.set(s*.12,-.055,0),l.add(g),o.add(l),{lampGroup:o,bulbMarker:g}}function N1(){const i=[];for(const t of Un){if(t.sEnd<0||t.sStart>70)continue;const e=(t.sStart+t.sEnd)*.5,n=t.side*(Qt.WALL_LINE+t.setback+.1);i.push({side:t.side,s:e,lotId:t.id,position:ie(e,n,5.1,!0)})}return i}function I1(i,t,e,n){const o=new le;o.name="UtilityNetwork";const s=x=>(typeof n=="function"&&n(x,e),x),r=fe(202604),a=w1(i?.concrete_pole),c=a.map||A1(),d=s(new Nt({color:13684940,map:c,roughnessMap:a.roughnessMap||null,bumpMap:a.bumpMap||c,bumpScale:.015,roughness:.88,metalness:.02})),l=s(new Nt({color:10134186,metalness:.72,roughness:.42})),u=s(new Nt({color:7765896,metalness:.42,roughness:.54})),h=s(new Nt({color:1777187,metalness:.15,roughness:.58})),f=s(new Nt({color:16053744,roughness:.14,metalness:.05})),g=s(new Nt({color:2501682,metalness:.48,roughness:.46})),v=new Nt({color:16770232,emissive:16762490,emissiveIntensity:16,roughness:.2,metalness:0}),m=new Nt({color:1053205,roughness:.56,metalness:.08}),p=E1(),S=s(new Nt({map:p,roughness:.42,metalness:.08})),M=R1(),_=[];let T=0;du.forEach((x,y)=>{const N=Ae(x.s),L=new le,O=ie(x.s,x.u,0,!0);L.position.copy(O),L.quaternion.copy(b1(N));const X=x.hasTransformer?ae(r,10.8,11.2):ae(r,10.2,10.7),B=.15,k=X+B,F=new it(new re(.095,.175,k,20,4),d);F.position.y=k*.5-B,F.castShadow=!0,F.receiveShadow=!0,L.add(F);const W=new it(new Ks(.096,.08,16),d);W.position.y=X+.04,L.add(W);const Y=ei.lerp(.175,.095,(1.15+B)/k)+.004,et=ei.lerp(.175,.095,(1.95+B)/k)+.004,J=new it(new re(et,Y,.8,20,1,!1),S);J.position.y=1.55,J.castShadow=!0,J.receiveShadow=!0,L.add(J);for(const[St,Mt]of[[1.16,Y+.003],[1.94,et+.003]]){const wt=new it(new re(Mt,Mt,.016,18),l);wt.position.y=St,L.add(wt)}const V=T1(`桜路${12+y*7}`),A=new it(new Ft(.075,.21,.008),s(new Nt({map:V,roughness:.42,metalness:.25})));A.position.set(-x.side*(et-.004),2.22,.03),A.rotation.y=x.side<0?Math.PI*.5:-Math.PI*.5,L.add(A);const U=new re(.0085,.0085,.16,6),q=new re(.0085,.0085,.035,6);for(let St=2.35,Mt=0;St<9.2;St+=.42,Mt++){const wt=Mt%2===0?1:-1,zt=ei.lerp(.175,.095,(St+B)/k),bt=new it(U,l);bt.rotation.x=Math.PI*.5,bt.position.set(0,St,wt*(zt+.065)),L.add(bt);const D=new it(q,l);D.position.set(0,St+.015,wt*(zt+.14)),L.add(D)}const H=new it(new re(.012,.012,6.2,6),h);H.position.set(x.side*.13,3.1,.02),L.add(H);const $=new it(new Ft(.13,.22,.09),u);$.position.set(-x.side*.13,3.25,-.03),L.add($);const tt=x.hasTransformer||y===1||y===2?[7.4,8.6,9.65]:[7.6,9.35],j=[];for(let St=0;St<tt.length;St++){const Mt=tt[St],wt=St===tt.length-1?1.56:1.38,{armGroup:zt,pinTips:bt}=P1(wt,x.side,l,M,f);zt.position.y=Mt,L.add(zt),j.push(bt)}const Rt=new Te;Rt.position.set(-x.side*.14,6.45,0),L.add(Rt);const Ct=new it(new fn(.145,.011,6,16),l);if(Ct.rotation.x=Math.PI*.5,Ct.position.y=6.45,L.add(Ct),x.hasTransformer){const St=L1(x.side,u,l,f,m);St.position.y=7.8,L.add(St);const Mt=new it(new re(.095,.095,.52,12),h);Mt.rotation.x=Math.PI*.5,Mt.position.set(-x.side*.21,6.18,.05),Mt.castShadow=!0,L.add(Mt);const wt=new it(new fn(.21,.011,6,20),m);wt.rotation.y=Math.PI*.5,wt.position.set(-x.side*.22,6.08,-.28),L.add(wt)}let mt=null;if(x.hasLamp){const St=D1(x.side,l,g,v);St.lampGroup.position.y=5.15,L.add(St.lampGroup),mt=St.bulbMarker}if(x.hasGuyWire){const St=x.s+2.55,Mt=ie(St,x.u+x.side*.03,-.02,!0),wt=new R(0,6.9,0);L.updateMatrixWorld(!0),wt.applyMatrix4(L.matrixWorld);const zt=new ba(wt,Mt),bt=new it(new In(zt,4,.008,6,!1),l);o.add(bt);const D=new R().lerpVectors(Mt,wt,.02),P=new R().lerpVectors(Mt,wt,.27),K=new ba(D,P),Z=new it(new In(K,4,.024,10,!1),S);o.add(Z)}if(o.add(L),L.updateMatrixWorld(!0),mt){const St=new R;mt.getWorldPosition(St),t.lightAnchors.push({type:"streetlamp",position:St,color:en.LAMP_WARM_HEX,intensity:14,distance:16.5,castShadow:T<2}),T++}t.colliders.push({minX:O.x-.24,maxX:O.x+.24,minZ:O.z-.24,maxZ:O.z+.24});const z=j.map(St=>St.map(Mt=>{const wt=new R;return Mt.getWorldPosition(wt),wt})),Ot=new R;Rt.getWorldPosition(Ot),_.push({spot:x,baseWorld:O,poleHeight:X,tiersWorld:z,dropRackWorld:Ot})});const w=[],E=(x,y,N,L,O=22,X=0)=>{w.push(C1(x,y,N,L,O,5,X))};for(let x=0;x<_.length-1;x++){const y=_[x],N=_[x+1],L=y.tiersWorld[y.tiersWorld.length-1],O=N.tiersWorld[N.tiersWorld.length-1],X=y.tiersWorld.length>=3?y.tiersWorld[1]:y.tiersWorld[0],B=N.tiersWorld.length>=3?N.tiersWorld[1]:N.tiersWorld[0],k=y.tiersWorld[0],F=N.tiersWorld[0];for(let et=0;et<3;et++){const J=Math.min(et,L.length-1),V=Math.min(et,O.length-1);E(L[J],O[V],.28+et*.018,.009,24)}for(let et=0;et<3;et++){const J=Math.min(et+1,X.length-1),V=Math.min(et+1,B.length-1);E(X[J],B[V],.42+et*.025,.01,24)}const W=y.dropRackWorld.clone().add(new R(0,.16,0)),Y=N.dropRackWorld.clone().add(new R(0,.16,0));E(W,Y,.52,.018,24),E(W.clone().add(new R(0,.06,0)),Y.clone().add(new R(0,.06,0)),.46,.0065,20),E(k[0],F[F.length-1],.5,.0085,22,.04),E(k[k.length-1],F[0],.54,.0085,22,-.04),E(k[1],F[1],.45,.0105,22),E(y.dropRackWorld.clone().add(new R(0,-.16,0)),N.dropRackWorld.clone().add(new R(0,-.14,0)),.57,.011,22)}const C=_[_.length-1];if(C){const x=ie(82,-2.02,0,!0);for(let y=0;y<4;y++){const N=C.tiersWorld[C.tiersWorld.length-1][y],L=new R(x.x+(y-1.5)*.36,9.4,x.z);E(N,L,.3,.009,18)}E(C.dropRackWorld,new R(x.x,6.5,x.z),.48,.016,18)}if(_.length>=2){const x=_[0],y=_[1],N=[{p:y.tiersWorld[2][0],to:ie(4.2,-5.8,10.6,!1),sag:.24,r:.014},{p:y.tiersWorld[2][1],to:ie(3,-6.4,10.9,!1),sag:.26,r:.011},{p:y.tiersWorld[1][0],to:ie(5.8,-5.4,9.2,!1),sag:.32,r:.015},{p:y.dropRackWorld,to:ie(6.5,-5.2,7.6,!1),sag:.36,r:.013},{p:y.tiersWorld[1][3],to:ie(7.8,5.2,8.9,!1),sag:.34,r:.01},{p:y.tiersWorld[0][2],to:ie(10.5,4.9,7.8,!1),sag:.3,r:.009},{p:x.tiersWorld[1][1],to:ie(6,-5,9.6,!1),sag:.38,r:.011},{p:x.tiersWorld[0][0],to:ie(9.4,-4.6,8.1,!1),sag:.34,r:.009}];for(const L of N)E(L.p,L.to,L.sag,L.r,18)}const b=t?.wireAnchors?.length>0?t.wireAnchors:N1();for(let x=0;x<b.length;x++){const y=b[x];if(!y?.position)continue;let N=_[0],L=1/0;for(const Y of _){const et=Math.abs(Y.spot.s-y.s)+(Y.spot.side===y.side?0:3.5);et<L&&(L=et,N=Y)}if(!N)continue;const O=N.dropRackWorld.clone().add(new R(0,.05,0)),X=N.dropRackWorld.clone().add(new R(0,-.06,.04)),B=y.position.clone(),k=y.position.clone().add(new R(0,-.05,.05)),F=.18+x%3*.05,W=F+.04;E(O,B,F,.0065,16),E(X,k,W,.0062,16)}if(w.length>0){const x=oi(w,!1),y=new it(x,m);y.castShadow=!0,o.add(y);for(const N of w)N.dispose()}return{group:o}}function _l(i){return i?i.isTexture?{map:i}:i:{}}function xl(i){const t=document.createElement("canvas");t.width=256,t.height=512;const e=t.getContext("2d"),n=fe(i?4101:4202);if(e.fillStyle=i?"#241c17":"#2c2621",e.fillRect(0,0,256,512),i){for(let s=0;s<520;s++){const r=n()*256,a=n()*512,c=10+n()*22,d=20+n()*48,l=Math.floor(24+n()*28);e.fillStyle=`rgb(${l+10}, ${l+4}, ${l})`,e.fillRect(r,a,c,d),e.strokeStyle="rgba(8, 6, 5, 0.88)",e.lineWidth=2.4,e.strokeRect(r,a,c,d)}for(let s=0;s<90;s++){const r=n()*256,a=n()*512;e.fillStyle="rgba(10, 8, 7, 0.72)",e.fillRect(r,a,2+n()*4,34+n()*86)}}else{for(let s=0;s<720;s++){const r=n()*256,a=n()*512,c=Math.floor(34+n()*28);e.fillStyle=`rgba(${c+6}, ${c+3}, ${c}, 0.42)`,e.fillRect(r,a,4+n()*14,12+n()*38)}for(let s=0;s<120;s++){const r=n()*256,a=n()*512;e.fillStyle="rgba(14, 12, 10, 0.48)",e.fillRect(r,a,1.5+n()*2.5,24+n()*64)}}const o=new Xe(t);return o.wrapS=Oe,o.wrapT=Oe,o.repeat.set(2,4),o.colorSpace=te,o}function U1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const o=n.getContext("2d"),s=fe(7711);e.fillStyle="#142917",e.fillRect(0,0,256,256),o.fillStyle="#000000",o.fillRect(0,0,256,256);const r=256*.5,a=256*.54;for(let l=0;l<340;l++){const u=s()*Math.PI*2,h=36+s()*82,f=4+s()*20,g=r+Math.cos(u)*f,v=a+Math.sin(u)*f,m=g+Math.cos(u+(s()-.5)*.18)*h,p=v+Math.sin(u+(s()-.5)*.18)*h,S=Math.floor(42+s()*34),M=Math.floor(20+s()*18),_=Math.floor(18+s()*14);e.strokeStyle=`rgb(${M},${S},${_})`,e.lineWidth=2.5,e.beginPath(),e.moveTo(g,v),e.lineTo(m,p),e.stroke(),o.strokeStyle="#ffffff",o.lineWidth=2.7,o.beginPath(),o.moveTo(g,v),o.lineTo(m,p),o.stroke()}const c=new Xe(t);c.colorSpace=te;const d=new Xe(n);return{map:c,alphaMap:d}}function F1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const o=n.getContext("2d"),s=fe(7722);e.fillStyle="#183016",e.fillRect(0,0,256,256),o.fillStyle="#000000",o.fillRect(0,0,256,256);for(let c=0;c<46;c++){const d=s()*Math.PI*2,l=12+s()*70,u=256*.5+Math.cos(d)*l,h=256*.5+Math.sin(d)*l,f=14+s()*14,g=7+s()*7;e.save(),e.translate(u,h),e.rotate(d);const v=Math.floor(46+s()*38);e.fillStyle=`rgb(${Math.floor(v*.52)},${v},${Math.floor(v*.42)})`,e.beginPath(),e.ellipse(0,0,f,g,0,0,Math.PI*2),e.fill(),e.restore(),o.save(),o.translate(u,h),o.rotate(d),o.fillStyle="#ffffff",o.beginPath(),o.ellipse(0,0,f,g,0,0,Math.PI*2),o.fill(),o.restore()}const r=new Xe(t);r.colorSpace=te;const a=new Xe(n);return{map:r,alphaMap:a}}function io(i,t,e,n,o,s=!1){const r=i.getSpacedPoints(t),a=[];for(let m=0;m<=t;m++)a.push(i.getTangentAt(m/t).normalize());const c=new Array(t+1),d=new Array(t+1),l=Math.abs(a[0].y)<.9?new R(0,1,0):new R(1,0,0);c[0]=new R().crossVectors(a[0],l).normalize(),d[0]=new R().crossVectors(a[0],c[0]).normalize();for(let m=1;m<=t;m++){const p=new R().crossVectors(a[m-1],a[m]);if(p.lengthSq()>1e-8){p.normalize();const S=Math.acos(Yt(a[m-1].dot(a[m]),-1,1));c[m]=c[m-1].clone().applyAxisAngle(p,S).normalize()}else c[m]=c[m-1].clone();d[m]=new R().crossVectors(a[m],c[m]).normalize()}const u=[],h=[],f=[],g=[];for(let m=0;m<=t;m++){const p=m/t;let S=ei.lerp(n,o,Math.pow(p,.85));s&&p<.16&&(S*=1+.36*Math.pow(1-p/.16,2));const M=r[m],_=c[m],T=d[m];for(let w=0;w<=e;w++){const E=w/e,C=E*Math.PI*2,b=1+.045*Math.sin(C*4+p*12),x=Math.cos(C),y=Math.sin(C),N=_.x*x+T.x*y,L=_.y*x+T.y*y,O=_.z*x+T.z*y;u.push(M.x+N*S*b,M.y+L*S*b,M.z+O*S*b),h.push(N,L,O),f.push(E,p*3)}}for(let m=0;m<t;m++)for(let p=0;p<e;p++){const S=m*(e+1)+p,M=(m+1)*(e+1)+p,_=(m+1)*(e+1)+(p+1),T=m*(e+1)+(p+1);g.push(S,M,T),g.push(M,_,T)}const v=new Me;return v.setAttribute("position",new ee(u,3)),v.setAttribute("normal",new ee(h,3)),v.setAttribute("uv",new ee(f,2)),v.setIndex(g),v}function Ml(i=.56,t=.42){const e=[],n=[],o=[],s=[];let r=0;const a=(d,l,u,h,f)=>{const g=h*.5,v=f*.5,m=[[-g,-v-u,0,0,0],[g,-v-u,0,1,0],[g,v,0,1,1],[-g,v,0,0,1]],p=new ze(l,d,0,"YXZ"),S=new Ie().setFromEuler(p);for(const[M,_,T,w,E]of m){const C=new R(M,_,T).applyQuaternion(S);e.push(C.x,C.y,C.z);const b=new R(C.x,C.y+.35,C.z).normalize();n.push(b.x,b.y,b.z),o.push(w,E)}s.push(r,r+1,r+2,r,r+2,r+3),r+=4};a(.25,.35,.02,i,t),a(Math.PI*.5+.15,-.32,.02,i,t),a(-.4,Math.PI*.44,.03,i*1.05,t*.96);const c=new Me;return c.setAttribute("position",new ee(e,3)),c.setAttribute("normal",new ee(n,3)),c.setAttribute("uv",new ee(o,2)),c.setIndex(s),c}function Sl(i,t,e,n=.022){const o=i.customProgramCacheKey?i.customProgramCacheKey.bind(i):()=>"";i.customProgramCacheKey=()=>`${o()}|foliageSway_${n.toFixed(3)}`;const s=i.onBeforeCompile;i.onBeforeCompile=(r,a)=>{s&&s(r,a),r.uniforms.uGiTime=t?.uGiTime||e,r.vertexShader.includes("uGiTime")||(r.vertexShader=`uniform float uGiTime;
${r.vertexShader}`),r.vertexShader=r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec3 swayWorldSeed = position;
      #ifdef USE_INSTANCING
        swayWorldSeed = (instanceMatrix * vec4(position, 1.0)).xyz;
      #endif
      float tipWeight = clamp(length(position.xz) * 2.2 + max(0.0, position.y) * 1.4, 0.0, 1.0);
      float gustA = sin(uGiTime * 1.45 + swayWorldSeed.x * 0.9 + swayWorldSeed.z * 0.72);
      float gustB = sin(uGiTime * 2.75 + swayWorldSeed.y * 1.25 + swayWorldSeed.x * 0.45);
      transformed.x += (gustA * 0.65 + gustB * 0.35) * ${n.toFixed(4)} * tipWeight;
      transformed.z += cos(uGiTime * 1.28 + swayWorldSeed.z * 0.85 + swayWorldSeed.x * 0.5) * ${(n*.78).toFixed(4)} * tipWeight;`),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      #ifndef FLAT_SHADED
        normal = normalize(mix(normal, normalize(vNormal), 0.82));
      #endif`)}}function B1(i,t,e,n){const o=new le;o.name="AlleyFoliage";const s=fe(5150),r={value:0},a=(A,U={})=>(typeof n=="function"&&n(A,e,U),A),c=xl(!0),d=xl(!1),l=a(new Nt({color:4931897,map:c,bumpMap:c,bumpScale:.032,roughness:.92,metalness:0,envMapIntensity:.35})),u=a(new Nt({color:4931897,map:d,bumpMap:d,bumpScale:.02,roughness:.92,metalness:0,envMapIntensity:.35})),h=_l(i?.pine_needles),f=!h.map||!h.alphaMap?U1():null,g=h.map||f.map,v=h.alphaMap||f.alphaMap,m=_l(i?.broadleaf),p=!m.map||!m.alphaMap?F1():null,S=m.map||p.map,M=m.alphaMap||p.alphaMap,_=a(new Nt({color:9348744,map:g,alphaMap:v,alphaTest:.34,side:je,roughness:.74,metalness:0,envMapIntensity:.32}),{capillaryWet:!1,bounceStrength:.22});Sl(_,e,r,.016);const T=a(new Nt({color:8166004,map:S,alphaMap:M,alphaTest:.36,side:je,roughness:.68,metalness:0,envMapIntensity:.35}),{capillaryWet:!1,bounceStrength:.24});Sl(T,e,r,.024);const w=[],E=[],C=[],b=[],x=new Te,y=(A,U,q=1.48)=>{for(let H=0;H<Un.length;H++){const $=Un[H];if($.side===U&&A>=$.sStart-.5&&A<=$.sEnd+.5)return $.fenceHeight??q}return q},N=(A,U,q=1.48,H=0)=>{const{s:$,u:tt,frame:j}=lo(A.x,A.z),Rt=y($,U,q),Ct=_n($,U*Qt.WALL_LINE),mt=A.y-Ct,z=Qt.WALL_LINE+.38+H,Ot=Rt+.36+H*.8;if(mt<Ot&&U*tt<z){const St=z-U*tt;A.addScaledVector(j.right,U*St)}return A},L=(A,U,q,H,$,tt=0)=>{x.position.copy(U),x.rotation.copy(H),x.scale.copy(q),x.updateMatrix();const j=new Kt().setRGB(Yt($+tt*.05,.4,.92),Yt($+tt*.03,.44,.96),Yt($-tt*.04,.36,.88));A.push({matrix:x.matrix.clone(),color:j})};function O(A){const U=A.treePocket,q=A.side,H=U.leanOver||1.25,$=q*(Qt.WALL_LINE+Math.min(A.setback*.56,.86)),tt=ie(U.s,$,-.05,!0),j=Ae(U.s),Rt=j.right.clone().multiplyScalar(-q),Ct=j.tangent.clone(),mt=A.fenceHeight||1.46,z=A.id==="L2"?-.78:A.id==="R2"?1.15:0,Ot=A.id==="L2"?H*.84:A.id==="R2"?H*.72:H*.85,St=A.id==="L7"?4.45:A.id==="L2"?4.85:5.45,Mt=A.id==="L2"?.185:A.id==="R2"?.178:.165,wt=tt.clone(),zt=tt.clone().addScaledVector(Rt,-.18).add(new R(0,.95,0)).addScaledVector(Ct,z*.25),bt=tt.clone().addScaledVector(Rt,.28).add(new R(0,1.88,0)).addScaledVector(Ct,z*.48),D=tt.clone().addScaledVector(Rt,Ot*.64).add(new R(0,St*.54,0)).addScaledVector(Ct,z*.72),P=tt.clone().addScaledVector(Rt,Ot*.44).add(new R(0,St*.72,0)).addScaledVector(Ct,z*.86),K=tt.clone().addScaledVector(Rt,Ot*.76).add(new R(0,St*.88,0)).addScaledVector(Ct,z*.95),Z=tt.clone().addScaledVector(Rt,Ot*.58).add(new R(0,St,0)).addScaledVector(Ct,z);for(const _t of[zt,bt,D,P,K,Z])N(_t,q,mt,.08);const st=new hn([wt,zt,bt,D,P,K,Z]);w.push(io(st,26,10,Mt,.046,!0));const nt=A.id==="L7"?.85:1,xt=[{t:.36,fwdOff:-.92,inOff:.92,yOff:.24,rad:.8,count:Math.round(42*nt)},{t:.44,fwdOff:.82,inOff:.64,yOff:.2,rad:.76,count:Math.round(40*nt)},{t:.54,fwdOff:-.34,inOff:1.24,yOff:.22,rad:.94,count:Math.round(52*nt)},{t:.63,fwdOff:.7,inOff:.54,yOff:.2,rad:.78,count:Math.round(42*nt)},{t:.72,fwdOff:-.66,inOff:.94,yOff:.2,rad:.86,count:Math.round(48*nt)},{t:.8,fwdOff:.52,inOff:.46,yOff:.18,rad:.74,count:Math.round(40*nt)},{t:.88,fwdOff:-.2,inOff:.76,yOff:.2,rad:.82,count:Math.round(42*nt)},{t:.94,fwdOff:.34,inOff:.24,yOff:.16,rad:.72,count:Math.round(36*nt)},{t:1,fwdOff:-.05,inOff:.4,yOff:.18,rad:.9,count:Math.round(48*nt)}];for(const _t of xt){const At=st.getPointAt(_t.t),Dt=At.clone().addScaledVector(Rt,_t.inOff*.52).addScaledVector(Ct,_t.fwdOff*.52).add(new R(0,_t.yOff*.35,0)),pt=At.clone().addScaledVector(Rt,_t.inOff).addScaledVector(Ct,_t.fwdOff).add(new R(0,_t.yOff,0));N(Dt,q,mt,.06),N(pt,q,mt,.1);const It=new hn([At,Dt,pt]);w.push(io(It,10,7,.056,.018));for(let ct=0;ct<4;ct++){const ht=ct/4*Math.PI*2+s()*.65,ut=pt.clone().add(new R(Math.cos(ht)*_t.rad*.66,ae(s,-.03,.05),Math.sin(ht)*_t.rad*.66));N(ut,q,mt,.08);const Et=new hn([Dt.clone().lerp(pt,.65),ut]);w.push(io(Et,5,5,.02,.007))}for(let ct=0;ct<_t.count;ct++){const ht=Math.pow(s(),.58)*_t.rad,ut=s()*Math.PI*2,Et=(1-ht/_t.rad*(ht/_t.rad))*.22+ae(s,-.06,.06),gt=pt.clone().add(new R(Math.cos(ut)*ht,Et,Math.sin(ut)*ht));N(gt,q,mt,.08);const Lt=ae(s,.42,.68),G=ei.lerp(.54,.92,Yt((Et+.07)/.28,0,1)),lt=Et>.12?.5:0;L(C,gt,new R(Lt,Lt*ae(s,.58,.78),Lt),new ze(ae(s,-.18,.18),s()*Math.PI*2,ae(s,-.18,.18)),G,lt)}}}function X(A){const U=A.treePocket,q=A.side,H=U.leanOver||1.1,$=A.fenceHeight||1.5,tt=q*(Qt.WALL_LINE+Math.max(.46,Math.min(A.setback*.54,.66))),j=ie(U.s,tt,-.04,!0),Rt=Ae(U.s),Ct=Rt.right.clone().multiplyScalar(-q),mt=Rt.tangent.clone(),z=3;for(let Ot=0;Ot<z;Ot++){const St=(Ot-1)*.55+ae(s,-.15,.15),Mt=ae(s,4.2,5.5),wt=H*ae(s,.75,1.12),zt=j.clone(),bt=j.clone().addScaledVector(Ct,wt*.14).addScaledVector(mt,St*.3).add(new R(0,Math.max($+.4,Mt*.38),0)),D=j.clone().addScaledVector(Ct,wt*.66).addScaledVector(mt,St*.75).add(new R(0,Mt*.72,0)),P=j.clone().addScaledVector(Ct,wt).addScaledVector(mt,St).add(new R(0,Mt,0));N(bt,q,$,.08),N(D,q,$,.08);const K=new hn([zt,bt,D,P]);E.push(io(K,14,7,.076,.017,!0));for(let Z=0;Z<4;Z++){const st=.54+Z*.13,nt=K.getPointAt(Yt(st,0,1)),xt=new R(Ct.x*ae(s,.35,.85)+mt.x*ae(s,-.65,.65),ae(s,.25,.65),Ct.z*ae(s,.35,.85)+mt.z*ae(s,-.65,.65)),_t=nt.clone().add(xt);N(_t,q,$,.1),E.push(io(new hn([nt,_t]),6,5,.024,.008));const At=14;for(let Dt=0;Dt<At;Dt++){const pt=new R(ae(s,-.44,.44),ae(s,-.2,.34),ae(s,-.44,.44)),It=_t.clone().add(pt);N(It,q,$,.08);const ct=ae(s,.44,.7),ht=ei.lerp(.56,.92,Yt((pt.y+.2)/.54,0,1));L(b,It,new R(ct,ct*.92,ct),new ze(ae(s,-.45,.45),s()*Math.PI*2,ae(s,-.45,.45)),ht,pt.y>.1?.35:0)}}}}function B(A,U,q,H=1.1,$=.26){const tt=Ae(A),j=U*(Qt.WALL_LINE+.48),Rt=ie(A,j,-.02,!0),Ct=tt.right.clone().multiplyScalar(-U),mt=6;for(let z=0;z<mt;z++){const Ot=ae(s,-H*.45,H*.45),St=Rt.clone().addScaledVector(tt.tangent,Ot),Mt=y(A+Ot,U,q),wt=Mt+ae(s,.44,.86),zt=ae(s,.14,$+.22),bt=St.clone().addScaledVector(Ct,.05).add(new R(0,Mt+.36,0)),D=St.clone().addScaledVector(Ct,zt).add(new R(0,wt,0));N(bt,U,Mt,.06),N(D,U,Mt,.06),E.push(io(new hn([St,bt,D]),6,5,.024,.007));for(let P=0;P<10;P++){const K=ae(s,.56,1.04),Z=bt.clone().lerp(D,Yt((K-.5)*2,0,1)).add(new R(ae(s,-.24,.24),ae(s,-.06,.2),ae(s,-.24,.24))),st=lo(Z.x,Z.z),nt=_n(st.s,U*Qt.WALL_LINE),xt=Z.y-nt,_t=y(st.s,U,Mt);U*st.u<Qt.WALL_LINE+.42&&xt<_t+.42&&(Z.y=nt+_t+.44+ae(s,0,.12)),N(Z,U,_t,.08);const At=ae(s,.34,.54),Dt=ei.lerp(.56,.9,Yt((Z.y-(nt+_t))/.8,0,1));L(b,Z,new R(At,At*.88,At),new ze(ae(s,-.4,.4),s()*Math.PI*2,ae(s,-.4,.4)),Dt,.15)}}}for(const A of Un){if(!A.treePocket)continue;const U=A.treePocket.kind;U==="hero_pine"?O(A):U==="broadleaf"?X(A):U==="shrub"&&B(A.treePocket.s,A.side,A.fenceHeight,1.25,.28)}const k=[{s:14.3,side:-1,h:1.46,w:1.15,spill:.26},{s:17.8,side:-1,h:1.46,w:1.3,spill:.25},{s:13.4,side:1,h:1.44,w:1.45,spill:.3},{s:16.9,side:1,h:1.44,w:1.4,spill:.28},{s:26.8,side:-1,h:1.58,w:1.2,spill:.24},{s:28,side:1,h:1.54,w:1.3,spill:.26},{s:48.2,side:1,h:1.48,w:1.1,spill:.24}];for(const A of k)B(A.s,A.side,A.h,A.w,A.spill);if(w.length>0){const A=oi(w,!1),U=new it(A,l);U.castShadow=!0,U.receiveShadow=!0,o.add(U);for(const q of w)q.dispose()}if(E.length>0){const A=oi(E,!1),U=new it(A,u);U.castShadow=!0,U.receiveShadow=!0,o.add(U);for(const q of E)q.dispose()}function F(A,U,q,H,$){if(A.length===0)return null;const tt=new Vs(U,q,A.length);for(let j=0;j<A.length;j++)tt.setMatrixAt(j,A[j].matrix),tt.setColorAt(j,A[j].color);return tt.instanceMatrix.needsUpdate=!0,tt.instanceColor&&(tt.instanceColor.needsUpdate=!0),tt.castShadow=!0,tt.receiveShadow=!0,tt.customDepthMaterial=new $a({depthPacking:za,alphaMap:H,alphaTest:$}),tt}const W=Ml(1,.78),Y=F(C,W,_,v,.34);Y&&o.add(Y);const et=Ml(.62,.5),J=F(b,et,T,M,.36);J&&o.add(J);function V(A){r.value=A}return{group:o,update:V}}function yl(i){return i?i.isTexture?{map:i}:i:{}}function oo(i){const t=new R(0,1,0),e=i.tangent.clone().negate(),n=new Wt().makeBasis(i.right,t,e);return new Ie().setFromRotationMatrix(n)}function O1(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="rgb(166, 164, 156)",t.fillRect(0,0,256,256),t.fillStyle="#181a1d",t.beginPath(),t.arc(112,128,88,0,Math.PI*2),t.fill(),t.fillStyle="#929088";for(let o=32;o<=224;o+=9)t.fillRect(20,o,184,4);t.fillStyle="#84827a";for(let o=36;o<=190;o+=26)t.fillRect(o,32,4,194);t.strokeStyle="#6c6961",t.lineWidth=3,t.strokeRect(208,22,36,212),t.fillStyle="#2d4a78",t.fillRect(216,48,20,8);const e=t.createLinearGradient(0,0,0,60);e.addColorStop(0,"rgba(116, 58, 28, 0.58)"),e.addColorStop(1,"rgba(116, 58, 28, 0)"),t.fillStyle=e,t.fillRect(0,0,256,60);const n=new Xe(i);return n.colorSpace=te,n}function z1(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=fe(3321);t.fillStyle="#a8a59c",t.fillRect(0,0,256,256);for(let s=0;s<140;s++){const r=e()*256,a=e()*140;t.fillStyle=`rgba(74, 68, 58, ${.08+e()*.14})`,t.fillRect(r,a,2+e()*4,24+e()*76)}const n=t.createLinearGradient(0,0,0,44);n.addColorStop(0,"rgba(116, 58, 26, 0.65)"),n.addColorStop(1,"rgba(116, 58, 26, 0)"),t.fillStyle=n,t.fillRect(0,0,256,44);const o=new Xe(i);return o.colorSpace=te,o}function k1(){const t=document.createElement("canvas");t.width=256,t.height=256;const e=t.getContext("2d"),n=document.createElement("canvas");n.width=256,n.height=256;const o=n.getContext("2d"),s=fe(8844);e.fillStyle="#183016",e.fillRect(0,0,256,256),o.fillStyle="#000000",o.fillRect(0,0,256,256);for(let c=0;c<40;c++){const d=s()*Math.PI*2,l=12+s()*68,u=128+Math.cos(d)*l,h=128+Math.sin(d)*l,f=14+s()*14,g=7+s()*6;e.save(),e.translate(u,h),e.rotate(d);const v=Math.floor(46+s()*38);e.fillStyle=`rgb(${Math.floor(v*.52)},${v},${Math.floor(v*.42)})`,e.beginPath(),e.ellipse(0,0,f,g,0,0,Math.PI*2),e.fill(),e.restore(),o.save(),o.translate(u,h),o.rotate(d),o.fillStyle="#ffffff",o.beginPath(),o.ellipse(0,0,f,g,0,0,Math.PI*2),o.fill(),o.restore()}const r=new Xe(t);r.colorSpace=te;const a=new Xe(n);return{map:r,alphaMap:a}}function Cs(i,t,e,n=!0){const o=[new Pt(0,0),new Pt(t,0),new Pt(i*.94,e*.84)];return n?(o.push(new Pt(i*1.04,e*.87)),o.push(new Pt(i*1.04,e)),o.push(new Pt(i*.88,e))):(o.push(new Pt(i,e)),o.push(new Pt(i*.88,e))),o.push(new Pt(i*.85,e*.8)),o.push(new Pt(0,e*.78)),new qo(o,18)}function H1(i,t,e,n){const o=new le;o.name="StreetProps";const s=fe(6024),r=(A,U={})=>(typeof n=="function"&&n(A,e,U),A),a=r(new Nt({color:6974566,roughness:.92,metalness:.02,envMapIntensity:.45})),c=r(new Nt({color:1447964,roughness:.78,metalness:.15})),d=z1(),l=r(new Nt({color:11710632,map:d,roughness:.72,metalness:.16,envMapIntensity:.55})),u=yl(i?.ac_grille),h=u.map||O1(),f=r(new Nt({color:15131868,map:h,bumpMap:u.bumpMap||h,bumpScale:.008,roughnessMap:u.roughnessMap||null,roughness:u.roughnessMap?.96:.7,metalness:.16,envMapIntensity:.55})),g=r(new Nt({color:11710114,roughness:.78,metalness:.03,envMapIntensity:.45})),v=r(new Nt({color:7107192,roughness:.68,metalness:.05})),m=r(new Nt({color:9344670,metalness:.72,roughness:.42,envMapIntensity:.72})),p=new Map;if(Array.isArray(t?.wallZones))for(const A of t.wallZones)A?.lotId&&p.set(A.lotId,A);function S(A){const U=p.get(A.id);return U&&typeof U.wallU=="number"?U.wallU:A.side*Qt.WALL_LINE}function M(A=!0,U=1.65){const q=new le,H=A?.115:0;if(A)for(const mt of[-.24,.24]){const z=new it(new Ft(.11,.125,.34),a);z.position.set(mt,.055,0),z.castShadow=!0,z.receiveShadow=!0,q.add(z);for(const Ot of[-.025,.025]){const St=new it(new Ft(.032,.052,.346),c);St.position.set(mt+Ot,.056,0),q.add(St)}}const $=new it(new Ft(.78,.56,.29),l);$.position.set(0,H+.28,0),$.castShadow=!0,$.receiveShadow=!0,q.add($);const tt=new it(new Ft(.795,.022,.305),l);tt.position.set(0,H+.562,0),q.add(tt);const j=new it(new Hn(.74,.52),f);j.position.set(0,H+.28,.147),q.add(j);const Rt=new it(new fn(.195,.012,8,24),c);Rt.position.set(-.07,H+.28,.146),q.add(Rt);for(let mt=0;mt<8;mt++){const z=new it(new Ft(.012,.014,.21),l);z.position.set(-.394,H+.12+mt*.048,0),q.add(z)}const Ct=new it(new Ft(.045,.16,.11),l);Ct.position.set(.405,H+.16,-.03),q.add(Ct);for(const[mt,z]of[[.015,.016],[-.018,.013]]){const Ot=new hn([new R(.41,H+.14+mt,-.04),new R(.47,H+.16+mt,-.14),new R(.46,H+.36,-.19),new R(.46,H+U,-.19)]),St=new it(new In(Ot,16,z,6,!1),g);St.castShadow=!0,q.add(St)}if(A){const mt=new hn([new R(.4,H+.08,-.03),new R(.44,.06,.02),new R(.36,.012,.11),new R(.22,.008,.15)]),z=new it(new In(mt,14,.0085,6,!1),v);q.add(z)}return q}for(const A of Un){if(A.sEnd<-2||A.sStart>62)continue;const U=p.get(A.id),q=S(A),H=U?.houseFaceU??A.side*(Math.abs(q)+A.setback);if(A.hasACGround){const $=A.id==="R1"?9.38:A.id==="L3"?25.8:Yt(A.gateS+A.side*1.15,A.sStart+.9,A.sEnd-.9),tt=Qt.WALL_LINE+.42,j=A.side*Math.max(tt,Math.abs(H)-.18),Rt=Ae($),Ct=M(!0,1.72);Ct.position.copy(ie($,j,-.005,!0)),Ct.quaternion.copy(oo(Rt)),Ct.rotateY(-A.side*Math.PI*.5),o.add(Ct)}if(A.hasACEave){const $=A.id==="L1"?5.3:A.id==="R4"?37.85:(A.sStart+A.sEnd)*.5-1.1,tt=A.side*(Math.abs(H)-.16),j=Ae($),Rt=M(!1,1.15);Rt.position.copy(ie($,tt,3.15,!0)),Rt.quaternion.copy(oo(j)),Rt.rotateY(-A.side*Math.PI*.5);for(const Ct of[-.24,.24]){const mt=new it(new Ft(.035,.035,.48),m);mt.position.set(Ct,-.018,-.11),Rt.add(mt);const z=new it(new Ft(.035,.36,.035),m);z.position.set(Ct,-.18,-.16),Rt.add(z);const Ot=new it(new Ft(.028,.36,.028),m);Ot.position.set(Ct,-.15,-.05),Ot.rotation.x=.72,Rt.add(Ot)}o.add(Rt)}}const _=[r(new Nt({color:8143661,roughness:.72,metalness:.02})),r(new Nt({color:2241094,roughness:.34,metalness:.06})),r(new Nt({color:8026994,roughness:.72,metalness:.02})),r(new Nt({color:4078136,roughness:.72,metalness:.02}))],T=r(new Nt({color:2103828,roughness:.96,metalness:0})),w=yl(i?.broadleaf),E=!w.map||!w.alphaMap?k1():null,C=w.map||E.map,b=w.alphaMap||E.alphaMap,x=r(new Nt({color:8298612,map:C,alphaMap:b,alphaTest:.36,side:je,roughness:.62,metalness:0,envMapIntensity:.4}),{capillaryWet:!1}),y=r(new Nt({color:3096098,roughness:.85,metalness:0})),N=new Me;{const A=[],U=[],q=[],H=[],$=(tt,j,Rt,Ct)=>{const mt=A.length/3,z=new Ie().setFromEuler(new ze(j,tt,0,"YXZ")),Ot=[[-Rt*.5,0,0,0,0],[Rt*.5,0,0,1,0],[Rt*.5,Ct,0,1,1],[-Rt*.5,Ct,0,0,1]];for(const[St,Mt,wt,zt,bt]of Ot){const D=new R(St,Mt,wt).applyQuaternion(z);A.push(D.x,D.y,D.z);const P=new R(D.x,D.y+.3,D.z).normalize();U.push(P.x,P.y,P.z),q.push(zt,bt)}H.push(mt,mt+1,mt+2,mt,mt+2,mt+3)};$(0,.38,.24,.28),$(Math.PI*.5,-.35,.24,.28),N.setAttribute("position",new ee(A,3)),N.setAttribute("normal",new ee(U,3)),N.setAttribute("uv",new ee(q,2)),N.setIndex(H)}const L=[Cs(.135,.095,.22,!0),Cs(.165,.115,.27,!0),Cs(.11,.085,.18,!1),Cs(.15,.125,.15,!0)],O=[],X=new Te,B={"-1":Un.filter(A=>A.side===-1).map(A=>A.gateS),1:Un.filter(A=>A.side===1).map(A=>A.gateS)};function k(A,U){const H=Math.floor((A-Qt.S_MIN)/.6),$=Qt.S_MIN+(H+.5)*.6,j=(B[String(U)]||[]).some(Rt=>Math.abs(Rt-$)<.31||Math.abs(Rt+1.6-$)<.3);return H%7===3||j}function F(A,U,q=1,H=0,$=!1){const tt=Math.sign(U)||1;let j=A,Rt=U;Math.abs(U)<Qt.WALL_LINE&&(Rt=tt*Yt(Math.abs(U),2.06,2.12),k(j,tt)&&(k(j+.6,tt)?k(j-.6,tt)||(j-=.6):j+=.6));const Ct=ie(j,Rt,-.002,!0),mt=new le;mt.position.copy(Ct),mt.rotation.y=s()*Math.PI*2,mt.scale.setScalar(q);const z=[.22,.27,.18,.15][H%4],Ot=[.135,.165,.11,.15][H%4],St=new it(L[H%L.length],_[H%_.length]);St.castShadow=!0,St.receiveShadow=!0,mt.add(St);const Mt=new it(new re(Ot*.84,Ot*.8,.025,14),T);Mt.position.y=z*.83,mt.add(Mt);const wt=$?5:4,zt=[];for(let bt=0;bt<wt;bt++){const D=bt/wt*Math.PI*2+s()*.6,P=ae(s,.02,Ot*.55),K=$?ae(s,.28,.55):ae(s,.14,.3),Z=Math.cos(D)*P,st=Math.sin(D)*P,nt=Z+Math.cos(D)*ae(s,.04,.13),xt=st+Math.sin(D)*ae(s,.04,.13),_t=z*.84,At=new hn([new R(Z,_t,st),new R((Z+nt)*.5,_t+K*.55,(st+xt)*.5),new R(nt,_t+K,xt)]),Dt=new it(new In(At,5,.006,4,!1),y);mt.add(Dt),zt.push(new R(nt,_t+K*.72,xt)),zt.push(new R((Z+nt)*.5,_t+K*.45,(st+xt)*.5))}o.add(mt),mt.updateMatrixWorld(!0);for(const bt of zt){const D=bt.clone().applyMatrix4(mt.matrixWorld),P=q*($?ae(s,.82,1.25):ae(s,.68,1.05));X.position.copy(D),X.rotation.set(ae(s,-.35,.35),s()*Math.PI*2,ae(s,-.35,.35)),X.scale.setScalar(P),X.updateMatrix();const K=ae(s,.64,.94);O.push({matrix:X.matrix.clone(),color:new Kt(K*.95,K*1.02,K*.88)})}}const W=[{s:8.85,u:2.6,sc:1.02,idx:0,tall:!0},{s:9.08,u:2.52,sc:.86,idx:2,tall:!1},{s:9.96,u:2.58,sc:1.08,idx:1,tall:!0},{s:10.22,u:2.52,sc:.84,idx:0,tall:!1},{s:9.48,u:2.09,sc:.96,idx:0,tall:!1},{s:9.7,u:2.11,sc:.78,idx:3,tall:!1},{s:12.36,u:2.08,sc:1.04,idx:0,tall:!0},{s:12.64,u:2.11,sc:.84,idx:2,tall:!1},{s:13.64,u:2.08,sc:.96,idx:0,tall:!0},{s:13.94,u:2.1,sc:1,idx:2,tall:!0},{s:14.26,u:2.09,sc:.82,idx:1,tall:!1},{s:6.46,u:-2.09,sc:.94,idx:0,tall:!0},{s:6.72,u:-2.11,sc:.78,idx:2,tall:!1},{s:11.74,u:-2.08,sc:1.02,idx:0,tall:!0},{s:12.02,u:-2.1,sc:.82,idx:3,tall:!1},{s:13.68,u:-2.09,sc:.9,idx:1,tall:!1},{s:23.62,u:-2.09,sc:.96,idx:0,tall:!0},{s:23.9,u:-2.11,sc:.8,idx:2,tall:!1},{s:26.86,u:2.08,sc:.95,idx:0,tall:!0},{s:27.14,u:2.11,sc:.84,idx:1,tall:!1},{s:35.12,u:-2.09,sc:.92,idx:0,tall:!1},{s:35.58,u:2.09,sc:.98,idx:2,tall:!0}];for(const A of W)F(A.s,A.u,A.sc,A.idx,A.tall);if(O.length>0){const A=new Vs(N,x,O.length);for(let U=0;U<O.length;U++)A.setMatrixAt(U,O[U].matrix),A.setColorAt(U,O[U].color);A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0),A.castShadow=!0,A.receiveShadow=!0,A.customDepthMaterial=new $a({depthPacking:za,alphaMap:b,alphaTest:.36}),o.add(A)}{const q=Ae(28.5),H=ie(28.5,-2.06,-.02,!0),$=new le;$.position.copy(H),$.quaternion.copy(oo(q));const tt=3.35,j=new it(new re(.034,.036,tt,12),m);j.position.y=tt*.5,j.castShadow=!0,$.add(j);const Rt=r(new Nt({color:13130530,roughness:.48,metalness:.12,envMapIntensity:.65})),Ct=new it(new re(.04,.04,.36,12),Rt);Ct.position.y=1.45,$.add(Ct);const mt=new le;mt.position.set(.14,3.06,.06),mt.rotation.y=.48,mt.rotation.x=.14;const z=new it(new Ft(.22,.04,.04),m);z.position.set(-.08,0,-.04),mt.add(z);const Ot=new it(new re(.32,.32,.06,24),Rt);Ot.rotation.x=Math.PI*.5,Ot.castShadow=!0,mt.add(Ot);const St=Rt.clone();St.side=je;const Mt=new it(new re(.335,.335,.14,24,1,!0,-Math.PI*.45,Math.PI*.9),St);Mt.rotation.x=-Math.PI*.5,Mt.position.z=.05,mt.add(Mt);const wt=new Nt({color:15660024,metalness:.96,roughness:.04,envMapIntensity:1.85}),zt=new it(new Mo(.46,24,16,0,Math.PI*2,0,.72),wt);zt.rotation.x=Math.PI*.5,zt.position.z=-.32,mt.add(zt),$.add(mt),o.add($),t.colliders.push({minX:H.x-.12,maxX:H.x+.12,minZ:H.z-.12,maxZ:H.z+.12})}{const q=Ae(10.6),H=ie(10.6,2.02,-.008,!0),$=new le;$.position.copy(H),$.quaternion.copy(oo(q)),$.rotateY(.06);const tt=new le;tt.rotation.z=.065;const j=r(new Nt({color:5665924,metalness:.58,roughness:.34})),Rt=r(new Nt({color:1579548,roughness:.78,metalness:.04})),Ct=r(new Nt({color:13949664,metalness:.88,roughness:.2})),mt=r(new Nt({color:2499104,roughness:.65,metalness:.05})),z=r(new Nt({color:2961718,metalness:.55,roughness:.45,wireframe:!0})),Ot=.315,St=K=>{const Z=new le;Z.position.set(0,Ot,K);const st=new it(new fn(Ot-.018,.018,10,28),Rt);st.rotation.y=Math.PI*.5,st.castShadow=!0,Z.add(st);const nt=new it(new fn(Ot-.036,.009,8,28),Ct);nt.rotation.y=Math.PI*.5,Z.add(nt);const xt=new it(new re(.018,.018,.08,10),Ct);xt.rotation.z=Math.PI*.5,Z.add(xt);const _t=new re(.002,.002,(Ot-.038)*2,4);for(let Dt=0;Dt<8;Dt++){const pt=new it(_t,Ct);pt.rotation.x=Dt/8*Math.PI,Z.add(pt)}const At=new it(new fn(Ot+.016,.022,6,18,Math.PI*1.15),j);return At.rotation.y=Math.PI*.5,At.rotation.z=-Math.PI*.08,Z.add(At),Z};tt.add(St(-.54)),tt.add(St(.54));const Mt=(K,Z,st)=>{const nt=new hn(K),xt=new it(new In(nt,12,Z,6,!1),st);xt.castShadow=!0,tt.add(xt)};Mt([new R(0,.31,-.1),new R(0,.78,-.22)],.015,j),Mt([new R(0,.58,.42),new R(0,.94,.34)],.016,j),Mt([new R(0,.64,.4),new R(0,.39,.14),new R(0,.33,-.1)],.017,j),Mt([new R(-.04,.315,.54),new R(-.02,.62,.41)],.011,j),Mt([new R(.04,.315,.54),new R(.02,.62,.41)],.011,j);for(const K of[-.045,.045])Mt([new R(K,.315,-.54),new R(K*.4,.31,-.1)],.009,j),Mt([new R(K,.315,-.54),new R(K*.4,.69,-.2)],.009,j);const wt=new it(new Ft(.036,.13,.46),j);wt.position.set(.032,.31,-.32),tt.add(wt),Mt([new R(-.24,.98,.18),new R(-.18,1.02,.34),new R(0,1.02,.35),new R(.18,1.02,.34),new R(.24,.98,.18)],.011,Ct);const zt=new it(new Ft(.16,.06,.23),mt);zt.position.set(0,.84,-.24),tt.add(zt);const bt=new it(new Ft(.32,.21,.24),z);bt.position.set(0,.78,.52),tt.add(bt);const D=new it(new Ft(.16,.018,.36),Ct);D.position.set(0,.69,-.49),tt.add(D);const P=new it(new Ft(.05,.035,.02),r(new Nt({color:12065304,roughness:.25})));P.position.set(0,.67,-.68),tt.add(P),Mt([new R(.05,.31,-.54),new R(.11,.01,-.62),new R(-.08,.01,-.62),new R(-.05,.31,-.54)],.008,Ct),$.add(tt),o.add($),t.colliders.push({minX:H.x-.24,maxX:H.x+.24,minZ:H.z-.8,maxZ:H.z+.8})}const Y=r(new Nt({color:8093306,roughness:.74,metalness:.18,envMapIntensity:.45})),et=r(new Nt({color:4541010,roughness:.48,metalness:.52})),J=r(new Nt({color:3300224,roughness:.56,metalness:.04})),V=r(new Fs({color:14213352,roughness:.18,metalness:.05,transparent:!0,opacity:.65}));for(const A of Un){if(A.sEnd<0||A.sStart>54)continue;const U=p.get(A.id),q=S(A),H=U?.houseFaceU??A.side*(Math.abs(q)+A.setback);if(A.id==="L1"||A.id==="R1"||A.id==="L2"||A.id==="R2"||A.id==="L3"){const $=A.id==="R1"?5.95:Yt(A.gateS-A.side*1.35,A.sStart+.6,A.sEnd-.6),tt=Ae($),j=new le;j.position.copy(ie($,H-A.side*.036,1.52,!0)),j.quaternion.copy(oo(tt)),j.rotateY(-A.side*Math.PI*.5);const Rt=new it(new Ft(.16,.24,.075),Y);Rt.castShadow=!0,Rt.receiveShadow=!0,j.add(Rt);const Ct=new it(new re(.042,.042,.018,14),c);Ct.rotation.x=Math.PI*.5,Ct.position.set(0,.035,.042),j.add(Ct);const mt=new it(new re(.01,.01,2.1,6),Y);mt.position.set(.035,.6,-.015),j.add(mt),o.add(j)}if(A.id==="L1"||A.id==="R1"||A.id==="L2"||A.id==="R2"||A.id==="R3"){const $=A.gateS-.78,tt=Ae($),j=new it(new Ft(.32,.24,.12),et);j.position.copy(ie($,q-A.side*.05,A.fenceHeight*.72,!0)),j.quaternion.copy(oo(tt)),j.rotateY(-A.side*Math.PI*.5),j.castShadow=!0,o.add(j)}}for(const A of[{s:9.05,u:2.54,rot:.4},{s:13.72,u:-2.09,rot:-.9}]){const U=new le;U.position.copy(ie(A.s,A.u,-.008,!0)),U.rotation.y=A.rot;const q=new it(new re(.085,.095,.21,14),J);q.position.y=.105,q.castShadow=!0,U.add(q);const H=new it(new re(.012,.022,.26,8),J);H.position.set(.14,.18,0),H.rotation.z=-.78,U.add(H);const $=new it(new fn(.07,.01,6,14,Math.PI*1.1),J);$.position.set(-.05,.15,0),$.rotation.z=.6,U.add($),o.add(U)}{const A=new le;A.position.copy(ie(8.22,2.48,-.008,!0)),A.rotation.z=-.14,A.rotation.x=.06;const U=new it(new Ks(.036,.64,10),V);U.position.y=.36,U.rotation.x=Math.PI,A.add(U);const q=new it(new re(.006,.006,.82,6),m);q.position.y=.41,A.add(q);const H=new it(new fn(.032,.008,6,12,Math.PI),r(new Nt({color:15131870,roughness:.4})));H.position.set(.032,.82,0),A.add(H),o.add(A)}{const A=new it(new Ft(.42,.28,.34),r(new Nt({color:3691122,roughness:.58,metalness:.08})));A.position.copy(ie(25.1,-2.44,.13,!0)),A.rotation.y=.15,A.castShadow=!0,A.receiveShadow=!0,o.add(A)}return{group:o}}function G1(i){const t=new R(0,1,0),e=i.tangent.clone().negate(),n=new Wt().makeBasis(i.right,t,e);return new Ie().setFromRotationMatrix(n)}function ne(i,t,e){return i+(t-i)*e}function Ke(i,t=!1){const e=i.length,n=i[0].length,o=new Float32Array(e*n*3),s=new Float32Array(e*n*2);let r=0,a=0;for(let l=0;l<e;l++){const u=e>1?l/(e-1):0;for(let h=0;h<n;h++){const f=n>1?h/(n-1):0,g=i[l][h];o[r++]=g.x,o[r++]=g.y,o[r++]=g.z,s[a++]=f,s[a++]=u}}const c=[];for(let l=0;l<e-1;l++)for(let u=0;u<n-1;u++){const h=l*n+u,f=h+1,g=(l+1)*n+u,v=g+1;t?(c.push(h,g,f),c.push(f,g,v)):(c.push(h,f,g),c.push(f,v,g))}const d=new Me;return d.setAttribute("position",new Re(o,3)),d.setAttribute("uv",new Re(s,2)),d.setIndex(c),d.computeVertexNormals(),d}function W1(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#f4c828"),e.addColorStop(1,"#e8b614"),t.fillStyle=e,t.fillRect(0,0,512,256),t.strokeStyle="#c4960c",t.lineWidth=8,t.strokeRect(10,10,492,236),t.fillStyle="#152317",t.textAlign="center",t.font='bold 48px "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif',t.fillText("品川 580",256,78),t.font='bold 96px "Hiragino Kaku Gothic ProN", "Yu Gothic", "Meiryo", sans-serif',t.fillText("さ 41-82",268,202),t.fillStyle="#bcc3cb";for(const o of[88,424])t.beginPath(),t.arc(o,42,9,0,Math.PI*2),t.fill(),t.strokeStyle="#6c737c",t.lineWidth=2,t.stroke();const n=new Xe(i);return n.colorSpace=te,n.anisotropy=8,n}function V1(){const e=document.createElement("canvas");e.width=256,e.height=512;const n=e.getContext("2d");n.clearRect(0,0,256,512);const o=(a,c,d,l,u)=>{n.save(),n.translate(a,c),n.scale(1,l/d);const h=n.createRadialGradient(0,0,d*.12,0,0,d);h.addColorStop(0,`rgba(4, 6, 10, ${u})`),h.addColorStop(.45,`rgba(5, 7, 12, ${u*.72})`),h.addColorStop(.76,`rgba(6, 8, 14, ${u*.25})`),h.addColorStop(1,"rgba(6, 8, 14, 0.0)"),n.fillStyle=h,n.beginPath(),n.arc(0,0,d,0,Math.PI*2),n.fill(),n.restore()};o(256*.5,512*.5,256*.48,512*.47,.76),o(256*.5,512*.5,256*.34,512*.37,.65);const s=[[256*.21,512*.235],[256*.79,512*.235],[256*.21,512*.765],[256*.79,512*.765]];for(const[a,c]of s)o(a,c,256*.13,512*.085,.85);const r=new Xe(e);return r.colorSpace=te,r.needsUpdate=!0,r}function X1(){return new an({transparent:!0,depthWrite:!1,blending:zs,side:ii,uniforms:{uColor:{value:new Kt(en.HEADLIGHT_HEX)},uOpacity:{value:.044}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vViewNormal;
      varying vec3 vViewPos;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPos.xyz;
        vViewNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      varying vec2 vUv;
      varying vec3 vViewNormal;
      varying vec3 vViewPos;
      void main() {
        vec3 viewDir = normalize(vViewPos);
        float fresnel = pow(abs(dot(normalize(vViewNormal), viewDir)), 2.0);
        // Cylinder uv.y runs 1 at small top cap (bulb) -> 0 at far wide end
        float axialNear = smoothstep(1.0, 0.85, vUv.y);
        float axialFar = smoothstep(0.0, 0.72, vUv.y);
        float alpha = fresnel * axialNear * axialFar * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `})}const Xt={beltHalfW:.73,roofHalfW:.61,zRearJoin:-1.42,zFrontJoin:1.44,frontArchZ:1.08,rearArchZ:-1.06,archR:.345,ySill:.21,yBelt:.96,yHoodNose:.815,yRoofEdge:1.59,trackHalf:.64,wheelR:.275,wheelW:.175};function Li(i,t){const e=Yt((t-Xt.ySill)/(Xt.yBelt-Xt.ySill),0,1);let n=Xt.beltHalfW-.036*Math.pow(1-e,2.2)+.018*Math.sin(Math.PI*Math.pow(e,.85));if(i>.96){const o=Qe(.96,Xt.zFrontJoin,i);n-=o*(.01+.016*Qe(.45,1,e))}else if(i<-1.1){const o=Qe(-1.1,Xt.zRearJoin,i);n-=o*(.01+.012*Qe(.45,1,e))}return n}function Qa(i){if(i<=.96)return i<-1.1?ne(Xt.yBelt,.952,Qe(-1.1,Xt.zRearJoin,i)):Xt.yBelt;const t=Qe(.96,Xt.zFrontJoin,i);return ne(.972,Xt.yHoodNose,Math.pow(t,.92))}function Vo(i,t){const n=Math.sin(i),o=Math.max(0,Math.cos(i)),s=Math.sign(n)*Math.pow(Math.abs(n),.625),r=Math.pow(o,.625),a=Li(Xt.zFrontJoin,t),c=Yt((t-Xt.ySill)/(Xt.yHoodNose-Xt.ySill),0,1),d=.205+.058*Math.sin(Math.PI*Math.pow(c,.72))-.01*Qe(.75,1,c),l=s*a,u=Xt.zFrontJoin+r*d;return new R(l,t,u)}function Ps(i,t){const e=Li(Xt.zFrontJoin,t),n=Yt(i/e,-.99,.99),o=Math.sign(n)*Math.pow(Math.abs(n),3.2/2),s=Math.asin(Yt(o,-1,1)),r=Vo(s,t),a=Vo(s+.01,t).sub(Vo(s-.01,t)),c=Math.atan2(-a.z,a.x);return{point:r,phi:s,yaw:c}}function Y1(i,t){const n=Math.sin(i),o=Math.max(0,Math.cos(i)),s=Math.sign(n)*Math.pow(Math.abs(n),.625),r=Math.pow(o,.625),a=Li(Xt.zRearJoin,t),c=Yt((t-Xt.ySill)/(Xt.yBelt-Xt.ySill),0,1),d=.22-.045*Qe(.55,1,c);return new R(s*a,t,Xt.zRearJoin-r*d)}function q1(i){return Li(i,Qa(i))}function pu(i){let t=Xt.roofHalfW;return i>.15?t-=.015*Qe(.15,.58,i):i<-1.05&&(t-=.018*Qe(-1.05,-1.4,i)),t}function mu(i){return i>.15?ne(Xt.yRoofEdge,1.572,Qe(.15,.58,i)):i<-1.05?ne(Xt.yRoofEdge,1.578,Qe(-1.05,-1.4,i)):Xt.yRoofEdge}function Bn(i,t,e,n=0){const o=Yt(t,Xt.zRearJoin,.96),s=Yt(t,-1.4,.58),r=q1(o),a=pu(s),c=Qa(o),d=mu(s),l=.012*Math.sin(Math.PI*e),u=ne(r,a,e)+l+n,h=ne(c,d,e);return new R(i*u,h,t)}function $1(i,t,e,n){const o=new le;o.name="DistantKeiWagon";const s=Qt.CAR_S,r=Qt.CAR_U,a=Ae(s),c=ie(s,r,0,!0);o.position.copy(c),o.quaternion.copy(G1(a));const d=(ct,ht)=>(typeof n=="function"&&n(ct,e,ht),ct),l=d(new Fs({color:8423828,metalness:.68,roughness:.16,clearcoat:1,clearcoatRoughness:.07,envMapIntensity:1.35})),u=new Fs({color:725272,metalness:.1,roughness:.04,clearcoat:1,clearcoatRoughness:.03,transparent:!0,opacity:.8,envMapIntensity:1.8}),h=new Fs({color:16777215,metalness:.02,roughness:.03,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.24,envMapIntensity:1.85}),f=d(new Nt({color:1316378,roughness:.56,metalness:.16})),g=d(new Nt({color:855826,roughness:.92,metalness:.04})),v=d(new Nt({color:14476008,metalness:.94,roughness:.11,envMapIntensity:1.35})),m=d(new Nt({color:3488580,metalness:.9,roughness:.18,envMapIntensity:1.25})),p=d(new Nt({color:1382170,roughness:.8,metalness:.04})),S=d(new Nt({color:4541526,metalness:.86,roughness:.24,envMapIntensity:1.15})),M=new Nt({color:1447966,roughness:.88,metalness:.04}),_=new Nt({color:16774624,emissive:16773327,emissiveIntensity:36,roughness:.08}),T=new Nt({color:16772304,emissive:16770232,emissiveIntensity:9.5,roughness:.15}),w=new Nt({color:16753720,emissive:16747804,emissiveIntensity:6,roughness:.2}),E=new Nt({color:12065304,emissive:14489624,emissiveIntensity:5.5,roughness:.22}),C=new Nt({color:16769202,emissive:16760438,emissiveIntensity:1.8,roughness:.4}),b=new Yo({map:V1(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),x=new it(new Hn(2.22,4.08),b);x.rotation.x=-Math.PI*.5,x.position.set(0,.008,.01),x.renderOrder=1,o.add(x);const y=new le;o.add(y);const N=(ct,ht)=>[ct-ht,ct+ht],[L,O]=N(Xt.rearArchZ,Xt.archR),[X,B]=N(Xt.frontArchZ,Xt.archR),k=[],F=(ct,ht,ut,Et=!1)=>{for(let gt=Et?1:0;gt<=ut;gt++)k.push(ne(ct,ht,gt/ut))};F(Xt.zRearJoin,L,3,!1);for(let ct=1;ct<=14;ct++){const ht=Math.PI-ct/14*Math.PI;k.push(Xt.rearArchZ+Xt.archR*Math.cos(ht))}F(O,X,10,!0);for(let ct=1;ct<=14;ct++){const ht=Math.PI-ct/14*Math.PI;k.push(Xt.frontArchZ+Xt.archR*Math.cos(ht))}F(B,Xt.zFrontJoin,3,!0);const W=ct=>{const ht=Math.abs(ct-Xt.rearArchZ);if(ht<Xt.archR)return .27+Math.sqrt(Math.max(0,Xt.archR*Xt.archR-ht*ht));const ut=Math.abs(ct-Xt.frontArchZ);return ut<Xt.archR?.27+Math.sqrt(Math.max(0,Xt.archR*Xt.archR-ut*ut)):Xt.ySill};for(const ct of[-1,1]){const ut=[];for(let Lt=0;Lt<=10;Lt++){const G=Lt/10,lt=[];for(const Q of k){const at=W(Q),vt=Qa(Q),yt=ne(at,vt,G),Bt=ct*Li(Q,yt);lt.push(new R(Bt,yt,Q))}ut.push(lt)}const Et=new it(Ke(ut,ct===1),l);Et.castShadow=!0,Et.receiveShadow=!0,y.add(Et);const gt=new it(new Ft(.03,.045,1.4),f);gt.position.set(ct*.692,.215,.01),y.add(gt)}for(const ct of[Xt.frontArchZ,Xt.rearArchZ])for(const ht of[-1,1]){const ut=[];for(let Q=0;Q<=4;Q++){const at=Q/4,vt=[];for(let yt=0;yt<=18;yt++){const Bt=yt/18*Math.PI,qt=ne(Xt.archR-.004,Xt.archR+.042,at),de=ct-qt*Math.cos(Bt),Zt=Math.max(Xt.ySill,.27+qt*Math.sin(Bt)),ge=Li(de,Zt),Ce=at===0?-.025:.017*Math.sin(Math.PI*Math.pow(at,.65));vt.push(new R(ht*(ge+Ce),Zt,de))}ut.push(vt)}const Lt=new it(Ke(ut,ht===1),l);Lt.castShadow=!0,Lt.receiveShadow=!0,y.add(Lt);const G=new it(new re(Xt.archR-.005,Xt.archR-.005,.27,20,1,!0,0,Math.PI),g);G.material.side=je,G.rotation.z=Math.PI*.5,G.position.set(ht*.585,.27,ct),y.add(G);const lt=new it(new Zs(Xt.archR-.005,18,0,Math.PI),g);lt.rotation.y=ht*Math.PI*.5,lt.position.set(ht*.455,.27,ct),y.add(lt)}const Y=new it(new Ft(1.18,.06,3.04),g);Y.position.set(0,.225,.01),y.add(Y);{const ut=[];for(let lt=0;lt<=14;lt++){const Q=lt/14,at=ne(Xt.ySill,Xt.yHoodNose,Q),vt=[];for(let yt=0;yt<=28;yt++){const Bt=ne(-Math.PI*.5,Math.PI*.5,yt/28),qt=Vo(Bt,at);qt.y+=.014*Math.cos(Bt)*Qe(.65,1,Q),vt.push(qt)}ut.push(vt)}const Et=new it(Ke(ut,!1),l);Et.castShadow=!0,Et.receiveShadow=!0,y.add(Et);const gt=12,Lt=[];for(let lt=0;lt<=gt;lt++){const Q=lt/gt,at=[];for(let vt=0;vt<=28;vt++){const yt=ne(-Math.PI*.5,Math.PI*.5,vt/28),Bt=Vo(yt,Xt.yHoodNose);Bt.y+=.014*Math.cos(yt);const qt=2/3.2,de=Math.sign(Math.sin(yt))*Math.pow(Math.abs(Math.sin(yt)),qt),Zt=Math.max(0,Math.cos(yt)),ge=de*Li(.96,.972),Ce=.96+.055*Math.pow(Zt,1.4),Ye=.972+.018*Zt,Xn=new R(ne(Bt.x,ge,Q),ne(Bt.y,Ye,Math.pow(Q,.9)),ne(Bt.z,Ce,Q)),Rn=.016*Math.sin(Math.PI*Q)*Math.pow(Zt,1.2),gi=.006*Math.sin(Math.PI*Q)*Math.exp(-Math.pow((Math.abs(de)-.62)/.14,2));Xn.y+=Rn+gi,at.push(Xn)}Lt.push(at)}const G=new it(Ke(Lt,!1),l);G.castShadow=!0,G.receiveShadow=!0,y.add(G)}{const ut=[];for(let Lt=0;Lt<=12;Lt++){const G=Lt/12,lt=ne(Xt.ySill,.952,G),Q=[];for(let at=0;at<=24;at++){const vt=ne(Math.PI*.5,-Math.PI*.5,at/24);Q.push(Y1(vt,lt))}ut.push(Q)}const Et=new it(Ke(ut,!1),l);Et.castShadow=!0,Et.receiveShadow=!0,y.add(Et);const gt=new it(new Ft(1.06,.075,.04),f);gt.position.set(0,.245,-1.635),y.add(gt)}const et=new it(new Ft(1.26,.05,2.25),M);et.position.set(0,.36,-.25),y.add(et);const J=new it(new Ft(1.12,.04,1.88),M);J.position.set(0,1.565,-.4),y.add(J);for(const ct of[-1,1]){const ht=new it(new Ft(.05,.52,2.15),M);ht.position.set(ct*.65,.68,-.24),y.add(ht)}{const ut=[];for(let gt=0;gt<=16;gt++){const Lt=gt/16,G=[];for(let lt=0;lt<=20;lt++){const Q=ne(-1,1,lt/20),at=Math.abs(Q),vt=Math.sqrt(Math.max(0,1-Q*Q)),yt=.58+.055*vt,Bt=-1.4-.055*vt,qt=ne(yt,Bt,Lt),de=pu(qt),Zt=mu(qt),ge=Q*de,Ce=Math.pow(Math.max(0,1-Math.pow(at,4.2)),.48),Ye=Math.sin(Math.PI*Math.pow(Lt,.92)),Xn=Zt+.062*Ce*(.22+.78*Ye);G.push(new R(ge,Xn,qt))}ut.push(G)}const Et=new it(Ke(ut,!1),l);Et.castShadow=!0,Et.receiveShadow=!0,y.add(Et);for(const gt of[-.545,.545]){const Lt=new it(new Ft(.022,.012,1.82),f);Lt.position.set(gt,1.612,-.41),y.add(Lt)}}const V=(ct,ht,ut,Et,gt,Lt=.002)=>{const Q=[];for(let vt=0;vt<=8;vt++){const yt=vt/8,Bt=[];for(let qt=0;qt<=4;qt++){const de=ne(ht(yt),ut(yt),qt/4);Bt.push(Bn(ct,de,yt,Lt))}Q.push(Bt)}const at=new it(Ke(Q,ct===1),gt);at.castShadow=!0,at.receiveShadow=!0,y.add(at);for(const vt of[ht,ut]){const yt=vt===ut,Bt=[];for(let de=0;de<=8;de++){const Zt=de/8,ge=vt(Zt),Ce=Bn(ct,ge,Zt,-Et),Ye=Bn(ct,ge,Zt,Lt);Bt.push(yt?[Ye,Ce]:[Ce,Ye])}const qt=new it(Ke(Bt,ct===1),gt);y.add(qt)}};for(const ct of[-1,1]){const Et=[];for(let lt=0;lt<=6;lt++){const Q=ne(.015,.985,lt/6),at=ne(.89,.52,Q),vt=ne(-1.34,-1.33,Q),yt=[];for(let Bt=0;Bt<=16;Bt++){const qt=ne(vt,at,Bt/16);yt.push(Bn(ct,qt,Q,-.008))}Et.push(yt)}const gt=new it(Ke(Et,ct===1),u);y.add(gt);const Lt=[];for(let lt=0;lt<=2;lt++){const Q=ne(-.005,.032,lt/2),at=[];for(let vt=0;vt<=12;vt++){const yt=ne(-1.36,.9,vt/12);at.push(Bn(ct,yt,Q,.004))}Lt.push(at)}y.add(new it(Ke(Lt,ct===1),f));const G=[];for(let lt=0;lt<=2;lt++){const Q=ne(.958,.998,lt/2),at=[];for(let vt=0;vt<=12;vt++){const yt=ne(-1.35,.56,vt/12);at.push(Bn(ct,yt,Q,.003))}G.push(at)}y.add(new it(Ke(G,ct===1),f)),V(ct,lt=>ne(.875,.505,lt),lt=>ne(.955,.58,lt),.035,l,.002),V(ct,lt=>ne(-.2,-.23,lt),lt=>ne(-.08,-.12,lt),.024,f,.001),V(ct,lt=>ne(-.97,-.99,lt),lt=>ne(-.87,-.89,lt),.024,f,.001),V(ct,lt=>ne(-1.42,-1.4,lt),lt=>ne(-1.32,-1.31,lt),.035,l,.002)}{const ut=(Lt,G,lt,Q)=>{const at=[];for(let vt=0;vt<=10;vt++){const yt=ne(Lt,G,vt/10),Bt=[];for(let qt=0;qt<=16;qt++){const de=ne(-1,1,qt/16),Zt=Math.sqrt(Math.max(0,1-de*de)),ge=Bn(1,.945,0,-.008),Ce=Bn(1,.575,1,-.008),Ye=ne(ge.x-lt,Ce.x-lt,yt),Xn=.945+.055*Zt,Rn=.575+.055*Zt,gi=.972+.016*Zt,Zo=1.572+.012*Zt,yo=.014*Math.sin(Math.PI*yt)*Zt;Bt.push(new R(de*Ye,ne(gi,Zo,yt)+yo*.4,ne(Xn,Rn,yt)+yo+Q))}at.push(Bt)}return at},Et=new it(Ke(ut(-.015,1.015,.004,-.008),!1),f);y.add(Et);const gt=new it(Ke(ut(.015,.985,.022,.001),!1),u);y.add(gt)}{const ut=(Et,gt,Lt,G)=>{const lt=[];for(let Q=0;Q<=8;Q++){const at=ne(Et,gt,Q/8),vt=[];for(let yt=0;yt<=14;yt++){const Bt=ne(1,-1,yt/14),qt=Math.sqrt(Math.max(0,1-Bt*Bt)),de=Bn(1,-1.42,0,-.01),Zt=Bn(1,-1.4,1,-.01),ge=ne(de.x-Lt,Zt.x-Lt,at),Ce=ne(-1.53-.04*qt,-1.42-.04*qt,at)+G,Ye=ne(.96,1.565,at);vt.push(new R(Bt*ge,Ye,Ce))}lt.push(vt)}return lt};y.add(new it(Ke(ut(-.01,1.01,.006,.006),!1),f)),y.add(new it(Ke(ut(.02,.97,.024,-.002),!1),u))}const A=new it(new Ft(1.34,.025,.075),f);A.position.set(0,.975,.97),y.add(A);for(const[ct,ht,ut]of[[-.29,.48,.09],[.21,.44,.11]]){const Et=new le;Et.position.set(ct,1.005,.965),Et.rotation.x=-.52,Et.rotation.z=ut;const gt=new it(new Ft(ht*.48,.012,.016),f);gt.position.set(-ht*.2,-.006,0),gt.rotation.z=.06,Et.add(gt);const Lt=new it(new Ft(ht,.014,.018),f);Lt.position.set(0,.004,.004),Et.add(Lt),y.add(Et)}const U=new it(new Ft(.28,.014,.016),f);U.position.set(.08,1.01,-1.575),U.rotation.z=.08,y.add(U);const q=new it(new Ft(1.18,.22,.34),M);q.position.set(0,.91,.65),y.add(q);const H=new it(new Hn(.23,.085),C);H.position.set(-.31,.99,.48),H.rotation.y=Math.PI,y.add(H);const $=new it(new fn(.135,.017,8,18),M);$.position.set(-.31,1,.37),$.rotation.x=-.35,y.add($);for(const ct of[-.3,.3]){const ht=new it(new Ft(.37,.5,.14),M);ht.position.set(ct,1.02,-.04),ht.rotation.x=-.14,y.add(ht);const ut=new it(new Ft(.19,.16,.1),M);ut.position.set(ct,1.35,-.09),y.add(ut)}const tt=new it(new Ft(1.06,.44,.16),M);tt.position.set(0,.98,-.94),tt.rotation.x=-.12,y.add(tt);for(const ct of[-.32,.32]){const ht=new it(new Ft(.18,.14,.09),M);ht.position.set(ct,1.28,-.98),y.add(ht)}const j=new it(new Ft(.18,.045,.028),f);j.position.set(0,1.49,.55),y.add(j);{const ht=(Q,at,vt,yt)=>{const Bt=[];for(let qt=0;qt<=2;qt++){const de=at+ne(-vt,vt,qt/2),Zt=[];for(let ge=0;ge<=12;ge++){const Ce=ne(-Q,Q,ge/12),{point:Ye}=Ps(Ce,de);Zt.push(new R(Ye.x,Ye.y,Ye.z+yt))}Bt.push(Zt)}return Ke(Bt,!1)},ut=new it(ht(.35,.705,.056,.004),f);y.add(ut);const Et=new it(ht(.355,.715,.015,.011),v);y.add(Et);const gt=new it(ht(.355,.752,.007,.009),v);y.add(gt);const Lt=new it(new Ft(.068,.046,.014),f);Lt.position.set(0,.715,1.701),y.add(Lt);const G=new it(new re(.022,.022,.016,6),v);G.rotation.x=Math.PI*.5,G.scale.set(1.22,1,.9),G.position.set(0,.715,1.705),y.add(G);const lt=new it(ht(.42,.295,.062,.004),f);y.add(lt);for(const Q of[.265,.295,.325]){const at=new it(ht(.41,Q,.007,.01),m);y.add(at)}for(const Q of[-.22,.22]){const{point:at}=Ps(Q,.295),vt=new it(new Ft(.016,.115,.014),f);vt.position.set(at.x,.295,at.z+.008),y.add(vt)}}for(const ct of[-.535,.535]){const{point:ht,yaw:ut}=Ps(ct,.305),Et=new le;Et.position.set(ht.x,.305,ht.z-.002),Et.rotation.y=ut;const gt=new it(new Ft(.115,.078,.028),f);Et.add(gt);const Lt=new it(new re(.029,.025,.022,16),m);Lt.rotation.x=Math.PI*.5,Lt.position.set(Math.sign(ct)*.012,0,.008),Et.add(Lt);const G=new it(new re(.024,.024,.008,16),h);G.rotation.x=Math.PI*.5,G.position.set(Math.sign(ct)*.012,0,.018),Et.add(G),y.add(Et)}const Rt=[];for(const ct of[-.495,.495]){const ht=Math.sign(ct),{point:ut,yaw:Et}=Ps(ct,.705),gt=new le;gt.position.set(ut.x,.705,ut.z-.024),gt.rotation.y=Et*1.15;const Lt=new it(new Ft(.26,.13,.055),m);Lt.position.set(0,0,-.01),gt.add(Lt);const G=new it(new Ft(.27,.14,.024),f);G.position.set(0,0,.004),gt.add(G);const lt=new it(new re(.044,.036,.032,20),v);lt.rotation.x=Math.PI*.5,lt.position.set(-ht*.032,.006,.012),gt.add(lt);const Q=new it(new re(.028,.022,.028,16),v);Q.rotation.x=Math.PI*.5,Q.position.set(-ht*.095,.008,.01),gt.add(Q);const at=new it(new Mo(.036,16,12),_);at.scale.set(1.08,.92,.45),at.position.set(-ht*.032,.006,.018),gt.add(at);const vt=new it(new Ft(.14,.011,.016),T);vt.position.set(-ht*.045,-.042,.02),gt.add(vt);const yt=new it(new Ft(.052,.088,.026),w);yt.position.set(ht*.095,.004,.014),gt.add(yt);const Bt=new re(.55,.55,.13,18,1,!0,-.24,.48),qt=new it(Bt,h);qt.scale.set(1,1,.25),qt.position.set(0,0,-.095),gt.add(qt),y.add(gt);const de=X1(),Zt=new re(.065,1.42,8.8,24,1,!0),ge=new it(Zt,de);ge.position.set(ct,.69-.33,1.72+4.4),ge.rotation.x=-Math.PI*.5+.075,y.add(ge),Rt.push(new R(ct,.705,1.72))}const Ct=W1(),mt=d(new Nt({map:Ct,roughness:.28,metalness:.1})),z=new it(new Ft(.352,.184,.018),f);z.position.set(0,.445,1.708),y.add(z);const Ot=new it(new Ft(.33,.165,.012),mt);Ot.position.set(0,.445,1.716),y.add(Ot);const St=new it(new Ft(.352,.184,.018),f);St.position.set(0,.62,-1.644),y.add(St);const Mt=new it(new Ft(.33,.165,.012),mt);Mt.position.set(0,.62,-1.652),Mt.rotation.y=Math.PI,y.add(Mt);for(const ct of[-.6,.6]){const ht=new it(new Ft(.115,.36,.045),f);ht.position.set(ct,.76,-1.565),ht.rotation.y=-Math.sign(ct)*.18,y.add(ht);const ut=new it(new Ft(.095,.33,.032),E);ut.position.set(ct,.76,-1.575),ut.rotation.y=-Math.sign(ct)*.18,y.add(ut)}const wt=new it(new Ft(.26,.03,.025),E);wt.position.set(0,1.545,-1.465),y.add(wt);for(const ct of[-1,1]){const ht=new le;ht.position.set(ct*.72,.985,.76);const ut=new it(new Ft(.022,.065,.09),f);ut.rotation.z=ct*.18,ht.add(ut);const Et=new it(new Ft(.075,.028,.038),f);Et.position.set(ct*.042,.012,-.015),Et.rotation.y=ct*.18,ht.add(Et);const gt=new it(new Ft(.125,.092,.072),l);gt.position.set(ct*.098,.028,-.022),gt.rotation.y=ct*.12,gt.castShadow=!0,ht.add(gt);const Lt=new it(new Hn(.108,.074),u);Lt.position.set(ct*.098,.028,-.059),Lt.rotation.y=Math.PI+ct*.12,ht.add(Lt),y.add(ht);for(const G of[.02,-.76]){const lt=new it(new Ft(.024,.024,.125),v);lt.position.set(ct*.742,.85,G),y.add(lt)}}const zt=new it(new re(.004,.007,.26,6),f);zt.position.set(.4,1.69,-1.24),zt.rotation.x=-.35,y.add(zt);const bt=Xt.wheelR,D=Xt.wheelW,P=D*.5,K=.178,Z=[new Pt(K-.012,-P*.84),new Pt(bt-.038,-P*.98),new Pt(bt-.01,-P*.96),new Pt(bt,-P*.76),new Pt(bt,P*.76),new Pt(bt-.01,P*.96),new Pt(bt-.038,P*.98),new Pt(K-.012,P*.84)],st=new qo(Z,28);st.rotateZ(Math.PI*.5);for(const ct of[Xt.frontArchZ,Xt.rearArchZ])for(const ht of[-1,1]){const ut=new le;ut.position.set(ht*Xt.trackHalf,bt-.004,ct);const Et=new it(st,p);Et.castShadow=!0,Et.receiveShadow=!0,ut.add(Et);const gt=new it(new re(K-.012,K-.012,D*.72,20),g);gt.rotation.z=Math.PI*.5,ut.add(gt);const Lt=new it(new fn(K-.008,.014,10,28),S);Lt.rotation.y=Math.PI*.5,Lt.position.x=ht*(P*.8),ut.add(Lt);const G=new Ft(.018,(K-.016)*2,.022);for(let at=0;at<5;at++){const vt=new it(G,S);vt.rotation.x=at/5*Math.PI,vt.position.x=ht*(P*.77),ut.add(vt)}const lt=new it(new re(.044,.046,.022,16),S);lt.rotation.z=Math.PI*.5,lt.position.x=ht*(P*.8),ut.add(lt);const Q=new it(new fn(.024,.004,8,16),v);Q.rotation.y=Math.PI*.5,Q.position.x=ht*(P*.86),ut.add(Q),o.add(ut)}o.updateMatrixWorld(!0);const nt=a.tangent.clone().negate();nt.y=-.085,nt.normalize();for(const ct of Rt){const ht=ct.clone().applyMatrix4(o.matrixWorld);t.lightAnchors.push({type:"headlight",position:ht,direction:nt.clone(),color:en.HEADLIGHT_HEX,intensity:45,distance:34,angle:.42})}const xt=[new R(-.77,0,-1.72),new R(.77,0,-1.72),new R(-.77,0,1.72),new R(.77,0,1.72)];let _t=1/0,At=-1/0,Dt=1/0,pt=-1/0;for(const ct of xt)ct.applyMatrix4(o.matrixWorld),_t=Math.min(_t,ct.x),At=Math.max(At,ct.x),Dt=Math.min(Dt,ct.z),pt=Math.max(pt,ct.z);t.colliders.push({minX:_t,maxX:At,minZ:Dt,maxZ:pt});function It(ct){y.position.y=Math.sin(ct*150)*.0012}return{group:o,update:It}}const Pi=[{name:"Hero Alley Overview",s:4.2,u:-.05,eyeOffset:0,lookS:34,lookU:1,lookY:2.35},{name:"Wet Puddle & Genkan Detail",s:6.4,u:-.55,eyeOffset:-.24,lookS:10,lookU:2.25,lookY:1.05},{name:"Under Utility Pole & Pines",s:13.8,u:.22,eyeOffset:0,lookS:36,lookU:.65,lookY:3.1},{name:"Mid-Alley Curve & Car Reflections",s:24.5,u:-.18,eyeOffset:-.06,lookS:44,lookU:.25,lookY:1.45},{name:"Skyward Cumulonimbus & Wires",s:11.2,u:.12,eyeOffset:-.05,lookS:32,lookU:.1,lookY:11.5},{name:"Close-Up Car & Far Curve",s:34,u:-.42,eyeOffset:-.1,lookS:44.5,lookU:.2,lookY:1.28}];function Z1(i,t,e,n={}){const o=n.onStep||null,s=n.onInteract||null,r=new R,a=new R;let c=0,d=0,l=0,u=0,h=0,f=0,g=!1,v=!1,m=0,p=0,S=!1,M=!1;const _=Object.create(null);function T(B){const k=Pi[Yt(B,0,Pi.length-1)],F=ie(k.s,k.u,en.EYE_HEIGHT+k.eyeOffset,!0),W=ie(k.lookS,k.lookU,k.lookY,!1);r.copy(F),a.set(0,0,0);const Y=W.clone().sub(F).normalize();return c=Math.atan2(-Y.x,-Y.z),d=Yt(Math.asin(Yt(Y.y,-.98,.98)),-1.18,1.28),E(0,0),k}function w(B,k,F,W,Y){const et=ie(B,k,en.EYE_HEIGHT+(F||0),!0);r.copy(et),a.set(0,0,0),c=W,d=Yt(Y,-1.2,1.3),E(0,0)}function E(B,k){const F=l,W=(Math.sin(F*2)*.032+Math.cos(F*4)*.006)*k,Y=Math.sin(F)*.022*k,et=Math.sin(F)*.0115*k,J=M?0:1,V=Math.sin(B*1.45)*.0055*J,A=(Math.sin(B*.71)*.0022+Math.cos(B*1.93)*9e-4)*J,U=(Math.cos(B*.89)*.0018+Math.sin(B*2.31)*7e-4)*J,q=Math.sin(B*.53)*.0024*J,H=Math.cos(c),$=-Math.sin(c);i.position.set(r.x+H*Y,r.y+W+V,r.z+$*Y);const tt=new ze(Yt(d+U,-1.22,1.32),c+A,et+q+f,"YXZ");i.quaternion.setFromEuler(tt)}function C(B){const k=B.code;if(_[k]=!0,["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(k)&&(S=!0,M=!1,s&&s()),k>="Digit1"&&k<="Digit6"){const F=parseInt(k.slice(5),10)-1;T(F)}}function b(B){_[B.code]=!1}function x(B){B.button===0&&(v=!0,m=B.clientX,p=B.clientY,s&&s())}function y(){v=!1}function N(){document.pointerLockElement!==t&&t.requestPointerLock&&t.requestPointerLock()}function L(B){if(g)c-=B.movementX*.0021,d=Yt(d-B.movementY*.0021,-1.18,1.28),S=!0,M=!1;else if(v){const k=B.clientX-m,F=B.clientY-p;m=B.clientX,p=B.clientY;const W=.0032;c-=k*W,d=Yt(d-F*W,-1.18,1.28),S=!0,M=!1}}function O(){g=document.pointerLockElement===t}window.addEventListener("keydown",C),window.addEventListener("keyup",b),t.addEventListener("mousedown",x),window.addEventListener("mouseup",y),t.addEventListener("dblclick",N),window.addEventListener("mousemove",L),document.addEventListener("pointerlockchange",O),T(0);function X(B,k){const F=Math.min(B,.05),W=(_.KeyW||_.ArrowUp?1:0)-(_.KeyS||_.ArrowDown?1:0),Y=(_.KeyD||_.ArrowRight?1:0)-(_.KeyA||_.ArrowLeft?1:0),et=-Math.sin(c),J=-Math.cos(c),V=Math.cos(c),A=-Math.sin(c),U=et*W+V*Y,q=J*W+A*Y,H=Math.hypot(U,q),$=!!(_.ShiftLeft||_.ShiftRight),tt=H>.01?$?2.55:1.48:0,j=H>.01?U/H*tt:0,Rt=H>.01?q/H*tt:0,Ct=H>.01?8.5:10.5;a.x+=(j-a.x)*(1-Math.exp(-Ct*F)),a.z+=(Rt-a.z)*(1-Math.exp(-Ct*F)),r.x+=a.x*F,r.z+=a.z*F;const{s:mt,u:z}=Os(r,e.colliders,.34),St=_n(mt,z)+en.EYE_HEIGHT;M||(r.y+=(St-r.y)*(1-Math.exp(-12*F)));const Mt=Math.hypot(a.x,a.z);if(h+=(Mt-h)*(1-Math.exp(-9*F)),h>.06){l+=F*($?4.9:3.55)*Yt(h/1.45,.35,1.55);const D=Math.floor(l/Math.PI);D!==u&&(u=D,o&&o(mt,z,h))}const wt=-Y*.012;f+=(wt-f)*(1-Math.exp(-7*F));const zt=Yt(h/1.45,0,1.25);E(k,zt)}return{update:X,setPoseFromPreset:T,setCustomPose:w,setStaticMode(B){M=!!B},getState(){return{position:r.clone(),yaw:c,pitch:d,speed:h,userMoved:S,isPointerLocked:g}},dispose(){window.removeEventListener("keydown",C),window.removeEventListener("keyup",b),t.removeEventListener("mousedown",x),window.removeEventListener("mouseup",y),t.removeEventListener("dblclick",N),window.removeEventListener("mousemove",L),document.removeEventListener("pointerlockchange",O)}}}function K1(){let i=null,t=null,e=!1,n=!1,o=0;function s(){if(e){i&&i.state==="suspended"&&!n&&i.resume().catch(()=>{});return}const l=window.AudioContext||window.webkitAudioContext;if(l)try{i=new l,t=i.createGain(),t.gain.value=0,t.connect(i.destination);const u=i.sampleRate*3,h=i.createBuffer(1,u,i.sampleRate),f=h.getChannelData(0);let g=0,v=0,m=0;for(let _=0;_<u;_++){const T=Math.random()*2-1;g=.997*g+T*.029,v=.985*v+T*.032,m=.95*m+T*.048,f[_]=(g+v+m)*.35}const p=i.createBufferSource();p.buffer=h,p.loop=!0;const S=i.createBiquadFilter();S.type="lowpass",S.frequency.value=420;const M=i.createGain();M.gain.value=.14,p.connect(S),S.connect(M),M.connect(t),p.start(),t.gain.setTargetAtTime(.45,i.currentTime,.8),e=!0}catch{}}function r(){if(!i||n||i.state!=="running")return;const l=i.currentTime,u=i.createOscillator(),h=i.createGain(),f=i.createStereoPanner?i.createStereoPanner():null,g=950+Math.random()*1150;u.type="sine",u.frequency.setValueAtTime(g,l),u.frequency.exponentialRampToValueAtTime(g*1.55,l+.045),h.gain.setValueAtTime(1e-4,l),h.gain.linearRampToValueAtTime(.035+Math.random()*.03,l+.006),h.gain.exponentialRampToValueAtTime(1e-4,l+.09),u.connect(h),f?(f.pan.value=(Math.random()*2-1)*.85,h.connect(f),f.connect(t)):h.connect(t),u.start(l),u.stop(l+.1)}function a(l=!1){if(!i||n||i.state!=="running")return;const u=i.currentTime,h=Math.floor(i.sampleRate*(l?.14:.08)),f=i.createBuffer(1,h,i.sampleRate),g=f.getChannelData(0);for(let S=0;S<h;S++){const M=Math.exp(-S/h*(l?4.2:7.5));g[S]=(Math.random()*2-1)*M}const v=i.createBufferSource();v.buffer=f;const m=i.createBiquadFilter();m.type="bandpass",m.frequency.value=l?1450+Math.random()*450:620+Math.random()*220,m.Q.value=l?.9:1.4;const p=i.createGain();p.gain.value=l?.18:.13,v.connect(m),m.connect(p),p.connect(t),v.start(u)}function c(l){!e||n||(o-=l,o<=0&&(r(),o=.45+Math.random()*2.1))}function d(){return e?(n=!n,t&&i&&t.gain.setTargetAtTime(n?0:.45,i.currentTime,.15),n):(s(),!1)}return{init:s,update:c,playFootstep:a,toggleMute:d,isMuted:()=>n}}function J1(i,t,e,n,o={}){const s=o.onEnterVR||null,r=o.onExitVR||null,a=o.onStep||null,c=o.getDesktopPose||null,d=o.setDesktopPose||null,l=!!o.cleanMode;i.xr.enabled=!0,i.xr.setReferenceSpaceType("local-floor");const u=new le;u.name="XRRig",t.add(u),u.add(e);let h=null,f=!1,g=!1,v=0,m=!0,p=!0,S=0,M=!1,_=null,T=!1;const w=new R,E=new R,C=new R,b=new Ie,x=new R,y=new R,N=new R,L=new R,O=new R,X=new R,B=new ze(0,0,0,"YXZ"),k=new Nt({color:2500914,roughness:.45,metalness:.25}),F=new Nt({color:4936548,roughness:.35,metalness:.5});function W(){const Z=new le,st=new it(new re(.017,.021,.105,12),k);st.rotation.x=Math.PI*.36,st.position.set(0,-.028,.032),Z.add(st);const nt=new it(new re(.028,.024,.022,16),k);nt.rotation.x=Math.PI*.14,nt.position.set(0,.008,-.006),Z.add(nt);const xt=new it(new fn(.026,.0035,8,20),F);return xt.rotation.x=Math.PI*.48,xt.position.set(0,.016,-.01),Z.add(xt),Z.visible=!1,Z}const Y=[i.xr.getController(0),i.xr.getController(1)],et=[i.xr.getControllerGrip(0),i.xr.getControllerGrip(1)],J=[];for(let Z=0;Z<2;Z++){const st=Y[Z],nt=et[Z],xt=W();nt.add(xt),J.push(xt);const _t=new Me().setFromPoints([new R(0,0,0),new R(0,0,-.35)]),At=new wa({color:16763018,transparent:!0,opacity:.28,depthWrite:!1}),Dt=new Nc(_t,At);Dt.visible=!1,st.add(Dt),st.userData.rayLine=Dt,st.addEventListener("connected",pt=>{st.userData.inputSource=pt.data,xt.visible=!0,Dt.visible=!0}),st.addEventListener("disconnected",()=>{st.userData.inputSource=null,xt.visible=!1,Dt.visible=!1,_===st&&(M=!1,_=null)}),st.addEventListener("selectstart",()=>{f&&(M=!0,_=st)}),st.addEventListener("selectend",()=>{f&&M&&_===st&&(T&&mt(w),M=!1,_=null)}),u.add(st),u.add(nt)}const V=24,A=new Float32Array((V+1)*3),U=new Me;U.setAttribute("position",new Re(A,3));const q=new wa({color:16760438,transparent:!0,opacity:.85,depthWrite:!1}),H=new Nc(U,q);H.frustumCulled=!1,H.visible=!1,t.add(H);const $=new le,tt=new it(new Js(.22,.27,32),new Yo({color:16762493,side:je,transparent:!0,opacity:.88,depthWrite:!1}));tt.rotation.x=-Math.PI*.5;const j=new it(new Zs(.18,28),new Yo({color:16754253,side:je,transparent:!0,opacity:.22,depthWrite:!1}));j.rotation.x=-Math.PI*.5,$.add(tt,j),$.visible=!1,t.add($);function Rt(Z,st,nt){const xt=ie(Z,st,0,!0);u.position.copy(xt),u.rotation.set(0,nt,0),u.updateMatrixWorld(!0)}function Ct(Z){v=(Z%Pi.length+Pi.length)%Pi.length;const st=Pi[v],nt=ie(st.s,st.u,0,!0),xt=ie(st.lookS,st.lookU,0,!0),_t=xt.x-nt.x,At=xt.z-nt.z,Dt=Math.atan2(-_t,-At);Rt(st.s,st.u,Dt)}function mt(Z){const st=i.xr.getCamera();C.copy(st.position),C.y=0,C.applyQuaternion(u.quaternion);const nt=new R(Z.x-C.x,0,Z.z-C.z),{s:xt,u:_t}=Os(nt,n.colliders,.34);u.position.set(nt.x,_n(xt,_t),nt.z),u.updateMatrixWorld(!0),a&&a(xt,_t,1.5)}function z(Z,st){if(!Z){H.visible=!1,$.visible=!1,T=!1;return}Z.updateMatrixWorld(),N.setFromMatrixPosition(Z.matrixWorld),b.setFromRotationMatrix(Z.matrixWorld),L.set(0,0,-1).applyQuaternion(b).normalize();const nt=7.4,xt=-9.8,_t=1.65;let At=!1,Dt=O;for(let pt=0;pt<=V;pt++){const It=pt/V*_t,ct=N.x+L.x*nt*It,ht=N.y+L.y*nt*It+.5*xt*It*It,ut=N.z+L.z*nt*It;if(!At&&pt>0){const gt=lo(ct,ut),Lt=_n(gt.s,gt.u);if(ht<=Lt+.02){const G=(pt-1)*3,lt=A[G+1],Q=Math.max(1e-4,lt-ht),at=Yt((lt-Lt)/Q,0,1),vt=ei.lerp(A[G],ct,at),yt=ei.lerp(A[G+2],ut,at);X.set(vt,Lt,yt);const Bt=Os(X,n.colliders,.36);Dt.set(X.x,_n(Bt.s,Bt.u),X.z),At=!0}}const Et=pt*3;At?(A[Et]=Dt.x,A[Et+1]=Dt.y+.03,A[Et+2]=Dt.z):(A[Et]=ct,A[Et+1]=ht,A[Et+2]=ut)}if(U.attributes.position.needsUpdate=!0,H.visible=!0,T=At,At){$.visible=!0,$.position.set(Dt.x,Dt.y+.022,Dt.z);const pt=1+.08*Math.sin(st*5);$.scale.setScalar(pt)}else $.visible=!1}async function Ot(){if(!navigator.xr)return D(!0),!1;if(h)return await h.end(),!1;try{const Z=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor","bounded-floor","hand-tracking"]});return await i.xr.setSession(Z),!0}catch(Z){return console.warn("WebXR session start failed:",Z),P(),D(!0),!1}}i.xr.addEventListener("sessionstart",()=>{if(h=i.xr.getSession(),f=!0,typeof i.xr.setFoveation=="function")try{i.xr.setFoveation(.75)}catch{}if(c){const Z=c(),{s:st,u:nt}=lo(Z.position.x,Z.position.z);Rt(Yt(st,Qt.WALK_S_MIN,Qt.WALK_S_MAX),Yt(nt,-1.88+.2,Qt.WALK_HALF_WIDTH-.2),Z.yaw)}else Ct(0);e.position.set(0,0,0),e.quaternion.identity(),s&&s(),P()}),i.xr.addEventListener("sessionend",()=>{const Z=i.xr.getCamera();E.setFromMatrixPosition(Z.matrixWorld),b.setFromRotationMatrix(Z.matrixWorld),B.setFromQuaternion(b,"YXZ");const{s:st,u:nt}=lo(E.x,E.z);h=null,f=!1,M=!1,_=null,H.visible=!1,$.visible=!1;for(let xt=0;xt<J.length;xt++)J[xt].visible=!1,Y[xt].userData.rayLine&&(Y[xt].userData.rayLine.visible=!1);u.position.set(0,0,0),u.rotation.set(0,0,0),u.updateMatrixWorld(!0),d&&d(Yt(st,Qt.WALK_S_MIN,Qt.WALK_S_MAX),Yt(nt,-1.88+.2,Qt.WALK_HALF_WIDTH-.2),0,B.y,Yt(B.x,-.8,.8)),r&&r(),P()});function St(Z,st){if(!f)return;const nt=Math.min(Z,.05),xt=i.xr.getSession();if(!xt)return;let _t=0,At=0,Dt=0,pt=0,It=null,ct=!1,ht=!1;for(const ut of xt.inputSources){if(!ut||!ut.gamepad)continue;const Et=ut.gamepad,gt=Et.axes||[],Lt=Et.buttons||[],G=Math.abs(gt[2]||0)>.02?gt[2]:gt[0]||0,lt=Math.abs(gt[3]||0)>.02?gt[3]:gt[1]||0,Q=ut.handedness;if(Q==="left")_t=Math.abs(G)>.16?G:0,At=Math.abs(lt)>.16?lt:0,(Lt[1]?.pressed||Lt[3]?.pressed)&&(ct=!0),Lt[4]?.pressed&&(ht=!0);else if(Q==="right"){Dt=G,pt=-lt,Lt[4]?.pressed&&(ht=!0);for(let at=0;at<Y.length;at++)Y[at].userData.inputSource===ut&&(It=Y[at])}else Math.abs(G)>.16&&(_t=G),Math.abs(lt)>.16&&(At=lt)}if(Math.abs(_t)>.01||Math.abs(At)>.01){const ut=i.xr.getCamera();ut.updateMatrixWorld(),b.setFromRotationMatrix(ut.matrixWorld),x.set(0,0,-1).applyQuaternion(b),x.y=0,x.lengthSq()<1e-5&&x.set(0,0,-1),x.normalize(),y.set(-x.z,0,x.x);const Et=ct?2.45:1.52,gt=(x.x*-At+y.x*_t)*Et*nt,Lt=(x.z*-At+y.z*_t)*Et*nt;E.setFromMatrixPosition(ut.matrixWorld);const G=new R(E.x+gt,0,E.z+Lt),{s:lt,u:Q}=Os(G,n.colliders,.34),at=G.x-E.x,vt=G.z-E.z;u.position.x+=at,u.position.z+=vt,u.position.y=_n(lt,Q);const yt=Math.hypot(at,vt);S+=yt,S>=.72&&(S=0,a&&a(lt,Q,Et))}if(Math.abs(Dt)>.65){if(m){m=!1;const ut=(Dt>0?-1:1)*(Math.PI/6),Et=i.xr.getCamera();E.setFromMatrixPosition(Et.matrixWorld);const gt=u.position.x-E.x,Lt=u.position.z-E.z,G=Math.cos(ut),lt=Math.sin(ut);u.position.x=E.x+gt*G+Lt*lt,u.position.z=E.z-gt*lt+Lt*G,u.rotation.y+=ut}}else Math.abs(Dt)<.25&&(m=!0);_?M&&z(_,st):pt>.65&&It?(M=!0,z(It,st)):M&&(T&&mt(w),M=!1,H.visible=!1,$.visible=!1),ht?p&&(p=!1,Ct(v+1)):p=!0}const Mt=document.getElementById("vr-btn"),wt=document.getElementById("vr-help-modal"),zt=document.getElementById("vr-help-close"),bt=document.getElementById("vr-origin-hint");function D(Z){if(wt&&(wt.classList.toggle("open",!!Z),Z&&bt)){const st=window.location.protocol,nt=window.isSecureContext;bt.textContent=nt?`現在の接続 (${st}//${window.location.host}) はセキュアコンテキストです。Meta Quest ブラウザで開くと「VRで体験」が有効になります。`:`現在は非HTTPS (${st}//${window.location.host}) です。Meta Quest からWi-Fi接続する場合は npm run dev:vr でHTTPS起動してください。`}}function P(){if(Mt){if(l){Mt.classList.add("hidden");return}f?(Mt.textContent="VR を終了",Mt.classList.add("vr-active"),Mt.classList.remove("vr-fallback")):g?(Mt.textContent="VRで体験 (Meta Quest / WebXR)",Mt.classList.remove("vr-active","vr-fallback")):(Mt.textContent="Meta Quest VR 接続ガイド",Mt.classList.remove("vr-active"),Mt.classList.add("vr-fallback"))}}Mt&&Mt.addEventListener("click",()=>{o.onInteract&&o.onInteract(),g||f?Ot():D(!0)}),zt&&zt.addEventListener("click",()=>D(!1)),wt&&wt.addEventListener("click",Z=>{Z.target===wt&&D(!1)});async function K(){if(typeof navigator<"u"&&navigator.xr&&typeof navigator.xr.isSessionSupported=="function")try{g=await navigator.xr.isSessionSupported("immersive-vr")}catch{g=!1}else g=!1;return P(),g}return K(),{xrRig:u,update:St,startVR:Ot,placeRigFromPreset:Ct,checkSupport:K,isPresenting:()=>f,isSupported:()=>g,getActiveWorldPosition(Z=new R){if(f){const st=i.xr.getCamera();return Z.setFromMatrixPosition(st.matrixWorld)}return Z.copy(e.position)}}}const j1=document.getElementById("app"),wl=document.getElementById("loading"),bl=document.getElementById("loading-bar"),qs=document.getElementById("loading-status"),bn=document.getElementById("hud"),hi=document.getElementById("click-hint"),dn=document.getElementById("bodycam-overlay"),El=document.getElementById("bc-timecode"),Tl=document.getElementById("bc-exposure");function bi(i,t){bl&&(bl.style.width=`${i}%`),qs&&(qs.textContent=t)}function Ei(){return new Promise(i=>requestAnimationFrame(()=>i()))}async function Q1(){const i=new URLSearchParams(window.location.search),t=i.get("clean")==="1",e=i.get("cam"),n=i.get("bodycam")==="1";bi(12,"WebGL2 HDR レンダラーを初期化中..."),await Ei();const o=new lg({antialias:!0,powerPreference:"high-performance",stencil:!1,depth:!0});o.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),o.setSize(window.innerWidth,window.innerHeight),o.shadowMap.enabled=!0,o.shadowMap.type=La,o.toneMapping=Tn,o.outputColorSpace=te,j1.appendChild(o.domElement);const s=new Xa;s.fog=new Va(en.FOG_COLOR_HEX,en.FOG_DENSITY);const r=new rn(55,window.innerWidth/window.innerHeight,.08,360);bi(28,"高解像度PBRテクスチャ・ラフネスマップを生成中..."),await Ei();const a=Rg(o);a.createAddressPlateTexture=Cg,a.createNameplateTexture=Pg,bi(48,"HDR夕暮れ空・入道雲シェーダーとGI環境を構築中..."),await Ei();const c=ug(),d=Ng();s.add(d.mesh);const l=Og(s,o,d,c),u=zg(o,{planeY:en.REFLECTION_PLANE_Y,scale:.55,vrResolution:384});bi(64,"濡れたアスファルト路面・側溝・日本家屋を構築中..."),await Ei();const h=s1(a,u,l.giUniforms,no);s.add(h.group);const f=y1(a,c,l.giUniforms,no);s.add(f),bi(80,"電柱・電線・庭木・生活プロップ・遠景車両を配置中..."),await Ei();const g=I1(a,c,l.giUniforms,no);s.add(g.group);const v=B1(a,c,l.giUniforms,no);s.add(v.group);const m=H1(a,c,l.giUniforms,no);s.add(m.group);const p=$1(a,c,l.giUniforms,no);s.add(p.group),bi(90,"バウンスライト・HDRグローバルイルミネーションをベイク中..."),await Ei(),l.populateAnchorLights();const S=K1();let M=!1;function _(){S.init(),M||(M=!0,hi&&hi.classList.add("hidden"))}function T(V,A){const U=Math.abs(A)>.72||V>13&&V<22&&A>.15||V>26&&V<38&&A>.05;S.playFootstep(U)}const w=Z1(r,o.domElement,c,{onInteract:_,onStep:T});let E=t,C=n;const b=J1(o,s,r,c,{cleanMode:t,onInteract:_,onStep:T,getDesktopPose:()=>w.getState(),setDesktopPose:(V,A,U,q,H)=>w.setCustomPose(V,A,U,q,H),onEnterVR(){o.toneMapping=Cl,o.toneMappingExposure=1.28,u.setVRMode(!0),E=bn?bn.classList.contains("hidden"):!0,C=dn?dn.classList.contains("active"):!1,bn&&bn.classList.add("hidden"),hi&&hi.classList.add("hidden"),dn&&dn.classList.remove("active")},onExitVR(){o.toneMapping=Tn,o.toneMappingExposure=1,u.setVRMode(!1,window.innerWidth,window.innerHeight),bn&&!E&&bn.classList.remove("hidden"),dn&&C&&dn.classList.add("active")}});if(e!==null){const V=parseInt(e,10);Number.isNaN(V)||(w.setPoseFromPreset(V),w.setStaticMode(!0))}t&&(bn&&bn.classList.add("hidden"),hi&&hi.classList.add("hidden")),n&&dn&&dn.classList.add("active");const x=Yg(o,s,r);d.mesh.position.set(r.position.x,0,r.position.z),u.update(s,r,[h.roadMesh]),await l.captureSceneGIProbe(),bi(100,"準備完了"),await Ei(),wl&&wl.classList.add("hidden"),window.addEventListener("keydown",V=>{b.isPresenting()||(V.code==="KeyH"&&bn?bn.classList.toggle("hidden"):V.code==="KeyB"&&dn?dn.classList.toggle("active"):V.code==="KeyM"&&S.toggleMute())});function y(){if(o.xr.isPresenting)return;const V=window.innerWidth,A=window.innerHeight;r.aspect=V/A,r.updateProjectionMatrix(),o.setSize(V,A),u.setSize(V,A),x.setSize(V,A)}window.addEventListener("resize",y);const N=new Eh,L=new R;let O=0,X=0,B=60,k=0,F=0;const W=17*3600+2880+12;function Y(V){const A=Math.floor(W+V),U=String(Math.floor(A/3600)%24).padStart(2,"0"),q=String(Math.floor(A%3600/60)).padStart(2,"0"),H=String(A%60).padStart(2,"0");return`${U}:${q}:${H}`}function et(V){return Math.max(400,Math.min(6400,Math.round(V/100)*100))}window.__alleyDebug={ready:!0,presets:Pi,setPreset(V,A=!0){return w.setStaticMode(A),w.setPoseFromPreset(V)},setCustomPose(V,A,U,q,H,$=!0){w.setStaticMode($),w.setCustomPose(V,A,U,q,H)},setCleanUI(V){bn&&bn.classList.toggle("hidden",!!V),hi&&hi.classList.toggle("hidden",!!V);const A=document.getElementById("vr-btn");A&&A.classList.toggle("hidden",!!V)},setBodycamOverlay(V){dn&&dn.classList.toggle("active",!!V)},setExposureBias(V){x.setExposureBias(V)},recheckVR:()=>b.checkSupport(),enterVR:()=>b.startVR(),getStats(){const V=w.getState();return{fps:Math.round(B),frameCount:X,exposure:Number(x.getExposure().toFixed(3)),vrEnabled:o.xr.enabled,vrSupported:b.isSupported(),vrPresenting:b.isPresenting(),cameraPos:[Number(r.position.x.toFixed(2)),Number(r.position.y.toFixed(2)),Number(r.position.z.toFixed(2))],yaw:Number(V.yaw.toFixed(3)),pitch:Number(V.pitch.toFixed(3)),drawCalls:o.info.render.calls,triangles:o.info.render.triangles,lightAnchors:c.lightAnchors.length,wireAnchors:c.wireAnchors.length,colliders:c.colliders.length}}};function J(){const V=Math.min(N.getDelta(),.05);O+=V,X+=1,k+=V,F+=1,k>=.5&&(B=F/k,k=0,F=0);const A=o.xr.isPresenting;if(A?b.update(V,O):w.update(V,O),d.update(O),l.update(O),h.update(O),v.update(O),p.update(O),S.update(V),b.getActiveWorldPosition(L),d.mesh.position.set(L.x,0,L.z),u.update(s,r,[h.roadMesh]),A)o.render(s,r);else if(x.render(V,O),X%8===0&&dn&&dn.classList.contains("active")&&(El&&(El.textContent=Y(O)),Tl)){const U=x.getExposure(),q=Math.log2(Math.max(U,.01)),H=Math.round(et(800/Math.max(U,.25)));Tl.textContent=`EV ${q>=0?"+":""}${q.toFixed(1)} / ISO ${H}`}}o.setAnimationLoop(J)}Q1().catch(i=>{console.error("Failed to initialize Rainy Twilight Alley:",i),qs&&(qs.textContent=`初期化エラー: ${i.message||i}`)});
